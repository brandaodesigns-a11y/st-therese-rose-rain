/* ============================================================
   St. Thérèse of Lisieux: Shower of Roses — Bilingual Game Engine
   ============================================================ */
(function () {
  const SAVE_KEY = 'st_therese_rose_rain_save_v1';
  const LANG_KEY = 'st_therese_rose_rain_lang_v1';

  // DOM References
  const el = {
    canvas: document.getElementById('bgCanvas'),
    demoBar: document.getElementById('demoBar'),
    demoPill: document.getElementById('demoPill'),
    demoStatusText: document.getElementById('demoStatusText'),
    btnDemoPause: document.getElementById('btnDemoPause'),
    btnDemoTakeover: document.getElementById('btnDemoTakeover'),

    hud: document.getElementById('hud'),
    btnHome: document.getElementById('btnHome'),
    hudChapterNum: document.getElementById('hudChapterNum'),
    hudChapterTitle: document.getElementById('hudChapterTitle'),
    roseCounter: document.getElementById('roseCounter'),
    hudRoses: document.getElementById('hudRoses'),
    btnLangHud: document.getElementById('btnLangHud'),
    btnVaultHud: document.getElementById('btnVaultHud'),
    btnSound: document.getElementById('btnSound'),

    screenTitle: document.getElementById('screenTitle'),
    screenStory: document.getElementById('screenStory'),
    screenVault: document.getElementById('screenVault'),

    titleBadge: document.getElementById('titleBadge'),
    btnLangTitle: document.getElementById('btnLangTitle'),
    titleMain: document.getElementById('titleMain'),
    titleSub: document.getElementById('titleSub'),
    titleDesc: document.getElementById('titleDesc'),
    btnStart: document.getElementById('btnStart'),
    btnContinue: document.getElementById('btnContinue'),
    btnWatchDemo: document.getElementById('btnWatchDemo'),
    btnOpenVault: document.getElementById('btnOpenVault'),
    demoCountdownBox: document.getElementById('demoCountdownBox'),
    demoCountdownText: document.getElementById('demoCountdownText'),
    btnCancelCountdown: document.getElementById('btnCancelCountdown'),

    chapterDots: document.getElementById('chapterDots'),
    sceneBackdrop: document.getElementById('sceneBackdrop'),
    sceneYearTag: document.getElementById('sceneYearTag'),
    charAura: document.getElementById('charAura'),
    charSprite: document.getElementById('charSprite'),
    floatingReaction: document.getElementById('floatingReaction'),
    miniGameLayer: document.getElementById('miniGameLayer'),

    dialoguePanel: document.getElementById('dialoguePanel'),
    speakerName: document.getElementById('speakerName'),
    stepHint: document.getElementById('stepHint'),
    dialogueText: document.getElementById('dialogueText'),
    choicesBox: document.getElementById('choicesBox'),
    continueRow: document.getElementById('continueRow'),
    btnNextLine: document.getElementById('btnNextLine'),

    reflectionModal: document.getElementById('reflectionModal'),
    reflectionEyebrow: document.getElementById('reflectionEyebrow'),
    reflectionImg: document.getElementById('reflectionImg'),
    reflectionTitle: document.getElementById('reflectionTitle'),
    reflectionQuote: document.getElementById('reflectionQuote'),
    reflectionBody: document.getElementById('reflectionBody'),
    reflectionBadgeEarned: document.getElementById('reflectionBadgeEarned'),
    btnReflectionNext: document.getElementById('btnReflectionNext'),

    vaultTitle: document.getElementById('vaultTitle'),
    vaultProgressText: document.getElementById('vaultProgressText'),
    btnLangVault: document.getElementById('btnLangVault'),
    btnVaultBack: document.getElementById('btnVaultBack'),
    tabBtnSsr: document.getElementById('tabBtnSsr'),
    tabBtnPhoto: document.getElementById('tabBtnPhoto'),
    tabBtnBadges: document.getElementById('tabBtnBadges'),
    ssrFlipCard: document.getElementById('ssrFlipCard'),
    btnFlipCard: document.getElementById('btnFlipCard'),
    prayerHeading: document.getElementById('prayerHeading'),
    prayerP1: document.getElementById('prayerP1'),
    prayerP2: document.getElementById('prayerP2'),
    prayerP3: document.getElementById('prayerP3'),
    prayerAmen: document.getElementById('prayerAmen'),
    btnShowerBlessing: document.getElementById('btnShowerBlessing'),
    bioTag: document.getElementById('bioTag'),
    bioHeading: document.getElementById('bioHeading'),
    bioYears: document.getElementById('bioYears'),
    bioP1: document.getElementById('bioP1'),
    bioP2: document.getElementById('bioP2'),
    badgesGrid: document.getElementById('badgesGrid')
  };

  // Language State
  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return 'zh';
  }

  let currentLang = loadLang();

  function T() {
    return window.I18N[currentLang] || window.I18N.zh;
  }

  function getChapters() {
    return currentLang === 'en' ? window.STORY_CHAPTERS_EN : window.STORY_CHAPTERS_ZH;
  }

  // Persistent Player State
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          chapterIdx: Number.isInteger(parsed.chapterIdx) ? parsed.chapterIdx : 0,
          completed: Array.isArray(parsed.completed) ? parsed.completed : [],
          roses: Number.isFinite(parsed.roses) ? parsed.roses : 0
        };
      }
    } catch (_) {}
    return { chapterIdx: 0, completed: [], roses: 0 };
  }

  let playerSave = loadSave();

  function persistSave() {
    if (state.demoMode) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(playerSave));
    } catch (_) {}
  }

  // Live Runtime State
  const state = {
    screen: 'title',
    returnScreen: 'title',
    chapterIdx: 0,
    stepIdx: 0,
    roses: playerSave.roses,
    completed: [...playerSave.completed],

    typingTimer: null,
    fullText: '',
    isTyping: false,
    inChoiceReply: false,
    selectedChoiceIdx: 0,
    activeMiniGame: null,
    reflectionOpen: false,

    demoMode: false,
    demoPaused: false,
    demoRunId: 0,
    countdownSec: 8,
    countdownTimer: null,
    countdownCancelled: false
  };

  /* ============================================================
     0. Instant Bilingual UI Application
     ============================================================ */
  function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (_) {}
    window.RoseAudio.playSoftTap();
    applyLanguage(true);
  }

  function applyLanguage(liveRefresh = false) {
    const t = T();
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-Hant';
    document.title = t.pageTitle;

    // Language pills
    el.btnLangTitle.textContent = t.langBtnFull;
    el.btnLangVault.textContent = t.langBtnFull;
    el.btnLangHud.textContent = t.langBtnShort;

    // Title screen
    el.titleBadge.textContent = t.titleBadge;
    el.titleMain.textContent = t.titleMain;
    el.titleSub.textContent = t.titleSub;
    el.titleDesc.textContent = t.titleDesc;
    el.btnStart.textContent = t.btnStart;
    el.btnWatchDemo.textContent = t.btnWatchDemo;
    el.btnOpenVault.textContent = t.btnOpenVault;
    el.btnCancelCountdown.textContent = t.btnCancelCountdown;
    el.demoCountdownText.textContent = t.countdownText(state.countdownSec);
    updateTitleContinueButton();

    // Demo bar
    el.demoPill.textContent = t.demoPill;
    el.btnDemoPause.textContent = state.demoPaused ? t.demoResume : t.demoPause;
    el.btnDemoTakeover.textContent = t.demoTakeover;

    // HUD tooltips & continue button
    el.btnHome.title = t.hudHomeTitle;
    el.roseCounter.title = t.hudRoseTitle;
    el.btnVaultHud.title = t.hudVaultTitle;
    el.btnSound.title = t.hudSoundTitle;
    el.btnNextLine.textContent = t.btnNextLine;

    // Reflection eyebrow
    el.reflectionEyebrow.textContent = t.reflectionEyebrow;

    // Vault static texts
    el.vaultTitle.textContent = t.vaultTitle;
    el.btnVaultBack.textContent = t.vaultBack;
    el.tabBtnSsr.textContent = t.tabSsr;
    el.tabBtnPhoto.textContent = t.tabPhoto;
    el.tabBtnBadges.textContent = t.tabBadges;
    const isFlipped = el.ssrFlipCard.classList.contains('flipped');
    el.btnFlipCard.textContent = isFlipped ? t.flipToFront : t.flipToBack;
    el.btnShowerBlessing.textContent = t.btnShowerBlessing;

    el.prayerHeading.textContent = t.prayerHeading;
    el.prayerP1.textContent = t.prayerP1;
    el.prayerP2.textContent = t.prayerP2;
    el.prayerP3.textContent = t.prayerP3;
    el.prayerAmen.textContent = t.prayerAmen;

    el.bioTag.textContent = t.bioTag;
    el.bioHeading.textContent = t.bioHeading;
    el.bioYears.textContent = t.bioYears;
    el.bioP1.textContent = t.bioP1;
    el.bioP2.textContent = t.bioP2;

    if (!liveRefresh) return;

    // Live-refresh active view in place without losing progress!
    if (state.screen === 'vault') {
      renderVault();
    } else if (state.screen === 'story') {
      const chapters = getChapters();
      const ch = chapters[state.chapterIdx];
      el.sceneYearTag.textContent = ch.yearTag;
      updateHud();
      renderChapterDots();

      if (state.reflectionOpen) {
        fillReflectionContent(ch);
      } else if (state.activeMiniGame && typeof state.activeMiniGame.refreshLang === 'function') {
        const step = ch.steps[state.stepIdx];
        el.speakerName.textContent = step.title;
        el.stepHint.textContent = t.hintMiniGame;
        el.dialogueText.textContent = step.instruction;
        state.activeMiniGame.refreshLang(step);
      } else {
        const step = ch.steps[state.stepIdx];
        if (step && step.type === 'line') {
          el.speakerName.textContent = step.speaker;
          el.stepHint.textContent = t.hintNext;
          if (step.reaction) el.floatingReaction.textContent = step.reaction;
          instantReplaceDialogue(step.text);
        } else if (step && step.type === 'choice') {
          if (state.inChoiceReply) {
            const opt = step.options[state.selectedChoiceIdx] || step.options[0];
            el.speakerName.textContent = opt.replySpeaker;
            el.stepHint.textContent = t.hintNext;
            el.floatingReaction.textContent = t.rosesEarned(opt.roses);
            instantReplaceDialogue(opt.replyText);
          } else {
            el.speakerName.textContent = step.speaker;
            el.stepHint.textContent = t.hintChoice;
            instantReplaceDialogue(step.prompt);
            el.choicesBox.innerHTML = '';
            renderChoices(step);
          }
        }
      }
    }
  }

  function instantReplaceDialogue(text) {
    if (state.typingTimer) {
      clearInterval(state.typingTimer);
      state.typingTimer = null;
    }
    state.isTyping = false;
    state.fullText = text;
    el.dialogueText.textContent = text;
  }

  /* ============================================================
     1. Ambient Canvas: Stained-Glass Sparkles & Falling Rose Petals
     ============================================================ */
  const petals = [];
  const sparkles = [];
  let ctx2d = el.canvas.getContext('2d');

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.canvas.width = window.innerWidth * dpr;
    el.canvas.height = window.innerHeight * dpr;
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makePetal(x, y, burst = false) {
    const colors = ['#f48fb1', '#e86b86', '#ffccd5', '#f5c96b', '#d84369'];
    return {
      x: x !== undefined ? x : Math.random() * window.innerWidth,
      y: y !== undefined ? y : -20 - Math.random() * window.innerHeight * 0.4,
      vx: burst ? (Math.random() - 0.5) * 4.2 : (Math.random() - 0.5) * 0.7,
      vy: burst ? -1.8 - Math.random() * 2.4 : 0.65 + Math.random() * 0.95,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.036,
      size: burst ? 8 + Math.random() * 7 : 6 + Math.random() * 6.5,
      alpha: burst ? 0.92 : 0.44 + Math.random() * 0.28,
      color: colors[Math.floor(Math.random() * colors.length)],
      burst
    };
  }

  function burstRoses(count = 20, cx = window.innerWidth / 2, cy = window.innerHeight * 0.42) {
    for (let i = 0; i < count; i++) {
      petals.push(makePetal(cx + (Math.random() - 0.5) * 140, cy + (Math.random() - 0.5) * 70, true));
    }
  }

  function initAmbient() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    for (let i = 0; i < 28; i++) {
      const p = makePetal();
      p.y = Math.random() * window.innerHeight;
      petals.push(p);
    }
    for (let i = 0; i < 28; i++) {
      sparkles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2
      });
    }

    function loop(t) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx2d.clearRect(0, 0, w, h);

      for (const s of sparkles) {
        const a = 0.14 + 0.25 * (0.5 + 0.5 * Math.sin(t * 0.0018 + s.phase));
        ctx2d.fillStyle = `rgba(255, 232, 175, ${a.toFixed(3)})`;
        ctx2d.beginPath();
        ctx2d.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx2d.fill();
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.x += p.vx + Math.sin(t * 0.0012 + i) * 0.3;
        p.y += p.vy;
        if (p.burst) {
          p.vy += 0.055;
          p.alpha -= 0.0055;
        }
        p.rot += p.vrot;

        if (p.alpha <= 0.02 || p.y > h + 30) {
          if (p.burst) {
            petals.splice(i, 1);
            continue;
          } else {
            p.x = Math.random() * w;
            p.y = -18;
          }
        }

        ctx2d.save();
        ctx2d.translate(p.x, p.y);
        ctx2d.rotate(p.rot);
        ctx2d.globalAlpha = Math.max(0, p.alpha);
        ctx2d.fillStyle = p.color;
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      }

      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ============================================================
     2. Pause-Aware Demo Scheduler
     ============================================================ */
  function waitDemo(ms, runId) {
    return new Promise((resolve) => {
      let elapsed = 0;
      const tick = 100;
      const iv = setInterval(() => {
        if (!state.demoMode || state.demoRunId !== runId) {
          clearInterval(iv);
          resolve(false);
          return;
        }
        if (!state.demoPaused) {
          elapsed += tick;
          if (elapsed >= ms) {
            clearInterval(iv);
            resolve(true);
          }
        }
      }, tick);
    });
  }

  function setDemoStatus(msg) {
    el.demoStatusText.textContent = msg;
  }

  function stopTitleCountdown() {
    if (state.countdownTimer) {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
    }
    state.countdownCancelled = true;
    el.demoCountdownBox.classList.add('hidden');
  }

  function startTitleCountdown() {
    if (state.countdownCancelled) return;
    if (state.countdownTimer) clearInterval(state.countdownTimer);
    state.countdownSec = 8;
    el.demoCountdownBox.classList.remove('hidden');
    el.demoCountdownText.textContent = T().countdownText(state.countdownSec);

    state.countdownTimer = setInterval(() => {
      if (state.screen !== 'title' || state.demoMode) {
        clearInterval(state.countdownTimer);
        state.countdownTimer = null;
        return;
      }
      state.countdownSec -= 1;
      if (state.countdownSec <= 0) {
        clearInterval(state.countdownTimer);
        state.countdownTimer = null;
        startDemoMode();
      } else {
        el.demoCountdownText.textContent = T().countdownText(state.countdownSec);
      }
    }, 1000);
  }

  function startDemoMode() {
    stopTitleCountdown();
    state.demoMode = true;
    state.demoPaused = false;
    state.demoRunId += 1;
    const runId = state.demoRunId;

    state.roses = 0;
    state.completed = [];

    el.demoBar.classList.remove('hidden');
    el.hud.classList.add('demo-active');
    el.screenStory.classList.add('demo-active');
    el.btnDemoPause.textContent = T().demoPause;

    showScreen('story');
    loadChapter(0, 0);
    runDemoLoop(runId);
  }

  function stopDemoMode(takeover = false) {
    state.demoMode = false;
    state.demoPaused = false;
    state.demoRunId += 1;

    el.demoBar.classList.add('hidden');
    el.hud.classList.remove('demo-active');
    el.screenStory.classList.remove('demo-active');

    if (takeover) {
      state.roses = playerSave.roses;
      state.completed = [...playerSave.completed];
      updateHud();
      renderChapterDots();
      window.RoseAudio.playSoftTap();
    }
  }

  async function runDemoLoop(runId) {
    while (state.demoMode && state.demoRunId === runId) {
      if (state.isTyping) {
        const ok = await waitDemo(250, runId);
        if (!ok) return;
        continue;
      }

      if (state.reflectionOpen) {
        setDemoStatus(T().demoReflection);
        const ok = await waitDemo(11000, runId);
        if (!ok) return;
        el.btnReflectionNext.click();
        continue;
      }

      if (state.activeMiniGame) {
        setDemoStatus(T().demoMiniGame);
        const ok = await waitDemo(1700, runId);
        if (!ok) return;
        if (state.activeMiniGame && typeof state.activeMiniGame.demoStep === 'function') {
          await state.activeMiniGame.demoStep(runId);
        }
        continue;
      }

      if (state.screen === 'vault') {
        setDemoStatus(T().demoVault);
        const ok1 = await waitDemo(5000, runId);
        if (!ok1) return;
        el.ssrFlipCard.classList.toggle('flipped');
        window.RoseAudio.playFlip();
        const ok2 = await waitDemo(8500, runId);
        if (!ok2) return;
        el.ssrFlipCard.classList.remove('flipped');
        showScreen('story');
        loadChapter(0, 0);
        continue;
      }

      const chapter = getChapters()[state.chapterIdx];
      const step = chapter && chapter.steps[state.stepIdx];

      if (step && step.type === 'choice' && !state.inChoiceReply) {
        setDemoStatus(T().demoChoiceThink);
        const ok1 = await waitDemo(3400, runId);
        if (!ok1) return;
        const firstChoice = el.choicesBox.querySelector('.choice-btn');
        if (firstChoice) {
          firstChoice.classList.add('demo-selected');
          setDemoStatus(T().demoChoicePick);
          const ok2 = await waitDemo(2200, runId);
          if (!ok2) return;
          firstChoice.click();
        }
        continue;
      }

      setDemoStatus(chapter ? T().demoReadingChapter(chapter.numLabel, chapter.title) : '');
      const charFactor = currentLang === 'en' ? 45 : 105;
      const readMs = Math.min(8200, Math.max(4800, state.fullText.length * charFactor));
      const ok = await waitDemo(readMs, runId);
      if (!ok) return;
      advanceStory();
    }
  }

  /* ============================================================
     3. Navigation & UI Helpers
     ============================================================ */
  function showScreen(name) {
    state.screen = name;
    el.screenTitle.classList.toggle('active', name === 'title');
    el.screenStory.classList.toggle('active', name === 'story');
    el.screenVault.classList.toggle('active', name === 'vault');
    el.hud.classList.toggle('hidden', name !== 'story');

    if (name === 'title') {
      updateTitleContinueButton();
    } else if (name === 'vault') {
      renderVault();
    }
  }

  function updateTitleContinueButton() {
    const chapters = getChapters();
    const hasProgress = playerSave.chapterIdx > 0 || playerSave.completed.length > 0;
    el.btnContinue.classList.toggle('hidden', !hasProgress);
    if (hasProgress) {
      const ch = chapters[Math.min(playerSave.chapterIdx, chapters.length - 1)];
      el.btnContinue.textContent = `${T().btnContinuePrefix}（${ch.numLabel}：${ch.title}）`;
    }
  }

  function addRoses(amount) {
    state.roses += amount;
    if (!state.demoMode) {
      playerSave.roses = state.roses;
      persistSave();
    }
    el.hudRoses.textContent = String(state.roses);
    burstRoses(14);
  }

  function updateHud() {
    const ch = getChapters()[state.chapterIdx];
    if (!ch) return;
    el.hudChapterNum.textContent = ch.numLabel;
    el.hudChapterTitle.textContent = ch.title;
    el.hudRoses.textContent = String(state.roses);
  }

  function renderChapterDots() {
    el.chapterDots.innerHTML = '';
    getChapters().forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isDone = state.completed.includes(ch.id);
      const isActive = idx === state.chapterIdx;
      btn.className = `ch-dot${isActive ? ' active' : ''}${isDone ? ' done' : ''}`;
      btn.innerHTML = `<span>${isDone ? '🌹' : ch.id}</span><span class="dot-label">${ch.title}</span>`;
      btn.title = `${ch.numLabel}: ${ch.title}`;
      btn.addEventListener('click', () => {
        if (state.demoMode) stopDemoMode(true);
        window.RoseAudio.playSoftTap();
        loadChapter(idx, 0);
      });
      el.chapterDots.appendChild(btn);
    });
  }

  /* ============================================================
     4. Story Runner & Typewriter
     ============================================================ */
  function setSprite(filename, aura = 'warm', reaction = '') {
    el.charSprite.src = `./assets/${filename}`;
    el.charSprite.classList.remove('pop');
    void el.charSprite.offsetWidth;
    el.charSprite.classList.add('pop');

    el.charAura.className = `char-aura aura-${aura}`;

    if (reaction) {
      el.floatingReaction.textContent = reaction;
      el.floatingReaction.classList.add('show');
    } else {
      el.floatingReaction.classList.remove('show');
    }
  }

  function typeText(text, onDone) {
    if (state.typingTimer) clearInterval(state.typingTimer);
    state.fullText = text;
    state.isTyping = true;
    el.dialogueText.textContent = '';

    let i = 0;
    const isEn = currentLang === 'en';
    const speed = state.demoMode ? (isEn ? 32 : 62) : (isEn ? 16 : 28);
    state.typingTimer = setInterval(() => {
      if (state.demoMode && state.demoPaused) return;
      i += 1;
      el.dialogueText.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(state.typingTimer);
        state.typingTimer = null;
        state.isTyping = false;
        if (onDone) onDone();
      }
    }, speed);
  }

  function finishTypingImmediately() {
    if (!state.isTyping) return false;
    if (state.typingTimer) clearInterval(state.typingTimer);
    state.typingTimer = null;
    state.isTyping = false;
    el.dialogueText.textContent = state.fullText;
    return true;
  }

  function loadChapter(chapterIdx, stepIdx = 0) {
    const chapters = getChapters();
    state.chapterIdx = Math.max(0, Math.min(chapterIdx, chapters.length - 1));
    state.stepIdx = stepIdx;
    state.inChoiceReply = false;
    state.activeMiniGame = null;
    state.reflectionOpen = false;
    el.reflectionModal.classList.add('hidden');
    el.miniGameLayer.classList.add('hidden');

    if (!state.demoMode) {
      playerSave.chapterIdx = state.chapterIdx;
      persistSave();
    }

    const ch = chapters[state.chapterIdx];
    el.sceneBackdrop.className = `scene-backdrop ${ch.theme}`;
    el.sceneYearTag.textContent = ch.yearTag;
    updateHud();
    renderChapterDots();
    renderCurrentStep();
  }

  function renderCurrentStep() {
    const ch = getChapters()[state.chapterIdx];
    const step = ch.steps[state.stepIdx];

    if (!step) {
      openReflectionModal(ch);
      return;
    }

    el.miniGameLayer.classList.add('hidden');
    state.activeMiniGame = null;
    el.choicesBox.classList.add('hidden');
    el.choicesBox.innerHTML = '';
    el.continueRow.classList.remove('hidden');

    if (step.type === 'line') {
      el.speakerName.textContent = step.speaker;
      el.stepHint.textContent = T().hintNext;
      setSprite(step.sprite, step.aura || 'warm', step.reaction || '');
      typeText(step.text);
    } else if (step.type === 'choice') {
      state.inChoiceReply = false;
      el.speakerName.textContent = step.speaker;
      el.stepHint.textContent = T().hintChoice;
      setSprite(step.sprite, 'warm', '');
      el.continueRow.classList.add('hidden');
      typeText(step.prompt, () => renderChoices(step));
      renderChoices(step);
    } else if (step.type === 'minigame') {
      el.speakerName.textContent = step.title;
      el.stepHint.textContent = T().hintMiniGame;
      el.dialogueText.textContent = step.instruction;
      el.continueRow.classList.add('hidden');
      launchMiniGame(step);
    }
  }

  function renderChoices(step) {
    if (el.choicesBox.childElementCount > 0) return;
    el.choicesBox.classList.remove('hidden');
    step.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = `${idx + 1}. ${opt.label}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const latestStep = getChapters()[state.chapterIdx].steps[state.stepIdx];
        const latestOpt = (latestStep && latestStep.options && latestStep.options[idx]) || opt;
        window.RoseAudio.playChoice();
        state.inChoiceReply = true;
        state.selectedChoiceIdx = idx;
        el.choicesBox.classList.add('hidden');
        el.continueRow.classList.remove('hidden');
        el.speakerName.textContent = latestOpt.replySpeaker;
        el.stepHint.textContent = T().hintNext;
        setSprite(latestOpt.replySprite, 'rose', T().rosesEarned(latestOpt.roses));
        addRoses(latestOpt.roses);
        typeText(latestOpt.replyText);
      });
      el.choicesBox.appendChild(btn);
    });
  }

  function advanceStory() {
    if (state.reflectionOpen || state.activeMiniGame) return;
    const ch = getChapters()[state.chapterIdx];
    const step = ch.steps[state.stepIdx];

    if (state.isTyping) {
      finishTypingImmediately();
      return;
    }

    if (step && step.type === 'choice' && !state.inChoiceReply) {
      return;
    }

    window.RoseAudio.playSoftTap();
    state.inChoiceReply = false;
    state.stepIdx += 1;
    renderCurrentStep();
  }

  function fillReflectionContent(ch) {
    const chapters = getChapters();
    const ref = ch.reflection;
    el.reflectionImg.src = `./assets/${ref.img}`;
    el.reflectionTitle.textContent = ref.title;
    el.reflectionQuote.textContent = ref.quote;
    el.reflectionBody.textContent = ref.body;
    el.reflectionBadgeEarned.textContent = ref.badgeText;
    el.btnReflectionNext.textContent = ref.isFinale
      ? T().reflectionOpenVault
      : T().reflectionNextChapter(chapters[state.chapterIdx + 1].title);
  }

  function openReflectionModal(ch) {
    state.reflectionOpen = true;
    window.RoseAudio.playChapterBell();
    burstRoses(28);

    if (!state.completed.includes(ch.id)) {
      state.completed.push(ch.id);
      if (!state.demoMode) {
        playerSave.completed = [...state.completed];
        persistSave();
      }
    }
    renderChapterDots();
    fillReflectionContent(ch);
    el.reflectionModal.classList.remove('hidden');
  }

  /* ============================================================
     5. Five Custom Interactive Mini-Games (Live Bilingual Refresh!)
     ============================================================ */
  function finishMiniGame(bonusRoses = 3) {
    window.RoseAudio.playRoseBloom();
    addRoses(bonusRoses);
    state.activeMiniGame = null;
    el.miniGameLayer.classList.add('hidden');
    state.stepIdx += 1;
    renderCurrentStep();
  }

  function launchMiniGame(step) {
    el.miniGameLayer.innerHTML = '';
    el.miniGameLayer.classList.remove('hidden');

    if (step.gameType === 'starlight' || step.gameType === 'scatter') {
      let curStep = step;
      const items = step.gameType === 'starlight' ? step.items : step.deeds;
      let collected = 0;

      el.miniGameLayer.innerHTML = `
        <div class="mg-header">
          <div class="mg-title" id="mgTitle">${step.title}</div>
          <div class="mg-progress" id="mgProg">0 / ${items.length}</div>
        </div>
        <p class="mg-instruction" id="mgInst">${step.instruction}</p>
        <div class="mg-arena">
          <div class="mg-grid" id="mgGrid"></div>
        </div>
      `;

      const titleEl = el.miniGameLayer.querySelector('#mgTitle');
      const instEl = el.miniGameLayer.querySelector('#mgInst');
      const prog = el.miniGameLayer.querySelector('#mgProg');
      const grid = el.miniGameLayer.querySelector('#mgGrid');
      const buttons = [];

      items.forEach((label, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mg-bubble';
        b.style.animationDelay = `${idx * 0.22}s`;
        b.textContent = label;
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          if (b.classList.contains('collected')) return;
          b.classList.add('collected');
          b.textContent = curStep.gameType === 'starlight' ? T().mgStarlightDone : T().mgScatterDone;
          collected += 1;
          prog.textContent = `${collected} / ${items.length}`;
          window.RoseAudio.playRoseBloom();
          addRoses(1);
          if (collected >= items.length) {
            setTimeout(() => finishMiniGame(2), 550);
          }
        });
        grid.appendChild(b);
        buttons.push(b);
      });

      state.activeMiniGame = {
        refreshLang: (newStep) => {
          curStep = newStep;
          titleEl.textContent = newStep.title;
          instEl.textContent = newStep.instruction;
          const newItems = newStep.gameType === 'starlight' ? newStep.items : newStep.deeds;
          buttons.forEach((b, idx) => {
            b.textContent = b.classList.contains('collected')
              ? (newStep.gameType === 'starlight' ? T().mgStarlightDone : T().mgScatterDone)
              : newItems[idx];
          });
        },
        triggerKey: () => {
          const next = buttons.find((b) => !b.classList.contains('collected'));
          if (next) next.click();
        },
        demoStep: async (runId) => {
          const next = buttons.find((b) => !b.classList.contains('collected'));
          if (!next) return;
          next.classList.add('demo-focus');
          const ok = await waitDemo(900, runId);
          if (!ok) return;
          next.classList.remove('demo-focus');
          next.click();
        }
      };
    } else if (step.gameType === 'pilgrimage') {
      let cur = 0;
      let ms = step.milestones;

      el.miniGameLayer.innerHTML = `
        <div class="mg-header">
          <div class="mg-title" id="mgTitle">${step.title}</div>
          <div class="mg-progress" id="mgProg">0 / ${ms.length} ${T().mgUnitSteps}</div>
        </div>
        <p class="mg-instruction" id="mgInst">${step.instruction}</p>
        <div class="mg-arena">
          <div class="pilgrim-wrap">
            <div class="pilgrim-track">
              <div class="pilgrim-nodes" id="pilgrimNodes"></div>
              <img src="./assets/chibi_side.png" alt="St. Thérèse walking" class="pilgrim-walker" id="pilgrimWalker" />
            </div>
            <div class="pilgrim-label" id="pilgrimLabel">${T().pilgrimStart}</div>
            <button type="button" class="btn-primary btn-sm" id="btnStepForward">${T().pilgrimBtn}</button>
          </div>
        </div>
      `;

      const titleEl = el.miniGameLayer.querySelector('#mgTitle');
      const instEl = el.miniGameLayer.querySelector('#mgInst');
      const nodesWrap = el.miniGameLayer.querySelector('#pilgrimNodes');
      const walker = el.miniGameLayer.querySelector('#pilgrimWalker');
      const labelEl = el.miniGameLayer.querySelector('#pilgrimLabel');
      const prog = el.miniGameLayer.querySelector('#mgProg');
      const stepBtn = el.miniGameLayer.querySelector('#btnStepForward');

      const nodeEls = ms.map((m) => {
        const d = document.createElement('div');
        d.className = 'pilgrim-node';
        d.textContent = m.icon;
        nodesWrap.appendChild(d);
        return d;
      });

      function takeStep() {
        if (cur >= ms.length) return;
        nodeEls[cur].classList.add('reached');
        labelEl.textContent = `${ms[cur].icon} ${ms[cur].label}`;
        cur += 1;
        prog.textContent = `${cur} / ${ms.length} ${T().mgUnitSteps}`;
        const pct = 4 + ((cur - 1) / (ms.length - 1)) * 78;
        walker.style.left = `${pct}%`;
        window.RoseAudio.playSoftTap();
        addRoses(1);
        if (cur >= ms.length) {
          stepBtn.disabled = true;
          stepBtn.textContent = T().pilgrimDone;
          setTimeout(() => finishMiniGame(2), 950);
        }
      }

      stepBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        takeStep();
      });

      state.activeMiniGame = {
        refreshLang: (newStep) => {
          ms = newStep.milestones;
          titleEl.textContent = newStep.title;
          instEl.textContent = newStep.instruction;
          prog.textContent = `${cur} / ${ms.length} ${T().mgUnitSteps}`;
          labelEl.textContent = cur === 0 ? T().pilgrimStart : `${ms[cur - 1].icon} ${ms[cur - 1].label}`;
          stepBtn.textContent = cur >= ms.length ? T().pilgrimDone : T().pilgrimBtn;
        },
        triggerKey: takeStep,
        demoStep: async (runId) => {
          const ok = await waitDemo(950, runId);
          if (!ok) return;
          takeStep();
        }
      };
    } else if (step.gameType === 'journal') {
      let cur = 0;
      let verses = step.verses;

      el.miniGameLayer.innerHTML = `
        <div class="mg-header">
          <div class="mg-title" id="mgTitle">${step.title}</div>
          <div class="mg-progress" id="mgProg">0 / ${verses.length} ${T().mgUnitVerses}</div>
        </div>
        <p class="mg-instruction" id="mgInst">${step.instruction}</p>
        <div class="mg-arena">
          <div class="journal-list" id="journalList"></div>
        </div>
      `;

      const titleEl = el.miniGameLayer.querySelector('#mgTitle');
      const instEl = el.miniGameLayer.querySelector('#mgInst');
      const prog = el.miniGameLayer.querySelector('#mgProg');
      const list = el.miniGameLayer.querySelector('#journalList');
      const btns = [];

      function updateHighlight() {
        btns.forEach((b, idx) => {
          b.classList.toggle('next-up', idx === cur);
        });
      }

      verses.forEach((v, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'journal-verse';
        b.textContent = v;
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          if (idx !== cur) return;
          b.classList.add('written');
          b.classList.remove('next-up');
          b.textContent = `✍️ ${verses[idx]}`;
          cur += 1;
          prog.textContent = `${cur} / ${verses.length} ${T().mgUnitVerses}`;
          window.RoseAudio.playRoseBloom();
          addRoses(1);
          updateHighlight();
          if (cur >= verses.length) {
            setTimeout(() => finishMiniGame(3), 850);
          }
        });
        list.appendChild(b);
        btns.push(b);
      });
      updateHighlight();

      state.activeMiniGame = {
        refreshLang: (newStep) => {
          verses = newStep.verses;
          titleEl.textContent = newStep.title;
          instEl.textContent = newStep.instruction;
          prog.textContent = `${cur} / ${verses.length} ${T().mgUnitVerses}`;
          btns.forEach((b, idx) => {
            b.textContent = idx < cur ? `✍️ ${verses[idx]}` : verses[idx];
          });
        },
        triggerKey: () => {
          if (btns[cur]) btns[cur].click();
        },
        demoStep: async (runId) => {
          const b = btns[cur];
          if (!b) return;
          b.classList.add('demo-focus');
          const ok = await waitDemo(1400, runId);
          if (!ok) return;
          b.classList.remove('demo-focus');
          b.click();
        }
      };
    } else if (step.gameType === 'roserain') {
      let cur = 0;
      let blessings = step.blessings;

      el.miniGameLayer.innerHTML = `
        <div class="mg-header">
          <div class="mg-title" id="mgTitle">${step.title}</div>
          <div class="mg-progress" id="mgProg">0 / ${blessings.length} ${T().mgUnitShowers}</div>
        </div>
        <p class="mg-instruction" id="mgInst">${step.instruction}</p>
        <div class="mg-arena">
          <div class="sky-tap-zone" id="skyTapZone" role="button" tabindex="0">
            <img src="./assets/act_flower.png" alt="Shower of Roses" class="sky-tap-chibi" />
            <div class="sky-blessing-toast" id="skyToast">${T().skyInitialToast}</div>
          </div>
        </div>
      `;

      const titleEl = el.miniGameLayer.querySelector('#mgTitle');
      const instEl = el.miniGameLayer.querySelector('#mgInst');
      const prog = el.miniGameLayer.querySelector('#mgProg');
      const zone = el.miniGameLayer.querySelector('#skyTapZone');
      const toast = el.miniGameLayer.querySelector('#skyToast');

      function dropRain(clientX, clientY) {
        if (cur >= blessings.length) return;
        toast.textContent = blessings[cur];
        cur += 1;
        prog.textContent = `${cur} / ${blessings.length} ${T().mgUnitShowers}`;
        window.RoseAudio.playRoseBloom();
        burstRoses(26, clientX || window.innerWidth / 2, clientY || window.innerHeight * 0.38);
        addRoses(2);
        if (cur >= blessings.length) {
          setTimeout(() => finishMiniGame(5), 1100);
        }
      }

      zone.addEventListener('click', (e) => {
        e.stopPropagation();
        dropRain(e.clientX, e.clientY);
      });

      state.activeMiniGame = {
        refreshLang: (newStep) => {
          blessings = newStep.blessings;
          titleEl.textContent = newStep.title;
          instEl.textContent = newStep.instruction;
          prog.textContent = `${cur} / ${blessings.length} ${T().mgUnitShowers}`;
          toast.textContent = cur === 0 ? T().skyInitialToast : blessings[cur - 1];
        },
        triggerKey: () => dropRain(),
        demoStep: async (runId) => {
          const ok = await waitDemo(1250, runId);
          if (!ok) return;
          dropRain();
        }
      };
    }
  }

  /* ============================================================
     6. Treasure Vault Rendering
     ============================================================ */
  function renderVault() {
    const t = T();
    const chapters = getChapters();
    const doneCount = state.completed.length;
    el.vaultProgressText.textContent =
      doneCount >= chapters.length
        ? t.vaultProgressDone(doneCount, chapters.length, state.roses)
        : t.vaultProgressPart(doneCount, chapters.length);

    el.badgesGrid.innerHTML = '';
    chapters.forEach((ch, idx) => {
      const unlocked = state.completed.includes(ch.id);
      const card = document.createElement('div');
      card.className = `badge-card${unlocked ? '' : ' locked'}`;
      card.innerHTML = `
        <div class="badge-top">
          <span class="badge-icon">${ch.badge.icon}</span>
          <span class="badge-state">${unlocked ? t.badgeUnlocked : t.badgeLocked}</span>
        </div>
        <div class="badge-name">${ch.numLabel}: ${ch.badge.name}</div>
        <div class="badge-desc">${ch.badge.summary}</div>
        <button type="button" class="badge-replay">${unlocked ? t.badgeReplay : t.badgeGo}</button>
      `;
      card.querySelector('.badge-replay').addEventListener('click', () => {
        if (state.demoMode) stopDemoMode(true);
        window.RoseAudio.playSoftTap();
        showScreen('story');
        loadChapter(idx, 0);
      });
      el.badgesGrid.appendChild(card);
    });
  }

  /* ============================================================
     7. Event Bindings
     ============================================================ */
  function bindEvents() {
    // 1-Click Language Toggle buttons everywhere
    el.btnLangTitle.addEventListener('click', toggleLanguage);
    el.btnLangHud.addEventListener('click', toggleLanguage);
    el.btnLangVault.addEventListener('click', toggleLanguage);

    // Title buttons
    el.btnStart.addEventListener('click', () => {
      stopTitleCountdown();
      window.RoseAudio.playRoseBloom();
      state.roses = playerSave.roses;
      state.completed = [...playerSave.completed];
      showScreen('story');
      loadChapter(0, 0);
    });

    el.btnContinue.addEventListener('click', () => {
      stopTitleCountdown();
      window.RoseAudio.playSoftTap();
      state.roses = playerSave.roses;
      state.completed = [...playerSave.completed];
      showScreen('story');
      loadChapter(playerSave.chapterIdx, 0);
    });

    el.btnWatchDemo.addEventListener('click', () => {
      window.RoseAudio.playSoftTap();
      startDemoMode();
    });

    el.btnCancelCountdown.addEventListener('click', () => {
      stopTitleCountdown();
      window.RoseAudio.playSoftTap();
    });

    el.btnOpenVault.addEventListener('click', () => {
      stopTitleCountdown();
      window.RoseAudio.playSoftTap();
      state.returnScreen = 'title';
      showScreen('vault');
    });

    // Demo bar controls
    el.btnDemoPause.addEventListener('click', () => {
      state.demoPaused = !state.demoPaused;
      el.btnDemoPause.textContent = state.demoPaused ? T().demoResume : T().demoPause;
      setDemoStatus(state.demoPaused ? T().demoPausedMsg : T().demoResumedMsg);
      window.RoseAudio.playSoftTap();
    });

    el.btnDemoTakeover.addEventListener('click', () => {
      stopDemoMode(true);
    });

    // HUD buttons
    el.btnHome.addEventListener('click', () => {
      if (state.demoMode) stopDemoMode(false);
      window.RoseAudio.playSoftTap();
      state.countdownCancelled = true;
      showScreen('title');
    });

    el.btnVaultHud.addEventListener('click', () => {
      if (state.demoMode) stopDemoMode(true);
      window.RoseAudio.playSoftTap();
      state.returnScreen = 'story';
      showScreen('vault');
    });

    el.btnSound.addEventListener('click', () => {
      const muted = window.RoseAudio.toggleMute();
      el.btnSound.textContent = muted ? '🔇' : '🔊';
    });

    // Dialogue advancing
    el.dialoguePanel.addEventListener('click', () => {
      if (state.demoMode) return;
      advanceStory();
    });

    el.btnNextLine.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.demoMode) return;
      advanceStory();
    });

    // Reflection Modal Next
    el.btnReflectionNext.addEventListener('click', () => {
      const ch = getChapters()[state.chapterIdx];
      state.reflectionOpen = false;
      el.reflectionModal.classList.add('hidden');
      window.RoseAudio.playSoftTap();

      if (ch.reflection.isFinale) {
        state.returnScreen = 'title';
        showScreen('vault');
      } else {
        loadChapter(state.chapterIdx + 1, 0);
      }
    });

    // Vault interactions
    el.btnVaultBack.addEventListener('click', () => {
      window.RoseAudio.playSoftTap();
      showScreen(state.returnScreen || 'title');
    });

    document.querySelectorAll('.vault-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        window.RoseAudio.playSoftTap();
        const key = tab.dataset.tab;
        document.querySelectorAll('.vault-tab').forEach((t) => t.classList.toggle('active', t === tab));
        document.getElementById('tabSsr').classList.toggle('active', key === 'ssr');
        document.getElementById('tabPhoto').classList.toggle('active', key === 'photo');
        document.getElementById('tabBadges').classList.toggle('active', key === 'badges');
      });
    });

    function toggleFlip() {
      el.ssrFlipCard.classList.toggle('flipped');
      const isBack = el.ssrFlipCard.classList.contains('flipped');
      el.btnFlipCard.textContent = isBack ? T().flipToFront : T().flipToBack;
      window.RoseAudio.playFlip();
    }

    el.ssrFlipCard.addEventListener('click', toggleFlip);
    el.ssrFlipCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });
    el.btnFlipCard.addEventListener('click', toggleFlip);

    el.btnShowerBlessing.addEventListener('click', () => {
      window.RoseAudio.playRoseBloom();
      burstRoses(40);
    });

    // Keyboard Support
    window.addEventListener('keydown', (e) => {
      if (state.screen === 'vault') {
        if (e.key === 'Escape') {
          showScreen(state.returnScreen || 'title');
        }
        return;
      }

      if (state.screen !== 'story' || state.demoMode) return;

      if (state.reflectionOpen) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          el.btnReflectionNext.click();
        }
        return;
      }

      if (state.activeMiniGame) {
        if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          if (typeof state.activeMiniGame.triggerKey === 'function') {
            state.activeMiniGame.triggerKey();
          }
        }
        return;
      }

      if (e.key === '1' || e.key === '2') {
        const btns = el.choicesBox.querySelectorAll('.choice-btn');
        const idx = Number(e.key) - 1;
        if (!el.choicesBox.classList.contains('hidden') && btns[idx]) {
          e.preventDefault();
          btns[idx].click();
        }
      } else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        advanceStory();
      }
    });
  }

  /* ============================================================
     8. Service Worker Registration (HTTP/HTTPS only)
     ============================================================ */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  /* ============================================================
     Boot
     ============================================================ */
  initAmbient();
  bindEvents();
  applyLanguage(false);
  registerServiceWorker();
  startTitleCountdown();
})();
