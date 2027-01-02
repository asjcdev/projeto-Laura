(function (global) {
  'use strict';

  const LEGACY_STORAGE_KEY = 'mundo_silabas_laura_v1';
  const DEVICE_SETTINGS_KEY = 'mundo_silabas_device_settings_v2';
  const PROFILES_KEY = 'mundo_silabas_profiles_v2';
  const SESSION_USER_KEY = 'mundo_silabas_session_user';

  const DEFAULT_SETTINGS = {
    voiceMode: 'elevenlabs',
    elevenLabsDefaultApplied: true,
    elevenLabsVoiceId: 'FGY2WhTYpPnrIDTdsKH5',
    elevenLabsApiKey: '',
    childFullName: '',
    onboardingCompleted: false,
    childPhotoDataUrl: '',
    voiceURI: '',
    rate: 0.88,
    speechEnabled: true,
    micRepeatEnabled: true,
    showKeyHint: true,
    showGhostLetter: true,
    sfxEnabled: true
  };

  const DEVICE_SETTING_KEYS = [
    'voiceMode',
    'elevenLabsDefaultApplied',
    'elevenLabsVoiceId',
    'elevenLabsApiKey',
    'voiceURI',
    'rate',
    'speechEnabled',
    'micRepeatEnabled',
    'showKeyHint',
    'showGhostLetter',
    'sfxEnabled'
  ];

  const DEFAULT_PROGRESS = {
    completedWords: {},
    completedSyllables: {},
    completedStories: {},
    nameCompletedCount: 0,
    stars: 0
  };

  const state = {
    screen: 'home', // 'home' | 'words' | 'name' | 'syllables' | 'stories'
    ipHash: 'local',
    transitioning: false,
    runId: 0,
    lastHintAt: 0,
    settings: { ...DEFAULT_SETTINGS },
    progress: { ...DEFAULT_PROGRESS },
    wordMode: {
      levelIndex: 0, // 0 = Nível 1 (Vogais)
      groupIndex: 0, // 0 = 'A' (or 'BA')
      wordIndex: 0,
      syllableIndex: 0,
      letterIndex: 0,
      completed: false
    },
    nameMode: {
      variant: 'full', // 'full' | 'first'
      wordIndex: 0,
      syllableIndex: 0,
      letterIndex: 0,
      completed: false
    },
    syllableMode: {
      consonantIndex: 0,
      syllableIndex: 0,
      letterIndex: 0,
      completed: false
    },
    storyMode: {
      view: 'library', // 'library' | 'reader'
      storyIndex: 0,
      pageIndex: 0,
      playMode: 'word', // 'listen' | 'word' | 'sentence'
      syllableIndex: 0,
      letterIndex: 0,
      sentenceLetterIndex: 0,
      pageCompleted: false,
      playingAll: false
    }
  };

  const dom = {};

  function $(id) {
    return document.getElementById(id);
  }

  function cacheDom() {
    dom.topbar = $('topbar');
    dom.topbarTitle = $('topbar-title');
    dom.topbarStars = $('topbar-stars');
    dom.homeStars = $('home-stars');
    dom.badgeName = $('badge-name');
    dom.badgeWords = $('badge-words');
    dom.badgeSyllables = $('badge-syllables');
    dom.badgeStories = $('badge-stories');

    dom.screens = {
      home: $('screen-home'),
      words: $('screen-words'),
      name: $('screen-name'),
      syllables: $('screen-syllables'),
      stories: $('screen-stories')
    };

    // Words screen
    dom.btnOpenLevels = $('btn-open-levels');
    dom.currentLevelLabel = $('current-level-label');
    dom.wordGroupTabs = $('word-group-tabs');
    dom.wordProgress = $('word-progress');
    dom.wordIllustration = $('word-illustration');
    dom.wordPositionBadge = $('word-position-badge');
    dom.wordPromptBanner = $('word-prompt-banner');
    dom.wordSyllables = $('word-syllables');
    dom.wordCompleteBar = $('word-complete-bar');
    dom.wordKeyboard = $('word-keyboard');

    // Name screen
    dom.btnNameFull = $('btn-name-full');
    dom.btnNameFirst = $('btn-name-first');
    dom.nameAvatar = $('name-avatar');
    dom.nameSpeechBubble = $('name-speech-bubble');
    dom.nameSpeechText = $('name-speech-text');
    dom.namePromptBanner = $('name-prompt-banner');
    dom.nameWordsContainer = $('name-words-container');
    dom.nameDiploma = $('name-diploma');
    dom.diplomaName = $('diploma-name');
    dom.nameKeyboard = $('name-keyboard');

    // Syllables screen
    dom.consonantBar = $('consonant-bar');
    dom.familySyllablesRow = $('family-syllables-row');
    dom.syllablePromptBanner = $('syllable-prompt-banner');
    dom.eqLetter0 = $('eq-letter-0');
    dom.eqLetter1 = $('eq-letter-1');
    dom.eqResult = $('eq-result');
    dom.eqExampleEmoji = $('eq-example-emoji');
    dom.eqExampleWord = $('eq-example-word');
    dom.syllableCompleteBar = $('syllable-complete-bar');
    dom.syllableKeyboard = $('syllable-keyboard');

    // Stories screen
    dom.storiesLibrary = $('stories-library');
    dom.storiesGrid = $('stories-grid');
    dom.storyReader = $('story-reader');
    dom.btnStoriesBack = $('btn-stories-back');
    dom.btnStoryModeListen = $('btn-story-mode-listen');
    dom.btnStoryModeWord = $('btn-story-mode-word');
    dom.btnStoryModeSentence = $('btn-story-mode-sentence');
    dom.storyPagePill = $('story-page-pill');
    dom.storySceneVisual = $('story-scene-visual');
    dom.storyReaderTitle = $('story-reader-title');
    dom.storyNarrationText = $('story-narration-text');
    dom.storyPromptBanner = $('story-prompt-banner');
    dom.storyTypingArea = $('story-typing-area');
    dom.btnStoryPrev = $('btn-story-prev');
    dom.btnStoryListenPage = $('btn-story-listen-page');
    dom.btnStoryPlayAll = $('btn-story-play-all');
    dom.btnStoryNext = $('btn-story-next');
    dom.storyKeyboard = $('story-keyboard');

    // Modals
    dom.modalLevels = $('modal-levels');
    dom.levelsGrid = $('levels-grid');
    dom.modalGallery = $('modal-gallery');
    dom.galleryGrid = $('gallery-grid');
    dom.galleryTitle = $('gallery-title');
    dom.modalSettings = $('modal-settings');
    dom.selectVoice = $('select-voice');
    dom.voiceHint = $('voice-hint');
    dom.cacheStatusHint = $('cache-status-hint');
    dom.sectionElevenLabs = $('section-elevenlabs');
    dom.sectionOfflineVoice = $('section-offline-voice');
    dom.sectionBrowserVoice = $('section-browser-voice');
    dom.selectElVoice = $('select-el-voice');
    dom.elVoicesHint = $('el-voices-hint');
    dom.elKeyHint = $('el-key-hint');
    dom.inputElApiKey = $('input-el-api-key');
    dom.inputChildPhoto = $('input-child-photo');
    dom.homeTitle = $('home-title');
    dom.cardNameSub = $('card-name-sub');
    dom.diplomaTitle = $('diploma-title');
    dom.homeAvatar = $('home-avatar');
    dom.cardArtName = $('card-art-name');
    dom.settingsAvatarPreview = $('settings-avatar-preview');
    dom.inputChildName = $('input-child-name');
    dom.btnSaveChildName = $('btn-save-child-name');
    dom.nameSettingHint = $('name-setting-hint');
    dom.btnUsePrincess = $('btn-use-princess');
    dom.photoStatusHint = $('photo-status-hint');
    dom.modalOnboarding = $('modal-onboarding');
    dom.onboardingAvatar = $('onboarding-avatar');
    dom.formOnboarding = $('form-onboarding');
    dom.inputOnboardingName = $('input-onboarding-name');
    dom.btnSwitchUser = $('btn-switch-user');
    dom.toggleSpeech = $('toggle-speech');
    dom.toggleMicRepeat = $('toggle-mic-repeat');
    dom.btnTestMic = $('btn-test-mic');
    dom.micSettingHint = $('mic-setting-hint');
    dom.micListenCard = $('mic-listen-card');
    dom.micPromptLabel = $('mic-prompt-label');
    dom.micTargetChip = $('mic-target-chip');
    dom.micMeterBars = $('mic-meter-bars');
    dom.micListenStatus = $('mic-listen-status');
    dom.btnMicSkip = $('btn-mic-skip');
    dom.toggleKeyHint = $('toggle-key-hint');
    dom.toggleGhost = $('toggle-ghost');
    dom.toggleSfx = $('toggle-sfx');
    dom.confettiLayer = $('confetti-layer');
  }

  function cloneDefaultProgress() {
    return {
      completedWords: {},
      completedSyllables: {},
      completedStories: {},
      nameCompletedCount: 0,
      stars: 0
    };
  }

  function normalizeProfileName(raw) {
    const formatted = global.LauraData.formatDisplayName(raw);
    const base = formatted ? formatted.fullName : String(raw || '');
    return base
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getProfileKey(fullName) {
    return `${state.ipHash || 'local'}::${normalizeProfileName(fullName)}`;
  }

  function loadAllProfiles() {
    try {
      const raw = window.localStorage.getItem(PROFILES_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveAllProfiles(profiles) {
    try {
      window.localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    } catch (_) {}
  }

  function saveDeviceSettings() {
    try {
      const deviceOnly = {};
      DEVICE_SETTING_KEYS.forEach((key) => {
        deviceOnly[key] = state.settings[key];
      });
      window.localStorage.setItem(DEVICE_SETTINGS_KEY, JSON.stringify(deviceOnly));
    } catch (_) {}
  }

  function saveActiveProfile() {
    const activeName = state.settings.childFullName;
    if (!activeName) return;
    const normalized = normalizeProfileName(activeName);
    if (!normalized) return;
    const profiles = loadAllProfiles();
    profiles[getProfileKey(activeName)] = {
      fullName: activeName,
      progress: {
        completedWords: { ...(state.progress.completedWords || {}) },
        completedSyllables: { ...(state.progress.completedSyllables || {}) },
        completedStories: { ...(state.progress.completedStories || {}) },
        nameCompletedCount: Number(state.progress.nameCompletedCount) || 0,
        stars: Number(state.progress.stars) || 0
      },
      childPhotoDataUrl: state.settings.childPhotoDataUrl || '',
      updatedAt: Date.now()
    };
    saveAllProfiles(profiles);
  }

  async function resolveClientIpHash() {
    const proto = window.location && window.location.protocol;
    if (proto !== 'http:' && proto !== 'https:') {
      state.ipHash = 'local';
      return state.ipHash;
    }
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 1500) : null;
    try {
      const res = await fetch('/api/whoami', {
        method: 'GET',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.ipHash === 'string' && data.ipHash.trim()) {
          state.ipHash = data.ipHash.trim();
          return state.ipHash;
        }
      }
    } catch (_) {
      // Sem endpoint /api/whoami (ex.: servidor estático simples) -> usa 'local'
    } finally {
      if (timer) clearTimeout(timer);
    }
    state.ipHash = 'local';
    return state.ipHash;
  }

  function getSessionUserName() {
    try {
      return window.sessionStorage.getItem(SESSION_USER_KEY) || '';
    } catch (_) {
      return '';
    }
  }

  function setSessionUserName(name) {
    try {
      if (name) {
        window.sessionStorage.setItem(SESSION_USER_KEY, name);
      } else {
        window.sessionStorage.removeItem(SESSION_USER_KEY);
      }
    } catch (_) {}
  }

  function loadStorage() {
    // Sessão sempre começa limpa até que o usuário entre na sessão atual
    state.settings = { ...DEFAULT_SETTINGS };
    state.progress = cloneDefaultProgress();

    try {
      const rawDevice = window.localStorage.getItem(DEVICE_SETTINGS_KEY);
      if (rawDevice) {
        const parsed = JSON.parse(rawDevice);
        if (parsed && typeof parsed === 'object') {
          DEVICE_SETTING_KEYS.forEach((key) => {
            if (typeof parsed[key] !== 'undefined') {
              state.settings[key] = parsed[key];
            }
          });
          if (!parsed.elevenLabsDefaultApplied) {
            state.settings.voiceMode = 'elevenlabs';
            state.settings.elevenLabsDefaultApplied = true;
            saveDeviceSettings();
          }
        }
        return;
      }

      // Migração de configurações do dispositivo apenas (NUNCA faz auto-login como Laura)
      const rawLegacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!rawLegacy) return;
      const legacy = JSON.parse(rawLegacy);
      if (legacy && legacy.settings) {
        DEVICE_SETTING_KEYS.forEach((key) => {
          if (typeof legacy.settings[key] !== 'undefined') {
            state.settings[key] = legacy.settings[key];
          }
        });
        state.settings.voiceMode = 'elevenlabs';
        state.settings.elevenLabsDefaultApplied = true;
        saveDeviceSettings();
      }
    } catch (_) {}
  }

  function saveStorage() {
    saveDeviceSettings();
    saveActiveProfile();
  }

  function loginAsUser(rawName, opts = {}) {
    const parsed = global.LauraData.formatDisplayName(rawName);
    if (!parsed) return null;

    const profiles = loadAllProfiles();
    const key = getProfileKey(parsed.fullName);
    const existing = profiles[key];
    const isReturning = Boolean(existing);

    const activeName = isReturning && existing.fullName ? existing.fullName : parsed.fullName;
    const savedProgress = isReturning && existing.progress ? existing.progress : null;

    state.settings.childFullName = activeName;
    state.settings.onboardingCompleted = true;
    state.settings.childPhotoDataUrl = isReturning ? existing.childPhotoDataUrl || '' : '';
    state.progress = savedProgress
      ? {
          completedWords: { ...(savedProgress.completedWords || {}) },
          completedSyllables: { ...(savedProgress.completedSyllables || {}) },
          completedStories: { ...(savedProgress.completedStories || {}) },
          nameCompletedCount: Number(savedProgress.nameCompletedCount) || 0,
          stars: Number(savedProgress.stars) || 0
        }
      : cloneDefaultProgress();

    setSessionUserName(activeName);
    saveActiveProfile();
    applyChildProfileUI();
    updateStarsAndBadges();
    dom.modalOnboarding.classList.add('hidden');

    if (state.screen === 'name') {
      startNameMode(state.nameMode.variant, false);
    } else if (state.screen !== 'home') {
      refreshCurrentScreenVisuals();
    }

    const profile = getChildProfile();
    if (opts.speakGreeting) {
      global.LauraAudio.playSyllableComplete();
      const greeting = isReturning
        ? `Olá, ${profile.firstName}! Que bom te ver de novo!`
        : `Olá, ${profile.firstName}! Vamos brincar com sílabas e formar palavras?`;
      global.LauraAudio.falarTexto(greeting);
    }

    return { ok: true, isReturning, profile };
  }

  function logoutToOnboarding() {
    abortMicListening();
    global.LauraAudio.playClick();
    global.LauraAudio.cancel();
    state.runId += 1;
    state.transitioning = false;
    closeAllModals();

    setSessionUserName('');
    state.settings.childFullName = '';
    state.settings.onboardingCompleted = false;
    state.settings.childPhotoDataUrl = '';
    state.progress = cloneDefaultProgress();

    showScreen('home');
    applyChildProfileUI();
    updateStarsAndBadges();

    if (dom.inputOnboardingName) dom.inputOnboardingName.value = '';
    dom.modalOnboarding.classList.remove('hidden');
    setTimeout(() => {
      if (dom.inputOnboardingName) dom.inputOnboardingName.focus();
    }, 120);
  }

  function applySettingsToAudio() {
    const Audio = global.LauraAudio;
    Audio.setVoiceMode(state.settings.voiceMode);
    if (state.settings.elevenLabsVoiceId) {
      Audio.setElevenLabsVoiceId(state.settings.elevenLabsVoiceId);
    }
    if (state.settings.elevenLabsApiKey) {
      Audio.setElevenLabsApiKey(state.settings.elevenLabsApiKey);
    }
    Audio.setVoice(state.settings.voiceURI);
    Audio.setRate(state.settings.rate);
    Audio.setEnabled(state.settings.speechEnabled);
    Audio.setSfxEnabled(state.settings.sfxEnabled);
  }

  function getCompletedWordCount(words) {
    return words.reduce((acc, w) => acc + (state.progress.completedWords[w.id] ? 1 : 0), 0);
  }

  function updateStarsAndBadges() {
    const wordsDone = getCompletedWordCount(global.LauraData.WORDS);
    const totalWords = global.LauraData.WORDS.length;
    const sylDone = Object.keys(state.progress.completedSyllables).length;
    const totalSyl = global.LauraData.SYLLABLE_FAMILIES.reduce((acc, f) => acc + f.syllables.length, 0);
    const storiesList = (global.LauraStories && global.LauraStories.STORIES) || [];
    const storiesDone = storiesList.reduce(
      (acc, st) => acc + (state.progress.completedStories && state.progress.completedStories[st.id] ? 1 : 0),
      0
    );

    dom.homeStars.textContent = String(state.progress.stars);
    dom.topbarStars.textContent = String(state.progress.stars);
    dom.badgeWords.textContent = `${wordsDone} / ${totalWords} palavras`;
    dom.badgeSyllables.textContent = `${sylDone} / ${totalSyl} sílabas`;
    if (dom.badgeStories) {
      dom.badgeStories.textContent = `${storiesDone} / ${storiesList.length} histórias`;
    }
    dom.badgeName.textContent =
      state.progress.nameCompletedCount > 0
        ? `Escrito ${state.progress.nameCompletedCount}x ⭐`
        : 'Escrever agora!';
  }

  function burstConfetti(count = 42) {
    const colors = ['#FF6B8B', '#FFD166', '#2EC4B6', '#7B61FF', '#4CC9F0', '#52B788', '#FF9F1C'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const left = Math.random() * 100;
      const delay = Math.random() * 0.45;
      const duration = 2.0 + Math.random() * 1.4;
      const color = colors[i % colors.length];
      piece.style.left = `${left}%`;
      piece.style.background = color;
      piece.style.animationDelay = `${delay}s`;
      piece.style.animationDuration = `${duration}s`;
      piece.style.transform = `rotate(${Math.floor(Math.random() * 360)}deg)`;
      frag.appendChild(piece);
    }
    dom.confettiLayer.innerHTML = '';
    dom.confettiLayer.appendChild(frag);
    setTimeout(() => {
      dom.confettiLayer.innerHTML = '';
    }, 3800);
  }

  function getSyllableInputLetters(syllable) {
    return syllable.inputLetters || syllable.letters || [];
  }

  function clearPromptAndShow(el, html, isCelebrate) {
    el.innerHTML = html;
    el.classList.toggle('is-celebrate', Boolean(isCelebrate));
  }

  function renderPromptForSyllable(bannerEl, syllable, activeIdx, prefixText) {
    const displayLetters = syllable.letters || [];
    const parts = [];
    if (prefixText) {
      parts.push(`<span>${prefixText}</span>`);
    } else if (activeIdx === 0) {
      parts.push('<span>Agora digite</span>');
    } else {
      parts.push('<span>Muito bem! Agora digite</span>');
    }

    if (activeIdx === 0) {
      displayLetters.forEach((ch, idx) => {
        if (idx > 0) {
          parts.push(`<span>${idx === displayLetters.length - 1 ? 'e depois o' : 'depois'}</span>`);
        }
        parts.push(`<span class="prompt-key-chip ${idx === 0 ? 'chip-active' : ''}">${ch}</span>`);
      });
      clearPromptAndShow(bannerEl, parts.join(' '), false);
    } else {
      const ch = displayLetters[activeIdx];
      parts.push(`<span class="prompt-key-chip chip-active">${ch}</span>`);
      clearPromptAndShow(bannerEl, parts.join(' '), false);
    }
  }

  function renderPromptFormula(bannerEl, syllable) {
    const displayLetters = syllable.letters || [];
    const chips = displayLetters
      .map((ch) => `<span class="prompt-key-chip chip-done">${ch}</span>`)
      .join(' <span>+</span> ');
    clearPromptAndShow(
      bannerEl,
      `${chips} <span>=</span> <span class="prompt-key-chip chip-done">${syllable.text}</span> <span>✨ · Repita comigo:</span> <span class="prompt-key-chip chip-done">${syllable.text}</span>`,
      true
    );
  }

  function waitWhileSameRun(ms, myRun) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(state.runId === myRun), ms);
    });
  }

  // ==================== HYBRID MICROPHONE UI ====================
  const MIC_BAR_WEIGHTS = [0.42, 0.68, 0.9, 1.0, 0.88, 0.66, 0.4];

  function updateMicMeter(level) {
    if (!dom.micMeterBars) return;
    const norm = Math.min(1, Math.max(0, Number(level) || 0));
    const bars = dom.micMeterBars.querySelectorAll('.mic-bar');
    bars.forEach((bar, idx) => {
      const weight = MIC_BAR_WEIGHTS[idx] || 0.5;
      const heightPx = Math.round(6 + norm * 16 * weight);
      bar.style.height = `${heightPx}px`;
    });
  }

  function showMicCard(labelText, targetText, statusText) {
    if (!dom.micListenCard) return;
    dom.micListenCard.classList.remove('hidden', 'is-matched');
    if (dom.micPromptLabel) dom.micPromptLabel.textContent = labelText;
    if (dom.micTargetChip) dom.micTargetChip.textContent = targetText;
    if (dom.micListenStatus) dom.micListenStatus.textContent = statusText || 'Ouvindo você...';
    if (dom.btnMicSkip) dom.btnMicSkip.classList.remove('hidden');
    updateMicMeter(0);
  }

  function hideMicCard() {
    if (!dom.micListenCard) return;
    dom.micListenCard.classList.add('hidden');
    dom.micListenCard.classList.remove('is-matched');
    updateMicMeter(0);
  }

  function abortMicListening() {
    if (global.LauraMic) {
      global.LauraMic.cancel();
    }
    hideMicCard();
  }

  async function promptMicRepeatSyllable(syl, myRun) {
    if (!state.settings.micRepeatEnabled || !global.LauraMic) {
      return waitWhileSameRun(900, myRun);
    }
    if (state.runId !== myRun) return false;

    const label = syl.text;
    const spoken = syl.ttsSyllable || syl.text.toLowerCase();
    showMicCard('Fale bem alto:', label, 'Ouvindo você...');

    const res = await global.LauraMic.listenForVoiceActivity({
      targetLabel: label,
      reminderMs: 5500,
      maxReminders: 2,
      onLevel: updateMicMeter,
      onStatus: (txt) => {
        if (state.runId === myRun && dom.micListenStatus) {
          dom.micListenStatus.textContent = txt;
        }
      },
      onReminder: async () => {
        if (state.runId !== myRun) return;
        const firstName = getChildProfile().firstName;
        if (dom.micListenStatus) {
          dom.micListenStatus.textContent = `Fala comigo bem alto: ${label}!`;
        }
        await global.LauraAudio.falarTexto(`${firstName}, fala bem alto comigo: ${spoken}.`);
      }
    });

    if (state.runId !== myRun) {
      hideMicCard();
      return false;
    }

    if (res.status === 'unavailable') {
      if (dom.micListenStatus) {
        dom.micListenStatus.textContent = 'Microfone indisponível — continuando!';
      }
      if (dom.btnMicSkip) dom.btnMicSkip.classList.add('hidden');
      const ok = await waitWhileSameRun(700, myRun);
      hideMicCard();
      return ok;
    }

    if (res.status === 'matched') {
      global.LauraAudio.playKeyCorrect();
      if (dom.micListenCard) dom.micListenCard.classList.add('is-matched');
      if (dom.micListenStatus) dom.micListenStatus.textContent = 'Isso! Muito bem! ⭐';
      if (dom.btnMicSkip) dom.btnMicSkip.classList.add('hidden');
      updateMicMeter(0.85);
      const ok = await waitWhileSameRun(650, myRun);
      hideMicCard();
      return ok;
    }

    hideMicCard();
    return res.status === 'skipped';
  }

  async function promptMicRepeatWord(wordObj, myRun) {
    if (!state.settings.micRepeatEnabled || !global.LauraMic) return true;
    if (state.runId !== myRun) return false;

    await global.LauraAudio.falarTexto(`Agora fale a palavra: ${wordObj.ttsWord}.`);
    if (state.runId !== myRun || state.screen !== 'words') return false;

    showMicCard('Fale a palavra:', wordObj.word, 'Ouvindo você...');

    const res = await global.LauraMic.listenForWord({
      targetWord: wordObj.word,
      targetTtsWord: wordObj.ttsWord,
      reminderMs: 6000,
      onLevel: updateMicMeter,
      onStatus: (txt) => {
        if (state.runId === myRun && dom.micListenStatus) {
          dom.micListenStatus.textContent = txt;
        }
      },
      onTryAgain: async () => {
        if (state.runId !== myRun) return;
        if (dom.micListenStatus) {
          dom.micListenStatus.textContent = `Quase! Fale bem alto: ${wordObj.word}!`;
        }
        await global.LauraAudio.falarTexto(`Quase! Fale bem alto: ${wordObj.ttsWord}.`);
      },
      onReminder: async () => {
        if (state.runId !== myRun) return;
        const firstName = getChildProfile().firstName;
        if (dom.micListenStatus) {
          dom.micListenStatus.textContent = `Fala comigo a palavra: ${wordObj.word}!`;
        }
        await global.LauraAudio.falarTexto(
          `${firstName}, fala comigo a palavra: ${wordObj.ttsWord}.`
        );
      }
    });

    if (state.runId !== myRun) {
      hideMicCard();
      return false;
    }

    if (res.status === 'unavailable') {
      if (dom.micListenStatus) {
        dom.micListenStatus.textContent = 'Microfone indisponível — continuando!';
      }
      if (dom.btnMicSkip) dom.btnMicSkip.classList.add('hidden');
      const ok = await waitWhileSameRun(700, myRun);
      hideMicCard();
      return ok;
    }

    if (res.status === 'matched') {
      global.LauraAudio.playSyllableComplete();
      if (dom.micListenCard) dom.micListenCard.classList.add('is-matched');
      if (dom.micListenStatus) {
        dom.micListenStatus.textContent = `Isso! Você falou ${wordObj.word}! ⭐`;
      }
      if (dom.btnMicSkip) dom.btnMicSkip.classList.add('hidden');
      burstConfetti(24);
      updateMicMeter(0.95);
      const ok = await waitWhileSameRun(850, myRun);
      hideMicCard();
      return ok;
    }

    hideMicCard();
    return res.status === 'skipped';
  }

  // ==================== VISUAL KEYBOARD ====================
  function buildKeyboard(container) {
    container.innerHTML = '';
    global.LauraData.KEYBOARD_ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb-row';
      row.forEach((letter) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kb-key';
        btn.dataset.key = letter;
        btn.textContent = letter;
        btn.setAttribute('aria-label', `Letra ${letter}`);
        btn.addEventListener('click', () => handleLetterInput(letter));
        rowEl.appendChild(btn);
      });
      container.appendChild(rowEl);
    });
  }

  function getActiveKeyboard() {
    if (state.screen === 'words') return dom.wordKeyboard;
    if (state.screen === 'name') return dom.nameKeyboard;
    if (state.screen === 'syllables') return dom.syllableKeyboard;
    if (state.screen === 'stories') return dom.storyKeyboard;
    return null;
  }

  function highlightTargetKey(letter) {
    const kb = getActiveKeyboard();
    if (!kb) return;
    const keys = kb.querySelectorAll('.kb-key');
    keys.forEach((btn) => {
      const isTarget = state.settings.showKeyHint && letter && btn.dataset.key === letter;
      btn.classList.toggle('is-target', Boolean(isTarget));
    });
  }

  function flashKey(letter, className, duration = 320) {
    const kb = getActiveKeyboard();
    if (!kb || !letter) return;
    const btn = kb.querySelector(`.kb-key[data-key="${letter}"]`);
    if (!btn) return;
    btn.classList.remove('is-correct', 'is-wrong');
    void btn.offsetWidth;
    btn.classList.add(className);
    setTimeout(() => btn.classList.remove(className), duration);
  }

  // ==================== NAVIGATION ====================
  function showScreen(name) {
    state.runId += 1;
    state.transitioning = false;
    state.storyMode.playingAll = false;
    abortMicListening();
    global.LauraAudio.cancel();
    closeAllModals();

    state.screen = name;
    Object.keys(dom.screens).forEach((k) => {
      dom.screens[k].classList.toggle('hidden', k !== name);
    });

    const isHome = name === 'home';
    dom.topbar.classList.toggle('hidden', isHome);
    if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);

    if (name === 'words') {
      dom.topbarTitle.textContent = 'Formar Palavras';
      renderCurrentWord(true);
    } else if (name === 'name') {
      dom.topbarTitle.textContent = 'Meu Nome';
      startNameMode(state.nameMode.variant, true);
    } else if (name === 'syllables') {
      dom.topbarTitle.textContent = 'Aprender Sílabas';
      renderSyllableScreen(true);
    } else if (name === 'stories') {
      dom.topbarTitle.textContent = 'Histórias Infantis';
      showStoriesLibrary();
    } else {
      updateStarsAndBadges();
    }
  }

  // ==================== SCREEN 2: FORMAR PALAVRAS (22 NÍVEIS) ====================
  function getCurrentLevel() {
    const levels = global.LauraData.LEVELS;
    return levels[state.wordMode.levelIndex % levels.length];
  }

  function getCurrentGroup() {
    const lvl = getCurrentLevel();
    return lvl.groups[state.wordMode.groupIndex % lvl.groups.length];
  }

  function getCurrentWordObj() {
    const grp = getCurrentGroup();
    return grp.words[state.wordMode.wordIndex % grp.words.length];
  }

  function resetWordProgressState() {
    state.wordMode.syllableIndex = 0;
    state.wordMode.letterIndex = 0;
    state.wordMode.completed = false;
    state.transitioning = false;
  }

  function renderWordsToolbar() {
    const lvl = getCurrentLevel();
    const grp = getCurrentGroup();

    dom.currentLevelLabel.textContent = `Nível ${lvl.level} · ${lvl.title}`;
    dom.wordProgress.textContent = `${state.wordMode.wordIndex + 1} / ${grp.words.length}`;

    dom.wordGroupTabs.innerHTML = '';
    lvl.groups.forEach((g, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seg-btn group-tab-btn';
      const doneCount = getCompletedWordCount(g.words);
      const allDone = doneCount === g.words.length;
      if (idx === state.wordMode.groupIndex) btn.classList.add('active');
      if (allDone) btn.classList.add('group-done');
      btn.textContent = allDone ? `${g.label} ★` : g.label;
      btn.addEventListener('click', () => {
        abortMicListening();
        global.LauraAudio.playClick();
        state.wordMode.groupIndex = idx;
        state.wordMode.wordIndex = 0;
        renderCurrentWord(true);
      });
      dom.wordGroupTabs.appendChild(btn);
    });
  }

  function renderPositionBadge(wordObj) {
    const badge = dom.wordPositionBadge;
    if (wordObj.isVowelLevel) {
      badge.className = 'position-badge pos-vogal';
      badge.textContent = `⭐ Começa com a vogal ${wordObj.groupLabel}`;
      return;
    }
    if (wordObj.position === 'inicio') {
      badge.className = 'position-badge pos-inicio';
      badge.textContent = `📍 Sílaba ${wordObj.groupLabel} · no INÍCIO`;
    } else if (wordObj.position === 'meio') {
      badge.className = 'position-badge pos-meio';
      badge.textContent = `📍 Sílaba ${wordObj.groupLabel} · no MEIO`;
    } else {
      badge.className = 'position-badge pos-fim';
      badge.textContent = `📍 Sílaba ${wordObj.groupLabel} · no FIM`;
    }
  }

  function renderCurrentWord(shouldSpeak) {
    resetWordProgressState();
    const wordObj = getCurrentWordObj();

    renderWordsToolbar();
    renderPositionBadge(wordObj);

    dom.wordIllustration.classList.remove('celebrate-bounce');
    dom.wordIllustration.innerHTML = global.LauraIllustrations.getWordVisual(wordObj);
    dom.wordIllustration.setAttribute('aria-label', wordObj.word);
    dom.wordCompleteBar.classList.add('hidden');

    renderWordSyllables();
    const syl = wordObj.syllables[0];
    renderPromptForSyllable(dom.wordPromptBanner, syl, 0);
    highlightTargetKey(getSyllableInputLetters(syl)[0]);

    if (shouldSpeak) {
      speakCurrentWordPrompt(true);
    }
  }

  function renderWordSyllables() {
    const wordObj = getCurrentWordObj();
    const totalLetters = wordObj.word.length;
    dom.wordSyllables.innerHTML = '';
    dom.wordSyllables.classList.toggle('is-long', totalLetters >= 8 || wordObj.syllables.length >= 4);

    wordObj.syllables.forEach((syl, sIdx) => {
      const group = document.createElement('div');
      group.className = 'syllable-group is-clickable';
      group.dataset.sylIndex = String(sIdx);
      group.title = `Clique para ouvir a sílaba ${syl.text}`;
      group.addEventListener('click', () => {
        global.LauraAudio.playClick();
        const phrase =
          syl.letters.length === 1
            ? `${syl.ttsSyllable}!`
            : global.LauraAudio.buildSyllableFormula(syl);
        global.LauraAudio.falarTexto(phrase, { triggerEl: group });
      });

      const isDone = state.wordMode.completed || sIdx < state.wordMode.syllableIndex;
      const isActive = !state.wordMode.completed && sIdx === state.wordMode.syllableIndex;
      const isTargetSyl = !wordObj.isVowelLevel && sIdx === wordObj.targetSylIdx;

      if (isDone) group.classList.add('complete');
      if (isActive) group.classList.add('active');
      if (isTargetSyl) {
        group.classList.add('is-target-syl');
        const dot = document.createElement('span');
        dot.className = 'syllable-target-dot';
        dot.textContent = '🎯';
        group.appendChild(dot);
      }

      const lettersRow = document.createElement('div');
      lettersRow.className = 'syllable-letters';

      syl.letters.forEach((ch, lIdx) => {
        const slot = document.createElement('div');
        slot.className = 'letter-slot';
        slot.dataset.syl = String(sIdx);
        slot.dataset.let = String(lIdx);
        slot.textContent = ch;

        const isFilled = isDone || (isActive && lIdx < state.wordMode.letterIndex);
        const isCurrent = isActive && lIdx === state.wordMode.letterIndex;
        if (isFilled) {
          slot.classList.add('filled');
        } else if (isCurrent) {
          slot.classList.add('active');
          if (!state.settings.showGhostLetter) slot.classList.add('ghost-hidden');
        } else if (!state.settings.showGhostLetter) {
          slot.classList.add('ghost-hidden');
        }
        lettersRow.appendChild(slot);
      });

      const label = document.createElement('div');
      label.className = 'syllable-label';
      label.textContent = isDone ? syl.text : '•'.repeat(syl.letters.length);

      group.appendChild(lettersRow);
      group.appendChild(label);
      dom.wordSyllables.appendChild(group);
    });
  }

  function getPositionCueSpeech(wordObj) {
    if (wordObj.isVowelLevel) {
      const vMap = { A: 'á', E: 'é', I: 'i', O: 'ó', U: 'u' };
      return `Começa com a vogal ${vMap[wordObj.groupId] || wordObj.groupId}!`;
    }
    if (wordObj.position === 'inicio') return 'A sílaba está no início!';
    if (wordObj.position === 'meio') return 'A sílaba está no meio!';
    return 'A sílaba está no fim!';
  }

  function speakCurrentWordPrompt(withWordIntro, triggerEl) {
    const Audio = global.LauraAudio;
    const wordObj = getCurrentWordObj();
    if (state.wordMode.completed) {
      speakWordFinalCelebration(wordObj, triggerEl);
      return;
    }
    const syl = wordObj.syllables[state.wordMode.syllableIndex];
    const inputLetters = getSyllableInputLetters(syl);
    const items = [];
    if (withWordIntro && state.wordMode.syllableIndex === 0 && state.wordMode.letterIndex === 0) {
      items.push({ text: 'Vamos escrever' });
      items.push({ pause: 60 });
      items.push({ text: `${wordObj.ttsWord}!` });
      items.push({ pause: 220 });
      items.push({ text: getPositionCueSpeech(wordObj) });
      items.push({ pause: 220 });
    }
    items.push({ text: Audio.buildSyllableFormula(syl) });
    items.push({ pause: 220 });
    if (state.wordMode.letterIndex === 0) {
      items.push({ text: Audio.buildSyllablePrompt(syl) });
    } else {
      const nextCh = inputLetters[state.wordMode.letterIndex];
      items.push({ text: `Agora digite ${Audio.letterName(nextCh)}.` });
    }
    Audio.speakSequence(items, { triggerEl });
  }

  async function speakWordFinalCelebration(wordObj, triggerEl) {
    const Audio = global.LauraAudio;
    const myRun = state.runId;
    const groups = dom.wordSyllables.querySelectorAll('.syllable-group');

    groups.forEach((g, idx) => {
      setTimeout(() => {
        if (state.runId !== myRun) return;
        g.classList.add('pulse-highlight');
        setTimeout(() => g.classList.remove('pulse-highlight'), 420);
      }, idx * 420);
    });

    if (Audio.getVoiceMode() === 'elevenlabs') {
      await Audio.falarTexto(
        `Muito bem! Você formou a palavra ${wordObj.ttsWord}! Parabéns, ${getChildProfile().firstName}!`,
        { triggerEl }
      );
      return;
    }

    const firstName = getChildProfile().firstName;
    const items = [];
    for (let i = 0; i < wordObj.syllables.length; i++) {
      items.push({ text: `${wordObj.syllables[i].ttsSyllable}!` });
      items.push({ pause: 180 });
    }
    items.push({ text: `${wordObj.ttsWord}!` });
    items.push({ pause: 180 });
    items.push({
      text:
        firstName.toLowerCase() === 'laura'
          ? 'Parabéns, Laura!'
          : `Parabéns, ${firstName}!`
    });

    await Audio.speakSequence(items, { triggerEl });
  }

  async function handleWordLetterInput(letter) {
    const wm = state.wordMode;
    if (wm.completed) return;
    const wordObj = getCurrentWordObj();
    const syl = wordObj.syllables[wm.syllableIndex];
    const inputLetters = getSyllableInputLetters(syl);
    const expected = inputLetters[wm.letterIndex];

    if (letter !== expected) {
      onWrongLetter(letter, expected);
      return;
    }

    global.LauraAudio.cancel();
    global.LauraAudio.playKeyCorrect();
    flashKey(letter, 'is-correct', 260);

    wm.letterIndex += 1;

    if (wm.letterIndex < inputLetters.length) {
      renderWordSyllables();
      renderPromptForSyllable(dom.wordPromptBanner, syl, wm.letterIndex);
      highlightTargetKey(inputLetters[wm.letterIndex]);
      global.LauraAudio.speakLetterNext(inputLetters[wm.letterIndex]);
      return;
    }

    // Completed this syllable!
    state.transitioning = true;
    const myRun = state.runId;
    const isLastSyllable = wm.syllableIndex === wordObj.syllables.length - 1;
    wm.syllableIndex += 1;
    wm.letterIndex = 0;

    renderWordSyllables();
    renderPromptFormula(dom.wordPromptBanner, syl);
    highlightTargetKey(null);
    global.LauraAudio.playSyllableComplete();

    const completedGroup = dom.wordSyllables.querySelector(
      `.syllable-group[data-syl-index="${wm.syllableIndex - 1}"]`
    );
    if (completedGroup) completedGroup.classList.add('pulse-highlight');

    const ok = await global.LauraAudio.speakSyllableResult(syl);
    if (completedGroup) completedGroup.classList.remove('pulse-highlight');
    if (state.runId !== myRun || state.screen !== 'words') return;

    if (!isLastSyllable) {
      const stillActive = await promptMicRepeatSyllable(syl, myRun);
      if (!stillActive || state.screen !== 'words') return;
      const nextSyl = wordObj.syllables[wm.syllableIndex];
      const nextInput = getSyllableInputLetters(nextSyl);
      state.transitioning = false;
      renderWordSyllables();
      renderPromptForSyllable(dom.wordPromptBanner, nextSyl, 0);
      highlightTargetKey(nextInput[0]);
      if (ok !== false) {
        global.LauraAudio.speakSequence([
          { text: `Agora a sílaba ${nextSyl.ttsSyllable}!` },
          { pause: 200 },
          { text: global.LauraAudio.buildSyllableFormula(nextSyl) },
          { pause: 220 },
          { text: global.LauraAudio.buildSyllablePrompt(nextSyl) }
        ]);
      }
      return;
    }

    // Completed the whole word!
    wm.completed = true;
    state.transitioning = false;
    if (!state.progress.completedWords[wordObj.id]) {
      state.progress.completedWords[wordObj.id] = true;
      state.progress.stars += 1;
      saveStorage();
      updateStarsAndBadges();
      renderWordsToolbar();
    }

    dom.wordIllustration.classList.add('celebrate-bounce');
    clearPromptAndShow(
      dom.wordPromptBanner,
      `<span>🎉 Parabéns, ${getChildProfile().firstName}! Você escreveu</span> <span class="prompt-key-chip chip-done">${wordObj.word}</span> <span>🎉</span>`,
      true
    );
    dom.wordCompleteBar.classList.remove('hidden');
    global.LauraAudio.playWordCelebration();
    burstConfetti(48);

    const btnWordNext = $('btn-word-next');
    if (btnWordNext && state.settings.micRepeatEnabled) btnWordNext.disabled = true;
    try {
      await speakWordFinalCelebration(wordObj);
      if (state.runId !== myRun || state.screen !== 'words') return;
      await promptMicRepeatWord(wordObj, myRun);
    } finally {
      if (btnWordNext) btnWordNext.disabled = false;
    }
  }

  function goToNextWord() {
    abortMicListening();
    global.LauraAudio.playClick();
    const levels = global.LauraData.LEVELS;
    const lvl = getCurrentLevel();
    const grp = getCurrentGroup();

    if (state.wordMode.wordIndex < grp.words.length - 1) {
      state.wordMode.wordIndex += 1;
    } else if (state.wordMode.groupIndex < lvl.groups.length - 1) {
      state.wordMode.groupIndex += 1;
      state.wordMode.wordIndex = 0;
    } else {
      state.wordMode.levelIndex = (state.wordMode.levelIndex + 1) % levels.length;
      state.wordMode.groupIndex = 0;
      state.wordMode.wordIndex = 0;
    }
    renderCurrentWord(true);
  }

  // ==================== SCREEN 3: MEU NOME (DINÂMICO) ====================
  function getChildProfile() {
    return global.LauraData.buildNameModes(
      state.settings.childFullName || global.LauraData.DEFAULT_CHILD_NAME
    );
  }

  function applyChildProfileUI() {
    const hasUser = Boolean(state.settings.childFullName);
    if (!hasUser) {
      document.title = 'Mundo das Sílabas';
      if (dom.homeTitle) dom.homeTitle.textContent = 'Olá!';
      if (dom.cardNameSub) dom.cardNameSub.textContent = 'Escreva seu nome!';
      if (dom.btnNameFull) dom.btnNameFull.textContent = 'Nome Completo';
      if (dom.btnNameFirst) {
        dom.btnNameFirst.textContent = 'Primeiro Nome';
        dom.btnNameFirst.classList.add('hidden');
      }
      if (dom.diplomaTitle) {
        dom.diplomaTitle.textContent = '⭐ Parabéns! Eu escrevi meu nome: ⭐';
      }
      if (dom.inputChildName) {
        dom.inputChildName.value = '';
      }
      renderChildAvatars();
      return;
    }

    const profile = getChildProfile();
    document.title = `Mundo das Sílabas — ${profile.firstName}`;
    if (dom.homeTitle) dom.homeTitle.textContent = `Olá, ${profile.firstName}!`;
    if (dom.cardNameSub) dom.cardNameSub.textContent = profile.fullName;
    if (dom.btnNameFull) dom.btnNameFull.textContent = `Nome Completo (${profile.fullName})`;
    if (dom.btnNameFirst) {
      dom.btnNameFirst.textContent = `Primeiro Nome (${profile.firstName})`;
      dom.btnNameFirst.classList.toggle('hidden', !profile.hasMultipleWords);
    }
    if (!profile.hasMultipleWords) {
      state.nameMode.variant = 'full';
    }
    if (dom.diplomaTitle) {
      dom.diplomaTitle.textContent = `⭐ Parabéns, ${profile.firstName}! Eu escrevi meu nome: ⭐`;
    }
    if (dom.inputChildName) {
      dom.inputChildName.value = profile.fullName;
    }
    renderChildAvatars();
  }

  function getNameConfig() {
    const profile = getChildProfile();
    if (!profile.hasMultipleWords) return profile.full;
    return profile[state.nameMode.variant] || profile.full;
  }

  function startNameMode(variant, shouldSpeak) {
    abortMicListening();
    state.runId += 1;
    state.transitioning = false;
    state.nameMode.variant = variant || 'full';
    state.nameMode.wordIndex = 0;
    state.nameMode.syllableIndex = 0;
    state.nameMode.letterIndex = 0;
    state.nameMode.completed = false;

    const cfg = getNameConfig();
    dom.btnNameFull.classList.toggle('active', state.nameMode.variant === 'full');
    dom.btnNameFirst.classList.toggle('active', state.nameMode.variant === 'first');
    dom.nameSpeechText.textContent = cfg.introSpeech;
    dom.nameDiploma.classList.add('hidden');
    dom.diplomaName.textContent = cfg.display;

    renderNameTiles();
    const firstSyl = cfg.words[0].syllables[0];
    renderPromptForSyllable(dom.namePromptBanner, firstSyl, 0);
    highlightTargetKey(getSyllableInputLetters(firstSyl)[0]);

    if (shouldSpeak) {
      speakNameIntroAndCurrent();
    }
  }

  function renderNameTiles() {
    const cfg = getNameConfig();
    const nm = state.nameMode;
    dom.nameWordsContainer.innerHTML = '';

    cfg.words.forEach((wordObj, wIdx) => {
      const wordWrap = document.createElement('div');
      wordWrap.className = 'name-word-group is-clickable';
      wordWrap.title = `Clique para ouvir ${wordObj.word}`;
      wordWrap.addEventListener('click', () => {
        global.LauraAudio.playClick();
        global.LauraAudio.falarTexto(wordObj.ttsWord, { triggerEl: wordWrap });
      });
      const wordDone = nm.completed || wIdx < nm.wordIndex;
      if (wordDone) wordWrap.classList.add('word-done');

      wordObj.syllables.forEach((syl, sIdx) => {
        const sylWrap = document.createElement('div');
        sylWrap.className = 'name-syllable-group';
        const sylDone = wordDone || (wIdx === nm.wordIndex && sIdx < nm.syllableIndex);
        const sylActive = !nm.completed && wIdx === nm.wordIndex && sIdx === nm.syllableIndex;
        if (sylDone) sylWrap.classList.add('complete');
        if (sylActive) sylWrap.classList.add('active');

        syl.letters.forEach((ch, lIdx) => {
          const slot = document.createElement('div');
          slot.className = 'letter-slot';
          slot.textContent = ch;
          const isFilled = sylDone || (sylActive && lIdx < nm.letterIndex);
          const isCurrent = sylActive && lIdx === nm.letterIndex;
          if (isFilled) {
            slot.classList.add('filled');
          } else if (isCurrent) {
            slot.classList.add('active');
            if (!state.settings.showGhostLetter) slot.classList.add('ghost-hidden');
          } else if (!state.settings.showGhostLetter) {
            slot.classList.add('ghost-hidden');
          }
          sylWrap.appendChild(slot);
        });

        wordWrap.appendChild(sylWrap);
      });

      dom.nameWordsContainer.appendChild(wordWrap);
    });
  }

  function speakNameIntroAndCurrent(triggerEl) {
    const Audio = global.LauraAudio;
    const cfg = getNameConfig();
    const nm = state.nameMode;

    if (nm.completed) {
      Audio.falarTexto(cfg.celebrationSpeech, { triggerEl });
      return;
    }

    const w = cfg.words[nm.wordIndex];
    const syl = w.syllables[nm.syllableIndex];
    const inputLetters = getSyllableInputLetters(syl);
    const items = [];
    if (nm.wordIndex === 0 && nm.syllableIndex === 0 && nm.letterIndex === 0) {
      items.push({ text: cfg.introSpeech });
      items.push({ pause: 320 });
      if (cfg.words.length > 1) {
        items.push({ text: `Vamos começar por ${w.ttsWord}.` });
        items.push({ pause: 220 });
      }
    }
    if (nm.letterIndex === 0) {
      items.push({ text: Audio.buildSyllablePrompt(syl) });
    } else {
      items.push({ text: `Agora digite ${Audio.letterName(inputLetters[nm.letterIndex])}.` });
    }
    Audio.speakSequence(items, { triggerEl });
  }

  async function handleNameLetterInput(letter) {
    const nm = state.nameMode;
    if (nm.completed) return;
    const cfg = getNameConfig();
    const wordObj = cfg.words[nm.wordIndex];
    const syl = wordObj.syllables[nm.syllableIndex];
    const inputLetters = getSyllableInputLetters(syl);
    const expected = inputLetters[nm.letterIndex];

    if (letter !== expected) {
      onWrongLetter(letter, expected);
      return;
    }

    global.LauraAudio.cancel();
    global.LauraAudio.playKeyCorrect();
    flashKey(letter, 'is-correct', 240);
    nm.letterIndex += 1;

    if (nm.letterIndex < inputLetters.length) {
      renderNameTiles();
      renderPromptForSyllable(dom.namePromptBanner, syl, nm.letterIndex);
      highlightTargetKey(inputLetters[nm.letterIndex]);
      global.LauraAudio.speakLetterNext(inputLetters[nm.letterIndex]);
      return;
    }

    state.transitioning = true;
    const myRun = state.runId;
    const completedWord = nm.syllableIndex === wordObj.syllables.length - 1;
    const completedAll = completedWord && nm.wordIndex === cfg.words.length - 1;

    if (completedWord) {
      nm.wordIndex += 1;
      nm.syllableIndex = 0;
    } else {
      nm.syllableIndex += 1;
    }
    nm.letterIndex = 0;

    renderNameTiles();
    renderPromptFormula(dom.namePromptBanner, syl);
    highlightTargetKey(null);
    global.LauraAudio.playSyllableComplete();

    const ok = await global.LauraAudio.speakSyllableResult(syl);
    if (state.runId !== myRun || state.screen !== 'name') return;

    if (!completedAll) {
      const stillActive = await promptMicRepeatSyllable(syl, myRun);
      if (!stillActive || state.screen !== 'name') return;
      const nextWord = cfg.words[nm.wordIndex];
      const nextSyl = nextWord.syllables[nm.syllableIndex];
      state.transitioning = false;
      renderNameTiles();
      renderPromptForSyllable(dom.namePromptBanner, nextSyl, 0);
      highlightTargetKey(getSyllableInputLetters(nextSyl)[0]);
      if (ok !== false) {
        const items = [];
        if (completedWord) {
          items.push({ text: `${wordObj.ttsWord}!` });
          items.push({ pause: 260 });
          items.push({ text: `Agora ${nextWord.ttsWord}!` });
          items.push({ pause: 220 });
        }
        items.push({ text: global.LauraAudio.buildSyllablePrompt(nextSyl) });
        global.LauraAudio.speakSequence(items);
      }
      return;
    }

    nm.completed = true;
    state.transitioning = false;
    state.progress.nameCompletedCount += 1;
    state.progress.stars += 2;
    saveStorage();
    updateStarsAndBadges();

    renderNameTiles();
    clearPromptAndShow(
      dom.namePromptBanner,
      `<span>🎉 Incrível, ${getChildProfile().firstName}! Você escreveu seu nome! 🎉</span>`,
      true
    );
    dom.nameDiploma.classList.remove('hidden');
    global.LauraAudio.playWordCelebration();
    burstConfetti(60);
    await global.LauraAudio.speak(cfg.celebrationSpeech);
  }

  // ==================== SCREEN 4: APRENDER SÍLABAS ====================
  function getCurrentFamily() {
    return global.LauraData.SYLLABLE_FAMILIES[state.syllableMode.consonantIndex];
  }

  function getCurrentSyllableItem() {
    return getCurrentFamily().syllables[state.syllableMode.syllableIndex];
  }

  function renderSyllableScreen(shouldSpeak) {
    state.syllableMode.letterIndex = 0;
    state.syllableMode.completed = false;
    state.transitioning = false;

    const families = global.LauraData.SYLLABLE_FAMILIES;
    const fam = getCurrentFamily();
    const syl = getCurrentSyllableItem();

    dom.consonantBar.innerHTML = '';
    families.forEach((f, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cons-btn';
      btn.textContent = f.consonant;
      if (idx === state.syllableMode.consonantIndex) btn.classList.add('active');
      const allDone = f.syllables.every((s) => state.progress.completedSyllables[s.text]);
      if (allDone) btn.classList.add('all-done');
      btn.addEventListener('click', () => {
        abortMicListening();
        global.LauraAudio.playClick();
        state.syllableMode.consonantIndex = idx;
        state.syllableMode.syllableIndex = 0;
        renderSyllableScreen(true);
      });
      dom.consonantBar.appendChild(btn);
    });

    dom.familySyllablesRow.innerHTML = '';
    fam.syllables.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fam-syl-btn';
      const isDone = Boolean(state.progress.completedSyllables[s.text]);
      if (idx === state.syllableMode.syllableIndex) btn.classList.add('active');
      if (isDone) btn.classList.add('done');
      btn.textContent = isDone ? `${s.text} ⭐` : s.text;
      btn.addEventListener('click', () => {
        abortMicListening();
        global.LauraAudio.playClick();
        state.syllableMode.syllableIndex = idx;
        renderSyllableScreen(false);
        const currentBtn = dom.familySyllablesRow.querySelectorAll('.fam-syl-btn')[idx];
        const formula = global.LauraAudio.buildSyllableFormula(s);
        global.LauraAudio.falarTexto(formula, { triggerEl: currentBtn || btn });
      });
      dom.familySyllablesRow.appendChild(btn);
    });

    dom.eqExampleEmoji.textContent = syl.emoji;
    dom.eqExampleWord.textContent = syl.example;
    dom.syllableCompleteBar.classList.add('hidden');

    renderEquationTiles();
    renderPromptForSyllable(dom.syllablePromptBanner, syl, 0);
    highlightTargetKey(getSyllableInputLetters(syl)[0]);

    if (shouldSpeak) {
      speakCurrentSyllablePrompt();
    }
  }

  function renderEquationTiles() {
    const syl = getCurrentSyllableItem();
    const sm = state.syllableMode;
    const hideGhost = !state.settings.showGhostLetter;

    dom.eqLetter0.textContent = syl.letters[0];
    dom.eqLetter1.textContent = syl.letters[1];
    dom.eqResult.textContent = syl.text;

    dom.eqLetter0.className = 'eq-tile eq-consonant';
    dom.eqLetter1.className = 'eq-tile eq-vowel';
    dom.eqResult.className = 'eq-tile eq-result';

    if (sm.completed || sm.letterIndex > 0) {
      dom.eqLetter0.classList.add('filled');
    } else {
      dom.eqLetter0.classList.add('active');
      if (hideGhost) dom.eqLetter0.classList.add('ghost-hidden');
    }

    if (sm.completed || sm.letterIndex > 1) {
      dom.eqLetter1.classList.add('filled');
    } else if (sm.letterIndex === 1) {
      dom.eqLetter1.classList.add('active');
      if (hideGhost) dom.eqLetter1.classList.add('ghost-hidden');
    } else if (hideGhost) {
      dom.eqLetter1.classList.add('ghost-hidden');
    }

    if (sm.completed) {
      dom.eqResult.classList.add('revealed');
    } else if (hideGhost) {
      dom.eqResult.classList.add('ghost-hidden');
    }
  }

  function speakCurrentSyllablePrompt(triggerEl) {
    const Audio = global.LauraAudio;
    const syl = getCurrentSyllableItem();
    if (state.syllableMode.completed) {
      Audio.speakSyllableResult(syl, { triggerEl });
      return;
    }
    const inputLetters = getSyllableInputLetters(syl);
    Audio.speakSequence(
      [
        { text: Audio.buildSyllableFormula(syl) },
        { pause: 260 },
        {
          text:
            state.syllableMode.letterIndex === 0
              ? Audio.buildSyllablePrompt(syl)
              : `Agora digite ${Audio.letterName(inputLetters[state.syllableMode.letterIndex])}.`
        }
      ],
      { triggerEl }
    );
  }

  async function handleSyllableLetterInput(letter) {
    const sm = state.syllableMode;
    if (sm.completed) return;
    const syl = getCurrentSyllableItem();
    const inputLetters = getSyllableInputLetters(syl);
    const expected = inputLetters[sm.letterIndex];

    if (letter !== expected) {
      onWrongLetter(letter, expected);
      return;
    }

    global.LauraAudio.cancel();
    global.LauraAudio.playKeyCorrect();
    flashKey(letter, 'is-correct', 240);
    sm.letterIndex += 1;

    if (sm.letterIndex < inputLetters.length) {
      renderEquationTiles();
      renderPromptForSyllable(dom.syllablePromptBanner, syl, sm.letterIndex);
      highlightTargetKey(inputLetters[sm.letterIndex]);
      global.LauraAudio.speakLetterNext(inputLetters[sm.letterIndex]);
      return;
    }

    sm.completed = true;
    state.transitioning = true;
    const myRun = state.runId;

    if (!state.progress.completedSyllables[syl.text]) {
      state.progress.completedSyllables[syl.text] = true;
      state.progress.stars += 1;
      saveStorage();
      updateStarsAndBadges();
    }

    renderEquationTiles();
    renderPromptFormula(dom.syllablePromptBanner, syl);
    highlightTargetKey(null);
    dom.syllableCompleteBar.classList.remove('hidden');
    global.LauraAudio.playSyllableComplete();
    burstConfetti(28);

    const famBtns = dom.familySyllablesRow.querySelectorAll('.fam-syl-btn');
    if (famBtns[sm.syllableIndex]) {
      famBtns[sm.syllableIndex].classList.add('done');
      famBtns[sm.syllableIndex].textContent = `${syl.text} ⭐`;
    }

    const btnSylNext = $('btn-syl-next');
    if (btnSylNext && state.settings.micRepeatEnabled) btnSylNext.disabled = true;
    try {
      await global.LauraAudio.speakSyllableResult(syl);
      if (state.runId !== myRun || state.screen !== 'syllables') return;
      await promptMicRepeatSyllable(syl, myRun);
    } finally {
      if (btnSylNext) btnSylNext.disabled = false;
    }
    if (state.runId !== myRun || state.screen !== 'syllables') return;
    state.transitioning = false;
  }

  function goToNextSyllable() {
    abortMicListening();
    global.LauraAudio.playClick();
    const fam = getCurrentFamily();
    if (state.syllableMode.syllableIndex < fam.syllables.length - 1) {
      state.syllableMode.syllableIndex += 1;
    } else {
      state.syllableMode.consonantIndex =
        (state.syllableMode.consonantIndex + 1) % global.LauraData.SYLLABLE_FAMILIES.length;
      state.syllableMode.syllableIndex = 0;
    }
    renderSyllableScreen(true);
  }

  // ==================== SCREEN 5: HISTÓRIAS INFANTIS ====================
  function getStoriesList() {
    return (global.LauraStories && global.LauraStories.STORIES) || [];
  }

  function getCurrentStory() {
    const list = getStoriesList();
    if (!list.length) return null;
    return list[state.storyMode.storyIndex % list.length];
  }

  function getCurrentStoryPage() {
    const story = getCurrentStory();
    if (!story) return null;
    return story.pages[state.storyMode.pageIndex % story.pages.length];
  }

  function showStoriesLibrary() {
    abortMicListening();
    state.storyMode.playingAll = false;
    state.storyMode.view = 'library';
    state.transitioning = false;
    state.runId += 1;
    global.LauraAudio.cancel();
    if (dom.storiesLibrary) dom.storiesLibrary.classList.remove('hidden');
    if (dom.storyReader) dom.storyReader.classList.add('hidden');
    renderStoriesLibrary();
  }

  function renderStoriesLibrary() {
    if (!dom.storiesGrid) return;
    dom.storiesGrid.innerHTML = '';
    getStoriesList().forEach((story, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'story-card';
      const isDone = Boolean(
        state.progress.completedStories && state.progress.completedStories[story.id]
      );
      if (isDone) card.classList.add('done');
      card.style.background = story.bgGradient || '#FFF8EC';
      card.innerHTML = `
        <div class="story-card-emoji" aria-hidden="true">${story.emoji}</div>
        <div class="story-card-title">${story.title}</div>
        <div class="story-card-sub">${story.subtitle}</div>
        <span class="story-card-chip">${isDone ? 'Concluída ⭐' : `${story.pages.length} páginas`}</span>
      `;
      card.addEventListener('click', () => {
        global.LauraAudio.playClick();
        openStory(idx);
      });
      dom.storiesGrid.appendChild(card);
    });
  }

  function openStory(storyIndex) {
    abortMicListening();
    state.storyMode.playingAll = false;
    state.storyMode.view = 'reader';
    state.storyMode.storyIndex = storyIndex;
    state.storyMode.pageIndex = 0;
    if (dom.storiesLibrary) dom.storiesLibrary.classList.add('hidden');
    if (dom.storyReader) dom.storyReader.classList.remove('hidden');
    renderStoryPage(true);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatNarrationWithHighlight(narration, magicWord) {
    const safeText = escapeHtml(narration);
    if (!magicWord) return safeText;
    const escapedWord = magicWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^\\p{L}])(${escapedWord})(?=$|[^\\p{L}])`, 'iu');
    return safeText.replace(regex, '$1<span class="story-highlight-word">$2</span>');
  }

  function updateStoryModeButtons() {
    const mode = state.storyMode.playMode;
    if (dom.btnStoryModeListen) dom.btnStoryModeListen.classList.toggle('active', mode === 'listen');
    if (dom.btnStoryModeWord) dom.btnStoryModeWord.classList.toggle('active', mode === 'word');
    if (dom.btnStoryModeSentence) {
      dom.btnStoryModeSentence.classList.toggle('active', mode === 'sentence');
    }
  }

  function updateStoryPlayAllButton() {
    if (!dom.btnStoryPlayAll) return;
    const show = state.storyMode.playMode === 'listen';
    dom.btnStoryPlayAll.classList.toggle('hidden', !show);
    dom.btnStoryPlayAll.innerHTML = state.storyMode.playingAll
      ? '<span aria-hidden="true">⏹️</span><span>Parar Leitura</span>'
      : '<span aria-hidden="true">▶️</span><span>Ouvir História Inteira</span>';
  }

  function updateStoryNextButton() {
    const story = getCurrentStory();
    if (!story || !dom.btnStoryNext) return;
    const isLast = state.storyMode.pageIndex === story.pages.length - 1;
    dom.btnStoryNext.innerHTML = isLast
      ? '<span>Concluir História</span><span aria-hidden="true">🎉</span>'
      : '<span>Próxima Página</span><span aria-hidden="true">➜</span>';
    const unlocked = state.storyMode.playMode === 'listen' || state.storyMode.pageCompleted;
    dom.btnStoryNext.disabled = !unlocked;
    if (dom.btnStoryPrev) {
      dom.btnStoryPrev.disabled = state.storyMode.pageIndex === 0;
    }
  }

  function renderStoryMagicWordTiles() {
    const page = getCurrentStoryPage();
    if (!page || !dom.storyTypingArea) return;
    const wordObj = page.magicWord;
    dom.storyTypingArea.innerHTML = '';

    const row = document.createElement('div');
    row.className = 'syllables-row';

    wordObj.syllables.forEach((syl, sIdx) => {
      const group = document.createElement('div');
      group.className = 'syllable-group is-clickable';
      group.dataset.sylIndex = String(sIdx);
      group.title = `Clique para ouvir a sílaba ${syl.text}`;
      group.addEventListener('click', () => {
        global.LauraAudio.playClick();
        const phrase =
          syl.letters.length === 1
            ? `${syl.ttsSyllable}!`
            : global.LauraAudio.buildSyllableFormula(syl);
        global.LauraAudio.falarTexto(phrase, { triggerEl: group });
      });

      const isDone =
        state.storyMode.pageCompleted || sIdx < state.storyMode.syllableIndex;
      const isActive =
        !state.storyMode.pageCompleted && sIdx === state.storyMode.syllableIndex;
      if (isDone) group.classList.add('complete');
      if (isActive) group.classList.add('active');

      const lettersRow = document.createElement('div');
      lettersRow.className = 'syllable-letters';
      syl.letters.forEach((ch, lIdx) => {
        const slot = document.createElement('div');
        slot.className = 'letter-slot';
        slot.textContent = ch;
        const isFilled = isDone || (isActive && lIdx < state.storyMode.letterIndex);
        const isCurrent = isActive && lIdx === state.storyMode.letterIndex;
        if (isFilled) {
          slot.classList.add('filled');
        } else if (isCurrent) {
          slot.classList.add('active');
          if (!state.settings.showGhostLetter) slot.classList.add('ghost-hidden');
        } else if (!state.settings.showGhostLetter) {
          slot.classList.add('ghost-hidden');
        }
        lettersRow.appendChild(slot);
      });

      const label = document.createElement('div');
      label.className = 'syllable-label';
      label.textContent = isDone ? syl.text : '•'.repeat(syl.letters.length);

      group.appendChild(lettersRow);
      group.appendChild(label);
      row.appendChild(group);
    });

    dom.storyTypingArea.appendChild(row);
  }

  function renderStorySentenceTiles() {
    const page = getCurrentStoryPage();
    if (!page || !dom.storyTypingArea) return;
    const sObj = page.shortSentenceObj;
    const curIdx = state.storyMode.sentenceLetterIndex;
    dom.storyTypingArea.innerHTML = '';

    const row = document.createElement('div');
    row.className = 'story-sentence-row';

    sObj.words.forEach((word) => {
      const wEl = document.createElement('div');
      wEl.className = 'story-sentence-word';
      word.items.forEach((item) => {
        const slot = document.createElement('div');
        slot.className = 'letter-slot story-sentence-slot';
        slot.textContent = item.ch;
        if (state.storyMode.pageCompleted || item.index < curIdx) {
          slot.classList.add('filled');
        } else if (item.index === curIdx) {
          slot.classList.add('active');
          if (!state.settings.showGhostLetter) slot.classList.add('ghost-hidden');
        } else if (!state.settings.showGhostLetter) {
          slot.classList.add('ghost-hidden');
        }
        wEl.appendChild(slot);
      });
      row.appendChild(wEl);
    });

    dom.storyTypingArea.appendChild(row);
  }

  function renderStoryPage(shouldPlayAudio) {
    const story = getCurrentStory();
    const page = getCurrentStoryPage();
    if (!story || !page) return;

    state.runId += 1;
    const myRun = state.runId;
    state.transitioning = false;
    state.storyMode.syllableIndex = 0;
    state.storyMode.letterIndex = 0;
    state.storyMode.sentenceLetterIndex = 0;
    state.storyMode.pageCompleted = state.storyMode.playMode === 'listen';

    if (dom.storyPagePill) {
      dom.storyPagePill.textContent = `Página ${state.storyMode.pageIndex + 1} / ${story.pages.length}`;
    }
    if (dom.storySceneVisual) {
      dom.storySceneVisual.textContent = page.emoji;
      dom.storySceneVisual.style.background = story.bgGradient || '#FFF8EC';
      dom.storySceneVisual.setAttribute('aria-label', `${story.title} — página ${page.pageNumber}`);
    }
    if (dom.storyReaderTitle) {
      dom.storyReaderTitle.textContent = `${story.emoji} ${story.title}`;
    }
    if (dom.storyNarrationText) {
      dom.storyNarrationText.innerHTML = formatNarrationWithHighlight(
        page.narration,
        page.magicWord.word
      );
    }

    updateStoryModeButtons();
    updateStoryPlayAllButton();
    updateStoryNextButton();

    const mode = state.storyMode.playMode;
    if (dom.storyKeyboard) {
      dom.storyKeyboard.classList.toggle('hidden', mode === 'listen');
    }

    if (mode === 'listen') {
      if (dom.storyTypingArea) dom.storyTypingArea.innerHTML = '';
      clearPromptAndShow(
        dom.storyPromptBanner,
        '<span>🎧 Aperte em <strong>Ouvir Página</strong> ou <strong>Ouvir História Inteira</strong> para escutar!</span>',
        false
      );
      highlightTargetKey(null);
    } else if (mode === 'word') {
      renderStoryMagicWordTiles();
      const firstSyl = page.magicWord.syllables[0];
      renderPromptForSyllable(
        dom.storyPromptBanner,
        firstSyl,
        0,
        `Palavra mágica (${page.magicWord.word}): digite`
      );
      highlightTargetKey(getSyllableInputLetters(firstSyl)[0]);
    } else {
      renderStorySentenceTiles();
      const firstKey = page.shortSentenceObj.flatInputLetters[0];
      clearPromptAndShow(
        dom.storyPromptBanner,
        `<span>Digite a frase:</span> <span class="prompt-key-chip chip-active">${firstKey}</span>`,
        false
      );
      highlightTargetKey(firstKey);
    }

    if (shouldPlayAudio) {
      playCurrentStoryPageAudio(myRun);
    }
  }

  async function playCurrentStoryPageAudio(myRun, triggerEl) {
    const page = getCurrentStoryPage();
    if (!page) return;
    await global.LauraAudio.playStoryClip(page.audioClip, page.narration, {
      triggerEl: triggerEl || dom.btnStoryListenPage
    });
    if (state.runId !== myRun || state.screen !== 'stories' || state.storyMode.view !== 'reader') {
      return;
    }
    if (state.storyMode.pageCompleted) return;

    if (state.storyMode.playMode === 'word') {
      const syl = page.magicWord.syllables[state.storyMode.syllableIndex];
      if (!syl) return;
      const inputLetters = getSyllableInputLetters(syl);
      const nextCh = inputLetters[state.storyMode.letterIndex];
      const msg =
        state.storyMode.letterIndex === 0
          ? `Palavra mágica: ${page.magicWord.ttsWord}. ${global.LauraAudio.buildSyllablePrompt(syl)}`
          : `Agora digite ${global.LauraAudio.letterName(nextCh)}.`;
      global.LauraAudio.falarTexto(msg);
    } else if (state.storyMode.playMode === 'sentence') {
      const nextCh = page.shortSentenceObj.flatInputLetters[state.storyMode.sentenceLetterIndex];
      if (nextCh) {
        global.LauraAudio.falarTexto(`Agora digite a frase! Comece pela letra ${global.LauraAudio.letterName(nextCh)}.`);
      }
    }
  }

  async function handleStoryWordLetterInput(letter) {
    const page = getCurrentStoryPage();
    if (!page || state.storyMode.pageCompleted) return;
    const wordObj = page.magicWord;
    const syl = wordObj.syllables[state.storyMode.syllableIndex];
    const inputLetters = getSyllableInputLetters(syl);
    const expected = inputLetters[state.storyMode.letterIndex];

    if (letter !== expected) {
      onWrongLetter(letter, expected);
      return;
    }

    global.LauraAudio.cancel();
    global.LauraAudio.playKeyCorrect();
    flashKey(letter, 'is-correct', 240);
    state.storyMode.letterIndex += 1;

    if (state.storyMode.letterIndex < inputLetters.length) {
      renderStoryMagicWordTiles();
      renderPromptForSyllable(dom.storyPromptBanner, syl, state.storyMode.letterIndex);
      highlightTargetKey(inputLetters[state.storyMode.letterIndex]);
      global.LauraAudio.speakLetterNext(inputLetters[state.storyMode.letterIndex]);
      return;
    }

    state.transitioning = true;
    const myRun = state.runId;
    const isLastSyl = state.storyMode.syllableIndex === wordObj.syllables.length - 1;
    state.storyMode.syllableIndex += 1;
    state.storyMode.letterIndex = 0;

    renderStoryMagicWordTiles();
    renderPromptFormula(dom.storyPromptBanner, syl);
    highlightTargetKey(null);
    global.LauraAudio.playSyllableComplete();

    await global.LauraAudio.speakSyllableResult(syl);
    if (state.runId !== myRun || state.screen !== 'stories') return;

    if (!isLastSyl) {
      const stillActive = await promptMicRepeatSyllable(syl, myRun);
      if (!stillActive || state.screen !== 'stories') return;
      const nextSyl = wordObj.syllables[state.storyMode.syllableIndex];
      state.transitioning = false;
      renderStoryMagicWordTiles();
      renderPromptForSyllable(dom.storyPromptBanner, nextSyl, 0);
      highlightTargetKey(getSyllableInputLetters(nextSyl)[0]);
      global.LauraAudio.falarTexto(
        `Agora a sílaba ${nextSyl.ttsSyllable}! ${global.LauraAudio.buildSyllablePrompt(nextSyl)}`
      );
      return;
    }

    state.storyMode.pageCompleted = true;
    state.transitioning = false;
    updateStoryNextButton();
    clearPromptAndShow(
      dom.storyPromptBanner,
      `<span>🎉 Muito bem! Você escreveu</span> <span class="prompt-key-chip chip-done">${wordObj.word}</span> <span>! Pode virar a página!</span>`,
      true
    );
    global.LauraAudio.playWordCelebration();
    burstConfetti(32);

    const story = getCurrentStory();
    if (story && state.storyMode.pageIndex === story.pages.length - 1) {
      completeCurrentStory();
    } else {
      await global.LauraAudio.falarTexto(`Muito bem! Você escreveu ${wordObj.ttsWord}! Pode virar a página.`);
    }
  }

  async function handleStorySentenceLetterInput(letter) {
    const page = getCurrentStoryPage();
    if (!page || state.storyMode.pageCompleted) return;
    const flat = page.shortSentenceObj.flatInputLetters;
    const expected = flat[state.storyMode.sentenceLetterIndex];

    if (letter !== expected) {
      onWrongLetter(letter, expected);
      return;
    }

    global.LauraAudio.cancel();
    global.LauraAudio.playKeyCorrect();
    flashKey(letter, 'is-correct', 220);
    state.storyMode.sentenceLetterIndex += 1;

    if (state.storyMode.sentenceLetterIndex < flat.length) {
      const nextCh = flat[state.storyMode.sentenceLetterIndex];
      renderStorySentenceTiles();
      clearPromptAndShow(
        dom.storyPromptBanner,
        `<span>Isso! Próxima letra:</span> <span class="prompt-key-chip chip-active">${nextCh}</span>`,
        false
      );
      highlightTargetKey(nextCh);
      return;
    }

    state.storyMode.pageCompleted = true;
    renderStorySentenceTiles();
    highlightTargetKey(null);
    updateStoryNextButton();
    clearPromptAndShow(
      dom.storyPromptBanner,
      '<span>🎉 Frase completa! Muito bem! Pode virar a página!</span>',
      true
    );
    global.LauraAudio.playWordCelebration();
    burstConfetti(36);

    const story = getCurrentStory();
    if (story && state.storyMode.pageIndex === story.pages.length - 1) {
      completeCurrentStory();
    } else {
      await global.LauraAudio.falarTexto(`Incrível! Você escreveu: ${page.shortSentenceObj.ttsText}!`);
    }
  }

  function completeCurrentStory() {
    const story = getCurrentStory();
    if (!story) return;
    state.progress.completedStories = state.progress.completedStories || {};
    if (!state.progress.completedStories[story.id]) {
      state.progress.completedStories[story.id] = true;
      state.progress.stars += 3;
      saveStorage();
      updateStarsAndBadges();
    }
    burstConfetti(58);
    global.LauraAudio.playWordCelebration();
    const firstName = getChildProfile().firstName;
    global.LauraAudio.falarTexto(
      `Parabéns, ${firstName}! Você terminou a história ${story.title}!`
    );
    clearPromptAndShow(
      dom.storyPromptBanner,
      `<span>🏆 Parabéns, ${firstName}! História <strong>${story.title}</strong> concluída! ⭐</span>`,
      true
    );
  }

  async function toggleStoryPlayAll() {
    if (state.storyMode.playingAll) {
      state.storyMode.playingAll = false;
      state.runId += 1;
      global.LauraAudio.cancel();
      updateStoryPlayAllButton();
      return;
    }

    const story = getCurrentStory();
    if (!story) return;
    state.storyMode.playingAll = true;
    state.runId += 1;
    const myRun = state.runId;
    updateStoryPlayAllButton();

    for (let p = state.storyMode.pageIndex; p < story.pages.length; p++) {
      if (!state.storyMode.playingAll || state.runId !== myRun || state.screen !== 'stories') {
        break;
      }
      state.storyMode.pageIndex = p;
      const page = story.pages[p];
      if (dom.storyPagePill) {
        dom.storyPagePill.textContent = `Página ${p + 1} / ${story.pages.length}`;
      }
      if (dom.storySceneVisual) dom.storySceneVisual.textContent = page.emoji;
      if (dom.storyNarrationText) {
        dom.storyNarrationText.innerHTML = formatNarrationWithHighlight(
          page.narration,
          page.magicWord.word
        );
      }
      updateStoryNextButton();

      const ok = await global.LauraAudio.playStoryClip(page.audioClip, page.narration, {
        triggerEl: dom.btnStoryPlayAll
      });
      if (!ok || !state.storyMode.playingAll || state.runId !== myRun) break;
      if (p < story.pages.length - 1) {
        const cont = await waitWhileSameRun(700, myRun);
        if (!cont || !state.storyMode.playingAll) break;
      } else {
        completeCurrentStory();
      }
    }

    state.storyMode.playingAll = false;
    updateStoryPlayAllButton();
  }

  function setStoryPlayMode(mode) {
    abortMicListening();
    state.storyMode.playingAll = false;
    state.storyMode.playMode = mode;
    renderStoryPage(mode !== 'listen');
  }

  function goToPrevStoryPage() {
    abortMicListening();
    state.storyMode.playingAll = false;
    if (state.storyMode.pageIndex > 0) {
      state.storyMode.pageIndex -= 1;
      renderStoryPage(true);
    }
  }

  function goToNextStoryPage() {
    const story = getCurrentStory();
    if (!story) return;
    abortMicListening();
    state.storyMode.playingAll = false;
    if (state.storyMode.pageIndex < story.pages.length - 1) {
      state.storyMode.pageIndex += 1;
      renderStoryPage(true);
    } else {
      completeCurrentStory();
      showStoriesLibrary();
    }
  }

  // ==================== SHARED INPUT HANDLING ====================
  function onWrongLetter(pressed, expected) {
    global.LauraAudio.playKeyHint();
    flashKey(pressed, 'is-wrong', 340);
    highlightTargetKey(expected);

    const now = Date.now();
    if (now - state.lastHintAt > 1400) {
      state.lastHintAt = now;
      global.LauraAudio.speakGentleHint(expected);
    }
  }

  function handleLetterInput(rawLetter) {
    if (state.transitioning) return;
    const letter = global.LauraData.stripAccentKeepCedilla(rawLetter);
    if (!global.LauraData.LETTER_SPEECH[letter]) return;

    if (state.screen === 'words') {
      handleWordLetterInput(letter);
    } else if (state.screen === 'name') {
      handleNameLetterInput(letter);
    } else if (state.screen === 'syllables') {
      handleSyllableLetterInput(letter);
    } else if (state.screen === 'stories' && state.storyMode.view === 'reader') {
      if (state.storyMode.playMode === 'word') {
        handleStoryWordLetterInput(letter);
      } else if (state.storyMode.playMode === 'sentence') {
        handleStorySentenceLetterInput(letter);
      }
    }
  }

  function isAnyModalOpen() {
    return (
      !dom.modalOnboarding.classList.contains('hidden') ||
      !dom.modalLevels.classList.contains('hidden') ||
      !dom.modalGallery.classList.contains('hidden') ||
      !dom.modalSettings.classList.contains('hidden')
    );
  }

  function closeAllModals() {
    dom.modalLevels.classList.add('hidden');
    dom.modalGallery.classList.add('hidden');
    dom.modalSettings.classList.add('hidden');
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }
    if (isAnyModalOpen()) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.screen === 'home') return;

    if (e.key === ' ' || e.key === 'Enter') {
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
        return;
      }
    }

    if (e.key === ' ') {
      if (state.screen === 'words' && state.wordMode.completed) {
        e.preventDefault();
        goToNextWord();
      } else if (state.screen === 'syllables' && state.syllableMode.completed) {
        e.preventDefault();
        goToNextSyllable();
      } else if (
        state.screen === 'stories' &&
        state.storyMode.view === 'reader' &&
        (state.storyMode.playMode === 'listen' || state.storyMode.pageCompleted)
      ) {
        e.preventDefault();
        goToNextStoryPage();
      } else if (state.screen === 'name') {
        e.preventDefault();
      }
      return;
    }

    if (e.key === 'Enter') {
      if (state.screen === 'words' && state.wordMode.completed) {
        e.preventDefault();
        goToNextWord();
      } else if (state.screen === 'syllables' && state.syllableMode.completed) {
        e.preventDefault();
        goToNextSyllable();
      } else if (
        state.screen === 'stories' &&
        state.storyMode.view === 'reader' &&
        (state.storyMode.playMode === 'listen' || state.storyMode.pageCompleted)
      ) {
        e.preventDefault();
        goToNextStoryPage();
      } else if (state.screen === 'name' && state.nameMode.completed) {
        e.preventDefault();
        startNameMode(state.nameMode.variant, true);
      }
      return;
    }

    if (e.key.length === 1) {
      const normalized = global.LauraData.stripAccentKeepCedilla(e.key);
      if (global.LauraData.LETTER_SPEECH[normalized]) {
        e.preventDefault();
        handleLetterInput(normalized);
      }
    }
  }

  // ==================== MODALS: 22 LEVELS, GALLERY & SETTINGS ====================
  function openLevelsModal() {
    abortMicListening();
    global.LauraAudio.playClick();
    dom.levelsGrid.innerHTML = '';

    global.LauraData.LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-card';
      const allLevelWords = lvl.groups.reduce((acc, g) => acc.concat(g.words), []);
      const doneCount = getCompletedWordCount(allLevelWords);
      const isDone = doneCount === allLevelWords.length && allLevelWords.length > 0;
      if (idx === state.wordMode.levelIndex) btn.classList.add('active');
      if (isDone) btn.classList.add('done');

      const num = document.createElement('div');
      num.className = 'level-num';
      num.textContent = `Nível ${lvl.level}`;

      const big = document.createElement('div');
      big.className = 'level-big';
      big.style.color = lvl.color;
      big.textContent = lvl.isVowelLevel ? 'Vogais' : lvl.shortLabel;

      const syls = document.createElement('div');
      syls.className = 'level-syls';
      syls.textContent = lvl.groups.map((g) => g.label).join(' · ');

      const count = document.createElement('div');
      count.className = 'level-count';
      count.textContent = isDone ? `${doneCount}/${allLevelWords.length} ⭐` : `${doneCount}/${allLevelWords.length}`;

      btn.appendChild(num);
      btn.appendChild(big);
      btn.appendChild(syls);
      btn.appendChild(count);

      btn.addEventListener('click', () => {
        global.LauraAudio.playClick();
        state.wordMode.levelIndex = idx;
        state.wordMode.groupIndex = 0;
        state.wordMode.wordIndex = 0;
        closeAllModals();
        renderCurrentWord(true);
      });

      dom.levelsGrid.appendChild(btn);
    });

    dom.modalLevels.classList.remove('hidden');
  }

  function openGallery() {
    abortMicListening();
    global.LauraAudio.playClick();
    const lvl = getCurrentLevel();
    const currentWord = getCurrentWordObj();
    dom.galleryTitle.textContent = `Nível ${lvl.level} · ${lvl.title}`;
    dom.galleryGrid.innerHTML = '';

    lvl.groups.forEach((grp, gIdx) => {
      const section = document.createElement('div');
      const title = document.createElement('h3');
      title.className = 'gallery-section-title';
      title.textContent = lvl.isVowelLevel ? `Vogal ${grp.label}` : `Sílaba ${grp.label}`;
      section.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'gallery-grid';
      grid.style.padding = '0';

      grp.words.forEach((wordObj, wIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-item';
        const done = Boolean(state.progress.completedWords[wordObj.id]);
        if (done) btn.classList.add('done');
        if (wordObj.id === currentWord.id) btn.classList.add('current');

        const thumb = document.createElement('div');
        thumb.className = 'gallery-thumb';
        thumb.innerHTML = global.LauraIllustrations.getWordVisual(wordObj);

        const label = document.createElement('div');
        label.className = 'gallery-word';
        label.textContent = wordObj.word;

        btn.appendChild(thumb);
        btn.appendChild(label);

        if (!wordObj.isVowelLevel) {
          const posTag = document.createElement('span');
          const pClass =
            wordObj.position === 'inicio'
              ? 'pos-inicio'
              : wordObj.position === 'meio'
              ? 'pos-meio'
              : 'pos-fim';
          posTag.className = `gallery-pos-tag ${pClass}`;
          posTag.textContent =
            wordObj.position === 'inicio' ? 'Início' : wordObj.position === 'meio' ? 'Meio' : 'Fim';
          btn.appendChild(posTag);
        }

        if (done) {
          const star = document.createElement('span');
          star.className = 'gallery-star';
          star.textContent = '⭐';
          btn.appendChild(star);
        }

        btn.addEventListener('click', () => {
          global.LauraAudio.playClick();
          state.wordMode.groupIndex = gIdx;
          state.wordMode.wordIndex = wIdx;
          closeAllModals();
          renderCurrentWord(true);
        });

        grid.appendChild(btn);
      });

      section.appendChild(grid);
      dom.galleryGrid.appendChild(section);
    });

    dom.modalGallery.classList.remove('hidden');
  }

  function populateVoices(voices) {
    const list = voices || global.LauraAudio.getPortugueseVoices();
    dom.selectVoice.innerHTML = '';

    if (!list.length) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Voz padrão do navegador';
      dom.selectVoice.appendChild(opt);
      dom.voiceHint.textContent =
        'Dica: no Windows, o Microsoft Edge e o Google Chrome trazem vozes bem naturais em português do Brasil.';
      return;
    }

    list.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})`;
      dom.selectVoice.appendChild(opt);
    });

    if (state.settings.voiceURI && list.some((v) => v.voiceURI === state.settings.voiceURI)) {
      dom.selectVoice.value = state.settings.voiceURI;
    } else {
      dom.selectVoice.value = list[0].voiceURI;
      state.settings.voiceURI = list[0].voiceURI;
      global.LauraAudio.setVoice(state.settings.voiceURI);
    }
    dom.voiceHint.textContent = `${list.length} voz(es) em português encontrada(s).`;
  }

  let loadedAccountVoices = [];

  function populateElevenLabsVoices() {
    if (!dom.selectElVoice) return;
    const Audio = global.LauraAudio;
    const presets = Audio.getElevenLabsPresetVoices();
    const seen = new Set();
    const combined = [];

    presets.forEach((v) => {
      if (!seen.has(v.id)) {
        seen.add(v.id);
        combined.push({ id: v.id, name: v.name });
      }
    });
    loadedAccountVoices.forEach((v) => {
      if (!seen.has(v.id)) {
        seen.add(v.id);
        const extra = v.category === 'cloned' ? ' (Clonada)' : '';
        combined.push({ id: v.id, name: `${v.name}${extra}` });
      }
    });

    dom.selectElVoice.innerHTML = '';
    combined.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.id;
      opt.textContent = v.name;
      dom.selectElVoice.appendChild(opt);
    });

    const activeId = state.settings.elevenLabsVoiceId || Audio.getElevenLabsVoiceId();
    if (combined.some((v) => v.id === activeId)) {
      dom.selectElVoice.value = activeId;
    } else if (combined.length) {
      dom.selectElVoice.value = combined[0].id;
    }
  }

  function updateVoicePanelsVisibility() {
    const mode = state.settings.voiceMode;
    if (dom.sectionElevenLabs) dom.sectionElevenLabs.classList.toggle('hidden', mode !== 'elevenlabs');
    if (dom.sectionOfflineVoice) dom.sectionOfflineVoice.classList.toggle('hidden', mode !== 'recorded');
    if (dom.sectionBrowserVoice) dom.sectionBrowserVoice.classList.toggle('hidden', mode !== 'browser');
  }

  function setHintMessage(el, text, tone) {
    if (!el) return;
    el.textContent = text;
    el.classList.remove('is-ok', 'is-error');
    if (tone === 'ok') el.classList.add('is-ok');
    if (tone === 'error') el.classList.add('is-error');
  }

  function syncApiKeyFromInput() {
    if (!dom.inputElApiKey) return;
    const typedKey = dom.inputElApiKey.value.trim();
    const savedKey = state.settings.elevenLabsApiKey || global.LauraAudio.getElevenLabsApiKey();
    if (typedKey && typedKey !== savedKey) {
      state.settings.elevenLabsApiKey = typedKey;
      global.LauraAudio.setElevenLabsApiKey(typedKey);
      saveStorage();
    }
  }

  function updateCacheStatusHint() {
    if (!dom.cacheStatusHint) return;
    const count = global.LauraAudio.getCacheSize();
    const err = global.LauraAudio.getLastElevenLabsError() || global.LauraAudio.getElevenLabsErrorReason();
    const src = global.LauraAudio.getLastAudioSource();

    if (state.settings.voiceMode === 'elevenlabs' && (global.LauraAudio.isElevenLabsDisabled() || err)) {
      setHintMessage(
        dom.cacheStatusHint,
        `⚠️ ElevenLabs falhou (${err}) — usando fallback em português (${count} em cache).`,
        'error'
      );
    } else if (src === 'elevenlabs' || src === 'elevenlabs-cache') {
      setHintMessage(
        dom.cacheStatusHint,
        `✅ Voz da ElevenLabs ativa! Cache em memória: ${count} fala(s) salva(s).`,
        'ok'
      );
    } else {
      setHintMessage(
        dom.cacheStatusHint,
        `Cache em memória: ${count} fala(s) salva(s) nesta sessão (economiza créditos).`,
        ''
      );
    }
  }

  function buildAvatarMarkup() {
    if (state.settings.childPhotoDataUrl) {
      const safeSrc = state.settings.childPhotoDataUrl.replace(/"/g, '&quot;');
      const altName = state.settings.childFullName
        ? getChildProfile().firstName
        : 'a criança';
      return `<div class="child-photo-frame"><img class="child-photo-img" src="${safeSrc}" alt="Foto de ${altName}"></div>`;
    }
    return global.LauraIllustrations.getIllustration('laura');
  }

  function renderChildAvatars() {
    const markup = buildAvatarMarkup();
    [
      dom.homeAvatar,
      dom.cardArtName,
      dom.nameAvatar,
      dom.settingsAvatarPreview,
      dom.onboardingAvatar
    ].forEach((el) => {
      if (el) el.innerHTML = markup;
    });
    if (dom.btnUsePrincess) {
      const usingPrincess = !state.settings.childPhotoDataUrl;
      dom.btnUsePrincess.classList.toggle('is-current-avatar', usingPrincess);
    }
  }

  function processAndSaveChildPhoto(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      setHintMessage(dom.photoStatusHint, '⚠️ Escolha um arquivo de imagem válido (JPG, PNG ou WebP).', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      setHintMessage(dom.photoStatusHint, '⚠️ Não foi possível ler essa imagem. Tente outra foto.', 'error');
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        setHintMessage(dom.photoStatusHint, '⚠️ Formato de imagem inválido. Tente JPG ou PNG.', 'error');
      };
      img.onload = () => {
        try {
          const size = 360;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const natW = img.naturalWidth || img.width;
          const natH = img.naturalHeight || img.height;
          const cropSide = Math.min(natW, natH);
          const sx = Math.max(0, (natW - cropSide) / 2);
          const sy = Math.max(0, (natH - cropSide) * 0.25);
          ctx.drawImage(img, sx, sy, cropSide, cropSide, 0, 0, size, size);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          state.settings.childPhotoDataUrl = dataUrl;
          saveStorage();
          renderChildAvatars();
          global.LauraAudio.playSyllableComplete();
          setHintMessage(
            dom.photoStatusHint,
            '✅ Foto salva! Você pode voltar para a princesinha quando quiser.',
            'ok'
          );
        } catch (_) {
          setHintMessage(dom.photoStatusHint, '⚠️ Não foi possível salvar a foto neste navegador.', 'error');
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function openSettings() {
    abortMicListening();
    global.LauraAudio.playClick();
    applyChildProfileUI();
    populateElevenLabsVoices();
    populateVoices();
    updateVoicePanelsVisibility();
    updateCacheStatusHint();
    if (dom.nameSettingHint) {
      if (state.settings.childFullName) {
        setHintMessage(
          dom.nameSettingHint,
          `✅ Perfil de ${state.settings.childFullName} ativo (IP: ${state.ipHash}).`,
          'ok'
        );
      } else {
        setHintMessage(
          dom.nameSettingHint,
          'Usado na saudação, nos parabéns e na atividade "Meu Nome".',
          ''
        );
      }
    }
    if (dom.photoStatusHint) {
      setHintMessage(
        dom.photoStatusHint,
        state.settings.childPhotoDataUrl
          ? '✅ Usando a foto enviada (salva apenas neste computador).'
          : 'A foto fica salva apenas neste computador (nunca sai do navegador).',
        state.settings.childPhotoDataUrl ? 'ok' : ''
      );
    }
    if (dom.inputElApiKey) {
      dom.inputElApiKey.value = state.settings.elevenLabsApiKey || global.LauraAudio.getElevenLabsApiKey();
      const usingProxy = global.LauraAudio.isUsingServerProxy();
      dom.inputElApiKey.placeholder = usingProxy
        ? 'Opcional (servidor Vercel já configurado)'
        : 'sk_...';
      if (dom.elKeyHint) {
        if (usingProxy) {
          setHintMessage(
            dom.elKeyHint,
            '🔒 Modo servidor ativo (Vercel): a chave fica escondida no servidor — não precisa preencher nada aqui!',
            'ok'
          );
        } else {
          dom.elKeyHint.classList.remove('is-ok', 'is-error');
          dom.elKeyHint.innerHTML =
            'A chave fica salva apenas neste computador e precisa de <strong>Text to Speech</strong> (e opcionalmente <strong>Voices: Read</strong>).';
        }
      }
    }
    dom.toggleSpeech.checked = state.settings.speechEnabled;
    if (dom.toggleMicRepeat) dom.toggleMicRepeat.checked = Boolean(state.settings.micRepeatEnabled);
    if (dom.micSettingHint) {
      setHintMessage(
        dom.micSettingHint,
        'Abre sozinho após "Repita comigo" e pausa enquanto a IA fala.',
        ''
      );
    }
    dom.toggleKeyHint.checked = state.settings.showKeyHint;
    dom.toggleGhost.checked = state.settings.showGhostLetter;
    dom.toggleSfx.checked = state.settings.sfxEnabled;
    document.querySelectorAll('.voice-mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.voiceMode === state.settings.voiceMode);
    });
    document.querySelectorAll('.rate-btn').forEach((btn) => {
      btn.classList.toggle('active', Math.abs(Number(btn.dataset.rate) - state.settings.rate) < 0.02);
    });
    dom.modalSettings.classList.remove('hidden');
  }

  function refreshCurrentScreenVisuals() {
    if (state.screen === 'words') {
      renderWordSyllables();
      const wordObj = getCurrentWordObj();
      highlightTargetKey(
        state.wordMode.completed
          ? null
          : getSyllableInputLetters(wordObj.syllables[state.wordMode.syllableIndex])[
              state.wordMode.letterIndex
            ]
      );
    } else if (state.screen === 'name') {
      renderNameTiles();
      const cfg = getNameConfig();
      highlightTargetKey(
        state.nameMode.completed
          ? null
          : getSyllableInputLetters(
              cfg.words[state.nameMode.wordIndex].syllables[state.nameMode.syllableIndex]
            )[state.nameMode.letterIndex]
      );
    } else if (state.screen === 'syllables') {
      renderEquationTiles();
      const syl = getCurrentSyllableItem();
      highlightTargetKey(
        state.syllableMode.completed ? null : getSyllableInputLetters(syl)[state.syllableMode.letterIndex]
      );
    } else if (state.screen === 'stories' && state.storyMode.view === 'reader') {
      const page = getCurrentStoryPage();
      if (!page) return;
      if (state.storyMode.playMode === 'word') {
        renderStoryMagicWordTiles();
        highlightTargetKey(
          state.storyMode.pageCompleted
            ? null
            : getSyllableInputLetters(page.magicWord.syllables[state.storyMode.syllableIndex])[
                state.storyMode.letterIndex
              ]
        );
      } else if (state.storyMode.playMode === 'sentence') {
        renderStorySentenceTiles();
        highlightTargetKey(
          state.storyMode.pageCompleted
            ? null
            : page.shortSentenceObj.flatInputLetters[state.storyMode.sentenceLetterIndex]
        );
      }
    }
  }

  function repeatCurrentAudio(triggerEl) {
    global.LauraAudio.playClick();
    if (state.screen === 'words') {
      speakCurrentWordPrompt(true, triggerEl);
    } else if (state.screen === 'name') {
      speakNameIntroAndCurrent(triggerEl);
    } else if (state.screen === 'syllables') {
      speakCurrentSyllablePrompt(triggerEl);
    } else if (state.screen === 'stories' && state.storyMode.view === 'reader') {
      playCurrentStoryPageAudio(state.runId, triggerEl);
    }
  }

  // ==================== INIT ====================
  function bindEvents() {
    document.querySelectorAll('.mode-card').forEach((card) => {
      card.addEventListener('click', () => {
        global.LauraAudio.playClick();
        showScreen(card.dataset.mode);
      });
    });

    const btnWelcome = $('btn-home-welcome');
    btnWelcome.addEventListener('click', () => {
      global.LauraAudio.playClick();
      const firstName = getChildProfile().firstName;
      global.LauraAudio.falarTexto(
        `Olá, ${firstName}! Vamos brincar com sílabas e formar palavras?`,
        { triggerEl: btnWelcome }
      );
    });

    $('btn-home').addEventListener('click', () => {
      global.LauraAudio.playClick();
      showScreen('home');
    });
    const btnRepeat = $('btn-repeat');
    btnRepeat.addEventListener('click', () => repeatCurrentAudio(btnRepeat));
    $('btn-settings-top').addEventListener('click', openSettings);
    $('btn-settings-home').addEventListener('click', openSettings);
    if (dom.btnSwitchUser) {
      dom.btnSwitchUser.addEventListener('click', logoutToOnboarding);
    }

    // Words controls
    dom.btnOpenLevels.addEventListener('click', openLevelsModal);
    $('btn-open-gallery').addEventListener('click', openGallery);
    dom.wordIllustration.classList.add('is-clickable');
    dom.wordIllustration.title = 'Clique para ouvir a palavra';
    dom.wordIllustration.addEventListener('click', () => {
      global.LauraAudio.playClick();
      global.LauraAudio.falarTexto(`${getCurrentWordObj().ttsWord}!`, {
        triggerEl: dom.wordIllustration
      });
    });
    const btnWordListen = $('btn-word-listen');
    btnWordListen.addEventListener('click', () => {
      global.LauraAudio.playClick();
      global.LauraAudio.falarTexto(`${getCurrentWordObj().ttsWord}!`, {
        triggerEl: btnWordListen
      });
    });
    $('btn-word-next').addEventListener('click', goToNextWord);

    // Name controls
    dom.btnNameFull.addEventListener('click', () => {
      global.LauraAudio.playClick();
      startNameMode('full', true);
    });
    dom.btnNameFirst.addEventListener('click', () => {
      global.LauraAudio.playClick();
      startNameMode('first', true);
    });
    const btnNameReadNow = $('btn-name-read-now');
    btnNameReadNow.addEventListener('click', () => {
      global.LauraAudio.playClick();
      const cfg = getNameConfig();
      global.LauraAudio.falarTexto(cfg.introSpeech, { triggerEl: btnNameReadNow });
    });
    $('btn-name-restart').addEventListener('click', () => {
      global.LauraAudio.playClick();
      startNameMode(state.nameMode.variant, true);
    });
    dom.nameSpeechBubble.addEventListener('click', () => {
      global.LauraAudio.falarTexto(getNameConfig().introSpeech, {
        triggerEl: dom.nameSpeechBubble
      });
    });
    const btnNameListenFinal = $('btn-name-listen-final');
    btnNameListenFinal.addEventListener('click', () => {
      global.LauraAudio.falarTexto(getNameConfig().celebrationSpeech, {
        triggerEl: btnNameListenFinal
      });
    });
    $('btn-name-again').addEventListener('click', () => {
      global.LauraAudio.playClick();
      startNameMode(state.nameMode.variant, true);
    });

    // Syllables controls
    const btnSylListen = $('btn-syl-listen');
    btnSylListen.addEventListener('click', () => {
      global.LauraAudio.speakSyllableResult(getCurrentSyllableItem(), {
        triggerEl: btnSylListen
      });
    });
    dom.eqResult.classList.add('is-clickable');
    dom.eqResult.title = 'Clique para ouvir a sílaba';
    dom.eqResult.addEventListener('click', () => {
      global.LauraAudio.playClick();
      const syl = getCurrentSyllableItem();
      const formula = global.LauraAudio.buildSyllableFormula(syl);
      global.LauraAudio.falarTexto(formula, {
        triggerEl: dom.eqResult
      });
    });
    const eqExample = $('eq-example');
    eqExample.classList.add('is-clickable');
    eqExample.title = 'Clique para ouvir o exemplo';
    eqExample.addEventListener('click', () => {
      global.LauraAudio.playClick();
      const syl = getCurrentSyllableItem();
      global.LauraAudio.falarTexto(`${syl.ttsSyllable} de ${syl.example}!`, {
        triggerEl: eqExample
      });
    });
    $('btn-syl-next').addEventListener('click', goToNextSyllable);

    // Modal close buttons & backdrop clicks
    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });
    [dom.modalLevels, dom.modalGallery, dom.modalSettings].forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });

    // Onboarding modal ("Qual é o seu nome?")
    if (dom.formOnboarding) {
      dom.formOnboarding.addEventListener('submit', (e) => {
        e.preventDefault();
        const res = loginAsUser(dom.inputOnboardingName.value, { speakGreeting: true });
        if (!res && dom.inputOnboardingName) {
          dom.inputOnboardingName.focus();
        }
      });
    }

    // Save child name inside Área dos Pais
    if (dom.btnSaveChildName && dom.inputChildName) {
      dom.btnSaveChildName.addEventListener('click', () => {
        const res = loginAsUser(dom.inputChildName.value, { speakGreeting: false });
        if (!res) {
          setHintMessage(dom.nameSettingHint, '⚠️ Digite pelo menos uma letra para o nome.', 'error');
          return;
        }
        global.LauraAudio.playClick();
        setHintMessage(
          dom.nameSettingHint,
          `✅ Perfil de ${res.profile.fullName} ativo (IP: ${state.ipHash}).`,
          'ok'
        );
      });
    }

    // Photo / Avatar controls
    const triggerPhotoPicker = () => {
      global.LauraAudio.playClick();
      if (dom.inputChildPhoto) dom.inputChildPhoto.click();
    };
    const btnHomePhotoUpload = $('btn-home-photo-upload');
    if (btnHomePhotoUpload) btnHomePhotoUpload.addEventListener('click', triggerPhotoPicker);
    const btnUploadPhoto = $('btn-upload-photo');
    if (btnUploadPhoto) btnUploadPhoto.addEventListener('click', triggerPhotoPicker);
    if (dom.inputChildPhoto) {
      dom.inputChildPhoto.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) processAndSaveChildPhoto(file);
        dom.inputChildPhoto.value = '';
      });
    }
    if (dom.btnUsePrincess) {
      dom.btnUsePrincess.addEventListener('click', () => {
        global.LauraAudio.playClick();
        state.settings.childPhotoDataUrl = '';
        saveStorage();
        renderChildAvatars();
        setHintMessage(dom.photoStatusHint, '👑 Usando a princesinha padrão!', 'ok');
      });
    }

    // Settings controls
    document.querySelectorAll('.voice-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.voiceMode = btn.dataset.voiceMode;
        global.LauraAudio.setVoiceMode(state.settings.voiceMode);
        document.querySelectorAll('.voice-mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        updateVoicePanelsVisibility();
        updateCacheStatusHint();
        saveStorage();
      });
    });
    if (dom.selectElVoice) {
      dom.selectElVoice.addEventListener('change', () => {
        state.settings.elevenLabsVoiceId = dom.selectElVoice.value;
        global.LauraAudio.setElevenLabsVoiceId(state.settings.elevenLabsVoiceId);
        saveStorage();
        if (dom.elVoicesHint) {
          const chosen = dom.selectElVoice.options[dom.selectElVoice.selectedIndex];
          dom.elVoicesHint.textContent = `Voz selecionada: ${chosen ? chosen.textContent : dom.selectElVoice.value}`;
        }
      });
    }
    const btnTestElVoice = $('btn-test-el-voice');
    if (btnTestElVoice) {
      btnTestElVoice.addEventListener('click', async () => {
        syncApiKeyFromInput();
        global.LauraAudio.resetElevenLabsState();
        setHintMessage(dom.elVoicesHint, 'Testando voz na ElevenLabs...', '');
        await global.LauraAudio.falarTexto(
          `Olá, ${getChildProfile().firstName}! Vamos formar a palavra bala!`,
          {
            triggerEl: btnTestElVoice
          }
        );
        updateCacheStatusHint();
        const err = global.LauraAudio.getLastElevenLabsError();
        const src = global.LauraAudio.getLastAudioSource();
        if (err) {
          setHintMessage(
            dom.elVoicesHint,
            `⚠️ ElevenLabs falhou (${err}) — usando fallback em português.`,
            'error'
          );
        } else if (src === 'elevenlabs' || src === 'elevenlabs-cache') {
          setHintMessage(
            dom.elVoicesHint,
            src === 'elevenlabs-cache'
              ? '✅ Voz da ElevenLabs tocando (do cache — 0 créditos gastos)!'
              : '✅ Voz da ElevenLabs funcionando perfeitamente!',
            'ok'
          );
        }
      });
    }
    const btnLoadElVoices = $('btn-load-el-voices');
    if (btnLoadElVoices) {
      btnLoadElVoices.addEventListener('click', async () => {
        syncApiKeyFromInput();
        btnLoadElVoices.disabled = true;
        setHintMessage(dom.elVoicesHint, 'Buscando vozes na sua conta ElevenLabs...', '');
        const res = await global.LauraAudio.fetchElevenLabsVoices();
        btnLoadElVoices.disabled = false;
        if (res.ok && res.voices.length) {
          loadedAccountVoices = res.voices;
          populateElevenLabsVoices();
          setHintMessage(
            dom.elVoicesHint,
            `✅ ${res.voices.length} voz(es) carregada(s) da sua conta ElevenLabs!`,
            'ok'
          );
        } else {
          setHintMessage(
            dom.elVoicesHint,
            `⚠️ Não foi possível listar a conta: ${res.error}`,
            'error'
          );
        }
      });
    }
    const btnToggleElKey = $('btn-toggle-el-key');
    if (btnToggleElKey && dom.inputElApiKey) {
      btnToggleElKey.addEventListener('click', () => {
        dom.inputElApiKey.type = dom.inputElApiKey.type === 'password' ? 'text' : 'password';
      });
    }
    const btnSaveElKey = $('btn-save-el-key');
    if (btnSaveElKey && dom.inputElApiKey) {
      btnSaveElKey.addEventListener('click', async () => {
        const newKey = dom.inputElApiKey.value.trim();
        state.settings.elevenLabsApiKey = newKey;
        global.LauraAudio.setElevenLabsApiKey(newKey);
        saveStorage();
        updateCacheStatusHint();
        if (!newKey) {
          setHintMessage(dom.elVoicesHint, 'Voltando para a chave padrão do arquivo audio.js.', '');
          return;
        }
        setHintMessage(dom.elVoicesHint, 'Chave salva! Verificando acesso na ElevenLabs...', '');
        const res = await global.LauraAudio.fetchElevenLabsVoices();
        if (res.ok && res.voices.length) {
          loadedAccountVoices = res.voices;
          populateElevenLabsVoices();
          setHintMessage(
            dom.elVoicesHint,
            `✅ Chave válida! ${res.voices.length} voz(es) carregada(s) — clique em "Testar 🔊".`,
            'ok'
          );
        } else if (/voices_read/i.test(res.error)) {
          setHintMessage(
            dom.elVoicesHint,
            'Chave salva! Clique em "Testar 🔊" para verificar a permissão Text to Speech.',
            ''
          );
        } else {
          setHintMessage(
            dom.elVoicesHint,
            `⚠️ Atenção ao validar a chave: ${res.error}`,
            'error'
          );
        }
      });
    }
    const btnTestOfflineVoice = $('btn-test-offline-voice');
    if (btnTestOfflineVoice) {
      btnTestOfflineVoice.addEventListener('click', async () => {
        await global.LauraAudio.falarTexto(
          `Olá, ${getChildProfile().firstName}! Vamos formar a palavra bala!`,
          {
            triggerEl: btnTestOfflineVoice
          }
        );
      });
    }
    dom.selectVoice.addEventListener('change', () => {
      state.settings.voiceURI = dom.selectVoice.value;
      global.LauraAudio.setVoice(state.settings.voiceURI);
      saveStorage();
    });
    const btnTestVoice = $('btn-test-voice');
    btnTestVoice.addEventListener('click', async () => {
      await global.LauraAudio.falarTexto(
        `Olá, ${getChildProfile().firstName}! Vamos formar a palavra bala!`,
        {
          triggerEl: btnTestVoice
        }
      );
      updateCacheStatusHint();
    });
    document.querySelectorAll('.rate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.rate = Number(btn.dataset.rate);
        global.LauraAudio.setRate(state.settings.rate);
        document.querySelectorAll('.rate-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        saveStorage();
      });
    });
    dom.toggleSpeech.addEventListener('change', () => {
      state.settings.speechEnabled = dom.toggleSpeech.checked;
      global.LauraAudio.setEnabled(state.settings.speechEnabled);
      saveStorage();
    });
    if (dom.btnMicSkip) {
      dom.btnMicSkip.addEventListener('click', () => {
        global.LauraAudio.playClick();
        if (global.LauraMic) global.LauraMic.skip();
      });
    }
    if (dom.toggleMicRepeat) {
      dom.toggleMicRepeat.addEventListener('change', () => {
        state.settings.micRepeatEnabled = dom.toggleMicRepeat.checked;
        if (!state.settings.micRepeatEnabled && global.LauraMic) {
          global.LauraMic.releaseStream();
        }
        saveStorage();
      });
    }
    if (dom.btnTestMic) {
      dom.btnTestMic.addEventListener('click', async () => {
        if (!global.LauraMic) return;
        dom.btnTestMic.disabled = true;
        setHintMessage(dom.micSettingHint, 'Fale algo por 2 segundos para testar...', '');
        const res = await global.LauraMic.testMicrophone((lvl) => {
          if (lvl > 0.25 && dom.micSettingHint) {
            setHintMessage(dom.micSettingHint, '🎤 Estou ouvindo sua voz!', 'ok');
          }
        });
        dom.btnTestMic.disabled = false;
        if (res.ok) {
          setHintMessage(
            dom.micSettingHint,
            res.heardVoice
              ? '✅ Microfone funcionando! (voz detectada)'
              : '✅ Microfone liberado! (nenhuma voz alta detectada no teste)',
            'ok'
          );
        } else {
          setHintMessage(
            dom.micSettingHint,
            `⚠️ ${res.error || 'Não foi possível testar o microfone.'}`,
            'error'
          );
        }
      });
    }
    dom.toggleKeyHint.addEventListener('change', () => {
      state.settings.showKeyHint = dom.toggleKeyHint.checked;
      saveStorage();
      refreshCurrentScreenVisuals();
    });
    dom.toggleGhost.addEventListener('change', () => {
      state.settings.showGhostLetter = dom.toggleGhost.checked;
      saveStorage();
      refreshCurrentScreenVisuals();
    });
    dom.toggleSfx.addEventListener('change', () => {
      state.settings.sfxEnabled = dom.toggleSfx.checked;
      global.LauraAudio.setSfxEnabled(state.settings.sfxEnabled);
      saveStorage();
    });
    // Stories controls
    if (dom.btnStoriesBack) {
      dom.btnStoriesBack.addEventListener('click', () => {
        global.LauraAudio.playClick();
        showStoriesLibrary();
      });
    }
    if (dom.btnStoryModeListen) {
      dom.btnStoryModeListen.addEventListener('click', () => {
        global.LauraAudio.playClick();
        setStoryPlayMode('listen');
      });
    }
    if (dom.btnStoryModeWord) {
      dom.btnStoryModeWord.addEventListener('click', () => {
        global.LauraAudio.playClick();
        setStoryPlayMode('word');
      });
    }
    if (dom.btnStoryModeSentence) {
      dom.btnStoryModeSentence.addEventListener('click', () => {
        global.LauraAudio.playClick();
        setStoryPlayMode('sentence');
      });
    }
    if (dom.btnStoryPrev) {
      dom.btnStoryPrev.addEventListener('click', () => {
        global.LauraAudio.playClick();
        goToPrevStoryPage();
      });
    }
    if (dom.btnStoryNext) {
      dom.btnStoryNext.addEventListener('click', () => {
        global.LauraAudio.playClick();
        goToNextStoryPage();
      });
    }
    if (dom.btnStoryListenPage) {
      dom.btnStoryListenPage.addEventListener('click', () => {
        global.LauraAudio.playClick();
        state.storyMode.playingAll = false;
        updateStoryPlayAllButton();
        playCurrentStoryPageAudio(state.runId, dom.btnStoryListenPage);
      });
    }
    if (dom.storySceneVisual) {
      dom.storySceneVisual.addEventListener('click', () => {
        global.LauraAudio.playClick();
        playCurrentStoryPageAudio(state.runId, dom.storySceneVisual);
      });
    }
    if (dom.btnStoryPlayAll) {
      dom.btnStoryPlayAll.addEventListener('click', () => {
        global.LauraAudio.playClick();
        toggleStoryPlayAll();
      });
    }

    $('btn-reset-progress').addEventListener('click', () => {
      if (
        window.confirm(
          `Tem certeza que deseja zerar todas as estrelinhas de ${getChildProfile().firstName}?`
        )
      ) {
        state.progress = cloneDefaultProgress();
        saveStorage();
        updateStarsAndBadges();
        closeAllModals();
        refreshCurrentScreenVisuals();
      }
    });

    window.addEventListener('keydown', onKeyDown);
  }

  async function init() {
    cacheDom();
    loadStorage();
    applySettingsToAudio();

    applyChildProfileUI();
    $('card-art-words').innerHTML = global.LauraIllustrations.getIllustration('bala');

    buildKeyboard(dom.wordKeyboard);
    buildKeyboard(dom.nameKeyboard);
    buildKeyboard(dom.syllableKeyboard);
    if (dom.storyKeyboard) buildKeyboard(dom.storyKeyboard);

    global.LauraAudio.initVoices(populateVoices);
    global.LauraAudio.setStateChangeListener((status, _el, source) => {
      if (dom.modalSettings.classList.contains('hidden')) return;
      if (status === 'playing') {
        updateCacheStatusHint();
        if (state.settings.voiceMode === 'elevenlabs') {
          if (source === 'elevenlabs' || source === 'elevenlabs-cache') {
            setHintMessage(
              dom.elVoicesHint,
              source === 'elevenlabs-cache'
                ? '✅ Voz da ElevenLabs tocando (do cache — 0 créditos gastos)!'
                : '✅ Voz da ElevenLabs tocando!',
              'ok'
            );
          } else {
            const err = global.LauraAudio.getLastElevenLabsError();
            setHintMessage(
              dom.elVoicesHint,
              `⚠️ ElevenLabs falhou (${err || 'erro'}) — usando fallback do Windows/navegador.`,
              'error'
            );
          }
        }
      }
    });
    bindEvents();
    updateStarsAndBadges();

    await resolveClientIpHash();

    // Sessão ativa apenas enquanto a aba/app está aberto; ao fechar, pede o nome novamente.
    const activeSessionName = getSessionUserName();
    const restored = activeSessionName
      ? loginAsUser(activeSessionName, { speakGreeting: false })
      : null;

    if (!restored) {
      dom.modalOnboarding.classList.remove('hidden');
      setTimeout(() => {
        if (dom.inputOnboardingName) dom.inputOnboardingName.focus();
      }, 120);
    }
  }

  global.LauraApp = {
    init,
    showScreen,
    getState: () => state
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
