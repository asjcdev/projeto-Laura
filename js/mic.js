(function (global) {
  'use strict';

  let stream = null;
  let audioCtx = null;
  let sourceNode = null;
  let analyser = null;
  let timeData = null;

  let activeToken = 0;
  let activeCancelFn = null;
  let activeSkipFn = null;
  let isCurrentlyListening = false;

  const scheduleFrame = (fn) => {
    if (typeof global.requestAnimationFrame === 'function') {
      return global.requestAnimationFrame(fn);
    }
    return setTimeout(() => fn(Date.now()), 32);
  };

  const cancelFrame = (id) => {
    if (!id) return;
    if (typeof global.cancelAnimationFrame === 'function') {
      global.cancelAnimationFrame(id);
    } else {
      clearTimeout(id);
    }
  };

  // ==================== TEXT & PHONETIC MATCHING ====================
  function normalizeSpeechText(text) {
    return String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function phoneticNormalizePt(word) {
    let w = normalizeSpeechText(word).replace(/\s+/g, '');
    if (!w) return '';
    w = w
      .replace(/ch/g, 'x')
      .replace(/ss/g, 's')
      .replace(/lh/g, 'i')
      .replace(/nh/g, 'ni')
      .replace(/qu(?=[ei])/g, 'k')
      .replace(/qu/g, 'kw')
      .replace(/c(?=[ei])/g, 's')
      .replace(/c/g, 'k')
      .replace(/z/g, 's')
      .replace(/ph/g, 'f')
      .replace(/y/g, 'i')
      .replace(/w/g, 'u')
      .replace(/h/g, '')
      .replace(/(.)\1+/g, '$1');
    // Tolerância comum para final de palavra na fala infantil (ex.: "fala"/"falar", "sol"/"sou")
    if (w.length >= 4) {
      w = w.replace(/[rl]$/, '');
    }
    return w;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;

    const prev = new Array(b.length + 1);
    const curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;

    for (let i = 1; i <= a.length; i++) {
      curr[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }
    return prev[b.length];
  }

  function wordsMatchFuzzy(candidate, target) {
    if (!candidate || !target) return false;
    if (candidate === target) return true;

    const pCand = phoneticNormalizePt(candidate);
    const pTarg = phoneticNormalizePt(target);
    if (pCand && pTarg && pCand === pTarg) return true;

    const maxLen = Math.max(target.length, candidate.length);
    const minLen = Math.min(target.length, candidate.length);
    if (minLen >= 3 && (candidate.includes(target) || target.includes(candidate))) {
      if (minLen / maxLen >= 0.7) return true;
    }

    const dist = levenshtein(candidate, target);
    const pDist = pCand && pTarg ? levenshtein(pCand, pTarg) : dist;
    const bestDist = Math.min(dist, pDist);
    const refLen = Math.max(target.length, 1);

    if (refLen <= 2) return bestDist === 0;
    if (refLen <= 4) return bestDist <= 1;
    const similarity = 1 - bestDist / Math.max(candidate.length, target.length);
    return bestDist <= 2 || similarity >= 0.62;
  }

  function doesTranscriptMatchWord(transcript, targetWord) {
    const cleanT = normalizeSpeechText(transcript);
    const cleanTarget = normalizeSpeechText(targetWord).replace(/\s+/g, '');
    if (!cleanT || !cleanTarget) return false;

    const compactT = cleanT.replace(/\s+/g, '');
    if (compactT === cleanTarget) return true;
    if (cleanTarget.length >= 3 && compactT.includes(cleanTarget)) return true;

    const tokens = cleanT.split(' ').filter(Boolean);
    for (let i = 0; i < tokens.length; i++) {
      if (wordsMatchFuzzy(tokens[i], cleanTarget)) return true;
      if (i + 1 < tokens.length && wordsMatchFuzzy(tokens[i] + tokens[i + 1], cleanTarget)) {
        return true;
      }
    }
    return wordsMatchFuzzy(compactT, cleanTarget);
  }

  // ==================== CAPABILITY CHECKS ====================
  function isAudioSupported() {
    return Boolean(
      typeof navigator !== 'undefined' &&
        navigator.mediaDevices &&
        typeof navigator.mediaDevices.getUserMedia === 'function' &&
        (global.AudioContext || global.webkitAudioContext)
    );
  }

  function getSpeechRecognitionCtor() {
    if (typeof global === 'undefined') return null;
    return global.SpeechRecognition || global.webkitSpeechRecognition || null;
  }

  function isSpeechRecognitionSupported() {
    return Boolean(getSpeechRecognitionCtor());
  }

  function isListening() {
    return isCurrentlyListening;
  }

  // ==================== STREAM MANAGEMENT ====================
  async function ensureMicStream() {
    if (!isAudioSupported()) {
      throw {
        code: 'unsupported',
        message: 'Este navegador não suporta acesso ao microfone.'
      };
    }

    const trackAlive =
      stream &&
      typeof stream.getAudioTracks === 'function' &&
      stream.getAudioTracks().some((t) => t.readyState === 'live');

    if (trackAlive && audioCtx && analyser) {
      if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
        try {
          await audioCtx.resume();
        } catch (_) {}
      }
      return { stream, audioCtx, analyser };
    }

    releaseStreamOnly();

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
    } catch (err) {
      const name = err && err.name ? String(err.name) : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
        throw {
          code: 'denied',
          message: 'Permissão do microfone bloqueada. Libere no ícone de cadeado do navegador.'
        };
      }
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        throw {
          code: 'not-found',
          message: 'Nenhum microfone encontrado neste aparelho.'
        };
      }
      throw {
        code: 'unsupported',
        message: err && err.message ? err.message : 'Não foi possível acessar o microfone.'
      };
    }

    const Ctx = global.AudioContext || global.webkitAudioContext;
    audioCtx = new Ctx();
    if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
      try {
        await audioCtx.resume();
      } catch (_) {}
    }

    sourceNode = audioCtx.createMediaStreamSource(stream);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.2;
    sourceNode.connect(analyser);
    timeData = new Uint8Array(analyser.fftSize);

    return { stream, audioCtx, analyser };
  }

  function releaseStreamOnly() {
    if (sourceNode && typeof sourceNode.disconnect === 'function') {
      try {
        sourceNode.disconnect();
      } catch (_) {}
    }
    sourceNode = null;
    analyser = null;
    timeData = null;

    if (stream && typeof stream.getTracks === 'function') {
      try {
        stream.getTracks().forEach((t) => {
          try {
            t.stop();
          } catch (_) {}
        });
      } catch (_) {}
    }
    stream = null;

    if (audioCtx && typeof audioCtx.close === 'function') {
      try {
        audioCtx.close().catch(() => {});
      } catch (_) {}
    }
    audioCtx = null;
  }

  function cancel() {
    activeToken += 1;
    const fn = activeCancelFn;
    activeCancelFn = null;
    activeSkipFn = null;
    isCurrentlyListening = false;
    if (fn) {
      try {
        fn();
      } catch (_) {}
    }
  }

  function skip() {
    activeToken += 1;
    const fn = activeSkipFn;
    activeCancelFn = null;
    activeSkipFn = null;
    isCurrentlyListening = false;
    if (fn) {
      try {
        fn();
      } catch (_) {}
    }
  }

  function releaseStream() {
    cancel();
    releaseStreamOnly();
  }

  function waitMs(ms, myToken) {
    return new Promise((resolve) => {
      const id = setTimeout(() => resolve(myToken === activeToken), ms);
      if (myToken !== activeToken) {
        clearTimeout(id);
        resolve(false);
      }
    });
  }

  function readRms(targetAnalyser, buffer) {
    if (!targetAnalyser || !buffer) return 0;
    targetAnalyser.getByteTimeDomainData(buffer);
    let sumSq = 0;
    for (let i = 0; i < buffer.length; i++) {
      const v = (buffer[i] - 128) / 128;
      sumSq += v * v;
    }
    return Math.sqrt(sumSq / buffer.length);
  }

  // ==================== VOICE ACTIVITY DETECTION (SYLLABLES & FALLBACK) ====================
  async function listenForVoiceActivity(opts = {}) {
    cancel();
    const myToken = activeToken;
    isCurrentlyListening = true;

    const reminderMs = typeof opts.reminderMs === 'number' ? opts.reminderMs : 5500;
    const maxReminders = typeof opts.maxReminders === 'number' ? opts.maxReminders : 2;
    const settleMs = typeof opts.settleMs === 'number' ? opts.settleMs : 250;
    const calibrateMs = typeof opts.calibrateMs === 'number' ? opts.calibrateMs : 250;
    const requiredVoiceMs = typeof opts.requiredVoiceMs === 'number' ? opts.requiredVoiceMs : 260;
    const onLevel = typeof opts.onLevel === 'function' ? opts.onLevel : null;
    const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : null;
    const onReminder = typeof opts.onReminder === 'function' ? opts.onReminder : null;

    let rafId = 0;
    let settled = false;
    let resolveOuter = null;

    const finish = (result) => {
      if (settled) return;
      settled = true;
      cancelFrame(rafId);
      rafId = 0;
      if (myToken === activeToken) {
        activeCancelFn = null;
        activeSkipFn = null;
        isCurrentlyListening = false;
      }
      if (onLevel) onLevel(0);
      if (resolveOuter) resolveOuter(result);
    };

    activeCancelFn = () => finish({ status: 'cancelled' });
    activeSkipFn = () => finish({ status: 'skipped' });

    let ctx;
    try {
      ctx = await ensureMicStream();
    } catch (err) {
      if (myToken !== activeToken) return { status: 'cancelled' };
      isCurrentlyListening = false;
      activeCancelFn = null;
      activeSkipFn = null;
      return {
        status: 'unavailable',
        reason: err && err.code ? err.code : 'unsupported',
        message: err && err.message ? err.message : 'Microfone indisponível.'
      };
    }

    if (myToken !== activeToken) return { status: 'cancelled' };

    return new Promise((resolve) => {
      resolveOuter = resolve;
      let remindersSent = 0;
      let phase = 'settle'; // 'settle' | 'calibrate' | 'listen' | 'reminder'
      let phaseStart = Date.now();
      let lastTick = Date.now();
      let calSamples = [];
      let threshold = 0.038;
      let voiceAccumMs = 0;

      const loop = async () => {
        if (settled || myToken !== activeToken) {
          finish({ status: 'cancelled' });
          return;
        }

        const now = Date.now();
        const dt = Math.min(100, Math.max(8, now - lastTick));
        lastTick = now;

        if (phase === 'settle') {
          if (onLevel) onLevel(0);
          if (now - phaseStart >= settleMs) {
            phase = 'calibrate';
            phaseStart = now;
            calSamples = [];
          }
          rafId = scheduleFrame(loop);
          return;
        }

        if (phase === 'calibrate') {
          const rms = readRms(ctx.analyser, timeData);
          calSamples.push(rms);
          if (onLevel) onLevel(Math.min(0.18, rms * 2.5));
          if (now - phaseStart >= calibrateMs) {
            const avg = calSamples.length
              ? calSamples.reduce((acc, n) => acc + n, 0) / calSamples.length
              : 0;
            threshold = Math.max(0.032, avg * 2.2 + 0.015);
            phase = 'listen';
            phaseStart = now;
            voiceAccumMs = 0;
            if (onStatus) onStatus('Ouvindo você...');
          }
          rafId = scheduleFrame(loop);
          return;
        }

        if (phase === 'listen') {
          const rms = readRms(ctx.analyser, timeData);
          const normLevel = Math.min(1, Math.max(0, (rms - 0.006) / Math.max(0.08, threshold * 2.6)));
          if (onLevel) onLevel(normLevel);

          if (rms >= threshold) {
            voiceAccumMs += dt;
            if (voiceAccumMs >= requiredVoiceMs) {
              finish({ status: 'matched', method: 'voice' });
              return;
            }
          } else {
            voiceAccumMs = Math.max(0, voiceAccumMs - dt * 0.45);
          }

          if (now - phaseStart >= reminderMs) {
            if (onReminder && remindersSent < maxReminders) {
              remindersSent += 1;
              phase = 'reminder';
              if (onLevel) onLevel(0);
              try {
                await onReminder(remindersSent);
              } catch (_) {}
              if (settled || myToken !== activeToken) {
                finish({ status: 'cancelled' });
                return;
              }
              phase = 'settle';
              phaseStart = Date.now();
              lastTick = phaseStart;
              rafId = scheduleFrame(loop);
              return;
            }
            // Se já lembrou o máximo e continua sem som, reinicia a janela sem travar
            phaseStart = now;
          }

          rafId = scheduleFrame(loop);
        }
      };

      if (onStatus) onStatus('Ouvindo você...');
      rafId = scheduleFrame(loop);
    });
  }

  // ==================== HYBRID WORD RECOGNITION ====================
  async function listenForWord(opts = {}) {
    if (!isSpeechRecognitionSupported()) {
      return listenForVoiceActivity(opts);
    }

    cancel();
    const myToken = activeToken;
    isCurrentlyListening = true;

    const targetWord = String(opts.targetWord || '').trim();
    const reminderMs = typeof opts.reminderMs === 'number' ? opts.reminderMs : 6000;
    const onLevel = typeof opts.onLevel === 'function' ? opts.onLevel : null;
    const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : null;
    const onReminder = typeof opts.onReminder === 'function' ? opts.onReminder : null;
    const onTryAgain = typeof opts.onTryAgain === 'function' ? opts.onTryAgain : null;

    let activeRecognition = null;
    let meterRafId = 0;
    let meterAnalyser = null;
    let finished = false;
    let fallbackToVad = false;
    let resolveOuter = null;

    const stopMeter = () => {
      cancelFrame(meterRafId);
      meterRafId = 0;
      if (onLevel) onLevel(0);
    };

    const stopRecognition = () => {
      if (!activeRecognition) return;
      const rec = activeRecognition;
      activeRecognition = null;
      try {
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        rec.abort();
      } catch (_) {}
    };

    const finish = (result) => {
      if (finished) return;
      finished = true;
      stopMeter();
      stopRecognition();
      if (myToken === activeToken) {
        activeCancelFn = null;
        activeSkipFn = null;
        isCurrentlyListening = false;
      }
      if (resolveOuter) resolveOuter(result);
    };

    activeCancelFn = () => finish({ status: 'cancelled' });
    activeSkipFn = () => finish({ status: 'skipped' });

    // Tenta abrir o medidor visual (não impede o SpeechRecognition se falhar)
    if (isAudioSupported()) {
      try {
        const ctx = await ensureMicStream();
        if (myToken === activeToken) meterAnalyser = ctx.analyser;
      } catch (_) {
        meterAnalyser = null;
      }
    }

    if (myToken !== activeToken) return { status: 'cancelled' };

    const startMeter = () => {
      if (!meterAnalyser || !onLevel) return;
      const loop = () => {
        if (finished || myToken !== activeToken || !activeRecognition) return;
        const rms = readRms(meterAnalyser, timeData);
        const normLevel = Math.min(1, Math.max(0.05, rms * 5.2));
        onLevel(normLevel);
        meterRafId = scheduleFrame(loop);
      };
      meterRafId = scheduleFrame(loop);
    };

    const runSingleRecognitionAttempt = () =>
      new Promise((resolveAttempt) => {
        const RecCtor = getSpeechRecognitionCtor();
        let rec;
        try {
          rec = new RecCtor();
        } catch (_) {
          resolveAttempt({ kind: 'fallback' });
          return;
        }

        activeRecognition = rec;
        rec.lang = 'pt-BR';
        rec.interimResults = true;
        rec.maxAlternatives = 5;
        rec.continuous = false;

        let attemptDone = false;
        let lastTranscript = '';
        let matched = false;
        let timeoutId = null;

        const done = (outcome) => {
          if (attemptDone) return;
          attemptDone = true;
          if (timeoutId) clearTimeout(timeoutId);
          stopMeter();
          if (activeRecognition === rec) activeRecognition = null;
          rec.onresult = null;
          rec.onerror = null;
          rec.onend = null;
          try {
            rec.stop();
          } catch (_) {}
          resolveAttempt(outcome);
        };

        timeoutId = setTimeout(() => {
          done(lastTranscript ? { kind: 'heard', transcript: lastTranscript } : { kind: 'silence' });
        }, reminderMs);

        rec.onresult = (event) => {
          if (finished || myToken !== activeToken) return;
          let interimAll = '';
          for (let i = event.resultIndex || 0; i < event.results.length; i++) {
            const res = event.results[i];
            for (let a = 0; a < res.length; a++) {
              const altText = res[a] && res[a].transcript ? res[a].transcript.trim() : '';
              if (!altText) continue;
              if (doesTranscriptMatchWord(altText, targetWord)) {
                matched = true;
                done({ kind: 'matched', transcript: altText });
                return;
              }
              if (a === 0) interimAll = `${interimAll} ${altText}`.trim();
            }
          }
          if (interimAll) {
            lastTranscript = interimAll;
            if (onStatus) onStatus(`Ouvi: "${interimAll}"...`);
          }
        };

        rec.onerror = (event) => {
          const code = event && event.error ? String(event.error) : '';
          if (code === 'no-speech') {
            done({ kind: 'silence' });
            return;
          }
          if (
            code === 'not-allowed' ||
            code === 'service-not-allowed' ||
            code === 'audio-capture' ||
            code === 'network'
          ) {
            done({ kind: 'fallback', reason: code });
            return;
          }
          done(lastTranscript ? { kind: 'heard', transcript: lastTranscript } : { kind: 'silence' });
        };

        rec.onend = () => {
          if (matched) return;
          done(lastTranscript ? { kind: 'heard', transcript: lastTranscript } : { kind: 'silence' });
        };

        try {
          if (onStatus) onStatus('Ouvindo você...');
          rec.start();
          startMeter();
        } catch (_) {
          done({ kind: 'fallback' });
        }
      });

    const outcome = await new Promise(async (resolve) => {
      resolveOuter = resolve;
      let attemptsWithSpeech = 0;
      let remindersSent = 0;

      for (let round = 0; round < 4; round++) {
        if (finished || myToken !== activeToken) return;
        const okSettle = await waitMs(250, myToken);
        if (!okSettle || finished) return;

        const attempt = await runSingleRecognitionAttempt();
        if (finished || myToken !== activeToken) return;

        if (attempt.kind === 'matched') {
          finish({ status: 'matched', method: 'speech', transcript: attempt.transcript });
          return;
        }

        if (attempt.kind === 'fallback') {
          fallbackToVad = true;
          finish({ status: 'fallback', reason: attempt.reason || 'speech-error' });
          return;
        }

        if (attempt.kind === 'heard') {
          attemptsWithSpeech += 1;
          if (attemptsWithSpeech >= 2) {
            // Regra de carinho: na 2ª tentativa falada, aceita para não frustrar a criança de 5 anos
            finish({
              status: 'matched',
              method: 'speech-kindness',
              transcript: attempt.transcript
            });
            return;
          }
          if (onTryAgain) {
            try {
              await onTryAgain(attempt.transcript);
            } catch (_) {}
          }
          continue;
        }

        if (attempt.kind === 'silence') {
          if (remindersSent < 1 && onReminder) {
            remindersSent += 1;
            try {
              await onReminder(remindersSent);
            } catch (_) {}
            continue;
          }
          if (onStatus) onStatus('Ouvindo você...');
        }
      }

      if (!finished) {
        finish({ status: 'fallback', reason: 'max-rounds' });
      }
    });

    if (fallbackToVad && myToken === activeToken) {
      return listenForVoiceActivity({
        targetLabel: targetWord,
        reminderMs: opts.reminderMs,
        onLevel,
        onStatus,
        onReminder
      });
    }

    return outcome;
  }

  // ==================== MIC TEST (PARENTS SETTINGS) ====================
  async function testMicrophone(onLevel) {
    cancel();
    const myToken = activeToken;
    let ctx;
    try {
      ctx = await ensureMicStream();
    } catch (err) {
      return {
        ok: false,
        error: err && err.message ? err.message : 'Não foi possível acessar o microfone.'
      };
    }

    if (myToken !== activeToken) return { ok: false, error: 'Teste cancelado.' };

    return new Promise((resolve) => {
      const startAt = Date.now();
      let maxRms = 0;
      let rafId = 0;
      let done = false;

      const end = () => {
        if (done) return;
        done = true;
        cancelFrame(rafId);
        if (onLevel) onLevel(0);
        resolve({
          ok: true,
          peakLevel: Math.min(1, maxRms * 5),
          heardVoice: maxRms >= 0.025
        });
      };

      activeCancelFn = end;
      activeSkipFn = end;

      const loop = () => {
        if (done || myToken !== activeToken) {
          end();
          return;
        }
        const rms = readRms(ctx.analyser, timeData);
        if (rms > maxRms) maxRms = rms;
        if (onLevel) onLevel(Math.min(1, rms * 5.2));
        if (Date.now() - startAt >= 2500) {
          end();
          return;
        }
        rafId = scheduleFrame(loop);
      };
      rafId = scheduleFrame(loop);
    });
  }

  global.LauraMic = {
    normalizeSpeechText,
    phoneticNormalizePt,
    levenshtein,
    doesTranscriptMatchWord,
    isAudioSupported,
    isSpeechRecognitionSupported,
    isListening,
    ensureMicStream,
    releaseStream,
    cancel,
    skip,
    listenForVoiceActivity,
    listenForWord,
    testMicrophone
  };
})(window);
