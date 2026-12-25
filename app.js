(() => {
  'use strict';

  const STORAGE_KEY = 'ehliyet_kartim_state_v1';

  const getTodayKey = () => {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  };

  const getYesterdayKey = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  };

  const defaultState = () => ({
    streak: 0,
    lastStudyDate: null,
    todayDate: getTodayKey(),
    todayCount: 0,
    dailyGoal: 15,
    knownCards: [],
    repeatCards: [],
    wrongQuestions: [],
    quizzesCompleted: 0,
    bestScore: null,
    signGameBest: 0,
    darkMode: false,
    soundEnabled: true,
    examDate: null,
    isPro: false
  });

  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = { ...defaultState(), ...JSON.parse(raw) };
      const today = getTodayKey();
      if (parsed.todayDate !== today) {
        parsed.todayDate = today;
        parsed.todayCount = 0;
        if (parsed.lastStudyDate !== getYesterdayKey() && parsed.lastStudyDate !== today) {
          parsed.streak = 0;
        }
      }
      return parsed;
    } catch {
      return defaultState();
    }
  };

  let state = loadState();

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  };

  const recordStudyAction = (points = 1) => {
    const today = getTodayKey();
    if (state.todayDate !== today) {
      state.todayDate = today;
      state.todayCount = 0;
    }
    const prevCount = state.todayCount;
    state.todayCount += points;

    if (state.lastStudyDate !== today) {
      if (state.lastStudyDate === getYesterdayKey()) {
        state.streak += 1;
      } else {
        state.streak = 1;
      }
      state.lastStudyDate = today;
      showToast(`🔥 ${state.streak} günlük çalışma serin başladı!`);
    } else if (prevCount < state.dailyGoal && state.todayCount >= state.dailyGoal) {
      showToast('🎉 Bugünkü hedefini tamamladın!');
      if (window.SoundFX) window.SoundFX.celebrate();
      if (window.launchConfetti) window.launchConfetti();
    }
    saveState();
    renderHeader();
  };

  // --- YARDIMCILAR ---
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const getCategory = (id) =>
    window.CATEGORIES.find((c) => c.id === id) || {
      id,
      name: 'Genel',
      shortName: 'Genel',
      icon: '📘',
      color: '#2563EB',
      bg: '#EFF6FF'
    };

  let toastTimer = null;
  const showToast = (msg) => {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  };

  // --- NAVİGASYON ---
  let currentView = 'home';

  const switchView = (viewName) => {
    currentView = viewName;
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === viewName));
    $('.main-content').scrollTop = 0;

    if (viewName === 'home') renderHome();
    if (viewName === 'cards') renderCardsView();
    if (viewName === 'quiz') renderQuizHomeIfIdle();
    if (viewName === 'review') renderReviewView();
  };

  const renderHeader = () => {
    $('#streakCount').textContent = state.streak;
    document.body.classList.toggle('dark', state.darkMode);
    $('#themeToggle').textContent = state.darkMode ? '☀️' : '🌙';
    $('#adBanner').classList.toggle('hidden', state.isPro);
    if (window.SoundFX) window.SoundFX.enabled = state.soundEnabled !== false;

    const soundBtn = $('#btnSettingsSound');
    if (soundBtn) {
      soundBtn.textContent = state.soundEnabled !== false ? 'Açık 🔊' : 'Kapalı 🔇';
    }

    const reviewCount = state.repeatCards.length + state.wrongQuestions.length;
    const badge = $('#navReviewBadge');
    badge.textContent = reviewCount;
    badge.classList.toggle('hidden', reviewCount === 0);
  };

  const computeReadiness = () => {
    const cardRatio = window.FLASHCARDS.length
      ? state.knownCards.length / window.FLASHCARDS.length
      : 0;
    const scoreRatio = state.bestScore !== null ? state.bestScore / 100 : 0;
    const pct = state.bestScore !== null
      ? Math.round((cardRatio * 0.55 + scoreRatio * 0.45) * 100)
      : Math.round(cardRatio * 100);
    return Math.min(100, Math.max(0, pct));
  };

  const renderCountdown = () => {
    const titleEl = $('#countdownTitle');
    const subEl = $('#countdownSub');
    const badgeEl = $('#countdownBadge');
    const readiness = computeReadiness();

    if (!state.examDate) {
      titleEl.textContent = 'Sınav tarihini ekle';
      subEl.textContent = `Hazırlık düzeyin: %${readiness} • Geri sayımı başlat`;
      badgeEl.textContent = 'Seç →';
      return;
    }

    const [y, m, d] = state.examDate.split('-').map(Number);
    const examD = new Date(y, m - 1, d);
    const now = new Date();
    const todayD = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((examD - todayD) / (1000 * 60 * 60 * 24));
    const formatted = examD.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });

    if (diffDays > 0) {
      titleEl.textContent = `Sınavına ${diffDays} gün kaldı`;
      subEl.textContent = `${formatted} • Hazırlık düzeyin: %${readiness}`;
      badgeEl.textContent = `%${readiness} Hazır`;
    } else if (diffDays === 0) {
      titleEl.textContent = 'Bugün sınav günün! 🍀';
      subEl.textContent = `Sakin ol, bol şans! Hazırlık: %${readiness}`;
      badgeEl.textContent = 'Bugün!';
    } else {
      titleEl.textContent = 'Sınav tarihi geçti';
      subEl.textContent = 'Yeni sınav tarihini güncellemek için dokun';
      badgeEl.textContent = 'Güncelle';
    }
  };

  // --- 1. ANA SAYFA ---
  const renderHome = () => {
    renderHeader();
    renderCountdown();

    // Günlük hedef halkası
    const ratio = Math.min(1, state.todayCount / state.dailyGoal);
    const circumference = 163.36;
    $('#goalRingFill').style.strokeDashoffset = String(circumference * (1 - ratio));
    $('#goalRingText').textContent = `${Math.min(state.todayCount, state.dailyGoal)}/${state.dailyGoal}`;

    if (state.todayCount >= state.dailyGoal) {
      $('#heroGreeting').textContent = 'Bugünkü hedef tamamlandı!';
      $('#heroDesc').textContent = 'Harika disiplin! İstersen bir mini test çözüp puanını yükselt.';
    } else if (state.todayCount > 0) {
      const rem = state.dailyGoal - state.todayCount;
      $('#heroGreeting').textContent = 'Çok iyi gidiyorsun!';
      $('#heroDesc').textContent = `Günlük hedefine sadece ${rem} kart kaldı. Seriyi bozma!`;
    } else {
      $('#heroGreeting').textContent = 'Sınava 1 adım daha yaklaş!';
      $('#heroDesc').textContent = `Günde ${state.dailyGoal} kart çalışarak tüm MEB konularını rahatça bitirebilirsin.`;
    }

    // Tekrar uyarısı
    const reviewTotal = state.repeatCards.length + state.wrongQuestions.length;
    const banner = $('#homeReviewBanner');
    if (reviewTotal > 0) {
      banner.classList.remove('hidden');
      $('#reviewBannerTitle').textContent = `Pekiştirilecek ${reviewTotal} konu hazır`;
      $('#reviewBannerSub').textContent = `${state.repeatCards.length} kart • ${state.wrongQuestions.length} test sorusu`;
    } else {
      banner.classList.add('hidden');
    }

    // İstatistikler
    $('#statMastered').textContent = `${state.knownCards.length}/${window.FLASHCARDS.length}`;
    $('#statQuizzes').textContent = state.quizzesCompleted;
    $('#statBestScore').textContent = state.bestScore !== null ? `${state.bestScore}` : '—';

    // Kategoriler
    const list = $('#homeCategoryList');
    list.innerHTML = '';
    window.CATEGORIES.forEach((cat) => {
      const catCards = window.FLASHCARDS.filter((c) => c.category === cat.id);
      const known = catCards.filter((c) => state.knownCards.includes(c.id)).length;
      const pct = catCards.length ? Math.round((known / catCards.length) * 100) : 0;

      const btn = document.createElement('button');
      btn.className = 'cat-card';
      btn.innerHTML = `
        <div class="cat-icon" style="background:${cat.bg}; color:${cat.color}">${cat.icon}</div>
        <div class="cat-info">
          <div class="cat-top">
            <span class="cat-name">${cat.name}</span>
            <span class="cat-pct">${known}/${catCards.length} (%${pct})</span>
          </div>
          <div class="cat-desc">${cat.desc}</div>
          <div class="mini-progress">
            <div class="mini-progress-fill" style="width:${pct}%; background:${cat.color}"></div>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => {
        startDeck(cat.id);
        switchView('cards');
      });
      list.appendChild(btn);
    });
  };

  // --- 2. KARTLAR (SWIPE FLASHCARDS) ---
  let deckCategory = 'all'; // 'all', categoryId, or 'repeat_only'
  let deckQueue = [];
  let deckIndex = 0;
  let sessionKnown = 0;
  let sessionRepeat = 0;
  let isAnimatingSwipe = false;

  const buildDeckQueue = (catId, shouldShuffle = false) => {
    let cards;
    if (catId === 'repeat_only') {
      cards = window.FLASHCARDS.filter((c) => state.repeatCards.includes(c.id));
    } else if (catId.startsWith('repeat:')) {
      const targetCat = catId.slice(7);
      cards = window.FLASHCARDS.filter(
        (c) => c.category === targetCat && state.repeatCards.includes(c.id)
      );
    } else if (catId === 'all') {
      // Önce bilmediklerini veya tekrar edilecekleri öne al
      const repeat = window.FLASHCARDS.filter((c) => state.repeatCards.includes(c.id));
      const unseen = window.FLASHCARDS.filter(
        (c) => !state.repeatCards.includes(c.id) && !state.knownCards.includes(c.id)
      );
      const known = window.FLASHCARDS.filter((c) => state.knownCards.includes(c.id));
      cards = [...repeat, ...unseen, ...known];
    } else {
      cards = window.FLASHCARDS.filter((c) => c.category === catId);
    }
    return shouldShuffle ? shuffle(cards) : cards;
  };

  const startDeck = (catId = 'all', shouldShuffle = false) => {
    deckCategory = catId;
    deckQueue = buildDeckQueue(catId, shouldShuffle);
    deckIndex = 0;
    sessionKnown = 0;
    sessionRepeat = 0;
    renderCategoryChips();
    renderCurrentCard();
  };

  const renderCategoryChips = () => {
    const bar = $('#cardCategoryChips');
    bar.innerHTML = '';

    const activeTopicRepeatChip = [];
    if (deckCategory.startsWith('repeat:')) {
      const cat = getCategory(deckCategory.slice(7));
      const cnt = window.FLASHCARDS.filter(
        (c) => c.category === cat.id && state.repeatCards.includes(c.id)
      ).length;
      activeTopicRepeatChip.push({
        id: deckCategory,
        label: `🎯 ${cat.shortName} Tekrar (${cnt})`
      });
    }

    const items = [
      ...activeTopicRepeatChip,
      { id: 'all', label: `Tümü (${window.FLASHCARDS.length})` },
      ...(state.repeatCards.length > 0
        ? [{ id: 'repeat_only', label: `🎯 Tüm Tekrar (${state.repeatCards.length})` }]
        : []),
      ...window.CATEGORIES.map((c) => ({ id: c.id, label: `${c.icon} ${c.shortName}` }))
    ];

    items.forEach((it) => {
      const btn = document.createElement('button');
      btn.className = `chip ${deckCategory === it.id ? 'active' : ''}`;
      btn.textContent = it.label;
      btn.addEventListener('click', () => startDeck(it.id, false));
      bar.appendChild(btn);
    });

    const activeChip = bar.querySelector('.chip.active');
    if (activeChip) {
      activeChip.scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
    }
  };

  const renderCardsView = () => {
    if (deckQueue.length === 0) {
      startDeck(deckCategory, false);
    } else {
      renderCategoryChips();
      renderCurrentCard();
    }
  };

  const renderCurrentCard = () => {
    const cardEl = $('#activeCard');
    const doneEl = $('#deckDone');
    const controlsEl = $('#swipeControls');

    cardEl.style.transform = '';
    cardEl.style.opacity = '1';
    cardEl.classList.remove('flipped', 'dragging');
    $('#stampKnow').style.opacity = '0';
    $('#stampRepeat').style.opacity = '0';

    if (deckQueue.length === 0 || deckIndex >= deckQueue.length) {
      cardEl.classList.add('hidden');
      controlsEl.classList.add('hidden');
      doneEl.classList.remove('hidden');

      $('#deckCounter').textContent = `${deckQueue.length} / ${deckQueue.length}`;
      $('#deckProgressBar').style.width = '100%';
      $('#doneKnownCount').textContent = sessionKnown;
      $('#doneRepeatCount').textContent = sessionRepeat;
      $('#btnReviewSessionRepeat').classList.toggle('hidden', state.repeatCards.length === 0);
      $('#deckDoneText').textContent =
        deckQueue.length === 0
          ? 'Bu kategoride tekrar bekleyen kart kalmadı!'
          : `${deckQueue.length} kartlık oturumu tamamladın.`;
      return;
    }

    cardEl.classList.remove('hidden');
    controlsEl.classList.remove('hidden');
    doneEl.classList.add('hidden');

    const card = deckQueue[deckIndex];
    const cat = getCategory(card.category);

    $('#deckCounter').textContent = `${deckIndex + 1} / ${deckQueue.length}`;
    $('#deckProgressBar').style.width = `${(deckIndex / deckQueue.length) * 100}%`;

    $('#cardCatTag').textContent = `${cat.icon} ${cat.shortName}`;
    $('#cardCatTagBack').textContent = `${cat.icon} ${cat.shortName}`;

    const statusTag = $('#cardStatusTag');
    statusTag.className = 'card-status-tag';
    if (state.knownCards.includes(card.id)) {
      statusTag.textContent = 'Öğrenildi ✓';
      statusTag.classList.add('known');
    } else if (state.repeatCards.includes(card.id)) {
      statusTag.textContent = 'Tekrar Edilecek';
      statusTag.classList.add('repeat');
    } else {
      statusTag.textContent = 'Yeni Kart';
    }

    const visual = $('#cardVisual');
    visual.innerHTML = card.sign && window.TRAFFIC_SIGNS[card.sign] ? window.TRAFFIC_SIGNS[card.sign] : '';

    $('#cardFrontText').textContent = card.front;
    $('#cardBackText').textContent = card.back;
    $('#cardTipText').textContent = card.tip;
  };

  const commitSwipe = (direction) => {
    if (isAnimatingSwipe || deckIndex >= deckQueue.length) return;
    isAnimatingSwipe = true;

    const card = deckQueue[deckIndex];
    const cardEl = $('#activeCard');

    if (direction === 'right') {
      sessionKnown += 1;
      if (!state.knownCards.includes(card.id)) state.knownCards.push(card.id);
      state.repeatCards = state.repeatCards.filter((id) => id !== card.id);
      $('#stampKnow').style.opacity = '1';
      cardEl.style.transform = 'translateX(140%) rotate(18deg)';
      if (window.SoundFX) window.SoundFX.swipeRight();
    } else {
      sessionRepeat += 1;
      if (!state.repeatCards.includes(card.id)) state.repeatCards.push(card.id);
      state.knownCards = state.knownCards.filter((id) => id !== card.id);
      $('#stampRepeat').style.opacity = '1';
      cardEl.style.transform = 'translateX(-140%) rotate(-18deg)';
      if (window.SoundFX) window.SoundFX.swipeLeft();
    }

    cardEl.style.opacity = '0';
    recordStudyAction(1);

    setTimeout(() => {
      deckIndex += 1;
      isAnimatingSwipe = false;
      renderCategoryChips();
      renderCurrentCard();
    }, 230);
  };

  // Kart Sürükleme (Dokunmatik + Fare) & Çevirme
  const setupCardGestures = () => {
    const cardEl = $('#activeCard');
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let isPointerDown = false;
    let isDragging = false;

    const onStart = (e) => {
      if (isAnimatingSwipe) return;
      const pt = e.touches ? e.touches[0] : e;
      startX = pt.clientX;
      startY = pt.clientY;
      currentX = 0;
      isPointerDown = true;
      isDragging = false;
    };

    const onMove = (e) => {
      if (!isPointerDown) return;
      const pt = e.touches ? e.touches[0] : e;
      const dx = pt.clientX - startX;
      const dy = pt.clientY - startY;

      if (!isDragging && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        isDragging = true;
        cardEl.classList.add('dragging');
      }

      if (isDragging) {
        if (e.cancelable) e.preventDefault();
        currentX = dx;
        const rot = dx * 0.06;
        cardEl.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;

        const ratio = Math.min(1, Math.abs(dx) / 90);
        if (dx > 0) {
          $('#stampKnow').style.opacity = String(ratio);
          $('#stampRepeat').style.opacity = '0';
        } else {
          $('#stampRepeat').style.opacity = String(ratio);
          $('#stampKnow').style.opacity = '0';
        }
      }
    };

    const onEnd = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      cardEl.classList.remove('dragging');

      if (!isDragging) {
        // Sadece dokunma -> kartı çevir
        cardEl.classList.toggle('flipped');
        if (window.SoundFX) window.SoundFX.flip();
        return;
      }

      if (currentX > 85) {
        commitSwipe('right');
      } else if (currentX < -85) {
        commitSwipe('left');
      } else {
        cardEl.style.transform = '';
        $('#stampKnow').style.opacity = '0';
        $('#stampRepeat').style.opacity = '0';
      }
    };

    cardEl.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    cardEl.addEventListener('touchstart', onStart, { passive: true });
    cardEl.addEventListener('touchmove', onMove, { passive: false });
    cardEl.addEventListener('touchend', onEnd);
  };

  // --- 3. MİNİ TEST & 50 SORULUK GERÇEK e-SINAV MOTORU ---
  let quizActiveFlag = false;
  let quizQuestions = [];
  let quizIdx = 0;
  let quizCorrectCount = 0;
  let quizAnswered = false;
  let quizModeWrongOnly = false;

  // 50 Soruluk e-Sınav Durumu
  let examActiveFlag = false;
  let examQuestions = [];
  let examAnswers = [];
  let examFlagged = [];
  let examIdx = 0;
  let examSecondsLeft = 45 * 60;
  let examStartTs = 0;
  let examTimerHandle = null;

  // Levha Avı 60 sn Oyunu Durumu
  let signGameActiveFlag = false;
  let signGameTimeLeft = 60;
  let signGameScore = 0;
  let signGameCombo = 0;
  let signGameMaxCombo = 0;
  let signGameCorrect = 0;
  let signGameWrong = 0;
  let signGameLocked = false;
  let signGameCurrent = null;
  let signGameLastKey = null;
  let signGameTimerHandle = null;

  const stopExamTimer = () => {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  };

  const stopSignGameTimer = () => {
    if (signGameTimerHandle) {
      clearInterval(signGameTimerHandle);
      signGameTimerHandle = null;
    }
  };

  const renderQuizSetup = () => {
    quizActiveFlag = false;
    examActiveFlag = false;
    signGameActiveFlag = false;
    stopExamTimer();
    stopSignGameTimer();
    $('#quizSetup').classList.remove('hidden');
    $('#quizActive').classList.add('hidden');
    $('#quizResult').classList.add('hidden');
    $('#examActive').classList.add('hidden');
    $('#examResult').classList.add('hidden');
    $('#signGameActive').classList.add('hidden');
    $('#signGameResult').classList.add('hidden');

    const bestPill = $('#signGameBestPill');
    if (bestPill) bestPill.textContent = `🏆 Rekor: ${state.signGameBest || 0}`;

    const grid = $('#quizCategoryGrid');
    grid.innerHTML = '';
    window.CATEGORIES.forEach((cat) => {
      const count = window.QUIZ_QUESTIONS.filter((q) => q.category === cat.id).length;
      const btn = document.createElement('button');
      btn.className = 'quiz-cat-btn';
      btn.innerHTML = `
        <span>${cat.icon}</span>
        <strong>${cat.shortName}</strong>
        <small>${count} soru • Hızlı test</small>
      `;
      btn.addEventListener('click', () => startQuiz(cat.id));
      grid.appendChild(btn);
    });
  };

  const renderQuizHomeIfIdle = () => {
    if (!quizActiveFlag && !examActiveFlag && !signGameActiveFlag) renderQuizSetup();
  };

  // --- LEVHA AVI 60 SN HIZLI OYUN MOTORU ---
  const updateSignGameHUD = () => {
    const tEl = $('#signGameTimer');
    tEl.textContent = `⏱ ${signGameTimeLeft} sn`;
    tEl.classList.remove('warn', 'danger');
    if (signGameTimeLeft <= 10) tEl.classList.add('danger');
    else if (signGameTimeLeft <= 20) tEl.classList.add('warn');

    $('#signGameScore').textContent = `${signGameScore} p`;
    $('#signGameCombo').textContent =
      signGameCombo >= 3 ? `🔥 Seri: x${signGameCombo}!` : `🔥 Seri: ${signGameCombo}`;
    $('#signGameBar').style.width = `${Math.min(100, (signGameTimeLeft / 60) * 100)}%`;
  };

  const nextSignGameRound = () => {
    const pool = window.SIGN_GAME_ITEMS || [];
    if (pool.length < 4) return;
    signGameLocked = false;

    const candidates = pool.filter((it) => it.sign !== signGameLastKey);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    signGameCurrent = chosen;
    signGameLastKey = chosen.sign;

    const distractors = shuffle(pool.filter((it) => it.sign !== chosen.sign)).slice(0, 3);
    const options = shuffle([chosen, ...distractors]);

    const stage = $('#signGameStage');
    stage.classList.remove('hit-correct', 'hit-wrong');
    $('#signGameVisual').innerHTML = window.TRAFFIC_SIGNS[chosen.sign] || '';

    const grid = $('#signGameOptions');
    grid.innerHTML = '';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.className = 'game-opt-btn';
      btn.textContent = opt.label;
      btn.dataset.sign = opt.sign;
      btn.addEventListener('click', () => handleSignGameAnswer(btn, opt.sign === chosen.sign));
      grid.appendChild(btn);
    });
  };

  const showSignGameBonus = (text, isPositive = true) => {
    const el = $('#signGameBonus');
    el.textContent = text;
    el.style.color = isPositive ? 'var(--green)' : 'var(--red)';
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 650);
  };

  const handleSignGameAnswer = (clickedBtn, isCorrect) => {
    if (signGameLocked || !signGameActiveFlag) return;
    signGameLocked = true;

    const stage = $('#signGameStage');
    if (isCorrect) {
      signGameCorrect += 1;
      signGameCombo += 1;
      if (signGameCombo > signGameMaxCombo) signGameMaxCombo = signGameCombo;

      const pts = 10 + Math.min(20, Math.floor(signGameCombo / 2) * 5);
      signGameScore += pts;
      clickedBtn.classList.add('correct');
      stage.classList.add('hit-correct');

      if (signGameCombo % 5 === 0) {
        signGameTimeLeft = Math.min(60, signGameTimeLeft + 3);
        showSignGameBonus(`+${pts} p • +3 sn ⚡`, true);
        if (window.SoundFX) window.SoundFX.celebrate();
      } else {
        showSignGameBonus(`+${pts} p`, true);
        if (window.SoundFX) window.SoundFX.correct();
      }
      updateSignGameHUD();

      setTimeout(() => {
        if (signGameActiveFlag) nextSignGameRound();
      }, 220);
    } else {
      signGameWrong += 1;
      signGameCombo = 0;
      clickedBtn.classList.add('wrong');
      stage.classList.add('hit-wrong');
      const rightBtn = $(`#signGameOptions .game-opt-btn[data-sign="${signGameCurrent.sign}"]`);
      if (rightBtn) rightBtn.classList.add('correct');
      showSignGameBonus('Seri sıfırlandı', false);
      if (window.SoundFX) window.SoundFX.wrong();
      updateSignGameHUD();

      setTimeout(() => {
        if (signGameActiveFlag) nextSignGameRound();
      }, 600);
    }
  };

  const startSignGame = () => {
    stopExamTimer();
    stopSignGameTimer();
    examActiveFlag = false;
    quizActiveFlag = false;
    signGameActiveFlag = true;

    signGameTimeLeft = 60;
    signGameScore = 0;
    signGameCombo = 0;
    signGameMaxCombo = 0;
    signGameCorrect = 0;
    signGameWrong = 0;
    signGameLastKey = null;

    $('#quizSetup').classList.add('hidden');
    $('#quizActive').classList.add('hidden');
    $('#quizResult').classList.add('hidden');
    $('#examActive').classList.add('hidden');
    $('#examResult').classList.add('hidden');
    $('#signGameResult').classList.add('hidden');
    $('#signGameActive').classList.remove('hidden');

    updateSignGameHUD();
    nextSignGameRound();

    signGameTimerHandle = setInterval(() => {
      signGameTimeLeft -= 1;
      updateSignGameHUD();
      if (signGameTimeLeft <= 0) {
        finishSignGame();
      }
    }, 1000);
  };

  const finishSignGame = () => {
    stopSignGameTimer();
    signGameActiveFlag = false;

    const prevBest = state.signGameBest || 0;
    const isNewRecord = signGameScore > prevBest && signGameScore > 0;
    if (isNewRecord) {
      state.signGameBest = signGameScore;
    }

    if (signGameCorrect > 0) {
      recordStudyAction(Math.min(10, signGameCorrect));
    } else {
      saveState();
      renderHeader();
    }

    if (currentView !== 'quiz') switchView('quiz');

    $('#signGameActive').classList.add('hidden');
    $('#signGameResult').classList.remove('hidden');

    $('#signGameNewRecord').classList.toggle('hidden', !isNewRecord);
    $('#signGameFinalScore').textContent = signGameScore;
    $('#signGameResultTitle').textContent = isNewRecord
      ? 'Müthiş hız, rekor kırdın!'
      : signGameCorrect >= 10
        ? 'Harika refleksler!'
        : 'İyi ısınma turu!';
    $('#signGameResultSub').textContent = `En yüksek rekorun: ${state.signGameBest || 0} puan`;
    $('#signGameCorrectVal').textContent = signGameCorrect;
    $('#signGameWrongVal').textContent = signGameWrong;
    $('#signGameMaxComboVal').textContent = signGameMaxCombo;

    if (isNewRecord) {
      if (window.SoundFX) window.SoundFX.celebrate();
      if (window.launchConfetti) window.launchConfetti();
    }
  };

  // --- 50 SORULUK GERÇEK MEB e-SINAV ---
  const buildOfficialExamQuestions = () => {
    // Resmi MEB dağılımı: 23 Trafik & Levhalar, 12 İlk Yardım, 9 Motor, 6 Trafik Adabı = 50 Soru
    const trafikPool = shuffle(
      window.QUIZ_QUESTIONS.filter((q) => q.category === 'levhalar' || q.category === 'trafik')
    );
    const ilkPool = shuffle(window.QUIZ_QUESTIONS.filter((q) => q.category === 'ilkyardim'));
    const motorPool = shuffle(window.QUIZ_QUESTIONS.filter((q) => q.category === 'motor'));
    const adabPool = shuffle(window.QUIZ_QUESTIONS.filter((q) => q.category === 'adab'));

    const selected = [
      ...trafikPool.slice(0, 23),
      ...ilkPool.slice(0, 12),
      ...motorPool.slice(0, 9),
      ...adabPool.slice(0, 6)
    ];

    // 50 soruya tamamla (havuzda eksiklik olursa kalanlardan ekle)
    if (selected.length < 50) {
      const used = new Set(selected.map((q) => q.id));
      const rest = shuffle(window.QUIZ_QUESTIONS.filter((q) => !used.has(q.id)));
      selected.push(...rest.slice(0, 50 - selected.length));
    }
    return selected;
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const updateExamTimerUI = () => {
    const pill = $('#examTimerPill');
    pill.textContent = `⏱ ${formatTimer(examSecondsLeft)}`;
    pill.classList.remove('warn', 'danger');
    if (examSecondsLeft <= 60) pill.classList.add('danger');
    else if (examSecondsLeft <= 300) pill.classList.add('warn');
  };

  const startFullExam = () => {
    stopExamTimer();
    stopSignGameTimer();
    signGameActiveFlag = false;
    $('#signGameActive').classList.add('hidden');
    $('#signGameResult').classList.add('hidden');
    examQuestions = buildOfficialExamQuestions();
    examAnswers = new Array(examQuestions.length).fill(null);
    examFlagged = new Array(examQuestions.length).fill(false);
    examIdx = 0;
    examSecondsLeft = 45 * 60;
    examStartTs = Date.now();
    examActiveFlag = true;
    quizActiveFlag = false;

    $('#quizSetup').classList.add('hidden');
    $('#quizActive').classList.add('hidden');
    $('#quizResult').classList.add('hidden');
    $('#examResult').classList.add('hidden');
    $('#examActive').classList.remove('hidden');

    updateExamTimerUI();
    examTimerHandle = setInterval(() => {
      examSecondsLeft -= 1;
      updateExamTimerUI();
      if (examSecondsLeft <= 0) {
        stopExamTimer();
        if (currentView !== 'quiz') switchView('quiz');
        showToast('⏰ Süre doldu, sınavın otomatik tamamlandı!');
        finishFullExam(true);
      }
    }, 1000);

    renderExamQuestion();
  };

  const renderExamNavStrip = () => {
    const strip = $('#examNavStrip');
    strip.innerHTML = '';
    examQuestions.forEach((_, i) => {
      const btn = document.createElement('button');
      let cls = 'exam-num-pill';
      if (i === examIdx) cls += ' current';
      else if (examFlagged[i]) cls += ' flagged';
      else if (examAnswers[i] !== null) cls += ' answered';
      btn.className = cls;
      btn.textContent = String(i + 1);
      btn.addEventListener('click', () => {
        examIdx = i;
        renderExamQuestion();
      });
      strip.appendChild(btn);
    });
    const activePill = strip.querySelector('.exam-num-pill.current');
    if (activePill) {
      activePill.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
    }
  };

  const renderExamQuestion = () => {
    const q = examQuestions[examIdx];
    const cat = getCategory(q.category);

    renderExamNavStrip();

    $('#examCatTag').textContent = `${cat.icon} ${cat.shortName}`;
    $('#examQNum').textContent = `Soru ${examIdx + 1} / ${examQuestions.length}`;

    const flagBtn = $('#btnFlagExamQ');
    flagBtn.classList.toggle('flagged', examFlagged[examIdx]);
    flagBtn.textContent = examFlagged[examIdx] ? '★ İşaretli' : '☆ İşaretle';

    $('#examVisual').innerHTML =
      q.sign && window.TRAFFIC_SIGNS[q.sign] ? window.TRAFFIC_SIGNS[q.sign] : '';
    $('#examQuestionText').textContent = q.question;

    const optionsEl = $('#examOptions');
    optionsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    const chosen = examAnswers[examIdx];

    q.options.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.className = `opt-btn ${chosen === i ? 'selected' : ''}`;
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${optText}</span>`;
      btn.addEventListener('click', () => {
        examAnswers[examIdx] = i;
        if (window.SoundFX) window.SoundFX.flip();
        renderExamQuestion();
      });
      optionsEl.appendChild(btn);
    });

    const answeredCount = examAnswers.filter((a) => a !== null).length;
    $('#examAnsweredMeta').textContent = `${answeredCount} / ${examQuestions.length}`;
    $('#btnExamPrev').disabled = examIdx === 0;
    $('#btnExamNext').textContent =
      examIdx + 1 < examQuestions.length ? 'Sonraki →' : 'Sınavı Bitir 🏁';
  };

  const openExamGridModal = () => {
    const grid = $('#examFullGrid');
    grid.innerHTML = '';
    examQuestions.forEach((_, i) => {
      const btn = document.createElement('button');
      let cls = 'exam-num-pill';
      if (i === examIdx) cls += ' current';
      else if (examFlagged[i]) cls += ' flagged';
      else if (examAnswers[i] !== null) cls += ' answered';
      btn.className = cls;
      btn.textContent = String(i + 1);
      btn.addEventListener('click', () => {
        examIdx = i;
        $('#examGridModal').classList.add('hidden');
        renderExamQuestion();
      });
      grid.appendChild(btn);
    });
    $('#examGridModal').classList.remove('hidden');
  };

  const finishFullExam = (force = false) => {
    const blankCount = examAnswers.filter((a) => a === null).length;
    if (!force && blankCount > 0) {
      const ok = window.confirm(
        `${blankCount} adet boş sorun var. Sınavı şimdi bitirip puanını görmek istiyor musun?`
      );
      if (!ok) return;
    }

    stopExamTimer();
    examActiveFlag = false;

    const elapsedSec = Math.max(1, Math.round((Date.now() - examStartTs) / 1000));
    const elMin = Math.floor(elapsedSec / 60);
    const elSec = elapsedSec % 60;

    let correct = 0;
    let wrong = 0;
    let blank = 0;

    const groups = [
      { key: 'trafik', label: '🚦 Trafik & Levhalar', color: '#2563EB', correct: 0, total: 0 },
      { key: 'ilkyardim', label: '🩺 İlk Yardım', color: '#059669', correct: 0, total: 0 },
      { key: 'motor', label: '🔧 Araç Tekniği', color: '#D97706', correct: 0, total: 0 },
      { key: 'adab', label: '🤝 Trafik Adabı', color: '#7C3AED', correct: 0, total: 0 }
    ];
    const groupMap = {
      levhalar: groups[0],
      trafik: groups[0],
      ilkyardim: groups[1],
      motor: groups[2],
      adab: groups[3]
    };

    const reviewItems = [];
    const letters = ['A', 'B', 'C', 'D'];

    examQuestions.forEach((q, idx) => {
      const grp = groupMap[q.category] || groups[0];
      grp.total += 1;
      const ans = examAnswers[idx];

      if (ans === null) {
        blank += 1;
        reviewItems.push({ idx: idx + 1, q, ans: null });
      } else if (ans === q.correct) {
        correct += 1;
        grp.correct += 1;
        state.wrongQuestions = state.wrongQuestions.filter((id) => id !== q.id);
      } else {
        wrong += 1;
        if (!state.wrongQuestions.includes(q.id)) state.wrongQuestions.push(q.id);
        reviewItems.push({ idx: idx + 1, q, ans });
      }
    });

    const total = examQuestions.length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= 70;
    const answeredCount = correct + wrong;

    if (answeredCount > 0) {
      state.quizzesCompleted += 1;
      if (state.bestScore === null || score > state.bestScore) {
        state.bestScore = score;
      }
      recordStudyAction(Math.min(15, answeredCount));
    } else {
      saveState();
      renderHeader();
    }

    $('#examActive').classList.add('hidden');
    $('#examResult').classList.remove('hidden');

    const badge = $('#examStatusBadge');
    badge.className = `result-badge ${passed ? 'pass' : 'fail'}`;
    badge.textContent = passed
      ? '🏆 SINAVI GEÇTİN! (MEB BARAJI: 70)'
      : 'BARAJ ALTI — TEKRARLA RAHAT GEÇERSİN';

    $('#examScoreNum').textContent = score;
    $('#examResultHeadline').textContent = passed
      ? 'Tebrikler, ehliyet sınavına hazırsın!'
      : 'Yanlış yaptığın sorular Tekrarım kutuna eklendi.';
    $('#examResultSubtext').textContent = `Süre: ${elMin} dk ${elSec} sn • Her doğru 2 puan`;

    $('#examCorrectVal').textContent = correct;
    $('#examWrongVal').textContent = wrong;
    $('#examBlankVal').textContent = blank;

    const breakdownEl = $('#examBreakdown');
    breakdownEl.innerHTML = '';
    groups.forEach((g) => {
      if (g.total === 0) return;
      const pct = Math.round((g.correct / g.total) * 100);
      const row = document.createElement('div');
      row.innerHTML = `
        <div class="breakdown-row-top">
          <span>${g.label}</span>
          <span>${g.correct} / ${g.total} (%${pct})</span>
        </div>
        <div class="mini-progress">
          <div class="mini-progress-fill" style="width:${pct}%; background:${g.color}"></div>
        </div>
      `;
      breakdownEl.appendChild(row);
    });

    const reviewList = $('#examReviewList');
    const toggleBtn = $('#btnToggleExamReview');
    reviewList.innerHTML = '';
    reviewList.classList.add('hidden');

    if (reviewItems.length > 0) {
      toggleBtn.classList.remove('hidden');
      toggleBtn.textContent = `🔍 Yanlış & Boş Soruları İncele (${reviewItems.length})`;
      reviewItems.forEach(({ idx, q, ans }) => {
        const div = document.createElement('div');
        div.className = 'exam-review-item';
        const yoursText =
          ans === null
            ? 'Boş bırakıldı'
            : `${letters[ans]}) ${q.options[ans]}`;
        div.innerHTML = `
          <div class="exam-review-head">
            <span>Soru #${idx}</span>
            <span>${getCategory(q.category).shortName}</span>
          </div>
          <p class="exam-review-q">${q.question}</p>
          <div class="exam-review-ans yours">Senin cevabın: ${yoursText}</div>
          <div class="exam-review-ans right">Doğru cevap: ${letters[q.correct]}) ${q.options[q.correct]}</div>
          <p class="exam-review-exp">💡 ${q.explanation}</p>
        `;
        reviewList.appendChild(div);
      });
    } else {
      toggleBtn.classList.add('hidden');
    }

    if (passed) {
      if (window.SoundFX) window.SoundFX.celebrate();
      if (window.launchConfetti) window.launchConfetti();
    } else if (window.SoundFX) {
      window.SoundFX.wrong();
    }
    if (window.AdManager) window.AdManager.onExamCompleted();
  };

  const startQuiz = (mode = 'mixed') => {
    stopExamTimer();
    stopSignGameTimer();
    examActiveFlag = false;
    signGameActiveFlag = false;
    $('#examActive').classList.add('hidden');
    $('#examResult').classList.add('hidden');
    $('#signGameActive').classList.add('hidden');
    $('#signGameResult').classList.add('hidden');

    quizModeWrongOnly = mode === 'wrong_only' || mode.startsWith('wrong:');
    let pool;
    if (mode === 'wrong_only') {
      pool = window.QUIZ_QUESTIONS.filter((q) => state.wrongQuestions.includes(q.id));
      if (pool.length === 0) {
        showToast('Yanlış yaptığın soru bulunmuyor!');
        return;
      }
      quizQuestions = shuffle(pool);
    } else if (mode.startsWith('wrong:')) {
      const targetCat = mode.slice(6);
      pool = window.QUIZ_QUESTIONS.filter(
        (q) => q.category === targetCat && state.wrongQuestions.includes(q.id)
      );
      if (pool.length === 0) {
        showToast('Bu konuda yanlış sorun kalmadı!');
        return;
      }
      quizQuestions = shuffle(pool);
    } else if (mode === 'mixed') {
      quizQuestions = shuffle(window.QUIZ_QUESTIONS).slice(0, 10);
    } else {
      pool = window.QUIZ_QUESTIONS.filter((q) => q.category === mode);
      quizQuestions = shuffle(pool);
    }

    quizActiveFlag = true;
    quizIdx = 0;
    quizCorrectCount = 0;
    quizAnswered = false;

    $('#quizSetup').classList.add('hidden');
    $('#quizResult').classList.add('hidden');
    $('#quizActive').classList.remove('hidden');

    renderQuizQuestion();
  };

  const renderQuizQuestion = () => {
    const q = quizQuestions[quizIdx];
    const cat = getCategory(q.category);
    quizAnswered = false;

    $('#quizCounter').textContent = `Soru ${quizIdx + 1} / ${quizQuestions.length}`;
    $('#quizLiveScore').textContent = `${quizCorrectCount} Doğru`;
    $('#quizProgressBar').style.width = `${(quizIdx / quizQuestions.length) * 100}%`;

    $('#quizCatTag').textContent = `${cat.icon} ${cat.shortName}`;
    $('#quizVisual').innerHTML =
      q.sign && window.TRAFFIC_SIGNS[q.sign] ? window.TRAFFIC_SIGNS[q.sign] : '';
    $('#quizQuestionText').textContent = q.question;

    const optionsEl = $('#quizOptions');
    optionsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    q.options.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${optText}</span>`;
      btn.addEventListener('click', () => handleAnswer(i));
      optionsEl.appendChild(btn);
    });

    $('#quizFeedback').classList.add('hidden');
  };

  const handleAnswer = (selectedIdx) => {
    if (quizAnswered) return;
    quizAnswered = true;

    const q = quizQuestions[quizIdx];
    const buttons = $$('#quizOptions .opt-btn');
    const isCorrect = selectedIdx === q.correct;

    buttons[q.correct].classList.add('correct');
    if (isCorrect) {
      quizCorrectCount += 1;
      state.wrongQuestions = state.wrongQuestions.filter((id) => id !== q.id);
      $('#quizFeedbackTitle').textContent = '✅ Doğru Cevap!';
      $('#quizFeedbackTitle').style.color = 'var(--green)';
      if (window.SoundFX) window.SoundFX.correct();
    } else {
      buttons[selectedIdx].classList.add('wrong');
      if (!state.wrongQuestions.includes(q.id)) state.wrongQuestions.push(q.id);
      $('#quizFeedbackTitle').textContent = '❌ Yanlış — Tekrar Listesine Eklendi';
      $('#quizFeedbackTitle').style.color = 'var(--red)';
      if (window.SoundFX) window.SoundFX.wrong();
    }

    $('#quizLiveScore').textContent = `${quizCorrectCount} Doğru`;
    $('#quizFeedbackText').textContent = q.explanation;
    $('#btnNextQuestion').textContent =
      quizIdx + 1 < quizQuestions.length ? 'Sonraki Soru →' : 'Sonucu Gör 🏁';
    const fb = $('#quizFeedback');
    fb.classList.remove('hidden');
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    recordStudyAction(1);
  };

  const finishQuiz = () => {
    quizActiveFlag = false;
    const total = quizQuestions.length;
    const score = Math.round((quizCorrectCount / total) * 100);
    const passed = score >= 70;

    state.quizzesCompleted += 1;
    if (state.bestScore === null || score > state.bestScore) {
      state.bestScore = score;
    }
    saveState();
    renderHeader();

    $('#quizActive').classList.add('hidden');
    $('#quizResult').classList.remove('hidden');

    const badge = $('#resultStatusBadge');
    badge.className = `result-badge ${passed ? 'pass' : 'fail'}`;
    badge.textContent = passed ? 'SINAV BARAJINI GEÇTİN! (70+)' : 'BARAJ ALTI — BİRAZ DAHA TEKRAR';

    $('#resultScoreNum').textContent = score;
    $('#resultHeadline').textContent = passed
      ? 'Harika performans!'
      : 'Sorun değil, yanlışların kaydedildi!';
    $('#resultSubtext').textContent = `${total} soruda ${quizCorrectCount} doğru, ${total - quizCorrectCount} yanlış yaptın.`;

    const wrongBtn = $('#btnGoReviewWrong');
    wrongBtn.classList.toggle('hidden', state.wrongQuestions.length === 0);

    if (passed) {
      if (window.SoundFX) window.SoundFX.celebrate();
      if (window.launchConfetti) window.launchConfetti();
    }
    if (window.AdManager) window.AdManager.onExamCompleted();
  };

  // --- 4. TEKRARIM & AYARLAR ---
  let pendingTopicReviewCat = null;

  const openTopicReviewChoice = (cat, cardCount, qCount) => {
    pendingTopicReviewCat = cat.id;
    const iconEl = $('#topicModalIcon');
    iconEl.textContent = cat.icon;
    iconEl.style.background = cat.bg;
    iconEl.style.color = cat.color;
    $('#topicModalTitle').textContent = cat.name;
    $('#btnTopicModalCards').textContent = `🃏 ${cardCount} Tekrar Kartını Çalış`;
    $('#btnTopicModalQuiz').textContent = `📝 ${qCount} Yanlış Soruyu Çöz`;
    $('#topicReviewModal').classList.remove('hidden');
  };

  const closeTopicReviewChoice = () => {
    $('#topicReviewModal').classList.add('hidden');
    pendingTopicReviewCat = null;
  };

  const renderReviewView = () => {
    renderHeader();

    const rCards = state.repeatCards.length;
    const wQs = state.wrongQuestions.length;
    const total = rCards + wQs;

    $('#reviewTotalBadge').textContent = `${total} öğe`;
    $('#reviewCardsCount').textContent = rCards;
    $('#reviewWrongQCount').textContent = wQs;
    $('#btnPracticeRepeatCards').disabled = rCards === 0;
    $('#btnPracticeWrongQuestions').disabled = wQs === 0;

    $('#dailyGoalSelect').value = String(state.dailyGoal);

    const emptyEl = $('#emptyReviewState');
    const topicsHeader = $('#reviewTopicsHeader');
    const topicGrid = $('#reviewTopicGrid');
    topicGrid.innerHTML = '';

    if (total === 0) {
      emptyEl.classList.remove('hidden');
      topicsHeader.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    topicsHeader.classList.remove('hidden');

    window.CATEGORIES.forEach((cat) => {
      const catCards = window.FLASHCARDS.filter(
        (c) => c.category === cat.id && state.repeatCards.includes(c.id)
      ).length;
      const catQs = window.QUIZ_QUESTIONS.filter(
        (q) => q.category === cat.id && state.wrongQuestions.includes(q.id)
      ).length;
      const catTotal = catCards + catQs;
      if (catTotal === 0) return;

      const metaParts = [];
      if (catCards > 0) metaParts.push(`${catCards} kart`);
      if (catQs > 0) metaParts.push(`${catQs} soru`);

      const btn = document.createElement('button');
      btn.className = 'topic-square';
      btn.innerHTML = `
        <span class="topic-square-badge" style="background:${cat.color}">${catTotal}</span>
        <span class="topic-square-icon" style="background:${cat.bg}; color:${cat.color}">${cat.icon}</span>
        <span class="topic-square-name">${cat.shortName}</span>
        <span class="topic-square-meta">${metaParts.join(' • ')}</span>
      `;
      btn.addEventListener('click', () => {
        if (catCards > 0 && catQs > 0) {
          openTopicReviewChoice(cat, catCards, catQs);
        } else if (catCards > 0) {
          startDeck(`repeat:${cat.id}`, false);
          switchView('cards');
        } else {
          switchView('quiz');
          startQuiz(`wrong:${cat.id}`);
        }
      });
      topicGrid.appendChild(btn);
    });
  };

  // --- OLAY DİNLEYİCİLER ---
  const bindEvents = () => {
    $$('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    const toggleTheme = () => {
      state.darkMode = !state.darkMode;
      saveState();
      renderHeader();
    };
    $('#themeToggle').addEventListener('click', toggleTheme);
    $('#btnSettingsTheme').addEventListener('click', toggleTheme);

    $('#btnSettingsSound').addEventListener('click', () => {
      state.soundEnabled = !(state.soundEnabled !== false);
      saveState();
      renderHeader();
      if (state.soundEnabled && window.SoundFX) window.SoundFX.flip();
      showToast(state.soundEnabled ? '🔊 Ses efektleri açıldı' : '🔇 Ses efektleri kapatıldı');
    });

    // Sınav Tarihi Geri Sayım Modalı
    const openExamDateModal = () => {
      const input = $('#examDateInput');
      if (state.examDate) {
        input.value = state.examDate;
        $('#btnClearExamDate').classList.remove('hidden');
      } else {
        const d = new Date();
        d.setDate(d.getDate() + 15);
        input.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        $('#btnClearExamDate').classList.add('hidden');
      }
      $('#examDateModal').classList.remove('hidden');
    };
    const closeExamDateModal = () => $('#examDateModal').classList.add('hidden');

    $('#countdownCard').addEventListener('click', openExamDateModal);
    $('#closeExamDateModal').addEventListener('click', closeExamDateModal);
    $('#examDateModal').addEventListener('click', (e) => {
      if (e.target === $('#examDateModal')) closeExamDateModal();
    });
    $$('#examDateModal .preset-row .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const days = Number(chip.dataset.days);
        const d = new Date();
        d.setDate(d.getDate() + days);
        $('#examDateInput').value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      });
    });
    $('#btnSaveExamDate').addEventListener('click', () => {
      const val = $('#examDateInput').value;
      if (!val) return;
      state.examDate = val;
      saveState();
      renderCountdown();
      closeExamDateModal();
      if (window.SoundFX) window.SoundFX.correct();
      showToast('📅 Sınav geri sayımın ayarlandı!');
    });
    $('#btnClearExamDate').addEventListener('click', () => {
      state.examDate = null;
      saveState();
      renderCountdown();
      closeExamDateModal();
      showToast('Sınav tarihi kaldırıldı');
    });

    $('#btnQuickStudy').addEventListener('click', () => {
      startDeck('all', false);
      switchView('cards');
    });

    $('#btnQuickQuiz').addEventListener('click', () => {
      switchView('quiz');
      startQuiz('mixed');
    });

    $('#homeReviewBanner').addEventListener('click', () => switchView('review'));

    // Kart kontrolleri
    $('#btnSwipeLeft').addEventListener('click', () => commitSwipe('left'));
    $('#btnSwipeRight').addEventListener('click', () => commitSwipe('right'));
    $('#btnFlipCard').addEventListener('click', () => {
      $('#activeCard').classList.toggle('flipped');
      if (window.SoundFX) window.SoundFX.flip();
    });
    $('#btnShuffleDeck').addEventListener('click', () => {
      startDeck(deckCategory, true);
      showToast('🔀 Kartlar karıştırıldı');
    });
    $('#btnRestartDeck').addEventListener('click', () => startDeck(deckCategory, false));
    $('#btnReviewSessionRepeat').addEventListener('click', () => startDeck('repeat_only', false));

    // Klavye kısayolları (masaüstü test & erişilebilirlik)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('#proModal').classList.add('hidden');
        $('#examDateModal').classList.add('hidden');
        $('#examGridModal').classList.add('hidden');
        closeTopicReviewChoice();
        return;
      }
      if (currentView !== 'cards' || deckIndex >= deckQueue.length) return;
      if (e.code === 'Space') {
        e.preventDefault();
        $('#activeCard').classList.toggle('flipped');
        if (window.SoundFX) window.SoundFX.flip();
      } else if (e.code === 'ArrowRight') {
        commitSwipe('right');
      } else if (e.code === 'ArrowLeft') {
        commitSwipe('left');
      }
    });

    // Levha Avı kontrolleri
    $('#btnStartSignGame').addEventListener('click', startSignGame);
    $('#btnExitSignGame').addEventListener('click', renderQuizSetup);
    $('#btnReplaySignGame').addEventListener('click', startSignGame);
    $('#btnBackFromSignGame').addEventListener('click', renderQuizSetup);

    // Test & 50 Soruluk e-Sınav kontrolleri
    $('#btnStartFullExam').addEventListener('click', startFullExam);
    $('#btnExitExam').addEventListener('click', () => {
      if (window.confirm('Aktif 50 soruluk sınavdan çıkmak istiyor musun?')) {
        renderQuizSetup();
      }
    });
    $('#btnFinishExam').addEventListener('click', () => finishFullExam(false));
    $('#btnOpenExamGrid').addEventListener('click', openExamGridModal);
    $('#closeExamGridModal').addEventListener('click', () => $('#examGridModal').classList.add('hidden'));
    $('#examGridModal').addEventListener('click', (e) => {
      if (e.target === $('#examGridModal')) $('#examGridModal').classList.add('hidden');
    });
    $('#btnFlagExamQ').addEventListener('click', () => {
      examFlagged[examIdx] = !examFlagged[examIdx];
      renderExamQuestion();
    });
    $('#btnExamPrev').addEventListener('click', () => {
      if (examIdx > 0) {
        examIdx -= 1;
        renderExamQuestion();
      }
    });
    $('#btnExamNext').addEventListener('click', () => {
      if (examIdx + 1 < examQuestions.length) {
        examIdx += 1;
        renderExamQuestion();
      } else {
        finishFullExam(false);
      }
    });
    $('#btnToggleExamReview').addEventListener('click', () => {
      const list = $('#examReviewList');
      list.classList.toggle('hidden');
      if (!list.classList.contains('hidden')) {
        list.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    $('#btnBackToQuizSetup').addEventListener('click', renderQuizSetup);

    $('#btnStartMixedQuiz').addEventListener('click', () => startQuiz('mixed'));
    $('#btnExitQuiz').addEventListener('click', renderQuizSetup);
    $('#btnNextQuestion').addEventListener('click', () => {
      if (quizIdx + 1 < quizQuestions.length) {
        quizIdx += 1;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });
    $('#btnRetryQuiz').addEventListener('click', () => startQuiz('mixed'));
    $('#btnGoReviewWrong').addEventListener('click', () => startQuiz('wrong_only'));

    // Tekrarım kontrolleri
    $('#btnPracticeRepeatCards').addEventListener('click', () => {
      if (state.repeatCards.length === 0) return;
      startDeck('repeat_only', false);
      switchView('cards');
    });
    $('#btnPracticeWrongQuestions').addEventListener('click', () => {
      if (state.wrongQuestions.length === 0) return;
      switchView('quiz');
      startQuiz('wrong_only');
    });

    $('#dailyGoalSelect').addEventListener('change', (e) => {
      state.dailyGoal = Number(e.target.value);
      saveState();
      showToast(`🎯 Günlük hedef ${state.dailyGoal} kart oldu`);
    });

    $('#btnResetProgress').addEventListener('click', () => {
      if (!window.confirm('Tüm öğrenme, seri ve test kayıtların sıfırlansın mı?')) return;
      stopExamTimer();
      stopSignGameTimer();
      examActiveFlag = false;
      quizActiveFlag = false;
      signGameActiveFlag = false;
      deckQueue = [];
      deckCategory = 'all';
      state = defaultState();
      saveState();
      renderReviewView();
      showToast('İlerleme sıfırlandı');
    });

    // Konu Tekrar Seçim Modalı
    $('#closeTopicModal').addEventListener('click', closeTopicReviewChoice);
    $('#topicReviewModal').addEventListener('click', (e) => {
      if (e.target === $('#topicReviewModal')) closeTopicReviewChoice();
    });
    $('#btnTopicModalCards').addEventListener('click', () => {
      const catId = pendingTopicReviewCat;
      closeTopicReviewChoice();
      if (!catId) return;
      startDeck(`repeat:${catId}`, false);
      switchView('cards');
    });
    $('#btnTopicModalQuiz').addEventListener('click', () => {
      const catId = pendingTopicReviewCat;
      closeTopicReviewChoice();
      if (!catId) return;
      switchView('quiz');
      startQuiz(`wrong:${catId}`);
    });

    // PRO Modal
    const openPro = () => $('#proModal').classList.remove('hidden');
    const closePro = () => $('#proModal').classList.add('hidden');
    $('#openProModalBtn').addEventListener('click', openPro);
    $('#adRemoveBtn').addEventListener('click', openPro);
    $('#closeProModal').addEventListener('click', closePro);
    $('#proModal').addEventListener('click', (e) => {
      if (e.target === $('#proModal')) closePro();
    });
    $('#btnSimulatePro').addEventListener('click', () => {
      state.isPro = !state.isPro;
      saveState();
      renderHeader();
      if (window.AdManager) window.AdManager.setPro(state.isPro);
      closePro();
      showToast(state.isPro ? '👑 Pro önizleme açıldı (Reklam gizlendi)' : 'Ücretsiz sürüme dönüldü');
    });
  };

  // --- BAŞLAT ---
  setupCardGestures();
  bindEvents();
  renderHome();
  if (window.AdManager) window.AdManager.init(state.isPro);
})();
