/* =========================================================
   PRONTO v6 — Final Polish Application Engine
   ========================================================= */

const DAY_MS = 24 * 60 * 60 * 1000;

let vocab = [];
let srs = {};
let meta = {
  streak: 0,
  lastStudyDate: null,
  goalCelebratedDate: null,
  dailySeconds: {},
  completedNodes: [],
  completedStories: [],
  bookmarks: [],
  totalReps: 0
};
let settings = {
  theme: 'dark',
  dailyGoalMins: 10,
  autoSpeak: 'on',
  sfx: 'on',
  direction: 'it-ro',
  voiceURI: '',
  speechRate: 0.95
};

// Navigation & UI state
let currentWotd = null;
let activeLibTab = 'stories';
let activeGrammarSec = 'verbs';
let selectedVerbIdx = 0;
let selectedVerbTense = 'Presente';
let vocabFilter = 'Toate';

// Review Hub state
let activeReviewTab = 'srs';
let srsCategory = 'Toate';
let srsQueue = [];
let srsHistory = []; // Undo stack
let srsCurrentCard = null;
let srsFlipped = false;
let srsSpecialMode = 'normal'; // 'normal' | 'leeches' | 'saved' | 'free'

// Hands-Free Audio state
let hfCategory = 'Toate';
let hfDeck = [];
let hfIndex = 0;
let hfPlaying = false;
let hfSpeed = 0.95;
let hfRunId = 0;

// Story Reader state (with synchronized audio)
let pendingPathNodeId = null;
let currentStory = null;
let showStoryTrans = false;
let popupStoryWord = { it: '', ro: '' };
let storyQuizState = {};
let storyReading = false;
let storyReadSeq = 0;
let storyReadSpeed = 0.9;

// Chat RP state (with Imersie Pură mode)
let chatImmersionMode = false;
let activeChatRenderFn = null;

// --- Utilities ---
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function dateKeyOffset(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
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
  return String(str || '').toLowerCase().trim().replace(/[?!.,;:]/g, '').replace(/\s+/g, ' ');
}

function stripAccents(str) {
  return normalizeStr(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`]/g, '');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2400);
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// --- Persistence ---
async function initState() {
  const saved = await ProntoDB.load();
  if (saved) {
    if (Array.isArray(saved.vocab) && saved.vocab.length > 0) {
      const map = new Map(saved.vocab.map(w => [w.id, w]));
      vocab = saved.vocab.slice();
      DEFAULT_VOCAB.forEach(w => { if (!map.has(w.id)) vocab.push(w); });
    } else {
      vocab = DEFAULT_VOCAB.slice();
    }
    if (saved.srs && typeof saved.srs === 'object') srs = saved.srs;
    if (saved.meta && typeof saved.meta === 'object') {
      meta.streak = saved.meta.streak || 0;
      meta.lastStudyDate = saved.meta.lastStudyDate || null;
      meta.goalCelebratedDate = saved.meta.goalCelebratedDate || null;
      meta.completedNodes = Array.isArray(saved.meta.completedNodes) ? saved.meta.completedNodes : [];
      meta.completedStories = Array.isArray(saved.meta.completedStories) ? saved.meta.completedStories : [];
      meta.bookmarks = Array.isArray(saved.meta.bookmarks) ? saved.meta.bookmarks : [];
      meta.totalReps = saved.meta.totalReps || 0;
      meta.dailySeconds = saved.meta.dailySeconds || {};
      if (saved.meta.dailyLog && Object.keys(meta.dailySeconds).length === 0) {
        Object.entries(saved.meta.dailyLog).forEach(([k, v]) => {
          if (v > 0) meta.dailySeconds[k] = Math.max(60, Number(v) * 12);
        });
      }
    }
    if (saved.settings && typeof saved.settings === 'object') {
      settings.theme = saved.settings.theme || 'dark';
      settings.dailyGoalMins = saved.settings.dailyGoalMins || 10;
      settings.autoSpeak = saved.settings.autoSpeak || 'on';
      settings.sfx = saved.settings.sfx || 'on';
      settings.direction = saved.settings.direction || 'it-ro';
      settings.voiceURI = saved.settings.voiceURI || '';
      settings.speechRate = Number(saved.settings.speechRate) || 0.95;
    }
    if (saved.migrated) {
      saveState();
      setTimeout(() => showToast('Progresul anterior a fost păstrat'), 500);
    }
  } else {
    vocab = DEFAULT_VOCAB.slice();
  }

  const today = todayKey();
  const yesterday = dateKeyOffset(1);
  if (meta.lastStudyDate && meta.lastStudyDate !== today && meta.lastStudyDate !== yesterday) {
    meta.streak = 0;
  }
}

function saveState() {
  ProntoDB.save({ vocab, srs, meta, settings });
}

function recordStudyTime(seconds, reps = 1) {
  const today = todayKey();
  const yesterday = dateKeyOffset(1);
  if (meta.lastStudyDate !== today) {
    if (meta.lastStudyDate === yesterday) meta.streak = (meta.streak || 0) + 1;
    else meta.streak = 1;
    meta.lastStudyDate = today;
  }
  const prevSec = meta.dailySeconds[today] || 0;
  const nextSec = prevSec + Math.max(5, Math.round(seconds));
  meta.dailySeconds[today] = nextSec;
  meta.totalReps = (meta.totalReps || 0) + reps;

  const goalSec = (settings.dailyGoalMins || 10) * 60;
  if (prevSec < goalSec && nextSec >= goalSec && meta.goalCelebratedDate !== today) {
    meta.goalCelebratedDate = today;
    setTimeout(() => {
      ProntoFX.celebrate(75);
      ProntoAudio.sfxVictory();
      showToast('Obiectivul zilnic atins!');
    }, 350);
  }

  saveState();
  updateStreakChip();
}

function markNodeCompleted(nodeId, durationSec = 180) {
  if (!meta.completedNodes.includes(nodeId)) meta.completedNodes.push(nodeId);
  recordStudyTime(durationSec, 1);
}

// --- Bookmarks ---
function isBookmarked(wordId) {
  return meta.bookmarks.includes(wordId);
}

function toggleBookmark(wordId) {
  if (!wordId) return false;
  const idx = meta.bookmarks.indexOf(wordId);
  if (idx !== -1) {
    meta.bookmarks.splice(idx, 1);
    ProntoAudio.sfxTap();
    saveState();
    return false;
  } else {
    meta.bookmarks.unshift(wordId);
    ProntoAudio.sfxBookmark();
    ProntoFX.floatBadge('Salvat ★');
    saveState();
    return true;
  }
}

// --- SRS & Curriculum Helpers ---
function getCardSrs(id) {
  return srs[id] || { reps: 0, interval: 0, ease: 2.5, nextReview: 0, lapses: 0 };
}

function getWordMastery(id) {
  const st = srs[id];
  if (!st || st.reps === 0) return 'new';
  if (st.interval >= 7) return 'mastered';
  return 'learning';
}

function getLeeches() {
  return vocab.filter(w => (srs[w.id]?.lapses || 0) >= 2);
}

function getSavedWords() {
  const set = new Set(meta.bookmarks);
  return vocab.filter(w => set.has(w.id));
}

function computeNextSrs(state, rating) {
  const now = Date.now();
  let { reps, interval, ease, lapses } = state;
  if (rating === 0) {
    return { reps: 0, interval: 0, ease: Math.max(1.3, ease - 0.2), lapses: (lapses || 0) + 1, nextReview: now + 5 * 60 * 1000, label: '5 min' };
  } else if (rating === 1) {
    const nextInt = reps <= 1 ? 0.5 : Math.max(1, Math.round(interval * 1.2));
    return { reps: Math.max(1, reps), interval: nextInt, ease: Math.max(1.3, ease - 0.15), lapses: lapses || 0, nextReview: now + nextInt * DAY_MS, label: nextInt < 1 ? '12 ore' : `${nextInt} ${nextInt === 1 ? 'zi' : 'zile'}` };
  } else if (rating === 2) {
    const nextReps = reps + 1;
    const nextInt = nextReps === 1 ? 1 : (nextReps === 2 ? 3 : Math.max(4, Math.round(interval * ease)));
    return { reps: nextReps, interval: nextInt, ease, lapses: Math.max(0, (lapses || 0) - 1), nextReview: now + nextInt * DAY_MS, label: `${nextInt} ${nextInt === 1 ? 'zi' : 'zile'}` };
  } else {
    const nextReps = reps + 1;
    const nextInt = nextReps === 1 ? 4 : (nextReps === 2 ? 7 : Math.max(7, Math.round(interval * ease * 1.35)));
    return { reps: nextReps, interval: nextInt, ease: Math.min(3.0, ease + 0.15), lapses: 0, nextReview: now + nextInt * DAY_MS, label: `${nextInt} zile` };
  }
}

function getAllCategories() {
  const cats = new Set(['Toate']);
  vocab.forEach(w => cats.add(w.cat || 'Personal'));
  return Array.from(cats);
}

function getAllCurriculumNodes() {
  const out = [];
  let seq = 1;
  COURSE_UNITS.forEach(unit => {
    unit.nodes.forEach(node => out.push({ seq: seq++, unit, node }));
  });
  return out;
}

function getNextCurriculumNode() {
  const all = getAllCurriculumNodes();
  for (const item of all) {
    if (!meta.completedNodes.includes(item.node.id)) return item;
  }
  return all[all.length - 1];
}

// --- Settings & Voice Selector ---
function populateVoiceSelector() {
  const sel = document.getElementById('settingVoice');
  const desc = document.getElementById('voiceCountDesc');
  const voices = ProntoAudio.getItalianVoices();

  sel.innerHTML = '<option value="">Automat (Recomandat)</option>';
  voices.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = v.name.replace(/ \(Italian.*?\)/i, '');
    sel.appendChild(opt);
  });

  if (settings.voiceURI && voices.some(v => v.voiceURI === settings.voiceURI)) {
    sel.value = settings.voiceURI;
  } else {
    sel.value = '';
  }

  desc.textContent = voices.length > 0
    ? `${voices.length} ${voices.length === 1 ? 'voce italiană disponibilă' : 'voci italiene pe dispozitiv'}`
    : 'Voce sistem (it-IT)';
}

function testAudioSystem(btn) {
  ProntoAudio.sfxCorrect();
  ProntoAudio.speakIt('Ciao! Tutto funziona perfettamente!', settings.speechRate, btn);
  showToast(`Voce activă: ${ProntoAudio.getCurrentItalianVoiceName()}`);
}

function applySettingsUI() {
  document.documentElement.setAttribute('data-theme', settings.theme === 'light' ? 'light' : 'dark');
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.setAttribute('content', settings.theme === 'light' ? '#f3f5f9' : '#070a12');

  ProntoAudio.setSfxEnabled(settings.sfx !== 'off');
  ProntoAudio.setDefaultRate(settings.speechRate || 0.95);
  ProntoAudio.setPreferredVoice(settings.voiceURI || '');

  document.getElementById('settingTheme').value = settings.theme;
  document.getElementById('settingGoalMins').value = String(settings.dailyGoalMins || 10);
  document.getElementById('settingAutoSpeak').value = settings.autoSpeak;
  document.getElementById('settingSfx').value = settings.sfx || 'on';
  document.getElementById('settingSpeechRate').value = String(settings.speechRate || 0.95);
  document.getElementById('srsDirBtn').textContent = settings.direction === 'it-ro' ? 'IT → RO' : 'RO → IT';

  populateVoiceSelector();

  const st = ProntoDB.getStatus();
  document.getElementById('storageEngineInfo').textContent = `${st.engine}${st.persistent ? ' • Stocare protejată' : ' • Local'}`;
  document.getElementById('storageBadge').textContent = st.persistent ? 'Protejat' : 'Offline';
}

function updateStreakChip() {
  document.getElementById('hdrStreak').textContent = meta.streak || 0;
  document.getElementById('hdrStreakBtn').classList.toggle('active-flame', (meta.streak || 0) > 0);
}

// --- 3-Tab Navigation ---
function switchView(viewName) {
  ProntoAudio.sfxTap();
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior: 'instant' });

  if (viewName === 'home') renderHome();
  else if (viewName === 'library') renderLibrary();
  else if (viewName === 'progress') renderProgress();
}

function openLibrarySection(tab) {
  switchView('library');
  setLibraryTab(tab);
}

// =========================================================
// TAB 1: HOME — ANIMATED FOCUS DASHBOARD
// =========================================================
function renderHome() {
  updateStreakChip();

  const secToday = meta.dailySeconds[todayKey()] || 0;
  const minsToday = Math.floor(secToday / 60);
  const goalMins = settings.dailyGoalMins || 10;
  const ratio = Math.min(1, secToday / (goalMins * 60));
  const circumference = 2 * Math.PI * 32; // ~201.06
  const offset = circumference * (1 - ratio);

  document.getElementById('dailyRingCircle').style.strokeDashoffset = offset.toFixed(1);
  document.getElementById('dailyRingWrap').classList.toggle('goal-met', ratio >= 1);
  document.getElementById('dailyRingVal').textContent = String(minsToday);
  document.getElementById('dailyRingUnit').textContent = `/ ${goalMins} min`;

  // Render Monday-to-Sunday week strip
  const weekLabels = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const nowDate = new Date();
  const jsDay = nowDate.getDay(); // 0=Sun..6=Sat
  const monOffset = jsDay === 0 ? 6 : jsDay - 1;
  const strip = document.getElementById('homeWeekStrip');
  strip.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(nowDate.getDate() - monOffset + i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const isToday = key === todayKey();
    const isDone = (meta.dailySeconds[key] || 0) >= 30;
    const pill = document.createElement('div');
    pill.className = 'day-pill' + (isToday ? ' today' : '') + (isDone ? ' done' : '');
    pill.innerHTML = `<span>${weekLabels[i]}</span><span class="day-dot"></span>`;
    strip.appendChild(pill);
  }

  // Next Guided Step
  const allNodes = getAllCurriculumNodes();
  const next = getNextCurriculumNode();
  const allFinished = allNodes.every(x => meta.completedNodes.includes(x.node.id));

  if (allFinished) {
    document.getElementById('homeStepKicker').textContent = 'Curs complet • 30 / 30';
    document.getElementById('homeLessonTitle').textContent = 'Antrenament zilnic';
    document.getElementById('homeLessonMeta').textContent = 'Menține fluența prin recapitulare adaptivă';
    document.getElementById('homeStartLabel').textContent = 'Începe antrenamentul';
  } else {
    document.getElementById('homeStepKicker').textContent = `Pasul ${next.seq} din ${allNodes.length} • ${next.unit.level}`;
    document.getElementById('homeLessonTitle').textContent = next.node.title;
    document.getElementById('homeLessonMeta').textContent = `${next.unit.title} • ~${next.node.mins || 3} min`;
    document.getElementById('homeStartLabel').textContent = meta.completedNodes.length > 0 ? 'Continuă lecția' : 'Începe prima lecție';
  }

  // Due SRS count
  const now = Date.now();
  let due = 0, fresh = 0;
  vocab.forEach(w => {
    const st = srs[w.id];
    if (!st) fresh++;
    else if (st.nextReview <= now) due++;
  });
  document.getElementById('homeDueBadge').textContent = String(due > 0 ? due : Math.min(12, fresh));
  document.getElementById('homeSrsSub').textContent = due > 0
    ? `${due} carduri scadente • Antrenament & Audio`
    : 'Carduri 3D, antrenament mixt & audio';

  document.getElementById('homeImmSub').textContent = `${meta.completedStories.length}/${STORIES_DATA.length} povești • ${CHAT_RP_DATA.length} dialoguri`;
  document.getElementById('homeRefSub').textContent = `${vocab.length} cuvinte • ${VERB_DOJO_DATA.length} verbe • Falsi Amici`;

  // Word of the Day
  const dayIdx = Math.floor(Date.now() / DAY_MS) % vocab.length;
  currentWotd = vocab[dayIdx] || vocab[0];
  if (currentWotd) {
    document.getElementById('wotdCat').textContent = currentWotd.cat || 'Bază';
    document.getElementById('wotdIt').textContent = currentWotd.it;
    const pEl = document.getElementById('wotdPron');
    if (currentWotd.pron) { pEl.textContent = `/${currentWotd.pron}/`; pEl.classList.remove('hidden'); }
    else pEl.classList.add('hidden');
    document.getElementById('wotdRo').textContent = currentWotd.ro;
    document.getElementById('wotdEx').textContent = currentWotd.exIt || '';
    document.getElementById('wotdSaveBtn').classList.toggle('bookmarked', isBookmarked(currentWotd.id));
  }
}

function speakWotd(btn) {
  if (currentWotd) ProntoAudio.speakIt(currentWotd.it, null, btn);
}

function toggleWotdBookmark() {
  if (!currentWotd) return;
  const saved = toggleBookmark(currentWotd.id);
  document.getElementById('wotdSaveBtn').classList.toggle('bookmarked', saved);
}

function startNextCurriculumStep() {
  const allNodes = getAllCurriculumNodes();
  if (allNodes.every(x => meta.completedNodes.includes(x.node.id))) {
    startMixedWorkout('all');
    return;
  }
  const next = getNextCurriculumNode();
  launchCurriculumStep(next.unit, next.node);
}

function launchCurriculumStep(unit, node) {
  ProntoAudio.sfxTap();
  if (node.type === 'lesson') startGuidedLesson(unit, node);
  else if (node.type === 'checkpoint') startCheckpointLesson(unit, node);
  else if (node.type === 'story') {
    const st = STORIES_DATA.find(s => s.id === node.storyId);
    if (st) { pendingPathNodeId = node.id; openStory(st); }
  } else if (node.type === 'chat') {
    const rp = CHAT_RP_DATA.find(r => r.id === node.chatId);
    if (rp) { pendingPathNodeId = node.id; openChatRp(rp); }
  }
}

// =========================================================
// REVIEW HUB (SRS 3D SWIPE + UNDO + BOOKMARKS | MIXED | AUDIO)
// =========================================================
function openReviewHub(tab = 'srs') {
  ProntoAudio.sfxTap();
  document.getElementById('reviewOverlay').classList.add('open');
  setReviewTab(tab);
}

function closeReviewHub() {
  stopHandsFree();
  ProntoAudio.stopSpeech();
  document.getElementById('reviewOverlay').classList.remove('open');
  renderHome();
}

function setReviewTab(tab) {
  ProntoAudio.sfxTap();
  if (activeReviewTab === 'audio' && tab !== 'audio') stopHandsFree();
  activeReviewTab = tab;

  document.getElementById('revTabSrs').classList.toggle('active', tab === 'srs');
  document.getElementById('revTabMixed').classList.toggle('active', tab === 'mixed');
  document.getElementById('revTabAudio').classList.toggle('active', tab === 'audio');

  document.getElementById('rev-srs').classList.toggle('hidden', tab !== 'srs');
  document.getElementById('rev-mixed').classList.toggle('hidden', tab !== 'mixed');
  document.getElementById('rev-audio').classList.toggle('hidden', tab !== 'audio');

  document.getElementById('srsDirBtn').style.visibility = tab === 'srs' ? 'visible' : 'hidden';

  if (tab === 'srs') buildSrsQueue();
  else if (tab === 'audio') buildHandsFreeDeck();
}

function renderCatPills(containerId, activeCat, onPick) {
  const el = document.getElementById(containerId);
  el.innerHTML = '';
  getAllCategories().forEach(cat => {
    const b = document.createElement('button');
    b.className = 'chip' + (cat === activeCat ? ' active' : '');
    b.textContent = cat;
    b.onclick = () => { ProntoAudio.sfxTap(); onPick(cat); };
    el.appendChild(b);
  });
}

function cycleSrsSpecialMode() {
  ProntoAudio.sfxTap();
  if (srsSpecialMode === 'normal') srsSpecialMode = 'leeches';
  else if (srsSpecialMode === 'leeches') srsSpecialMode = 'saved';
  else srsSpecialMode = 'normal';
  buildSrsQueue();
}

function startFreeSrs() {
  srsSpecialMode = 'free';
  buildSrsQueue();
}

function buildSrsQueue() {
  renderCatPills('srsCatPills', srsCategory, (cat) => {
    srsCategory = cat;
    srsSpecialMode = 'normal';
    buildSrsQueue();
  });

  const leeches = getLeeches();
  const savedW = getSavedWords();
  const spBtn = document.getElementById('srsFilterSpecialBtn');

  if (srsSpecialMode === 'leeches') {
    spBtn.textContent = `Mod: Slăbiciuni (${leeches.length})`;
    spBtn.style.color = 'var(--warn)';
  } else if (srsSpecialMode === 'saved') {
    spBtn.textContent = `Mod: Salvate (${savedW.length})`;
    spBtn.style.color = 'var(--gold)';
  } else {
    spBtn.textContent = `Slăbiciuni (${leeches.length}) / Salvate (${savedW.length})`;
    spBtn.style.color = 'var(--text-secondary)';
  }

  const now = Date.now();
  const pool = srsCategory === 'Toate' ? vocab : vocab.filter(w => (w.cat || 'Personal') === srsCategory);

  if (srsSpecialMode === 'leeches') {
    srsQueue = shuffle(leeches);
  } else if (srsSpecialMode === 'saved') {
    srsQueue = shuffle(savedW);
  } else if (srsSpecialMode === 'free') {
    srsQueue = shuffle(pool);
  } else {
    const due = [], fresh = [];
    pool.forEach(w => {
      const st = srs[w.id];
      if (!st) fresh.push(w);
      else if (st.nextReview <= now) due.push(w);
    });
    due.sort((a, b) => (srs[a.id].nextReview || 0) - (srs[b.id].nextReview || 0));
    srsQueue = due.concat(fresh.slice(0, 15));
  }
  srsHistory = [];
  updateSrsUndoUI();
  showNextSrsCard();
}

function updateSrsUndoUI() {
  document.getElementById('srsUndoBtn').classList.toggle('hidden', srsHistory.length === 0);
}

function undoLastSrs() {
  if (srsHistory.length === 0) return;
  ProntoAudio.sfxFlip();
  const snap = srsHistory.pop();
  if (snap.prevSrs) srs[snap.card.id] = snap.prevSrs;
  else delete srs[snap.card.id];

  // Remove re-inserted duplicate if rating was 0
  const dupIdx = srsQueue.findIndex(w => w.id === snap.card.id);
  if (dupIdx !== -1) srsQueue.splice(dupIdx, 1);
  srsQueue.unshift(snap.card);
  saveState();
  updateSrsUndoUI();
  showNextSrsCard();
  showToast('Card readus înapoi');
}

function showNextSrsCard() {
  const area = document.getElementById('srsCardArea');
  const doneBox = document.getElementById('srsDoneBox');
  const layer = document.getElementById('swipeLayer');
  layer.classList.remove('dragging');
  layer.style.transform = '';
  layer.style.opacity = '1';
  document.getElementById('stampRight').style.opacity = '0';
  document.getElementById('stampLeft').style.opacity = '0';

  if (srsQueue.length === 0) {
    srsCurrentCard = null;
    area.classList.add('hidden');
    doneBox.classList.remove('hidden');
    document.getElementById('srsDoneMsg').textContent = srsSpecialMode === 'leeches'
      ? 'Nu ai cuvinte dificile acum.'
      : (srsSpecialMode === 'saved' ? 'Apasă pe steaua ★ de pe orice cuvânt ca să-l salvezi aici.' : 'Ai terminat cardurile programate pentru azi.');
    document.getElementById('srsQueueText').textContent = '0 carduri';
    return;
  }

  area.classList.remove('hidden');
  doneBox.classList.add('hidden');
  srsCurrentCard = srsQueue[0];
  srsFlipped = false;

  document.getElementById('flashcard3d').classList.remove('is-flipped');
  document.getElementById('srsRevealBox').classList.remove('hidden');
  document.getElementById('srsRatingBox').classList.add('hidden');
  document.getElementById('srsQueueText').textContent = `${srsQueue.length} ${srsQueue.length === 1 ? 'card' : 'carduri'} rămase`;

  const isItFront = settings.direction === 'it-ro';
  const st = getCardSrs(srsCurrentCard.id);

  document.getElementById('frontLangBadge').textContent = isItFront ? 'Italiană' : 'Română';
  document.getElementById('backLangBadge').textContent = isItFront ? 'Română' : 'Italiană';
  document.getElementById('frontCatBadge').textContent = srsCurrentCard.cat || 'Personal';
  document.getElementById('backBoxBadge').textContent = st.reps === 0 ? 'Nou' : (st.interval >= 7 ? 'Stăpânit' : `Nivel ${st.reps}`);
  document.getElementById('srsBookmarkFront').classList.toggle('bookmarked', isBookmarked(srsCurrentCard.id));

  document.getElementById('frontWord').textContent = isItFront ? srsCurrentCard.it : srsCurrentCard.ro;
  const fPron = document.getElementById('frontPron');
  if (isItFront && srsCurrentCard.pron) { fPron.textContent = `/${srsCurrentCard.pron}/`; fPron.classList.remove('hidden'); }
  else fPron.classList.add('hidden');
  document.getElementById('frontAudioGroup').style.visibility = isItFront ? 'visible' : 'hidden';

  document.getElementById('backWord').textContent = isItFront ? srsCurrentCard.ro : srsCurrentCard.it;
  const noteEl = document.getElementById('backNote');
  if (srsCurrentCard.note) { noteEl.textContent = srsCurrentCard.note; noteEl.classList.remove('hidden'); }
  else noteEl.classList.add('hidden');

  const exBox = document.getElementById('backExampleBox');
  if (srsCurrentCard.exIt) {
    document.getElementById('backExIt').textContent = srsCurrentCard.exIt;
    document.getElementById('backExRo').textContent = srsCurrentCard.exRo || '';
    exBox.classList.remove('hidden');
  } else exBox.classList.add('hidden');

  for (let r = 0; r <= 3; r++) {
    document.getElementById('int' + r).textContent = computeNextSrs(st, r).label;
  }

  if (settings.autoSpeak === 'on' && isItFront) ProntoAudio.speakIt(srsCurrentCard.it);
}

function toggleCurrentSrsBookmark() {
  if (!srsCurrentCard) return;
  const saved = toggleBookmark(srsCurrentCard.id);
  document.getElementById('srsBookmarkFront').classList.toggle('bookmarked', saved);
}

function flipSrsCard() {
  if (!srsCurrentCard) return;
  ProntoAudio.sfxFlip();
  srsFlipped = !srsFlipped;
  document.getElementById('flashcard3d').classList.toggle('is-flipped', srsFlipped);
  document.getElementById('srsRevealBox').classList.toggle('hidden', srsFlipped);
  document.getElementById('srsRatingBox').classList.toggle('hidden', !srsFlipped);
  if (srsFlipped && settings.autoSpeak === 'on' && settings.direction === 'ro-it') ProntoAudio.speakIt(srsCurrentCard.it);
}

function rateSrsCard(rating) {
  if (!srsCurrentCard) return;
  if (rating >= 2) ProntoAudio.sfxCorrect(); else ProntoAudio.sfxTap();

  const card = srsQueue.shift();
  const prevSnapshot = srs[card.id] ? Object.assign({}, srs[card.id]) : null;
  srsHistory.push({ card, prevSrs: prevSnapshot });
  if (srsHistory.length > 15) srsHistory.shift();

  const next = computeNextSrs(getCardSrs(card.id), rating);
  srs[card.id] = { reps: next.reps, interval: next.interval, ease: next.ease, nextReview: next.nextReview, lapses: next.lapses };
  if (rating === 0) srsQueue.splice(Math.min(3, srsQueue.length), 0, card);

  updateSrsUndoUI();
  recordStudyTime(12, 1);
  showNextSrsCard();
}

function speakCurrentSrs(rate = null, btn = null) { if (srsCurrentCard) ProntoAudio.speakIt(srsCurrentCard.it, rate, btn); }
function speakCurrentSrsEx(btn = null) { if (srsCurrentCard?.exIt) ProntoAudio.speakIt(srsCurrentCard.exIt, null, btn); }

function toggleSrsDirection() {
  settings.direction = settings.direction === 'it-ro' ? 'ro-it' : 'it-ro';
  saveState(); applySettingsUI(); showNextSrsCard();
}

function initTinderSwipe() {
  const scene = document.getElementById('cardScene');
  const layer = document.getElementById('swipeLayer');
  const stampR = document.getElementById('stampRight');
  const stampL = document.getElementById('stampLeft');
  let startX = 0, startY = 0, curX = 0, dragging = false, moved = false;

  scene.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || !srsCurrentCard) return;
    startX = e.clientX; startY = e.clientY; curX = 0; moved = false; dragging = true;
    if (srsFlipped) layer.classList.add('dragging');
  });

  scene.addEventListener('pointermove', (e) => {
    if (!dragging || !srsCurrentCard) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) moved = true;
    if (!srsFlipped) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      curX = dx;
      layer.style.transform = `translateX(${dx}px) rotate(${dx * 0.055}deg)`;
      const intensity = Math.min(1, Math.abs(dx) / 95);
      stampR.style.opacity = dx > 0 ? String(intensity) : '0';
      stampL.style.opacity = dx < 0 ? String(intensity) : '0';
    }
  });

  const endDrag = (isCancel = false) => {
    if (!dragging) return;
    dragging = false;
    layer.classList.remove('dragging');
    if (isCancel) { layer.style.transform = ''; stampR.style.opacity = '0'; stampL.style.opacity = '0'; return; }
    if (!moved) { flipSrsCard(); return; }
    if (srsFlipped && Math.abs(curX) > 95) {
      const goRight = curX > 0;
      layer.style.transform = `translateX(${goRight ? 420 : -420}px) rotate(${goRight ? 20 : -20}deg)`;
      layer.style.opacity = '0';
      setTimeout(() => rateSrsCard(goRight ? 2 : 0), 190);
    } else {
      layer.style.transform = ''; stampR.style.opacity = '0'; stampL.style.opacity = '0';
    }
  };
  scene.addEventListener('pointerup', () => endDrag(false));
  scene.addEventListener('pointercancel', () => endDrag(true));
}

// --- Hands-Free Audio Loop ---
function buildHandsFreeDeck() {
  hfSpeed = settings.speechRate || 0.95;
  document.getElementById('hfSpeedBtn').textContent = `Viteză: ${hfSpeed}×`;
  renderCatPills('hfCatPills', hfCategory, (cat) => {
    hfCategory = cat; stopHandsFree(); buildHandsFreeDeck();
  });
  const pool = hfCategory === 'Toate' ? vocab : vocab.filter(w => (w.cat || 'Personal') === hfCategory);
  hfDeck = shuffle(pool);
  hfIndex = 0;
  updateHfDisplay('Pregătit', hfDeck[0] ? hfDeck[0].it : '—', 'Apasă Play pentru redare automată', '');
}

function updateHfDisplay(phase, main, sub, ex) {
  document.getElementById('hfPhase').textContent = phase;
  document.getElementById('hfMainText').textContent = main;
  document.getElementById('hfSubText').textContent = sub;
  document.getElementById('hfExampleText').textContent = ex || '';
  document.getElementById('hfCounter').textContent = `Card ${hfDeck.length ? hfIndex + 1 : 0} / ${hfDeck.length}`;
}

function setHfPlayIcon(playing) {
  document.getElementById('hfPlayBtn').innerHTML = playing
    ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
    : '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
}

function cycleHandsFreeSpeed() {
  const speeds = [0.75, 0.95, 1.1];
  const idx = speeds.indexOf(hfSpeed);
  hfSpeed = speeds[(idx + 1) % speeds.length];
  document.getElementById('hfSpeedBtn').textContent = `Viteză: ${hfSpeed}×`;
}

function stopHandsFree() {
  hfPlaying = false;
  hfRunId++;
  ProntoAudio.stopSpeech();
  setHfPlayIcon(false);
}

function toggleHandsFreePlay() {
  if (hfPlaying) {
    stopHandsFree();
    document.getElementById('hfPhase').textContent = 'Pauză';
  } else if (hfDeck.length > 0) {
    hfPlaying = true;
    setHfPlayIcon(true);
    runHandsFreeLoop(++hfRunId);
  }
}

function hfStep(delta) {
  if (hfDeck.length === 0) return;
  const was = hfPlaying;
  stopHandsFree();
  hfIndex = (hfIndex + delta + hfDeck.length) % hfDeck.length;
  const item = hfDeck[hfIndex];
  updateHfDisplay('Card', item.it, item.ro, item.exIt || '');
  if (was) { hfPlaying = true; setHfPlayIcon(true); runHandsFreeLoop(++hfRunId); }
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function runHandsFreeLoop(runId) {
  while (hfPlaying && hfRunId === runId && hfDeck.length > 0) {
    const item = hfDeck[hfIndex];
    updateHfDisplay('Italiană', item.it, item.pron ? `/${item.pron}/` : '', '');
    await ProntoAudio.speakIt(item.it, hfSpeed);
    if (hfRunId !== runId) return;

    updateHfDisplay('Gândește...', item.it, 'Tradu în minte', '');
    await sleep(2400);
    if (hfRunId !== runId) return;

    updateHfDisplay('Română', item.ro, item.it, '');
    await ProntoAudio.speakRo(item.ro, 1.0);
    if (hfRunId !== runId) return;
    await sleep(550);
    if (hfRunId !== runId) return;

    if (item.exIt) {
      updateHfDisplay('Context', item.exIt, item.exRo || '', '');
      await ProntoAudio.speakIt(item.exIt, hfSpeed);
      if (hfRunId !== runId) return;
      await sleep(1000);
      if (hfRunId !== runId) return;
    }
    recordStudyTime(10, 1);
    hfIndex = (hfIndex + 1) % hfDeck.length;
  }
}

// =========================================================
// TAB 2: BIBLIOTECĂ (POVEȘTI SYNC AUDIO, DIALOGURI IMERSIE, GRAMATICĂ, DICȚIONAR)
// =========================================================
function setLibraryTab(tab) {
  ProntoAudio.sfxTap();
  activeLibTab = tab;
  ['stories', 'chat', 'grammar', 'dict'].forEach(t => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    document.getElementById('libTab' + cap).classList.toggle('active', tab === t);
    document.getElementById('lib-' + t).classList.toggle('hidden', tab !== t);
  });
  renderLibrary();
}

function renderLibrary() {
  if (activeLibTab === 'stories') renderStoriesList();
  else if (activeLibTab === 'chat') renderChatsList();
  else if (activeLibTab === 'grammar') renderGrammar(activeGrammarSec);
  else { renderVocabFilters(); renderVocabList(); }
}

function renderStoriesList() {
  const el = document.getElementById('lib-stories');
  el.innerHTML = `<div class="group-card">${STORIES_DATA.map(st => {
    const done = meta.completedStories.includes(st.id);
    return `
      <button class="list-row" data-story="${st.id}">
        <div class="row-body">
          <div class="row-title">${escapeHtml(st.title)}</div>
          <div class="row-sub">${escapeHtml(st.desc)}</div>
        </div>
        <div class="row-right">
          <span class="tag-badge ${done ? 'green' : ''}">${done ? 'Citit' : st.level}</span>
          <svg class="chevron" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </button>
    `;
  }).join('')}</div>`;
  el.querySelectorAll('[data-story]').forEach(btn => {
    btn.onclick = () => {
      pendingPathNodeId = null;
      const st = STORIES_DATA.find(s => s.id === btn.dataset.story);
      if (st) openStory(st);
    };
  });
}

function renderChatsList() {
  const el = document.getElementById('lib-chat');
  el.innerHTML = `<div class="group-card">${CHAT_RP_DATA.map(rp => `
    <button class="list-row" data-chat="${rp.id}">
      <div class="row-body">
        <div class="row-title">${escapeHtml(rp.title)}</div>
        <div class="row-sub">${escapeHtml(rp.npc)}</div>
      </div>
      <div class="row-right">
        <span class="tag-badge">${rp.level}</span>
        <svg class="chevron" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
      </div>
    </button>
  `).join('')}</div>`;
  el.querySelectorAll('[data-chat]').forEach(btn => {
    btn.onclick = () => {
      pendingPathNodeId = null;
      const rp = CHAT_RP_DATA.find(r => r.id === btn.dataset.chat);
      if (rp) openChatRp(rp);
    };
  });
}

// --- Story Reader with Synchronized Paragraph Audio ---
function openStory(story) {
  ProntoAudio.sfxTap();
  stopStoryAutoRead();
  currentStory = story;
  showStoryTrans = false;
  storyQuizState = {};
  storyReadSpeed = settings.speechRate || 0.9;
  document.getElementById('storyOverlayTitle').textContent = story.title;
  document.getElementById('storyTransToggle').textContent = 'RO: Ascuns';
  document.getElementById('storyOverlay').classList.add('open');
  renderStoryBody();
}

function closeStory() {
  stopStoryAutoRead();
  document.getElementById('storyOverlay').classList.remove('open');
  pendingPathNodeId = null;
}

function stopStoryAutoRead() {
  storyReading = false;
  storyReadSeq++;
  ProntoAudio.stopSpeech();
  document.querySelectorAll('.story-para.reading').forEach(el => el.classList.remove('reading'));
  const btn = document.getElementById('storyAutoPlayBtn');
  if (btn) {
    btn.classList.remove('is-speaking');
    const lbl = btn.querySelector('.sp-icon');
    if (lbl) lbl.textContent = 'Ascultă povestea';
  }
}

function toggleStoryTranslation() {
  showStoryTrans = !showStoryTrans;
  document.getElementById('storyTransToggle').textContent = showStoryTrans ? 'RO: Vizibil' : 'RO: Ascuns';
  renderStoryBody();
}

function cycleStorySpeed() {
  const speeds = [0.75, 0.9, 1.0];
  storyReadSpeed = speeds[(speeds.indexOf(storyReadSpeed) + 1) % speeds.length];
  const el = document.getElementById('storySpeedBtn');
  if (el) el.textContent = `${storyReadSpeed}×`;
}

async function toggleStoryAutoRead() {
  if (!currentStory) return;
  if (storyReading) {
    stopStoryAutoRead();
    return;
  }
  storyReading = true;
  const mySeq = ++storyReadSeq;
  const btn = document.getElementById('storyAutoPlayBtn');
  if (btn) btn.classList.add('is-speaking');

  for (let i = 0; i < currentStory.paragraphs.length; i++) {
    if (!storyReading || mySeq !== storyReadSeq) return;
    document.querySelectorAll('.story-para').forEach(el => el.classList.remove('reading'));
    const paraEl = document.getElementById(`storyPara_${i}`);
    if (paraEl) {
      paraEl.classList.add('reading');
      paraEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    await ProntoAudio.speakIt(currentStory.paragraphs[i].it, storyReadSpeed);
    if (!storyReading || mySeq !== storyReadSeq) return;
    await sleep(350);
  }
  stopStoryAutoRead();
}

function renderStoryBody() {
  if (!currentStory) return;
  const body = document.getElementById('storyOverlayBody');
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;">
      <span class="tag-badge green">${currentStory.level} • ${currentStory.city}</span>
      <div style="display:flex;gap:8px;align-items:center;">
        <button class="btn-secondary" style="width:auto;padding:7px 12px;font-size:12px;" id="storySpeedBtn" onclick="cycleStorySpeed()">${storyReadSpeed}×</button>
        <button class="btn-secondary" style="width:auto;padding:7px 14px;font-size:13px;" id="storyAutoPlayBtn" onclick="toggleStoryAutoRead()">
          <span class="sp-icon">Ascultă povestea</span>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
      </div>
    </div>
    <p style="font-size:12px;color:var(--text-muted);margin:0 0 14px;">Atinge orice cuvânt subliniat punctat pentru traducere și salvare în SRS.</p>
  `;

  currentStory.paragraphs.forEach((p, pIdx) => {
    const box = document.createElement('div');
    box.className = 'story-para';
    box.id = `storyPara_${pIdx}`;
    const htmlToks = p.it.split(/(\s+)/).map(tok => {
      if (/^\s+$/.test(tok)) return tok;
      const clean = tok.toLowerCase().replace(/^[.,!?;:«»"()]+|[.,!?;:«»"()]+$/g, '');
      return currentStory.glossary?.[clean] ? `<span class="tap-word" data-w="${escapeHtml(clean)}">${escapeHtml(tok)}</span>` : escapeHtml(tok);
    }).join('');
    box.innerHTML = `
      <p class="story-it">${htmlToks}</p>
      ${showStoryTrans ? `<p class="story-ro">${escapeHtml(p.ro)}</p>` : ''}
      <div style="margin-top:10px;text-align:right;">
        <button class="bubble-say" data-pidx="${pIdx}">
          <span class="sp-icon">Ascultă paragraf</span>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
      </div>
    `;
    box.querySelector('[data-pidx]').onclick = (e) => {
      stopStoryAutoRead();
      ProntoAudio.speakIt(p.it, storyReadSpeed, e.currentTarget);
    };
    box.querySelectorAll('.tap-word').forEach(sp => {
      sp.onclick = () => {
        stopStoryAutoRead();
        const k = sp.dataset.w;
        popupStoryWord = { it: k.charAt(0).toUpperCase() + k.slice(1), ro: currentStory.glossary[k] };
        document.getElementById('swModalIt').textContent = popupStoryWord.it;
        document.getElementById('swModalRo').textContent = popupStoryWord.ro;
        document.getElementById('storyWordModal').classList.add('open');
        ProntoAudio.speakIt(popupStoryWord.it, storyReadSpeed);
      };
    });
    body.appendChild(box);
  });

  if (Array.isArray(currentStory.quiz) && currentStory.quiz.length > 0) {
    const qHead = document.createElement('div');
    qHead.className = 'section-caption';
    qHead.style.marginTop = '22px';
    qHead.innerHTML = '<span>Verificare înțelegere</span><span>3 întrebări</span>';
    body.appendChild(qHead);

    currentStory.quiz.forEach((q, qIdx) => {
      const card = document.createElement('div');
      card.className = 'clean-card';
      card.innerHTML = `<div style="font-weight:600;font-size:15px;margin-bottom:12px;">${qIdx + 1}. ${escapeHtml(q.q)}</div><div class="choice-stack"></div>`;
      const stack = card.querySelector('.choice-stack');
      q.opts.forEach((optText, oIdx) => {
        const b = document.createElement('button');
        b.className = 'choice-btn';
        b.style.padding = '12px 14px';
        b.style.fontSize = '14px';
        b.textContent = optText;
        const chosen = storyQuizState[qIdx];
        if (chosen !== undefined) {
          if (oIdx === q.ans) b.classList.add('correct');
          else if (oIdx === chosen) b.classList.add('wrong');
        }
        b.onclick = () => {
          if (storyQuizState[qIdx] !== undefined) return;
          storyQuizState[qIdx] = oIdx;
          if (oIdx === q.ans) ProntoAudio.sfxCorrect(); else ProntoAudio.sfxWrong();
          renderStoryBody();
        };
        stack.appendChild(b);
      });
      body.appendChild(card);
    });
  }

  const doneBtn = document.createElement('button');
  doneBtn.className = 'btn-primary';
  doneBtn.style.marginTop = '8px';
  doneBtn.textContent = 'Finalizează povestea';
  doneBtn.onclick = () => {
    stopStoryAutoRead();
    if (!meta.completedStories.includes(currentStory.id)) meta.completedStories.push(currentStory.id);
    if (pendingPathNodeId) markNodeCompleted(pendingPathNodeId, 240);
    else recordStudyTime(240, 1);
    ProntoAudio.sfxVictory();
    ProntoFX.celebrate(60);
    showToast('Poveste finalizată!');
    closeStory();
    renderHome();
    if (activeLibTab === 'stories') renderStoriesList();
  };
  body.appendChild(doneBtn);
}

function speakStoryPopupWord(btn) { if (popupStoryWord.it) ProntoAudio.speakIt(popupStoryWord.it, 0.85, btn); }

function addStoryWordToSrs() {
  if (!popupStoryWord.it) return;
  if (vocab.some(w => normalizeStr(w.it) === normalizeStr(popupStoryWord.it))) {
    showToast('Există deja în dicționar');
  } else {
    const newId = 'st_' + Date.now();
    vocab.unshift({ id: newId, it: popupStoryWord.it, ro: popupStoryWord.ro, pron: '', cat: 'Personal', exIt: '', exRo: '', level: currentStory?.level || 'A1' });
    meta.bookmarks.unshift(newId);
    saveState(); ProntoAudio.sfxBookmark(); showToast('Salvat în SRS ★');
  }
  closeModal('storyWordModal');
}

// --- Chat RP Simulator with „Imersie Pură” Toggle ---
function toggleChatImmersion() {
  ProntoAudio.sfxTap();
  chatImmersionMode = !chatImmersionMode;
  const btn = document.getElementById('chatImmersionBtn');
  btn.textContent = chatImmersionMode ? 'Imersie pură' : 'RO: Vizibil';
  btn.classList.toggle('active-pill', chatImmersionMode);
  if (typeof activeChatRenderFn === 'function') activeChatRenderFn();
}

function openChatRp(rp) {
  ProntoAudio.sfxTap();
  document.getElementById('chatOverlayTitle').textContent = rp.title;
  const immBtn = document.getElementById('chatImmersionBtn');
  immBtn.textContent = chatImmersionMode ? 'Imersie pură' : 'RO: Vizibil';
  immBtn.classList.toggle('active-pill', chatImmersionMode);
  document.getElementById('chatOverlay').classList.add('open');

  let stepIdx = 0, perfects = 0;
  const msgs = [];
  const pushNpc = (it, ro) => { msgs.push({ who: 'npc', it, ro, peek: false }); ProntoAudio.speakIt(it); };
  pushNpc(rp.steps[0].npcIt, rp.steps[0].npcRo);

  const render = () => {
    const body = document.getElementById('chatOverlayBody');
    body.innerHTML = `<div class="chat-feed" id="cFeed"></div><div id="cCh"></div>`;
    const feed = document.getElementById('cFeed');
    msgs.forEach((m) => {
      const b = document.createElement('div');
      b.className = `bubble ${m.who}`;
      const showRo = !chatImmersionMode || m.peek;
      b.innerHTML = `
        <div>${escapeHtml(m.it)}</div>
        ${showRo ? `<div class="bubble-ro">${escapeHtml(m.ro)}</div>` : `<div class="bubble-ro" style="opacity:0.5;">Atinge pentru traducere</div>`}
        ${m.who === 'npc' ? '<button class="bubble-say"><span class="sp-icon">Ascultă</span><span class="eq-bars"><i></i><i></i><i></i></span></button>' : ''}
      `;
      if (chatImmersionMode) {
        b.onclick = (e) => {
          if (e.target.closest('button')) return;
          m.peek = !m.peek;
          render();
        };
      }
      if (m.who === 'npc') {
        b.querySelector('.bubble-say').onclick = (e) => ProntoAudio.speakIt(m.it, null, e.currentTarget);
      }
      feed.appendChild(b);
    });

    const box = document.getElementById('cCh');
    if (stepIdx >= rp.steps.length) {
      if (pendingPathNodeId) { markNodeCompleted(pendingPathNodeId, 180); pendingPathNodeId = null; }
      else recordStudyTime(180, 1);
      ProntoAudio.sfxVictory();
      ProntoFX.celebrate(55);
      box.innerHTML = `<div class="clean-card" style="text-align:center;"><div style="font-weight:700;margin-bottom:12px;">Dialog finalizat (${perfects}/${rp.steps.length} replici naturale)</div><button class="btn-primary" onclick="closeChat()">Înapoi</button></div>`;
      return;
    }

    const stack = document.createElement('div');
    stack.className = 'choice-stack';
    shuffle(rp.steps[stepIdx].choices).forEach(ch => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.innerHTML = `<div>${escapeHtml(ch.it)}</div>${!chatImmersionMode ? `<div style="font-size:12px;color:var(--text-secondary);margin-top:3px;font-weight:500;">${escapeHtml(ch.ro)}</div>` : ''}`;
      btn.onclick = () => {
        msgs.push({ who: 'user', it: ch.it, ro: ch.ro, peek: false });
        if (ch.quality === 'perfect') { perfects++; ProntoAudio.sfxCorrect(); }
        else if (ch.quality === 'ok') ProntoAudio.sfxTap();
        else ProntoAudio.sfxWrong();
        msgs.push({ who: 'npc', it: ch.replyIt, ro: ch.replyRo, peek: false });
        stepIdx++;
        if (stepIdx < rp.steps.length) pushNpc(rp.steps[stepIdx].npcIt, rp.steps[stepIdx].npcRo);
        else ProntoAudio.speakIt(ch.replyIt);
        render();
        const ov = document.getElementById('chatOverlay');
        ov.scrollTo({ top: ov.scrollHeight, behavior: 'smooth' });
      };
      stack.appendChild(btn);
    });
    box.appendChild(stack);
  };

  activeChatRenderFn = render;
  render();
}

function closeChat() {
  ProntoAudio.stopSpeech();
  activeChatRenderFn = null;
  document.getElementById('chatOverlay').classList.remove('open');
  pendingPathNodeId = null;
  renderHome();
}

// --- Grammar + 16-Verb Interactive Explorer ---
function renderGrammar(section, clickedBtn = null) {
  activeGrammarSec = section;
  if (clickedBtn) {
    document.querySelectorAll('#grammarPills .chip').forEach(c => c.classList.remove('active'));
    clickedBtn.classList.add('active');
  }
  const el = document.getElementById('grammarBody');
  el.innerHTML = '';

  if (section === 'verbs') {
    const v = VERB_DOJO_DATA[selectedVerbIdx] || VERB_DOJO_DATA[0];
    const tenses = ['Presente', 'Passato Prossimo', 'Imperfetto', 'Futuro'];
    el.innerHTML = `
      <div class="scroll-pills">
        ${VERB_DOJO_DATA.map((item, i) => `<button class="chip ${i === selectedVerbIdx ? 'active' : ''}" data-vi="${i}">${escapeHtml(item.inf)}</button>`).join('')}
      </div>
      <div class="clean-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div>
            <div style="font-size:21px;font-weight:700;">${escapeHtml(v.inf)}</div>
            <div style="font-size:13px;color:var(--text-secondary);">${escapeHtml(v.ro)}</div>
          </div>
          <span class="tag-badge ${v.irregular ? 'warn' : 'green'}">${v.irregular ? 'Neregulat' : 'Regulat'}</span>
        </div>
        <div class="scroll-pills" style="margin-bottom:10px;">
          ${tenses.map(t => `<button class="chip ${t === selectedVerbTense ? 'active' : ''}" data-vt="${t}">${t}</button>`).join('')}
        </div>
        <table class="verb-table">
          ${VERB_DOJO_PRONOUNS.map((pr, idx) => {
            const form = v.tenses[selectedVerbTense][idx];
            const say = `${pr.split('/')[0].trim()} ${form}`;
            return `<tr><td>${escapeHtml(pr)}</td><td data-say="${escapeHtml(say)}"><span>${escapeHtml(form)}</span><span style="font-size:11px;color:var(--text-muted);">Ascultă</span></td></tr>`;
          }).join('')}
        </table>
        <p style="margin:12px 0 0;font-size:12px;color:var(--text-secondary);border-top:1px solid var(--border);padding-top:10px;">${escapeHtml(v.note)}</p>
      </div>
    `;
    el.querySelectorAll('[data-vi]').forEach(b => b.onclick = () => { selectedVerbIdx = Number(b.dataset.vi); renderGrammar('verbs'); });
    el.querySelectorAll('[data-vt]').forEach(b => b.onclick = () => { selectedVerbTense = b.dataset.vt; renderGrammar('verbs'); });
    el.querySelectorAll('[data-say]').forEach(td => td.onclick = () => ProntoAudio.speakIt(td.dataset.say));
    return;
  }

  if (section === 'pronunciation') {
    GRAMMAR_DATA.pronunciation.forEach(item => {
      const c = document.createElement('div'); c.className = 'clean-card';
      c.innerHTML = `<div style="font-weight:700;font-size:15px;margin-bottom:4px;">${escapeHtml(item.rule)}</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${escapeHtml(item.sound)}</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${item.examples.map(ex => `<button class="bubble-say" style="margin:0;" data-s="${escapeHtml(ex.split('(')[0].trim())}">${escapeHtml(ex)}</button>`).join('')}</div>`;
      c.querySelectorAll('[data-s]').forEach(b => b.onclick = (e) => ProntoAudio.speakIt(b.dataset.s, 0.85, e.currentTarget));
      el.appendChild(c);
    });
  } else if (section === 'falsi' || section === 'slang') {
    const cat = section === 'falsi' ? 'Falsi Amici' : 'Slang';
    vocab.filter(w => w.cat === cat).forEach(item => {
      const c = document.createElement('div'); c.className = 'clean-card';
      c.innerHTML = `<div style="font-weight:700;font-size:15px;margin-bottom:3px;">${escapeHtml(item.it)} — <span style="color:var(--accent-bright);">${escapeHtml(item.ro)}</span></div>${item.note ? `<div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">${escapeHtml(item.note)}</div>` : ''}<button class="bubble-say" style="margin:0;" data-s="${escapeHtml(item.exIt)}">${escapeHtml(item.exIt)}</button>`;
      c.querySelector('[data-s]').onclick = (e) => ProntoAudio.speakIt(item.exIt, null, e.currentTarget);
      el.appendChild(c);
    });
  } else if (section === 'articles' || section === 'prepositions') {
    GRAMMAR_DATA[section].forEach(item => {
      const c = document.createElement('div'); c.className = 'clean-card';
      c.innerHTML = `<div style="font-weight:700;font-size:15px;margin-bottom:4px;">${escapeHtml(item.type)}</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${escapeHtml(item.when)}</div><button class="bubble-say" style="margin:0;" data-s="${escapeHtml(item.example)}">${escapeHtml(item.example)}</button>`;
      c.querySelector('[data-s]').onclick = (e) => ProntoAudio.speakIt(item.example, 0.85, e.currentTarget);
      el.appendChild(c);
    });
  } else if (section === 'questions') {
    GRAMMAR_DATA.questions.forEach(q => {
      const c = document.createElement('div'); c.className = 'clean-card';
      c.innerHTML = `<div style="font-weight:700;font-size:15px;margin-bottom:8px;">${escapeHtml(q.it)} — <span style="color:var(--text-secondary);font-weight:500;">${escapeHtml(q.ro)}</span></div><button class="bubble-say" style="margin:0;" data-s="${escapeHtml(q.ex)}">${escapeHtml(q.ex)}</button>`;
      c.querySelector('[data-s]').onclick = (e) => ProntoAudio.speakIt(q.ex, null, e.currentTarget);
      el.appendChild(c);
    });
  }
}

// --- Dictionary (with Salvate filter & Delete button!) ---
function renderVocabFilters() {
  const filters = ['Toate', 'Salvate', 'Slăbiciuni', 'Stăpânite', 'Noi', ...getAllCategories().filter(c => c !== 'Toate')];
  const el = document.getElementById('vocabFilterPills');
  el.innerHTML = '';
  filters.forEach(f => {
    const b = document.createElement('button');
    b.className = 'chip' + (f === vocabFilter ? ' active' : '');
    b.textContent = f === 'Salvate' ? `Salvate (${meta.bookmarks.length})` : f;
    b.onclick = () => { vocabFilter = f; renderVocabFilters(); renderVocabList(); };
    el.appendChild(b);
  });
}

function renderVocabList() {
  const q = normalizeStr(document.getElementById('vocabSearch').value);
  const filtered = vocab.filter(w => {
    const m = getWordMastery(w.id);
    const isLeech = (srs[w.id]?.lapses || 0) >= 2;
    if (vocabFilter === 'Salvate' && !isBookmarked(w.id)) return false;
    if (vocabFilter === 'Slăbiciuni' && !isLeech) return false;
    if (vocabFilter === 'Noi' && m !== 'new') return false;
    if (vocabFilter === 'Stăpânite' && m !== 'mastered') return false;
    if (!['Toate', 'Salvate', 'Slăbiciuni', 'Noi', 'Stăpânite'].includes(vocabFilter) && (w.cat || 'Personal') !== vocabFilter) return false;
    if (q) return normalizeStr(`${w.it} ${w.ro} ${w.cat || ''} ${w.exIt || ''}`).includes(q);
    return true;
  });

  document.getElementById('vocabCountText').textContent = `${filtered.length} din ${vocab.length} cuvinte`;
  const container = document.getElementById('vocabList');
  container.innerHTML = '';

  filtered.slice(0, 180).forEach(w => {
    const m = getWordMastery(w.id);
    const isLeech = (srs[w.id]?.lapses || 0) >= 2;
    const dot = isLeech ? 'dot-leech' : (m === 'mastered' ? 'dot-mastered' : (m === 'learning' ? 'dot-learning' : 'dot-new'));
    const row = document.createElement('div');
    row.className = 'vocab-row';
    row.innerHTML = `
      <div style="flex:1;min-width:0;">
        <div style="font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px;">
          <span class="dot ${dot}"></span><span>${escapeHtml(w.it)}</span>
        </div>
        <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(w.ro)}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${escapeHtml(w.cat || 'Personal')}${w.pron ? ` • /${escapeHtml(w.pron)}/` : ''}</div>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="icon-circle ${isBookmarked(w.id) ? 'bookmarked' : ''}" style="width:34px;height:34px;" data-bm aria-label="Salvează"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></button>
        <button class="icon-circle" style="width:34px;height:34px;" data-sp aria-label="Ascultă"><svg class="sp-icon" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span class="eq-bars"><i></i><i></i><i></i></span></button>
        <button class="icon-circle" style="width:34px;height:34px;" data-ed aria-label="Editează"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>
      </div>
    `;
    row.querySelector('[data-bm]').onclick = (e) => {
      const saved = toggleBookmark(w.id);
      e.currentTarget.classList.toggle('bookmarked', saved);
      renderVocabFilters();
      if (vocabFilter === 'Salvate' && !saved) renderVocabList();
    };
    row.querySelector('[data-sp]').onclick = (e) => ProntoAudio.speakIt(w.it, null, e.currentTarget);
    row.querySelector('[data-ed]').onclick = () => openWordModal(w.id);
    container.appendChild(row);
  });
}

function openWordModal(wordId = null) {
  const ex = wordId ? vocab.find(w => w.id === wordId) : null;
  document.getElementById('modalTitle').textContent = ex ? 'Editează cuvânt' : 'Adaugă cuvânt';
  document.getElementById('editWordId').value = ex ? ex.id : '';
  document.getElementById('formIt').value = ex ? ex.it : '';
  document.getElementById('formRo').value = ex ? ex.ro : '';
  document.getElementById('formPron').value = ex ? (ex.pron || '') : '';
  document.getElementById('formCat').value = ex ? (ex.cat || 'Personal') : 'Personal';
  document.getElementById('formExIt').value = ex ? (ex.exIt || '') : '';
  document.getElementById('formExRo').value = ex ? (ex.exRo || '') : '';
  document.getElementById('deleteWordBtn').classList.toggle('hidden', !ex);
  document.getElementById('wordModal').classList.add('open');
}

function saveWordForm() {
  const id = document.getElementById('editWordId').value;
  const it = document.getElementById('formIt').value.trim();
  const ro = document.getElementById('formRo').value.trim();
  const pron = document.getElementById('formPron').value.trim();
  const cat = document.getElementById('formCat').value;
  const exIt = document.getElementById('formExIt').value.trim();
  const exRo = document.getElementById('formExRo').value.trim();
  if (!it || !ro) { showToast('Completează italiană și română'); return; }

  if (id) {
    const idx = vocab.findIndex(w => w.id === id);
    if (idx !== -1) vocab[idx] = { ...vocab[idx], it, ro, pron, cat, exIt, exRo };
    showToast('Cuvânt actualizat');
  } else {
    vocab.unshift({ id: 'u_' + Date.now(), it, ro, pron, cat, exIt, exRo, level: 'Personal' });
    showToast('Cuvânt adăugat');
  }
  ProntoAudio.sfxCorrect();
  saveState();
  closeModal('wordModal');
  renderVocabFilters();
  renderVocabList();
}

function deleteCurrentModalWord() {
  const id = document.getElementById('editWordId').value;
  if (!id) return;
  if (!confirm('Ștergi definitiv acest cuvânt din dicționar?')) return;
  vocab = vocab.filter(w => w.id !== id);
  delete srs[id];
  meta.bookmarks = meta.bookmarks.filter(b => b !== id);
  saveState();
  closeModal('wordModal');
  renderVocabFilters();
  renderVocabList();
  showToast('Cuvânt șters');
}

function openBulkModal() {
  document.getElementById('bulkText').value = '';
  document.getElementById('bulkModal').classList.add('open');
}

function processBulkImport() {
  const raw = document.getElementById('bulkText').value.trim();
  const cat = document.getElementById('bulkCat').value;
  if (!raw) { showToast('Lipește cel puțin un rând'); return; }

  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let added = 0; const ts = Date.now();
  lines.forEach((line, i) => {
    const p = line.split(/[;|\t]/).map(s => s.trim());
    if (p.length >= 2 && p[0] && p[1]) {
      vocab.unshift({ id: `b_${ts}_${i}`, it: p[0], ro: p[1], pron: '', cat, exIt: p[2] || '', exRo: p[3] || '', level: 'Personal' });
      added++;
    }
  });
  if (!added) { showToast('Format: italiană ; română'); return; }
  saveState(); closeModal('bulkModal'); renderVocabFilters(); renderVocabList();
  ProntoAudio.sfxCorrect(); showToast(`${added} cuvinte importate`);
}

// =========================================================
// TAB 3: PROGRES, CURRICULUM & SETĂRI
// =========================================================
function renderProgress() {
  applySettingsUI();

  const minsToday = Math.floor((meta.dailySeconds[todayKey()] || 0) / 60);
  const allNodes = getAllCurriculumNodes();
  const mastered = vocab.filter(w => getWordMastery(w.id) === 'mastered').length;

  document.getElementById('stStreak').textContent = String(meta.streak || 0);
  document.getElementById('stMinsToday').textContent = `${minsToday} min`;
  document.getElementById('stLessons').textContent = `${meta.completedNodes.length} / ${allNodes.length}`;
  document.getElementById('stMastered').textContent = String(mastered);

  const hm = document.getElementById('heatmapGrid');
  hm.innerHTML = '';
  let activeDays = 0;
  for (let i = 90; i >= 0; i--) {
    const key = dateKeyOffset(i);
    const sec = meta.dailySeconds[key] || 0;
    const mins = Math.floor(sec / 60);
    if (sec > 0) activeDays++;
    let cls = '';
    if (mins >= 15) cls = 'hm-4';
    else if (mins >= 10) cls = 'hm-3';
    else if (mins >= 4) cls = 'hm-2';
    else if (sec > 0) cls = 'hm-1';
    const cell = document.createElement('div');
    cell.className = `hm-cell ${cls}`;
    cell.title = `${key}: ${mins} min`;
    hm.appendChild(cell);
  }
  document.getElementById('hmActiveDays').textContent = `${activeDays} zile active`;

  const acc = document.getElementById('curriculumAccordion');
  acc.innerHTML = '';
  const nextNode = getNextCurriculumNode();

  COURSE_UNITS.forEach(unit => {
    const doneInUnit = unit.nodes.filter(n => meta.completedNodes.includes(n.id)).length;
    const isCurrentUnit = nextNode && nextNode.unit.id === unit.id;

    const wrap = document.createElement('div');
    wrap.className = 'unit-acc' + (isCurrentUnit ? ' open' : '');
    wrap.innerHTML = `
      <button class="unit-acc-head">
        <div>
          <div style="font-size:15px;font-weight:700;">${escapeHtml(unit.title)} — ${escapeHtml(unit.subtitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${unit.level} • ${doneInUnit}/${unit.nodes.length} finalizate</div>
        </div>
        <svg class="chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="unit-acc-body"></div>
    `;
    wrap.querySelector('.unit-acc-head').onclick = () => wrap.classList.toggle('open');

    const body = wrap.querySelector('.unit-acc-body');
    unit.nodes.forEach(node => {
      const done = meta.completedNodes.includes(node.id);
      const row = document.createElement('button');
      row.className = 'curr-lesson-row';
      row.innerHTML = `
        <span>${escapeHtml(node.title)}</span>
        <span class="tag-badge ${done ? 'green' : ''}">${done ? 'Terminat' : `~${node.mins || 3} min`}</span>
      `;
      row.onclick = () => launchCurriculumStep(unit, node);
      body.appendChild(row);
    });
    acc.appendChild(wrap);
  });
}

function updateSettings() {
  settings.theme = document.getElementById('settingTheme').value;
  settings.dailyGoalMins = Number(document.getElementById('settingGoalMins').value) || 10;
  settings.autoSpeak = document.getElementById('settingAutoSpeak').value;
  settings.sfx = document.getElementById('settingSfx').value;
  settings.voiceURI = document.getElementById('settingVoice').value;
  settings.speechRate = Number(document.getElementById('settingSpeechRate').value) || 0.95;
  saveState();
  applySettingsUI();
  renderHome();
  showToast('Setări salvate');
}

function exportBackup() {
  const payload = { app: 'Pronto v6', version: 6, exportedAt: new Date().toISOString(), vocab, srs, meta, settings };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `pronto-backup-${todayKey()}.json`;
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  showToast('Backup JSON descărcat');
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || !Array.isArray(data.vocab)) throw new Error('Invalid');
      vocab = data.vocab;
      srs = data.srs || {};
      meta = Object.assign(meta, data.meta || {});
      settings = Object.assign(settings, data.settings || {});
      saveState(); applySettingsUI(); renderHome(); renderProgress();
      showToast('Backup restaurat');
    } catch (err) { showToast('Fișier backup invalid'); }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function resetAllProgress() {
  if (!confirm('Resetezi tot progresul și statisticile? Cuvintele adăugate manual rămân.')) return;
  srs = {};
  meta = { streak: 0, lastStudyDate: null, goalCelebratedDate: null, dailySeconds: {}, completedNodes: [], completedStories: [], bookmarks: [], totalReps: 0 };
  saveState(); renderHome(); renderProgress();
  showToast('Progres resetat');
}

function updateOnlineStatus() {
  document.getElementById('offlineBanner').classList.toggle('visible', !navigator.onLine);
}

window.addEventListener('DOMContentLoaded', async () => {
  ProntoAudio.initVoices(() => populateVoiceSelector());
  await initState();
  applySettingsUI();
  updateOnlineStatus();
  initTinderSwipe();
  renderHome();

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
