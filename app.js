/* =========================================================
   PRONTO! ITALIANA PRO — Application Engine
   ========================================================= */

const STORAGE_KEYS = {
  VOCAB: 'pronto_it_vocab_v2',
  SRS: 'pronto_it_srs_v2',
  META: 'pronto_it_meta_v2',
  SETTINGS: 'pronto_it_settings_v2'
};

const DAY_MS = 24 * 60 * 60 * 1000;

// --- Global App State ---
let vocab = [];
let srs = {}; // { [id]: { reps, interval, ease, nextReview, lapses } }
let meta = {
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  dailyLog: {}, // { 'YYYY-MM-DD': count }
  totalReps: 0,
  bestMatchTime: null
};
let settings = {
  theme: 'dark',
  dailyGoal: 20,
  autoSpeak: 'off',
  direction: 'it-ro', // 'it-ro' | 'ro-it'
  showPron: true
};

// Study queue state
let studyCategory = 'Toate';
let studyQueue = [];
let currentCard = null;
let isCardFlipped = false;
let freePracticeMode = false;

// Practice hub state
let practiceMode = 'quiz';
let practiceCategory = 'Toate';
let quizCurrent = null;
let quizAnswered = false;
let quizCombo = 0;
let quizNum = 1;

let typeCurrent = null;
let typeAnswered = false;
let typeScore = 0;
let typeHintStep = 0;

let matchPairs = [];
let matchSelectedIt = null;
let matchSelectedRo = null;
let matchMatchedCount = 0;
let matchStartTime = 0;
let matchTimerId = null;

// Vocab filter state
let vocabFilter = 'Toate';

// Speech voices cache
let cachedItalianVoice = null;

// --- Utility Functions ---
function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dateKeyOffset(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalizeStr(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[?!.,;:]/g, '')
    .replace(/\s+/g, ' ');
}

function stripAccents(str) {
  return normalizeStr(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`]/g, '');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2300);
}

// --- Storage Load / Save ---
function loadState() {
  try {
    const savedVocab = JSON.parse(localStorage.getItem(STORAGE_KEYS.VOCAB));
    if (Array.isArray(savedVocab) && savedVocab.length > 0) {
      // Merge any new default words that might not exist yet
      const existingIds = new Set(savedVocab.map(w => w.id));
      vocab = savedVocab.slice();
      DEFAULT_VOCAB.forEach(w => {
        if (!existingIds.has(w.id)) vocab.push(w);
      });
    } else {
      vocab = DEFAULT_VOCAB.slice();
    }

    const savedSrs = JSON.parse(localStorage.getItem(STORAGE_KEYS.SRS));
    if (savedSrs && typeof savedSrs === 'object') srs = savedSrs;

    const savedMeta = JSON.parse(localStorage.getItem(STORAGE_KEYS.META));
    if (savedMeta && typeof savedMeta === 'object') {
      meta = Object.assign(meta, savedMeta);
    }

    const savedSettings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS));
    if (savedSettings && typeof savedSettings === 'object') {
      settings = Object.assign(settings, savedSettings);
    }
  } catch (e) {
    vocab = DEFAULT_VOCAB.slice();
  }

  // Validate streak continuity
  const today = todayKey();
  const yesterday = dateKeyOffset(1);
  if (meta.lastStudyDate && meta.lastStudyDate !== today && meta.lastStudyDate !== yesterday) {
    meta.streak = 0;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEYS.VOCAB, JSON.stringify(vocab));
    localStorage.setItem(STORAGE_KEYS.SRS, JSON.stringify(srs));
    localStorage.setItem(STORAGE_KEYS.META, JSON.stringify(meta));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    showToast('Eroare la salvarea locală');
  }
}

function recordActivity(xpGain) {
  const today = todayKey();
  const yesterday = dateKeyOffset(1);

  if (meta.lastStudyDate !== today) {
    if (meta.lastStudyDate === yesterday) {
      meta.streak = (meta.streak || 0) + 1;
    } else {
      meta.streak = 1;
    }
    meta.lastStudyDate = today;
  }

  meta.xp = (meta.xp || 0) + xpGain;
  meta.totalReps = (meta.totalReps || 0) + 1;
  meta.dailyLog[today] = (meta.dailyLog[today] || 0) + 1;
  saveState();
  updateHeaderStats();
}

// --- Speech Synthesis (Italian Offline Audio) ---
function initVoices() {
  if (!('speechSynthesis' in window)) return;
  const pickVoice = () => {
    const voices = window.speechSynthesis.getVoices() || [];
    const itVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('it'));
    if (itVoices.length > 0) {
      // Prefer enhanced / Alice / Luca / Federica on iOS
      cachedItalianVoice =
        itVoices.find(v => /alice|luca|federica|paola|samantha/i.test(v.name)) ||
        itVoices.find(v => v.localService) ||
        itVoices[0];
    }
  };
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

function speakItalian(text, rate = 1.0) {
  if (!('speechSynthesis' in window) || !text) {
    showToast('Pronunția audio nu este suportată aici');
    return;
  }
  try {
    window.speechSynthesis.cancel();
    // Clean slashes like "Scusa / Mi scusi" -> speak first or full naturally
    const cleaned = text.replace(/\s*\/\s*/g, ', ');
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = 'it-IT';
    utter.rate = rate;
    if (cachedItalianVoice) utter.voice = cachedItalianVoice;
    window.speechSynthesis.speak(utter);
  } catch (e) {
    // Graceful silent fallback
  }
}

function speakCurrent(rate = 1.0) {
  if (!currentCard) return;
  speakItalian(currentCard.it, rate);
}

function speakCurrentExample() {
  if (!currentCard || !currentCard.exIt) return;
  speakItalian(currentCard.exIt, 0.95);
}

function speakQuizWord(rate = 1.0) {
  if (!quizCurrent) return;
  speakItalian(quizCurrent.it, rate);
}

// --- Theme & Header ---
function applySettingsUI() {
  document.documentElement.setAttribute('data-theme', settings.theme === 'light' ? 'light' : 'dark');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', settings.theme === 'light' ? '#f1f5f9' : '#0b1120');
  }

  document.getElementById('settingTheme').value = settings.theme;
  document.getElementById('settingGoal').value = String(settings.dailyGoal);
  document.getElementById('settingAutoSpeak').value = settings.autoSpeak;

  document.getElementById('btnDirToggle').textContent = settings.direction === 'it-ro' ? 'IT → RO' : 'RO → IT';
  document.getElementById('btnPronToggle').classList.toggle('active', settings.showPron);
}

function updateHeaderStats() {
  document.getElementById('hdrStreak').textContent = meta.streak || 0;
  document.getElementById('hdrXp').textContent = meta.xp || 0;

  const doneToday = meta.dailyLog[todayKey()] || 0;
  const goal = settings.dailyGoal || 20;
  const pct = Math.min(100, Math.round((doneToday / goal) * 100));
  document.getElementById('dailyProgressText').textContent = `${doneToday} / ${goal}`;
  document.getElementById('dailyProgressBar').style.width = `${pct}%`;
}

// --- Categories Helper ---
function getAllCategories() {
  const cats = new Set(['Toate']);
  vocab.forEach(w => cats.add(w.cat || 'Personal'));
  return Array.from(cats);
}

function renderCategoryPills(containerId, activeCat, onSelect) {
  const el = document.getElementById(containerId);
  el.innerHTML = '';
  getAllCategories().forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'chip' + (cat === activeCat ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = () => onSelect(cat);
    el.appendChild(btn);
  });
}

// --- Navigation ---
function switchView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'study') {
    buildStudyQueue();
  } else if (viewName === 'practice') {
    stopMatchTimer();
    renderPracticeCategories();
    if (practiceMode === 'quiz') nextQuizQuestion();
    else if (practiceMode === 'type') nextTypingQuestion();
    else if (practiceMode === 'match') startMatchGame();
  } else if (viewName === 'vocab') {
    renderVocabFilters();
    renderVocabList();
  } else if (viewName === 'grammar') {
    renderGrammar('pronunciation');
  } else if (viewName === 'stats') {
    renderStatsView();
  }
}

// =========================================================
// VIEW 1: SRS FLASHCARD ENGINE
// =========================================================
function getCardSrs(id) {
  return srs[id] || { reps: 0, interval: 0, ease: 2.5, nextReview: 0, lapses: 0 };
}

function computeNextSrs(state, rating) {
  const now = Date.now();
  let { reps, interval, ease, lapses } = state;

  if (rating === 0) {
    // Again
    return {
      reps: 0,
      interval: 0,
      ease: Math.max(1.3, ease - 0.2),
      lapses: (lapses || 0) + 1,
      nextReview: now + 5 * 60 * 1000,
      label: '5 min'
    };
  } else if (rating === 1) {
    // Hard
    const nextInt = reps <= 1 ? 0.5 : Math.max(1, Math.round(interval * 1.2));
    return {
      reps: Math.max(1, reps),
      interval: nextInt,
      ease: Math.max(1.3, ease - 0.15),
      lapses: lapses || 0,
      nextReview: now + nextInt * DAY_MS,
      label: nextInt < 1 ? '12 ore' : `${nextInt} ${nextInt === 1 ? 'zi' : 'zile'}`
    };
  } else if (rating === 2) {
    // Good
    const nextReps = reps + 1;
    let nextInt = 1;
    if (nextReps === 1) nextInt = 1;
    else if (nextReps === 2) nextInt = 3;
    else nextInt = Math.max(4, Math.round(interval * ease));
    return {
      reps: nextReps,
      interval: nextInt,
      ease: ease,
      lapses: lapses || 0,
      nextReview: now + nextInt * DAY_MS,
      label: `${nextInt} ${nextInt === 1 ? 'zi' : 'zile'}`
    };
  } else {
    // Easy
    const nextReps = reps + 1;
    let nextInt = 4;
    if (nextReps === 1) nextInt = 4;
    else if (nextReps === 2) nextInt = 7;
    else nextInt = Math.max(7, Math.round(interval * ease * 1.35));
    return {
      reps: nextReps,
      interval: nextInt,
      ease: Math.min(3.0, ease + 0.15),
      lapses: lapses || 0,
      nextReview: now + nextInt * DAY_MS,
      label: `${nextInt} zile`
    };
  }
}

function buildStudyQueue() {
  renderCategoryPills('studyCategoryPills', studyCategory, (cat) => {
    studyCategory = cat;
    freePracticeMode = false;
    buildStudyQueue();
  });

  const now = Date.now();
  const pool = studyCategory === 'Toate'
    ? vocab
    : vocab.filter(w => (w.cat || 'Personal') === studyCategory);

  if (freePracticeMode) {
    studyQueue = shuffle(pool);
  } else {
    const due = [];
    const fresh = [];
    pool.forEach(w => {
      const st = srs[w.id];
      if (!st) {
        fresh.push(w);
      } else if (st.nextReview <= now) {
        due.push(w);
      }
    });
    // Sort due by oldest due first, then take up to 15 new cards per session
    due.sort((a, b) => (srs[a.id].nextReview || 0) - (srs[b.id].nextReview || 0));
    studyQueue = due.concat(fresh.slice(0, 15));
  }

  showNextStudyCard();
}

function startExtraPractice() {
  freePracticeMode = true;
  buildStudyQueue();
  showToast('Mod exersare liberă activat');
}

function showNextStudyCard() {
  const container = document.getElementById('studyCardContainer');
  const doneBox = document.getElementById('studyDoneBox');
  const queueStatus = document.getElementById('queueStatus');

  if (studyQueue.length === 0) {
    currentCard = null;
    container.classList.add('hidden');
    doneBox.classList.remove('hidden');
    queueStatus.textContent = '0 carduri rămase';
    return;
  }

  container.classList.remove('hidden');
  doneBox.classList.add('hidden');

  currentCard = studyQueue[0];
  isCardFlipped = false;

  const cardEl = document.getElementById('flashcard3d');
  cardEl.classList.remove('is-flipped');
  document.getElementById('revealAction').classList.remove('hidden');
  document.getElementById('ratingActions').classList.add('hidden');

  const st = getCardSrs(currentCard.id);
  const modeLabel = freePracticeMode ? 'Exersare liberă' : 'În coadă';
  queueStatus.textContent = `${modeLabel}: ${studyQueue.length} ${studyQueue.length === 1 ? 'card' : 'carduri'}`;

  const isItFront = settings.direction === 'it-ro';

  // Badges
  const frontLangBadge = document.getElementById('frontLangBadge');
  const backLangBadge = document.getElementById('backLangBadge');
  frontLangBadge.textContent = isItFront ? 'ITALIANĂ' : 'ROMÂNĂ';
  frontLangBadge.className = 'pill-tag ' + (isItFront ? 'lang-it' : 'lang-ro');
  backLangBadge.textContent = isItFront ? 'ROMÂNĂ' : 'ITALIANĂ';
  backLangBadge.className = 'pill-tag ' + (isItFront ? 'lang-ro' : 'lang-it');

  document.getElementById('frontCatBadge').textContent = currentCard.cat || 'Personal';
  document.getElementById('frontLevelBadge').textContent = currentCard.level || 'A1';

  const statusText = st.reps === 0 ? 'Nou' : (st.interval >= 7 ? 'Stăpânit' : `Nivel ${st.reps}`);
  document.getElementById('backBoxBadge').textContent = statusText;

  // Front content
  document.getElementById('frontWord').textContent = isItFront ? currentCard.it : currentCard.ro;
  const frontPronEl = document.getElementById('frontPron');
  if (isItFront && settings.showPron && currentCard.pron) {
    frontPronEl.textContent = `/${currentCard.pron}/`;
    frontPronEl.classList.remove('hidden');
  } else {
    frontPronEl.classList.add('hidden');
  }

  // Hide audio on front if RO -> IT (don't spoil Italian word!)
  document.getElementById('frontAudioGroup').style.visibility = isItFront ? 'visible' : 'hidden';

  // Back content
  document.getElementById('backWord').textContent = isItFront ? currentCard.ro : currentCard.it;
  const backPronEl = document.getElementById('backPron');
  if (!isItFront && settings.showPron && currentCard.pron) {
    backPronEl.textContent = `/${currentCard.pron}/`;
    backPronEl.classList.remove('hidden');
  } else {
    backPronEl.classList.add('hidden');
  }

  const exBox = document.getElementById('backExampleBox');
  if (currentCard.exIt) {
    document.getElementById('backExIt').textContent = currentCard.exIt;
    document.getElementById('backExRo').textContent = currentCard.exRo || '';
    exBox.classList.remove('hidden');
  } else {
    exBox.classList.add('hidden');
  }

  // Preview next SRS intervals on buttons
  for (let r = 0; r <= 3; r++) {
    const preview = computeNextSrs(st, r);
    document.getElementById('int' + r).textContent = preview.label;
  }

  if (settings.autoSpeak === 'on' && isItFront) {
    speakCurrent(1.0);
  }
}

function flipCard() {
  if (!currentCard) return;
  isCardFlipped = !isCardFlipped;
  document.getElementById('flashcard3d').classList.toggle('is-flipped', isCardFlipped);
  document.getElementById('revealAction').classList.toggle('hidden', isCardFlipped);
  document.getElementById('ratingActions').classList.toggle('hidden', !isCardFlipped);

  if (isCardFlipped && settings.autoSpeak === 'on' && settings.direction === 'ro-it') {
    speakCurrent(1.0);
  }
}

function rateCard(rating) {
  if (!currentCard) return;
  const card = studyQueue.shift();
  const prev = getCardSrs(card.id);
  const next = computeNextSrs(prev, rating);

  srs[card.id] = {
    reps: next.reps,
    interval: next.interval,
    ease: next.ease,
    nextReview: next.nextReview,
    lapses: next.lapses
  };

  if (rating === 0) {
    // Re-insert 2-3 positions ahead so the user sees it again soon
    const pos = Math.min(3, studyQueue.length);
    studyQueue.splice(pos, 0, card);
  }

  const xpMap = [2, 6, 10, 14];
  recordActivity(xpMap[rating]);
  showNextStudyCard();
}

function toggleDirection() {
  settings.direction = settings.direction === 'it-ro' ? 'ro-it' : 'it-ro';
  saveState();
  applySettingsUI();
  showNextStudyCard();
}

function togglePronHint() {
  settings.showPron = !settings.showPron;
  saveState();
  applySettingsUI();
  showNextStudyCard();
}

// Touch swipe support on flashcard (when flipped: left = Again, right = Good)
(function initSwipe() {
  let startX = 0;
  let startY = 0;
  document.addEventListener('touchstart', (e) => {
    const scene = e.target.closest('.card-scene');
    if (!scene) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const scene = e.target.closest('.card-scene');
    if (!scene || !currentCard || !isCardFlipped) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx > 0) rateCard(2);
      else rateCard(0);
    }
  }, { passive: true });
})();

// =========================================================
// VIEW 2: PRACTICE HUB (QUIZ / TYPING / MATCH)
// =========================================================
function getPracticePool() {
  const pool = practiceCategory === 'Toate'
    ? vocab
    : vocab.filter(w => (w.cat || 'Personal') === practiceCategory);
  return pool.length >= 4 ? pool : vocab;
}

function renderPracticeCategories() {
  renderCategoryPills('practiceCatPills', practiceCategory, (cat) => {
    practiceCategory = cat;
    renderPracticeCategories();
    if (practiceMode === 'quiz') nextQuizQuestion();
    else if (practiceMode === 'type') nextTypingQuestion();
    else if (practiceMode === 'match') startMatchGame();
  });
}

function setPracticeMode(mode) {
  practiceMode = mode;
  stopMatchTimer();

  document.getElementById('modeQuizBtn').classList.toggle('active', mode === 'quiz');
  document.getElementById('modeTypeBtn').classList.toggle('active', mode === 'type');
  document.getElementById('modeMatchBtn').classList.toggle('active', mode === 'match');

  document.getElementById('practice-quiz').classList.toggle('hidden', mode !== 'quiz');
  document.getElementById('practice-type').classList.toggle('hidden', mode !== 'type');
  document.getElementById('practice-match').classList.toggle('hidden', mode !== 'match');

  if (mode === 'quiz') nextQuizQuestion();
  else if (mode === 'type') nextTypingQuestion();
  else if (mode === 'match') startMatchGame();
}

// --- 2A. Quiz Mode ---
function nextQuizQuestion() {
  const pool = getPracticePool();
  if (pool.length < 4) return;

  quizAnswered = false;
  quizCurrent = pool[Math.floor(Math.random() * pool.length)];

  const distractors = shuffle(vocab.filter(w => w.id !== quizCurrent.id)).slice(0, 3);
  const options = shuffle([quizCurrent, ...distractors]);

  document.getElementById('quizCounter').textContent = `Întrebare #${quizNum}`;
  document.getElementById('quizCombo').textContent = quizCombo;
  document.getElementById('quizWord').textContent = quizCurrent.it;
  document.getElementById('quizSub').textContent = quizCurrent.pron ? `Pronunție: /${quizCurrent.pron}/` : 'Alege traducerea corectă';

  const optContainer = document.getElementById('quizOptions');
  optContainer.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = opt.ro;
    btn.dataset.id = opt.id;
    btn.onclick = () => selectQuizOption(btn, opt);
    optContainer.appendChild(btn);
  });

  const fb = document.getElementById('quizFeedback');
  fb.className = 'feedback-banner';
  fb.innerHTML = '';
  document.getElementById('quizNextBtn').classList.add('hidden');

  if (settings.autoSpeak === 'on') speakQuizWord(1.0);
}

function selectQuizOption(btn, chosen) {
  if (quizAnswered) return;
  quizAnswered = true;
  quizNum++;

  const isCorrect = chosen.id === quizCurrent.id;
  const allBtns = document.querySelectorAll('#quizOptions .quiz-opt');
  allBtns.forEach(b => {
    if (b.dataset.id === quizCurrent.id) b.classList.add('correct');
  });

  const fb = document.getElementById('quizFeedback');
  const exLine = quizCurrent.exIt
    ? `<div style="margin-top:6px; font-size:13px; opacity:0.9;"><em>${escapeHtml(quizCurrent.exIt)}</em><br>${escapeHtml(quizCurrent.exRo || '')}</div>`
    : '';

  if (isCorrect) {
    quizCombo++;
    const bonus = Math.min(10, quizCombo * 2);
    recordActivity(10 + bonus);
    fb.className = 'feedback-banner ok';
    fb.innerHTML = `<strong>✓ Corect! (+${10 + bonus} XP)</strong>${exLine}`;
  } else {
    btn.classList.add('wrong');
    quizCombo = 0;
    // Mark slightly harder in SRS so it shows up for review
    const prev = getCardSrs(quizCurrent.id);
    const pen = computeNextSrs(prev, 0);
    srs[quizCurrent.id] = { reps: pen.reps, interval: pen.interval, ease: pen.ease, nextReview: pen.nextReview, lapses: pen.lapses };
    saveState();
    fb.className = 'feedback-banner err';
    fb.innerHTML = `<strong>✕ Greșit.</strong> Răspuns corect: <strong>${escapeHtml(quizCurrent.ro)}</strong>${exLine}`;
  }

  document.getElementById('quizCombo').textContent = quizCombo;
  document.getElementById('quizNextBtn').classList.remove('hidden');
}

// --- 2B. Typing Mode ---
function nextTypingQuestion() {
  const pool = getPracticePool();
  if (pool.length === 0) return;

  typeAnswered = false;
  typeHintStep = 0;
  // Prefer single words / short phrases without slashes for cleaner typing
  const cleanPool = pool.filter(w => !w.it.includes('/'));
  const source = cleanPool.length > 0 ? cleanPool : pool;
  typeCurrent = source[Math.floor(Math.random() * source.length)];

  document.getElementById('typePromptRo').textContent = typeCurrent.ro;
  document.getElementById('typeHintCat').textContent = `Categorie: ${typeCurrent.cat || 'Personal'}`;
  document.getElementById('typeScore').textContent = typeScore;

  const input = document.getElementById('typeInput');
  input.value = '';
  input.disabled = false;

  const fb = document.getElementById('typeFeedback');
  fb.className = 'feedback-banner';
  fb.innerHTML = '';

  document.getElementById('typeActionBtns').classList.remove('hidden');
  document.getElementById('typeNextBtn').classList.add('hidden');
}

function insertAccent(ch) {
  const input = document.getElementById('typeInput');
  if (input.disabled) return;
  const start = input.selectionStart || input.value.length;
  const end = input.selectionEnd || input.value.length;
  input.value = input.value.slice(0, start) + ch + input.value.slice(end);
  input.focus();
  input.setSelectionRange(start + ch.length, start + ch.length);
}

function showTypeHint() {
  if (!typeCurrent || typeAnswered) return;
  typeHintStep++;
  const target = typeCurrent.it;
  const revealLen = Math.min(target.length, Math.max(2, typeHintStep * 3));
  const hint = target.slice(0, revealLen) + (revealLen < target.length ? '...' : '');
  document.getElementById('typeHintCat').textContent = `Indiciu: ${hint}`;
  speakItalian(typeCurrent.it, 0.85);
}

function checkTypingAnswer() {
  if (!typeCurrent || typeAnswered) return;
  const input = document.getElementById('typeInput');
  const userVal = input.value.trim();
  if (!userVal) return;

  typeAnswered = true;
  input.disabled = true;

  // Support alternatives separated by '/'
  const validAnswers = typeCurrent.it.split('/').map(s => s.trim());
  const exactMatch = validAnswers.some(ans => normalizeStr(ans) === normalizeStr(userVal));
  const looseMatch = validAnswers.some(ans => stripAccents(ans) === stripAccents(userVal));

  const fb = document.getElementById('typeFeedback');
  if (exactMatch) {
    typeScore++;
    recordActivity(15);
    fb.className = 'feedback-banner ok';
    fb.innerHTML = `<strong>✓ Perfect! (+15 XP)</strong><br>${escapeHtml(typeCurrent.it)}`;
    speakItalian(typeCurrent.it, 1.0);
  } else if (looseMatch) {
    typeScore++;
    recordActivity(12);
    fb.className = 'feedback-banner warn';
    fb.innerHTML = `<strong>✓ Aproape perfect! (+12 XP)</strong><br>Atenție la accente/apostrof: <strong>${escapeHtml(typeCurrent.it)}</strong>`;
    speakItalian(typeCurrent.it, 1.0);
  } else {
    fb.className = 'feedback-banner err';
    fb.innerHTML = `<strong>✕ Răspuns corect:</strong> <strong>${escapeHtml(typeCurrent.it)}</strong>`;
  }

  document.getElementById('typeScore').textContent = typeScore;
  document.getElementById('typeActionBtns').classList.add('hidden');
  document.getElementById('typeNextBtn').classList.remove('hidden');
}

// --- 2C. Match Sprint Mode ---
function stopMatchTimer() {
  if (matchTimerId) {
    clearInterval(matchTimerId);
    matchTimerId = null;
  }
}

function startMatchGame() {
  stopMatchTimer();
  const pool = getPracticePool();
  matchPairs = shuffle(pool).slice(0, Math.min(5, pool.length));
  matchSelectedIt = null;
  matchSelectedRo = null;
  matchMatchedCount = 0;

  document.getElementById('matchBest').textContent =
    meta.bestMatchTime ? `${meta.bestMatchTime.toFixed(1)}s` : '—';
  document.getElementById('matchTimer').textContent = '0.0s';
  document.getElementById('matchWinBox').classList.add('hidden');

  const colIt = document.getElementById('matchColIt');
  const colRo = document.getElementById('matchColRo');
  colIt.innerHTML = '';
  colRo.innerHTML = '';

  shuffle(matchPairs).forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'match-tile';
    btn.textContent = item.it;
    btn.dataset.id = item.id;
    btn.onclick = () => selectMatchTile('it', btn);
    colIt.appendChild(btn);
  });

  shuffle(matchPairs).forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'match-tile';
    btn.textContent = item.ro;
    btn.dataset.id = item.id;
    btn.onclick = () => selectMatchTile('ro', btn);
    colRo.appendChild(btn);
  });

  matchStartTime = performance.now();
  matchTimerId = setInterval(() => {
    const elapsed = (performance.now() - matchStartTime) / 1000;
    document.getElementById('matchTimer').textContent = `${elapsed.toFixed(1)}s`;
  }, 100);
}

function selectMatchTile(side, btn) {
  if (btn.classList.contains('matched')) return;

  if (side === 'it') {
    if (matchSelectedIt) matchSelectedIt.classList.remove('selected');
    matchSelectedIt = btn;
    btn.classList.add('selected');
  } else {
    if (matchSelectedRo) matchSelectedRo.classList.remove('selected');
    matchSelectedRo = btn;
    btn.classList.add('selected');
  }

  if (matchSelectedIt && matchSelectedRo) {
    const a = matchSelectedIt;
    const b = matchSelectedRo;
    matchSelectedIt = null;
    matchSelectedRo = null;

    if (a.dataset.id === b.dataset.id) {
      a.classList.remove('selected');
      b.classList.remove('selected');
      a.classList.add('matched');
      b.classList.add('matched');
      matchMatchedCount++;

      if (matchMatchedCount === matchPairs.length) {
        stopMatchTimer();
        const totalSec = (performance.now() - matchStartTime) / 1000;
        const isRecord = !meta.bestMatchTime || totalSec < meta.bestMatchTime;
        if (isRecord) meta.bestMatchTime = totalSec;
        recordActivity(20);
        document.getElementById('matchBest').textContent = `${meta.bestMatchTime.toFixed(1)}s`;
        document.getElementById('matchWinText').textContent =
          `${isRecord ? '🏆 Record nou! ' : '✓ Terminat în '}${totalSec.toFixed(1)}s (+20 XP)`;
        document.getElementById('matchWinBox').classList.remove('hidden');
      }
    } else {
      a.classList.remove('selected');
      b.classList.remove('selected');
      a.classList.add('shake');
      b.classList.add('shake');
      setTimeout(() => {
        a.classList.remove('shake');
        b.classList.remove('shake');
      }, 320);
    }
  }
}

// =========================================================
// VIEW 3: VOCABULARY MANAGER
// =========================================================
function renderVocabFilters() {
  const filters = ['Toate', 'Noi', 'În curs', 'Stăpânite', ...getAllCategories().filter(c => c !== 'Toate')];
  const el = document.getElementById('vocabFilterPills');
  el.innerHTML = '';
  filters.forEach(f => {
    const btn = document.createElement('button');
    btn.className = 'chip' + (f === vocabFilter ? ' active' : '');
    btn.textContent = f;
    btn.onclick = () => {
      vocabFilter = f;
      renderVocabFilters();
      renderVocabList();
    };
    el.appendChild(btn);
  });
}

function getWordMastery(id) {
  const st = srs[id];
  if (!st || st.reps === 0) return 'new';
  if (st.interval >= 7) return 'mastered';
  return 'learning';
}

function renderVocabList() {
  const query = normalizeStr(document.getElementById('vocabSearch').value);
  const filtered = vocab.filter(w => {
    const m = getWordMastery(w.id);
    if (vocabFilter === 'Noi' && m !== 'new') return false;
    if (vocabFilter === 'În curs' && m !== 'learning') return false;
    if (vocabFilter === 'Stăpânite' && m !== 'mastered') return false;
    if (!['Toate', 'Noi', 'În curs', 'Stăpânite'].includes(vocabFilter) && (w.cat || 'Personal') !== vocabFilter) {
      return false;
    }
    if (query) {
      const hay = normalizeStr(`${w.it} ${w.ro} ${w.cat || ''} ${w.exIt || ''}`);
      return hay.includes(query);
    }
    return true;
  });

  document.getElementById('vocabCountText').textContent = `${filtered.length} din ${vocab.length} cuvinte`;
  const container = document.getElementById('vocabList');
  container.innerHTML = '';

  filtered.forEach(w => {
    const m = getWordMastery(w.id);
    const dotClass = m === 'mastered' ? 'dot-mastered' : (m === 'learning' ? 'dot-learning' : 'dot-new');
    const row = document.createElement('div');
    row.className = 'vocab-row';

    row.innerHTML = `
      <div class="vocab-info">
        <div class="vocab-it">
          <span class="mastery-dot ${dotClass}"></span>
          <span>${escapeHtml(w.it)}</span>
        </div>
        <div class="vocab-ro">${escapeHtml(w.ro)}</div>
        <div class="vocab-meta">
          <span>${escapeHtml(w.cat || 'Personal')}</span>
          ${w.pron ? `<span>• /${escapeHtml(w.pron)}/</span>` : ''}
        </div>
      </div>
      <div class="vocab-actions">
        <button class="icon-btn" title="Pronunță" data-speak="${escapeHtml(w.it)}">🔊</button>
        <button class="icon-btn" title="Editează" data-edit="${escapeHtml(w.id)}">✏️</button>
        <button class="icon-btn" title="Șterge" data-del="${escapeHtml(w.id)}">🗑️</button>
      </div>
    `;

    row.querySelector('[data-speak]').onclick = () => speakItalian(w.it, 1.0);
    row.querySelector('[data-edit]').onclick = () => openWordModal(w.id);
    row.querySelector('[data-del]').onclick = () => deleteWord(w.id);
    container.appendChild(row);
  });
}

function openWordModal(wordId = null) {
  const modal = document.getElementById('wordModal');
  const existing = wordId ? vocab.find(w => w.id === wordId) : null;

  document.getElementById('modalTitle').textContent = existing ? 'Editează cuvântul' : 'Adaugă cuvânt nou';
  document.getElementById('editWordId').value = existing ? existing.id : '';
  document.getElementById('formIt').value = existing ? existing.it : '';
  document.getElementById('formRo').value = existing ? existing.ro : '';
  document.getElementById('formPron').value = existing ? (existing.pron || '') : '';
  document.getElementById('formCat').value = existing ? (existing.cat || 'Personal') : 'Personal';
  document.getElementById('formExIt').value = existing ? (existing.exIt || '') : '';
  document.getElementById('formExRo').value = existing ? (existing.exRo || '') : '';

  modal.classList.add('open');
}

function closeWordModal() {
  document.getElementById('wordModal').classList.remove('open');
}

function saveWordForm() {
  const id = document.getElementById('editWordId').value;
  const it = document.getElementById('formIt').value.trim();
  const ro = document.getElementById('formRo').value.trim();
  const pron = document.getElementById('formPron').value.trim();
  const cat = document.getElementById('formCat').value;
  const exIt = document.getElementById('formExIt').value.trim();
  const exRo = document.getElementById('formExRo').value.trim();

  if (!it || !ro) {
    showToast('Completează italiană și română');
    return;
  }

  if (id) {
    const idx = vocab.findIndex(w => w.id === id);
    if (idx !== -1) {
      vocab[idx] = { ...vocab[idx], it, ro, pron, cat, exIt, exRo };
    }
    showToast('Cuvânt actualizat ✓');
  } else {
    vocab.unshift({
      id: 'u_' + Date.now(),
      it,
      ro,
      pron,
      cat,
      exIt,
      exRo,
      level: 'Personal'
    });
    showToast('Cuvânt adăugat ✓');
  }

  saveState();
  closeWordModal();
  renderVocabFilters();
  renderVocabList();
}

function deleteWord(id) {
  if (!confirm('Ștergi acest cuvânt din dicționar?')) return;
  vocab = vocab.filter(w => w.id !== id);
  delete srs[id];
  saveState();
  renderVocabList();
  showToast('Cuvânt șters');
}

// =========================================================
// VIEW 4: GRAMMAR GUIDE
// =========================================================
function renderGrammar(section, clickedBtn = null) {
  if (clickedBtn) {
    document.querySelectorAll('#grammarTabs .chip').forEach(c => c.classList.remove('active'));
    clickedBtn.classList.add('active');
  } else {
    const first = document.querySelector('#grammarTabs .chip');
    if (first && section === 'pronunciation') {
      document.querySelectorAll('#grammarTabs .chip').forEach(c => c.classList.remove('active'));
      first.classList.add('active');
    }
  }

  const container = document.getElementById('grammarContent');
  container.innerHTML = '';

  if (section === 'pronunciation') {
    GRAMMAR_DATA.pronunciation.forEach(item => {
      const card = document.createElement('div');
      card.className = 'grammar-card';
      const pills = item.examples.map(ex => {
        const wordOnly = ex.split('(')[0].trim();
        return `<button class="ex-pill" data-say="${escapeHtml(wordOnly)}">🔊 ${escapeHtml(ex)}</button>`;
      }).join('');
      card.innerHTML = `
        <h3>${escapeHtml(item.rule)}</h3>
        <p>${escapeHtml(item.sound)}</p>
        <div class="example-pills">${pills}</div>
      `;
      card.querySelectorAll('[data-say]').forEach(btn => {
        btn.onclick = () => speakItalian(btn.dataset.say, 0.85);
      });
      container.appendChild(card);
    });
  } else if (section === 'articles') {
    GRAMMAR_DATA.articles.forEach(item => {
      const card = document.createElement('div');
      card.className = 'grammar-card';
      card.innerHTML = `
        <h3>${escapeHtml(item.type)}</h3>
        <p>${escapeHtml(item.when)}</p>
        <div class="example-pills">
          <button class="ex-pill" data-say="${escapeHtml(item.example)}">🔊 ${escapeHtml(item.example)}</button>
        </div>
      `;
      card.querySelector('[data-say]').onclick = () => speakItalian(item.example, 0.85);
      container.appendChild(card);
    });
  } else if (section === 'verbs') {
    GRAMMAR_DATA.verbs.forEach(v => {
      const card = document.createElement('div');
      card.className = 'grammar-card';
      const rows = v.forms.map(([pron, form]) =>
        `<tr><td>${escapeHtml(pron)}</td><td data-say="${escapeHtml(pron.split('/')[0].trim() + ' ' + form)}">🔊 ${escapeHtml(form)}</td></tr>`
      ).join('');
      card.innerHTML = `
        <h3>${escapeHtml(v.inf)} — ${escapeHtml(v.ro)}</h3>
        <table class="verb-table">${rows}</table>
      `;
      card.querySelectorAll('[data-say]').forEach(td => {
        td.onclick = () => speakItalian(td.dataset.say, 0.9);
      });
      container.appendChild(card);
    });
  } else if (section === 'questions') {
    GRAMMAR_DATA.questions.forEach(q => {
      const card = document.createElement('div');
      card.className = 'grammar-card';
      card.innerHTML = `
        <h3>${escapeHtml(q.it)} — ${escapeHtml(q.ro)}</h3>
        <div class="example-pills">
          <button class="ex-pill" data-say="${escapeHtml(q.ex)}">🔊 ${escapeHtml(q.ex)}</button>
        </div>
      `;
      card.querySelector('[data-say]').onclick = () => speakItalian(q.ex, 0.9);
      container.appendChild(card);
    });
  }
}

// =========================================================
// VIEW 5: STATS, RANKS, SETTINGS & BACKUP
// =========================================================
const RANKS = [
  { min: 0, title: 'Principiante', emoji: '🌱' },
  { min: 150, title: 'Viaggiatore', emoji: '🧭' },
  { min: 400, title: 'Esploratore', emoji: '🗺️' },
  { min: 800, title: 'Conversatore', emoji: '💬' },
  { min: 1500, title: 'Appassionato', emoji: '⭐' },
  { min: 3000, title: 'Maestro Italiano', emoji: '🏆' }
];

function renderStatsView() {
  const xp = meta.xp || 0;
  let rankIdx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].min) rankIdx = i;
  }
  const curRank = RANKS[rankIdx];
  const nextRank = RANKS[rankIdx + 1];

  document.getElementById('rankTitle').textContent = curRank.title;
  document.getElementById('rankEmoji').textContent = curRank.emoji;
  document.getElementById('rankSub').textContent = nextRank
    ? `${xp} XP • Următorul nivel (${nextRank.title}) la ${nextRank.min} XP`
    : `${xp} XP • Nivel maxim atins!`;

  let mastered = 0;
  let learning = 0;
  vocab.forEach(w => {
    const m = getWordMastery(w.id);
    if (m === 'mastered') mastered++;
    else if (m === 'learning') learning++;
  });

  document.getElementById('statMastered').textContent = `${mastered}/${vocab.length}`;
  document.getElementById('statLearning').textContent = learning;
  document.getElementById('statTotalReps').textContent = meta.totalReps || 0;
  document.getElementById('statStreakDays').textContent = `${meta.streak || 0} ${(meta.streak || 0) === 1 ? 'zi' : 'zile'}`;

  // 7-day activity chart
  const dayNames = ['Dum', 'Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm'];
  const counts = [];
  let weekSum = 0;
  for (let i = 6; i >= 0; i--) {
    const key = dateKeyOffset(i);
    const d = new Date();
    d.setDate(d.getDate() - i);
    const c = meta.dailyLog[key] || 0;
    weekSum += c;
    counts.push({ label: dayNames[d.getDay()], count: c });
  }
  document.getElementById('statWeekTotal').textContent = `${weekSum} carduri`;

  const maxC = Math.max(settings.dailyGoal || 20, ...counts.map(x => x.count));
  const chart = document.getElementById('weeklyChart');
  chart.innerHTML = '';
  counts.forEach(item => {
    const pct = Math.max(5, Math.round((item.count / maxC) * 100));
    const col = document.createElement('div');
    col.className = 'bar-col';
    col.innerHTML = `
      <div class="bar-fill" style="height:${pct}%;" title="${item.count} carduri"></div>
      <div class="bar-label">${item.label}</div>
    `;
    chart.appendChild(col);
  });

  // Category breakdown
  const catContainer = document.getElementById('categoryStatsList');
  catContainer.innerHTML = '';
  getAllCategories().filter(c => c !== 'Toate').forEach(cat => {
    const list = vocab.filter(w => (w.cat || 'Personal') === cat);
    const done = list.filter(w => getWordMastery(w.id) !== 'new').length;
    const pct = list.length ? Math.round((done / list.length) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'cat-progress-row';
    row.innerHTML = `
      <div class="cat-progress-head">
        <span>${escapeHtml(cat)}</span>
        <span>${done} / ${list.length} (${pct}%)</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>
    `;
    catContainer.appendChild(row);
  });
}

function updateSettings() {
  settings.theme = document.getElementById('settingTheme').value;
  settings.dailyGoal = Number(document.getElementById('settingGoal').value) || 20;
  settings.autoSpeak = document.getElementById('settingAutoSpeak').value;
  saveState();
  applySettingsUI();
  updateHeaderStats();
  showToast('Setări salvate ✓');
}

function exportBackup() {
  const payload = {
    app: 'Pronto! Italiana Pro',
    version: 2,
    exportedAt: new Date().toISOString(),
    vocab,
    srs,
    meta,
    settings
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pronto-italiana-backup-${todayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Backup descărcat ✓');
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || !Array.isArray(data.vocab)) throw new Error('Format invalid');
      vocab = data.vocab;
      srs = data.srs || {};
      meta = Object.assign(meta, data.meta || {});
      settings = Object.assign(settings, data.settings || {});
      saveState();
      applySettingsUI();
      updateHeaderStats();
      renderStatsView();
      showToast('Backup restaurat cu succes ✓');
    } catch (err) {
      showToast('Fișier backup invalid');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function resetAllProgress() {
  if (!confirm('Sigur vrei să resetezi tot progresul SRS, XP și streak-ul? Cuvintele tale personalizate rămân intacte.')) return;
  srs = {};
  meta = { xp: 0, streak: 0, lastStudyDate: null, dailyLog: {}, totalReps: 0, bestMatchTime: null };
  saveState();
  updateHeaderStats();
  renderStatsView();
  showToast('Progres resetat');
}

// --- Network status indicator ---
function updateOnlineStatus() {
  const banner = document.getElementById('offlineBanner');
  banner.classList.toggle('visible', !navigator.onLine);
}

// --- Keyboard shortcuts (handy when testing on PC) ---
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
    if (e.key === 'Enter' && e.target.id === 'typeInput') {
      if (!typeAnswered) checkTypingAnswer();
      else nextTypingQuestion();
    }
    return;
  }
  const studyActive = document.getElementById('view-study').classList.contains('active');
  if (!studyActive || !currentCard) return;

  if (e.code === 'Space') {
    e.preventDefault();
    flipCard();
  } else if (isCardFlipped && ['1', '2', '3', '4'].includes(e.key)) {
    rateCard(Number(e.key) - 1);
  }
});

// --- Bootstrap ---
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  initVoices();
  applySettingsUI();
  updateHeaderStats();
  updateOnlineStatus();
  buildStudyQueue();

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
