(function (global) {
  'use strict';

  // ==================== CONFIGURAÇÃO ELEVENLABS ====================
  // Por segurança, nunca coloque sua chave fixa no código se for subir no GitHub.
  // Na Vercel, configure a variável de ambiente ELEVENLABS_API_KEY (o app usa /api/tts).
  // No uso local (file://), cole sua chave na "Área dos Pais" (fica salva só no navegador).
  const ELEVENLABS_API_KEY = '';
  const ELEVENLABS_VOICE_ID = 'FGY2WhTYpPnrIDTdsKH5'; // Voz "Laura" (moderna, compatível com plano gratuito)
  const ELEVENLABS_MODEL_ID = 'eleven_multilingual_v2';
  const ELEVENLABS_VOICE_SETTINGS = {
    stability: 0.72,
    similarity_boost: 0.80,
    style: 0.0,
    use_speaker_boost: true
  };
  const ELEVENLABS_SEED = 42;
  const ELEVENLABS_PTBR_ANCHOR =
    'Olá! Eu sou a professora de português do Brasil e falo com voz doce, calma e sempre no mesmo tom.';

  // Lista pronta de vozes populares da ElevenLabs (vozes modernas primeiro)
  const ELEVENLABS_PRESET_VOICES = [
    { id: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura (Doce e animada · Padrão)' },
    { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah (Calma e acolhedora)' },
    { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda (Narradora infantil)' },
    { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica (Alegre e expressiva)' },
    { id: 'pFZP5JQG7iQjIQuC4Bku', name: 'Lily (Gentil e clara)' },
    { id: 'Xb7hH8MSUJpSbSDYk0k2', name: 'Alice (Educativa e firme)' },
    { id: 'nPczCjzI2devNBz1zQrb', name: 'Brian (Voz masculina suave)' },
    { id: 'iP95p4xoKVk53GoZ742B', name: 'Chris (Voz masculina amigável)' },
    { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel (Clássica · pode exigir plano pago)' }
  ];

  const PREFERRED_VOICE_PATTERNS = [
    /francisca/i,
    /thalita/i,
    /antonio/i,
    /maria/i,
    /google.*portugu/i,
    /natural/i,
    /neural/i
  ];

  // Cache em memória para economizar créditos (voiceId::texto normalizado -> blob URL)
  const cacheAudios = new Map();
  // Deduplica requisições simultâneas para a mesma voz + frase
  const pendingRequests = new Map();

  let voiceMode = 'elevenlabs'; // 'elevenlabs' (padrão) | 'recorded' (offline MP3) | 'browser' (speechSynthesis)
  let currentElevenLabsApiKey = ELEVENLABS_API_KEY;
  let currentElevenLabsVoiceId = ELEVENLABS_VOICE_ID;
  let elevenLabsDisabledForSession = false;
  let elevenLabsDisabledReason = '';
  let lastElevenLabsError = '';
  let lastAudioSource = '';
  let selectedVoiceURI = '';
  let rate = 0.88;
  let speechEnabled = true;
  let sfxEnabled = true;
  let speechToken = 0;
  let activeUtterance = null;
  let activeAudio = null;
  let activeTriggerEl = null;
  let audioCtx = null;
  let voicesListenerAttached = false;
  let onVoicesReady = null;
  let onStateChange = null;
  let unlockListenersAttached = false;

  function normalizeKey(text) {
    if (typeof global.LauraAudioNormalize === 'function') {
      return global.LauraAudioNormalize(text);
    }
    return String(text || '')
      .trim()
      .replace(/\s+/g, ' ')
      .toLowerCase()
      .replace(/[.!?]+$/g, '');
  }

  function getManifestClip(text) {
    const manifest = global.LauraAudioManifest;
    if (!manifest || !text) return '';
    return manifest[normalizeKey(text)] || '';
  }

  function hasSpeech() {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    );
  }

  function setAudioUIState(status, triggerEl) {
    // Limpa classes do elemento anterior se mudou ou ficou idle
    if (activeTriggerEl && (activeTriggerEl !== triggerEl || status === 'idle')) {
      activeTriggerEl.classList.remove('is-audio-loading', 'is-audio-playing');
    }

    if (status === 'idle') {
      activeTriggerEl = null;
    } else if (triggerEl && triggerEl.classList) {
      activeTriggerEl = triggerEl;
      activeTriggerEl.classList.toggle('is-audio-loading', status === 'loading');
      activeTriggerEl.classList.toggle('is-audio-playing', status === 'playing');
    }

    if (typeof document !== 'undefined') {
      const pill = document.getElementById('audio-status-pill');
      const label = document.getElementById('audio-status-text');
      if (pill && label) {
        if (status === 'loading') {
          label.textContent = 'Carregando voz...';
          pill.classList.remove('hidden', 'is-playing');
          pill.classList.add('is-loading');
        } else if (status === 'playing') {
          label.textContent = 'Falando...';
          pill.classList.remove('hidden', 'is-loading');
          pill.classList.add('is-playing');
        } else {
          pill.classList.add('hidden');
          pill.classList.remove('is-loading', 'is-playing');
        }
      }
    }

    if (typeof onStateChange === 'function') {
      try {
        onStateChange(status, triggerEl || null, lastAudioSource);
      } catch (_) {}
    }
  }

  function ensureAudioCtx() {
    if (!sfxEnabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function unlockAudio() {
    const ctx = ensureAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function attachUnlockListeners() {
    if (unlockListenersAttached || typeof document === 'undefined') return;
    unlockListenersAttached = true;
    const handler = () => {
      unlockAudio();
      document.removeEventListener('pointerdown', handler, true);
      document.removeEventListener('keydown', handler, true);
    };
    document.addEventListener('pointerdown', handler, true);
    document.addEventListener('keydown', handler, true);
  }

  function playTone(freq, startOffset, duration, type, volume) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const startOsc = () => {
      try {
        const now = ctx.currentTime + startOffset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {}
    };

    try {
      if (ctx.state === 'suspended') {
        ctx.resume().then(startOsc).catch(() => {});
      } else {
        startOsc();
      }
    } catch (_) {}
  }

  function playClick() {
    playTone(520, 0, 0.06, 'triangle', 0.08);
  }

  function playKeyCorrect() {
    playTone(587.33, 0, 0.11, 'triangle', 0.14); // D5
    playTone(880, 0.055, 0.14, 'sine', 0.1); // A5
  }

  function playKeyHint() {
    playTone(260, 0, 0.12, 'sine', 0.09);
    playTone(220, 0.07, 0.14, 'sine', 0.06);
  }

  function playSyllableComplete() {
    playTone(523.25, 0, 0.16, 'triangle', 0.16); // C5
    playTone(659.25, 0.1, 0.22, 'triangle', 0.16); // E5
    playTone(783.99, 0.2, 0.3, 'sine', 0.13); // G5
  }

  function playWordCelebration() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      playTone(n, idx * 0.085, idx === notes.length - 1 ? 0.55 : 0.22, 'triangle', 0.15);
    });
  }

  function getPortugueseVoices() {
    if (!hasSpeech()) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const ptBR = all.filter((v) => /pt[-_]br/i.test(v.lang));
    const ptOther = all.filter((v) => /^pt/i.test(v.lang) && !/pt[-_]br/i.test(v.lang));
    const list = ptBR.length ? ptBR : ptOther;

    return list.slice().sort((a, b) => {
      const score = (v) => {
        for (let i = 0; i < PREFERRED_VOICE_PATTERNS.length; i++) {
          if (PREFERRED_VOICE_PATTERNS[i].test(v.name)) return PREFERRED_VOICE_PATTERNS.length - i;
        }
        return 0;
      };
      return score(b) - score(a);
    });
  }

  function resolveVoice() {
    const voices = getPortugueseVoices();
    if (!voices.length) return null;
    if (selectedVoiceURI) {
      const found = voices.find((v) => v.voiceURI === selectedVoiceURI);
      if (found) return found;
    }
    return voices[0];
  }

  function initVoices(callback) {
    onVoicesReady = callback || null;
    attachUnlockListeners();
    if (!hasSpeech()) return;
    if (!voicesListenerAttached) {
      voicesListenerAttached = true;
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', () => {
          if (onVoicesReady) onVoicesReady(getPortugueseVoices());
        });
      }
      window.speechSynthesis.onvoiceschanged = () => {
        if (onVoicesReady) onVoicesReady(getPortugueseVoices());
      };
    }
    if (onVoicesReady) onVoicesReady(getPortugueseVoices());
  }

  function stopActiveAudio() {
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (_) {}
      activeAudio = null;
    }
  }

  function cancelSpeechIfNeeded() {
    if (!hasSpeech()) return false;
    try {
      const ss = window.speechSynthesis;
      if (ss.speaking || ss.pending) {
        ss.cancel();
        return true;
      }
    } catch (_) {}
    return false;
  }

  function cancel() {
    speechToken += 1;
    activeUtterance = null;
    stopActiveAudio();
    cancelSpeechIfNeeded();
    setAudioUIState('idle', null);
  }

  function wait(ms, token) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(token === speechToken), ms);
    });
  }

  function playAudioUrl(audioUrl, token, opts) {
    return new Promise((resolve) => {
      if (token !== speechToken || !audioUrl || typeof Audio === 'undefined') {
        resolve({ ok: false, active: token === speechToken });
        return;
      }

      let settled = false;
      let timer = null;
      const audio = new Audio(audioUrl);
      const targetRate = opts && opts.rate ? opts.rate : rate;
      audio.playbackRate =
        opts && opts.preserveNativeRate
          ? 1
          : Math.min(1.25, Math.max(0.75, targetRate / 0.88));
      audio.volume = 1;
      activeAudio = audio;

      const finish = (ok) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        if (activeAudio === audio) activeAudio = null;
        audio.onended = null;
        audio.onerror = null;
        resolve({ ok, active: token === speechToken });
      };

      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);

      timer = setTimeout(() => finish(true), 20000);

      setAudioUIState('playing', opts && opts.triggerEl);
      try {
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.catch(() => finish(false));
        }
      } catch (_) {
        finish(false);
      }
    });
  }

  function playRecordedClip(clipPath, token, opts) {
    return playAudioUrl(clipPath, token, opts);
  }

  function parseElevenLabsErrorMessage(status, rawBody) {
    let detailMsg = '';
    try {
      const parsed = JSON.parse(rawBody);
      if (parsed && parsed.detail) {
        if (typeof parsed.detail === 'string') {
          detailMsg = parsed.detail;
        } else if (parsed.detail.message) {
          detailMsg = parsed.detail.message;
        } else if (parsed.detail.status) {
          detailMsg = parsed.detail.status;
        }
      } else if (parsed && parsed.message) {
        detailMsg = parsed.message;
      }
    } catch (_) {
      detailMsg = String(rawBody || '').trim().slice(0, 140);
    }
    return detailMsg ? `HTTP ${status} — ${detailMsg}` : `HTTP ${status}`;
  }

  // ==================== ELEVENLABS FETCH + CACHE ====================
  function canUseServerProxy() {
    return (
      typeof window !== 'undefined' &&
      window.location &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    );
  }

  function isUsingServerProxy() {
    return canUseServerProxy() && !currentElevenLabsApiKey;
  }

  function getElevenLabsSpeed(targetRate) {
    const r = Number(targetRate);
    let mapped = 0.95;
    if (!Number.isNaN(r)) {
      if (r <= 0.78) {
        mapped = 0.84;
      } else if (r >= 0.98) {
        mapped = 1.08;
      } else {
        mapped = 0.95;
      }
    }
    return Math.round(Math.min(1.2, Math.max(0.7, mapped)) * 100) / 100;
  }

  function getCacheKey(text, voiceId, speed) {
    const s = typeof speed === 'number' ? speed : getElevenLabsSpeed(rate);
    return `${voiceId || currentElevenLabsVoiceId}::${s}::${normalizeKey(text)}`;
  }

  function fetchElevenLabsAudioUrl(texto, opts) {
    const cleanText = String(texto || '').trim();
    const voiceId = currentElevenLabsVoiceId;
    const apiKey = currentElevenLabsApiKey;
    const useProxy = isUsingServerProxy();
    const elSpeed = getElevenLabsSpeed(opts && opts.rate ? opts.rate : rate);
    const cacheKey = getCacheKey(cleanText, voiceId, elSpeed);
    if (!cleanText || !normalizeKey(cleanText)) {
      return Promise.reject(new Error('Texto vazio'));
    }

    // 1. Cache em memória indexado por voz + velocidade + texto (economiza créditos!)
    if (cacheAudios.has(cacheKey)) {
      return Promise.resolve({ url: cacheAudios.get(cacheKey), fromCache: true });
    }

    // 2. Evita chamadas duplicadas simultâneas para a mesma voz + velocidade + frase
    if (pendingRequests.has(cacheKey)) {
      return pendingRequests.get(cacheKey);
    }

    if (elevenLabsDisabledForSession) {
      return Promise.reject(new Error(elevenLabsDisabledReason || 'ElevenLabs desativada nesta sessão'));
    }

    if (!useProxy && !apiKey) {
      const noKeyMsg = 'Nenhuma chave ElevenLabs salva localmente (cole na Área dos Pais ou use Voz Offline).';
      lastElevenLabsError = noKeyMsg;
      return Promise.reject(new Error(noKeyMsg));
    }

    if (typeof fetch !== 'function' || typeof URL === 'undefined' || !URL.createObjectURL) {
      return Promise.reject(new Error('fetch/URL.createObjectURL indisponível neste navegador'));
    }

    const endpoint = useProxy
      ? '/api/tts'
      : `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`;
    const headers = useProxy
      ? { 'Content-Type': 'application/json', Accept: 'audio/mpeg' }
      : { 'xi-api-key': apiKey, 'Content-Type': 'application/json', Accept: 'audio/mpeg' };
    const voiceSettings = {
      ...ELEVENLABS_VOICE_SETTINGS,
      speed: elSpeed
    };
    const previousText =
      opts && typeof opts.previousText === 'string' && opts.previousText.trim()
        ? opts.previousText.trim().slice(0, 300)
        : ELEVENLABS_PTBR_ANCHOR;
    const payload = useProxy
      ? {
          text: cleanText,
          voiceId,
          modelId: ELEVENLABS_MODEL_ID,
          seed: ELEVENLABS_SEED,
          previousText,
          voiceSettings
        }
      : {
          text: cleanText,
          model_id: ELEVENLABS_MODEL_ID,
          seed: ELEVENLABS_SEED,
          previous_text: previousText,
          voice_settings: voiceSettings
        };

    const requestPromise = (async () => {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        let rawBody = '';
        try {
          rawBody = await response.text();
        } catch (_) {}
        const readableErr = parseElevenLabsErrorMessage(response.status, rawBody);
        lastElevenLabsError = readableErr;
        // Apenas trava a sessão para 401 (chave inválida/sem permissão) ou 429 (cota excedida).
        // Erros como 402/404/400/503 podem ser específicos da voz ou configuração!
        if (response.status === 401 || response.status === 429) {
          elevenLabsDisabledForSession = true;
          elevenLabsDisabledReason = readableErr;
        }
        throw new Error(readableErr);
      }

      const blob = await response.blob();
      if (!blob || blob.size === 0) {
        const emptyErr = 'ElevenLabs retornou áudio vazio';
        lastElevenLabsError = emptyErr;
        throw new Error(emptyErr);
      }

      // Sempre salva no cache mesmo se a criança clicou em outro botão (não desperdiça créditos)
      const audioUrl = URL.createObjectURL(blob);
      cacheAudios.set(cacheKey, audioUrl);
      lastElevenLabsError = '';
      return { url: audioUrl, fromCache: false };
    })().finally(() => {
      pendingRequests.delete(cacheKey);
    });

    pendingRequests.set(cacheKey, requestPromise);
    return requestPromise;
  }

  async function fetchElevenLabsVoices() {
    if (typeof fetch !== 'function') {
      return { ok: false, voices: [], error: 'Navegador sem suporte a fetch.' };
    }
    const useProxy = isUsingServerProxy();
    if (!useProxy && !currentElevenLabsApiKey) {
      return {
        ok: false,
        voices: [],
        error: 'Informe sua chave da ElevenLabs para listar sua conta localmente.'
      };
    }
    try {
      const response = await fetch(
        useProxy ? '/api/voices' : 'https://api.elevenlabs.io/v1/voices',
        {
          method: 'GET',
          headers: useProxy
            ? { Accept: 'application/json' }
            : { 'xi-api-key': currentElevenLabsApiKey, Accept: 'application/json' }
        }
      );
      if (!response.ok) {
        let msg = `HTTP ${response.status}`;
        try {
          const body = await response.json();
          if (body && body.detail && body.detail.message) {
            msg = `${msg} — ${body.detail.message}`;
          }
        } catch (_) {}
        return { ok: false, voices: [], error: msg };
      }
      const data = await response.json();
      const voices = Array.isArray(data.voices)
        ? data.voices.map((v) => ({
            id: v.voice_id,
            name: v.name,
            category: v.category || '',
            labels: v.labels || {}
          }))
        : [];
      return { ok: true, voices, error: '' };
    } catch (err) {
      return {
        ok: false,
        voices: [],
        error: err && err.message ? err.message : 'Erro de conexão ao carregar vozes.'
      };
    }
  }

  async function speakElevenLabsOne(text, token, opts) {
    const elSpeed = getElevenLabsSpeed(opts && opts.rate ? opts.rate : rate);
    const cacheKey = getCacheKey(text, currentElevenLabsVoiceId, elSpeed);
    const triggerEl = opts && opts.triggerEl;

    if (!cacheAudios.has(cacheKey)) {
      setAudioUIState('loading', triggerEl);
    }

    try {
      const result = await fetchElevenLabsAudioUrl(text, opts);
      if (token !== speechToken) return false;
      const audioUrl = typeof result === 'string' ? result : result.url;
      const fromCache = typeof result === 'object' && Boolean(result.fromCache);
      lastAudioSource = fromCache ? 'elevenlabs-cache' : 'elevenlabs';
      const playOpts = { ...(opts || {}), preserveNativeRate: true };
      const res = await playAudioUrl(audioUrl, token, playOpts);
      if (!res.active) return false;
      if (res.ok) return true;
      lastElevenLabsError = 'Falha ao reproduzir o áudio retornado pela ElevenLabs.';
      console.warn('[LauraAudio] Falha ao reproduzir áudio da ElevenLabs, usando fallback.');
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      lastElevenLabsError = msg;
      console.warn('[LauraAudio] ElevenLabs indisponível, usando fallback pt-BR:', msg);
    }

    if (token !== speechToken) return false;
    // Fallback de segurança: window.speechSynthesis pt-BR (com MP3 offline caso speechSynthesis falhe)
    const fallbackClip = getManifestClip(text);
    lastAudioSource = 'fallback-browser';
    return speakBrowserOne(text, token, opts, fallbackClip);
  }

  function speakBrowserOne(text, token, opts, fallbackClip) {
    if (!hasSpeech()) {
      if (fallbackClip && token === speechToken) {
        return playRecordedClip(fallbackClip, token, opts).then((res) => res.active);
      }
      return Promise.resolve(token === speechToken);
    }

    return new Promise((resolve) => {
      let settled = false;
      let started = false;
      let timer = null;
      let startWatchdog = null;

      const clearTimers = () => {
        if (timer) {
          clearTimeout(timer);
          timer = null;
        }
        if (startWatchdog) {
          clearTimeout(startWatchdog);
          startWatchdog = null;
        }
      };

      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimers();
        if (activeUtterance && activeUtterance._lauraToken === token) {
          activeUtterance = null;
        }
        resolve(token === speechToken);
      };

      const fallbackToClip = async () => {
        if (settled) return;
        clearTimers();
        cancelSpeechIfNeeded();
        if (token !== speechToken || !fallbackClip) {
          finish();
          return;
        }
        lastAudioSource = lastAudioSource.startsWith('fallback') ? 'fallback-recorded' : 'recorded';
        const res = await playRecordedClip(fallbackClip, token, opts);
        settled = true;
        resolve(res.active);
      };

      if (token !== speechToken) {
        finish();
        return;
      }

      try {
        const ss = window.speechSynthesis;
        if (ss.paused && typeof ss.resume === 'function') {
          ss.resume();
        }
        const u = new SpeechSynthesisUtterance(text);
        u._lauraToken = token;
        u.lang = 'pt-BR';
        const voice = resolveVoice();
        if (voice) u.voice = voice;
        u.rate = opts && opts.rate ? opts.rate : rate;
        u.pitch = opts && opts.pitch ? opts.pitch : 1.08;
        u.volume = 1;

        u.onstart = () => {
          started = true;
          setAudioUIState('playing', opts && opts.triggerEl);
          if (startWatchdog) {
            clearTimeout(startWatchdog);
            startWatchdog = null;
          }
        };
        u.onend = finish;
        u.onerror = () => {
          if (!started && fallbackClip) {
            fallbackToClip();
          } else {
            finish();
          }
        };
        activeUtterance = u;

        const safetyMs = Math.max(2600, text.length * 145);
        timer = setTimeout(finish, safetyMs);
        if (fallbackClip) {
          startWatchdog = setTimeout(() => {
            if (!started && token === speechToken) {
              fallbackToClip();
            }
          }, 700);
        }

        ss.speak(u);
      } catch (_) {
        if (fallbackClip) {
          fallbackToClip();
        } else {
          finish();
        }
      }
    });
  }

  async function speakOne(text, token, opts) {
    if (!speechEnabled || !text || token !== speechToken) {
      return token === speechToken;
    }

    if (voiceMode === 'elevenlabs') {
      return speakElevenLabsOne(text, token, opts);
    }

    const clipPath = getManifestClip(text);

    if (voiceMode === 'recorded' && clipPath) {
      lastAudioSource = 'recorded';
      const res = await playRecordedClip(clipPath, token, opts);
      if (!res.active) return false;
      if (res.ok) return true;
      lastAudioSource = 'fallback-browser';
      return speakBrowserOne(text, token, opts, '');
    }

    if (voiceMode === 'browser') {
      lastAudioSource = 'browser';
      return speakBrowserOne(text, token, opts, clipPath);
    }

    lastAudioSource = 'fallback-browser';
    return speakBrowserOne(text, token, opts, '');
  }

  function combineItemsForElevenLabs(items) {
    const parts = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      let text = '';
      if (typeof item === 'string') {
        text = item.trim();
      } else if (item && typeof item.text === 'string') {
        text = item.text.trim();
      }
      if (!text) continue;
      if (parts.length > 0 && parts[parts.length - 1].toLowerCase() === text.toLowerCase()) {
        continue;
      }
      parts.push(text);
    }
    return parts.join(' ');
  }

  async function speakSequence(items, sequenceOpts) {
    const hadActiveSpeech = cancelSpeechIfNeeded();
    stopActiveAudio();
    speechToken += 1;
    const myToken = speechToken;
    const triggerEl = sequenceOpts && sequenceOpts.triggerEl;

    if (!speechEnabled || !items || !items.length) {
      setAudioUIState('idle', null);
      return myToken === speechToken;
    }

    if (voiceMode === 'elevenlabs' && !(sequenceOpts && sequenceOpts.preservePauses)) {
      const combined = combineItemsForElevenLabs(items);
      if (!combined) {
        setAudioUIState('idle', null);
        return myToken === speechToken;
      }
      try {
        return await speakOne(combined, myToken, { triggerEl });
      } finally {
        if (myToken === speechToken) {
          setAudioUIState('idle', null);
        }
      }
    }

    if (voiceMode === 'browser' && hadActiveSpeech) {
      const ok = await wait(35, myToken);
      if (!ok) return false;
    }

    try {
      for (let i = 0; i < items.length; i++) {
        if (myToken !== speechToken) return false;
        const item = items[i];
        if (typeof item === 'string') {
          const cont = await speakOne(item, myToken, { triggerEl });
          if (!cont) return false;
        } else if (item && item.pause) {
          const cont = await wait(item.pause, myToken);
          if (!cont) return false;
        } else if (item && item.text) {
          const itemOpts = triggerEl && !item.triggerEl ? { ...item, triggerEl } : item;
          const cont = await speakOne(item.text, myToken, itemOpts);
          if (!cont) return false;
        }
      }
    } finally {
      if (myToken === speechToken) {
        setAudioUIState('idle', null);
      }
    }

    return myToken === speechToken;
  }

  // ==================== FUNÇÃO CENTRAL DE FALA (ELEVENLABS + CACHE + FALLBACK) ====================
  function falarTexto(texto, opcoes) {
    const clean = String(texto || '').trim();
    if (!clean) return Promise.resolve(false);
    const opts = opcoes || {};
    return speakSequence([{ text: clean, ...opts }], { triggerEl: opts.triggerEl });
  }

  async function playStoryClip(clipPath, fallbackText, opts) {
    cancel();
    const myToken = speechToken;
    if (!speechEnabled) {
      setAudioUIState('idle', null);
      return true;
    }

    const triggerEl = opts && opts.triggerEl;
    if (clipPath) {
      lastAudioSource = 'story-mp3';
      try {
        const res = await playAudioUrl(clipPath, myToken, {
          ...(opts || {}),
          triggerEl,
          preserveNativeRate: Math.abs(rate - 0.88) < 0.02
        });
        if (!res.active) return false;
        if (res.ok) return true;
      } catch (_) {} finally {
        if (myToken === speechToken) {
          setAudioUIState('idle', null);
        }
      }
    }

    if (myToken !== speechToken) return false;
    if (fallbackText) {
      return falarTexto(fallbackText, opts);
    }
    return true;
  }

  function speak(text, opts) {
    return falarTexto(text, opts);
  }

  function letterName(letter) {
    const map = (global.LauraData && global.LauraData.LETTER_SPEECH) || {};
    const upper = String(letter || '').toUpperCase();
    return map[upper] || upper;
  }

  function buildSyllableFormula(syllable) {
    const letters = syllable.inputLetters || syllable.letters || [];
    const result = syllable.ttsSyllable || syllable.text.toLowerCase();
    if (letters.length === 1) {
      return `${syllable.vowelTts || letterName(letters[0])}!`;
    }
    if (letters.length === 2) {
      const first = letterName(letters[0]);
      const second = syllable.vowelTts || letterName(letters[1]);
      return `${first} com ${second} faz ${result}!`;
    }
    if (letters.length === 3) {
      return `${letterName(letters[0])}, ${letterName(letters[1])} e ${letterName(letters[2])} faz ${result}!`;
    }
    return `${letters.map(letterName).join(', ')} faz ${result}!`;
  }

  function buildSyllablePrompt(syllable) {
    const letters = syllable.inputLetters || syllable.letters || [];
    if (letters.length === 1) {
      return `Agora digite ${letterName(letters[0])}.`;
    }
    if (letters.length === 2) {
      return `Agora digite ${letterName(letters[0])}, e depois o ${letterName(letters[1])}.`;
    }
    if (letters.length === 3) {
      return `Agora digite ${letterName(letters[0])}, depois ${letterName(letters[1])}, e depois ${letterName(letters[2])}.`;
    }
    return `Agora digite ${letters.map(letterName).join(', ')}.`;
  }

  function speakSyllableResult(syllable, opts) {
    const letters = syllable.inputLetters || syllable.letters || [];
    const formula = buildSyllableFormula(syllable);
    const solo = syllable.ttsSyllable || syllable.text.toLowerCase();

    if (letters.length === 1) {
      return falarTexto(`Isso! Repita comigo: ${solo}.`, opts);
    }

    if (voiceMode === 'elevenlabs') {
      return speakSequence(
        [
          { text: formula },
          { pause: 750 },
          {
            text: `Repita comigo: ${solo}.`,
            previousText: `${ELEVENLABS_PTBR_ANCHOR} ${formula}`
          }
        ],
        { ...(opts || {}), preservePauses: true }
      );
    }
    return speakSequence(
      [
        { text: formula, pitch: 1.1 },
        { pause: 750 },
        { text: `Repita comigo: ${solo}.`, rate: Math.max(0.72, rate - 0.08), pitch: 1.12 }
      ],
      opts
    );
  }

  function speakLetterNext(letter) {
    return speak(`Isso! Agora digite ${letterName(letter)}.`);
  }

  function speakGentleHint(letter) {
    return speak(`Quase! Procure a letra ${letterName(letter)} que está brilhando.`);
  }

  function setVoiceMode(mode) {
    if (mode === 'elevenlabs' || mode === 'recorded' || mode === 'browser') {
      voiceMode = mode;
    } else {
      voiceMode = 'elevenlabs';
    }
  }

  function getVoiceMode() {
    return voiceMode;
  }

  function getCacheSize() {
    return cacheAudios.size;
  }

  function getElevenLabsPresetVoices() {
    return ELEVENLABS_PRESET_VOICES.slice();
  }

  function resetElevenLabsState() {
    elevenLabsDisabledForSession = false;
    elevenLabsDisabledReason = '';
    lastElevenLabsError = '';
  }

  function setElevenLabsVoiceId(voiceId) {
    const clean = String(voiceId || '').trim();
    if (clean) {
      currentElevenLabsVoiceId = clean;
      lastElevenLabsError = '';
      if (!/HTTP 401/.test(elevenLabsDisabledReason)) {
        elevenLabsDisabledForSession = false;
        elevenLabsDisabledReason = '';
      }
    }
  }

  function getElevenLabsVoiceId() {
    return currentElevenLabsVoiceId;
  }

  function setElevenLabsApiKey(apiKey) {
    const clean = String(apiKey || '').trim();
    currentElevenLabsApiKey = clean || ELEVENLABS_API_KEY;
    resetElevenLabsState();
  }

  function getElevenLabsApiKey() {
    return currentElevenLabsApiKey;
  }

  function getElevenLabsErrorReason() {
    return lastElevenLabsError || elevenLabsDisabledReason;
  }

  function getLastElevenLabsError() {
    return lastElevenLabsError;
  }

  function getLastAudioSource() {
    return lastAudioSource;
  }

  function isElevenLabsDisabled() {
    return elevenLabsDisabledForSession;
  }

  function setStateChangeListener(fn) {
    onStateChange = typeof fn === 'function' ? fn : null;
  }

  function setVoice(uri) {
    selectedVoiceURI = uri || '';
  }

  function setRate(value) {
    const n = Number(value);
    if (!Number.isNaN(n) && n >= 0.6 && n <= 1.2) {
      rate = n;
    }
  }

  function setEnabled(enabled) {
    speechEnabled = Boolean(enabled);
    if (!speechEnabled) cancel();
  }

  function setSfxEnabled(enabled) {
    sfxEnabled = Boolean(enabled);
  }

  attachUnlockListeners();

  // Exporta também globalmente como window.falarTexto para fácil uso
  global.falarTexto = falarTexto;

  global.LauraAudio = {
    ELEVENLABS_VOICE_ID,
    ELEVENLABS_MODEL_ID,
    cacheAudios,
    initVoices,
    getPortugueseVoices,
    setVoiceMode,
    getVoiceMode,
    getCacheSize,
    isElevenLabsDisabled,
    getElevenLabsPresetVoices,
    setElevenLabsVoiceId,
    getElevenLabsVoiceId,
    setElevenLabsApiKey,
    getElevenLabsApiKey,
    getElevenLabsErrorReason,
    getLastElevenLabsError,
    getLastAudioSource,
    resetElevenLabsState,
    isUsingServerProxy,
    fetchElevenLabsVoices,
    setStateChangeListener,
    setVoice,
    setRate,
    setEnabled,
    setSfxEnabled,
    cancel,
    falarTexto,
    playStoryClip,
    speak,
    speakSequence,
    letterName,
    buildSyllableFormula,
    buildSyllablePrompt,
    speakSyllableResult,
    speakLetterNext,
    speakGentleHint,
    playClick,
    playKeyCorrect,
    playKeyHint,
    playSyllableComplete,
    playWordCelebration,
    isSpeechSupported: hasSpeech
  };
})(window);
