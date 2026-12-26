/* =========================================================
   PRONTO STUDIO v7 — Core Engine, Memory, System & iOS Tools
   ========================================================= */

const DAY_MS = 24 * 60 * 60 * 1000;

let vocab = [];
let srs = {};
let journal = [];      // [{ id, date, promptIt, text, wordCount }]
let customTexts = [];  // [{ id, title, createdAt, paragraphs: [str, ...] }]
let meta = {
  streak: 0,
  lastStudyDate: null,
  goalCelebratedDate: null,
  dailySeconds: {},
  completedStories: [],
  masteredPatterns: [],
  shadowedIds: [],
  bookmarks: [],
  totalReps: 0
};
let settings = {
  theme: 'dark',
  dailyGoalMins: 15,
  autoSpeak: 'on',
  sfx: 'on',
  direction: 'it-ro',
  voiceURI: '',
  speechRate: 0.95
};

let currentWotd = null;
let activeMemTab = 'dict';
let activeGrammarSec = 'falsi';
let selectedVerbIdx = 0;
let selectedVerbTense = 'Presente';
let vocabFilter = 'Toate';

// --- Core Utilities ---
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
  return String(str || '').toLowerCase().trim().replace(/[?!.,;:«»"()]/g, '').replace(/\s+/g, ' ');
}

function stripAccents(str) {
  return normalizeStr(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`]/g, '');
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + c);
    }
  }
  return dp[m][n];
}

function buildTypoDiffHtml(correctStr, userStr) {
  const cL = correctStr.toLowerCase(), uL = userStr.toLowerCase();
  let html = '', ui = 0;
  for (let ci = 0; ci < correctStr.length; ci++) {
    if (ui < uL.length && cL[ci] === uL[ui]) { html += escapeHtml(correctStr[ci]); ui++; }
    else if (ui + 1 < uL.length && cL[ci] === uL[ui + 1]) { ui += 2; html += escapeHtml(correctStr[ci]); }
    else {
      html += `<span class="diff-mark">${escapeHtml(correctStr[ci])}</span>`;
      if (!(ci + 1 < cL.length && ui < uL.length && cL[ci + 1] === uL[ui])) ui++;
    }
  }
  return html;
}

function accentBarHtml(inputId) {
  const chars = ['à', 'è', 'é', 'ì', 'ò', 'ù', "'"];
  return `<div class="accent-bar">${chars.map(c =>
    `<button class="accent-key" type="button" onclick="insertStudioAccent('${inputId}', this.textContent)">${c}</button>`
  ).join('')}</div>`;
}

function insertStudioAccent(inputId, ch) {
  const inp = document.getElementById(inputId);
  if (!inp || inp.disabled) return;
  const s = inp.selectionStart ?? inp.value.length;
  const e = inp.selectionEnd ?? inp.value.length;
  inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e);
  inp.focus();
  inp.setSelectionRange(s + ch.length, s + ch.length);
  inp.dispatchEvent(new Event('input'));
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2500);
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
    if (Array.isArray(saved.journal)) journal = saved.journal;
    if (Array.isArray(saved.customTexts)) customTexts = saved.customTexts;
    if (saved.meta && typeof saved.meta === 'object') {
      meta.streak = saved.meta.streak || 0;
      meta.lastStudyDate = saved.meta.lastStudyDate || null;
      meta.goalCelebratedDate = saved.meta.goalCelebratedDate || null;
      meta.dailySeconds = saved.meta.dailySeconds || {};
      meta.completedStories = Array.isArray(saved.meta.completedStories) ? saved.meta.completedStories : [];
      meta.masteredPatterns = Array.isArray(saved.meta.masteredPatterns) ? saved.meta.masteredPatterns : [];
      meta.shadowedIds = Array.isArray(saved.meta.shadowedIds) ? saved.meta.shadowedIds : [];
      meta.bookmarks = Array.isArray(saved.meta.bookmarks) ? saved.meta.bookmarks : [];
      meta.totalReps = saved.meta.totalReps || 0;
    }
    if (saved.settings && typeof saved.settings === 'object') {
      settings = Object.assign(settings, saved.settings);
    }
    if (saved.migrated) {
      saveState();
      setTimeout(() => showToast('Progresul anterior a fost importat în Studio v7'), 500);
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
  ProntoDB.save({ vocab, srs, meta, settings, journal, customTexts });
}

function recordStudyTime(seconds, reps = 1) {
  const today = todayKey();
  const yesterday = dateKeyOffset(1);
  if (meta.lastStudyDate !== today) {
    if (meta.lastStudyDate === yesterday) meta.streak = (meta.streak || 0) + 1;
    else meta.streak = 1;
    meta.lastStudyDate = today;
  }
  const prev = meta.dailySeconds[today] || 0;
  const next = prev + Math.max(5, Math.round(seconds));
  meta.dailySeconds[today] = next;
  meta.totalReps = (meta.totalReps || 0) + reps;

  const goalSec = (settings.dailyGoalMins || 15) * 60;
  if (prev < goalSec && next >= goalSec && meta.goalCelebratedDate !== today) {
    meta.goalCelebratedDate = today;
    setTimeout(() => {
      ProntoFX.celebrate(70);
      ProntoAudio.sfxVictory();
      showToast('Obiectivul zilnic completat!');
    }, 300);
  }
  saveState();
  updateHeaderBadges();
}

// --- Bookmarks & SRS Math (FSRS-Inspired Stability) ---
function isBookmarked(id) { return meta.bookmarks.includes(id); }

function toggleBookmark(id) {
  if (!id) return false;
  const idx = meta.bookmarks.indexOf(id);
  if (idx !== -1) {
    meta.bookmarks.splice(idx, 1);
    ProntoAudio.sfxTap();
    saveState();
    return false;
  }
  meta.bookmarks.unshift(id);
  ProntoAudio.sfxBookmark();
  ProntoFX.floatBadge('Salvat ★');
  saveState();
  return true;
}

function getCardSrs(id) {
  return srs[id] || { reps: 0, interval: 0, ease: 2.5, nextReview: 0, lapses: 0 };
}

function getWordMastery(id) {
  const st = srs[id];
  if (!st || st.reps === 0) return 'new';
  if (st.interval >= 7) return 'mastered';
  return 'learning';
}

function getLeeches() { return vocab.filter(w => (srs[w.id]?.lapses || 0) >= 2); }
function getSavedWords() { const set = new Set(meta.bookmarks); return vocab.filter(w => set.has(w.id)); }
function getAllCategories() { const s = new Set(['Toate']); vocab.forEach(w => s.add(w.cat || 'Personal')); return Array.from(s); }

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

function getCefrStats() {
  const levels = ['A1', 'A2', 'B1'];
  const result = {};
  levels.forEach(lv => {
    const pool = vocab.filter(w => (w.level || 'A1') === lv);
    const active = pool.filter(w => getWordMastery(w.id) !== 'new').length;
    const mature = pool.filter(w => getWordMastery(w.id) === 'mastered').length;
    const pct = pool.length ? Math.round(((active * 0.45 + mature * 0.55) / pool.length) * 100) : 0;
    result[lv] = { total: pool.length, active, mature, pct };
  });
  let current = 'A1';
  if (result.A1.pct >= 65) current = 'A2';
  if (result.A2.pct >= 60) current = 'B1';
  return { current, levels: result };
}

// --- Header & Settings ---
function updateHeaderBadges() {
  const cefr = getCefrStats();
  document.getElementById('hdrCefr').textContent = cefr.current;
  document.getElementById('hdrStreak').textContent = `${meta.streak || 0}z`;
}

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
  sel.value = (settings.voiceURI && voices.some(v => v.voiceURI === settings.voiceURI)) ? settings.voiceURI : '';
  desc.textContent = voices.length ? `${voices.length} voci italiene pe dispozitiv` : 'Voce sistem (it-IT)';
}

function testAudioSystem(btn) {
  ProntoAudio.sfxCorrect();
  ProntoAudio.speakIt('Ciao! Benvenuto nel tuo studio di italiano.', settings.speechRate, btn);
  showToast(`Voce: ${ProntoAudio.getCurrentItalianVoiceName()}`);
}

function applySettingsUI() {
  document.documentElement.setAttribute('data-theme', settings.theme === 'light' ? 'light' : 'dark');
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.setAttribute('content', settings.theme === 'light' ? '#f4f5f8' : '#07090f');

  ProntoAudio.setSfxEnabled(settings.sfx !== 'off');
  ProntoAudio.setDefaultRate(settings.speechRate || 0.95);
  ProntoAudio.setPreferredVoice(settings.voiceURI || '');

  document.getElementById('settingTheme').value = settings.theme;
  document.getElementById('settingGoalMins').value = String(settings.dailyGoalMins || 15);
  document.getElementById('settingSfx').value = settings.sfx || 'on';
  document.getElementById('settingSpeechRate').value = String(settings.speechRate || 0.95);
  document.getElementById('srsDirBtn').textContent = settings.direction === 'it-ro' ? 'IT → RO' : 'RO → IT';

  populateVoiceSelector();

  const st = ProntoDB.getStatus();
  document.getElementById('storageEngineInfo').textContent = `${st.engine}${st.persistent ? ' • Protejat' : ' • Local'}`;
  document.getElementById('storageBadge').textContent = st.persistent ? 'Protejat' : 'Offline';
}

// --- 4-Tab Navigation ---
function switchView(viewName) {
  ProntoAudio.sfxTap();
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewName));
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (viewName === 'today') renderToday();
  else if (viewName === 'read') renderReadTab();
  else if (viewName === 'memory') renderMemory();
  else if (viewName === 'system') renderSystem();
}

// =========================================================
// TAB 1: AZI (TODAY WORKSPACE)
// =========================================================
function renderToday() {
  updateHeaderBadges();

  const secToday = meta.dailySeconds[todayKey()] || 0;
  const minsToday = Math.floor(secToday / 60);
  const goalMins = settings.dailyGoalMins || 15;
  const ratio = Math.min(1, secToday / (goalMins * 60));
  const circ = 2 * Math.PI * 31; // 194.78
  document.getElementById('dailyRingCircle').style.strokeDashoffset = (circ * (1 - ratio)).toFixed(1);
  document.getElementById('dailyRingVal').textContent = String(minsToday);
  document.getElementById('dailyRingUnit').textContent = `/ ${goalMins}m`;

  const now = Date.now();
  let due = 0, fresh = 0, mature = 0, totalStarted = 0, lapsesSum = 0;
  vocab.forEach(w => {
    const st = srs[w.id];
    if (!st) { fresh++; }
    else {
      totalStarted++;
      if (st.nextReview <= now) due++;
      if (st.interval >= 7) mature++;
      lapsesSum += (st.lapses || 0);
    }
  });

  document.getElementById('teleDue').textContent = String(due > 0 ? due : Math.min(10, fresh));
  document.getElementById('teleMature').textContent = String(mature);
  const retention = totalStarted > 0 ? Math.max(50, Math.min(99, Math.round(100 - (lapsesSum / (totalStarted * 2.5)) * 100))) : null;
  document.getElementById('teleRetention').textContent = retention ? `${retention}%` : '—';

  document.getElementById('todayEyebrow').textContent = due > 0 ? `${due} CARDURI SCADENTE ACUM` : 'SESIUNE DE MEMORIE ACTIVĂ';
  document.getElementById('todayTitle').textContent = due > 0 ? 'Rechemare în context' : 'Învață cuvinte noi în context';
  document.getElementById('todaySub').textContent = due > 0
    ? 'Completează propoziții reale din memorie, fără ghicit din 4 variante'
    : `${Math.min(10, fresh)} cuvinte noi cu propoziții și audio pregătite`;

  document.getElementById('homeShadowSub').textContent = `${meta.shadowedIds.length}/${SHADOWING_DATA.length} fraze exersate • Microfon + comparație`;
  document.getElementById('homePatSub').textContent = `${meta.masteredPatterns.length}/${PATTERNS_DATA.length} structuri active • Gândește în italiană`;
  const wroteToday = journal.some(j => j.date === todayKey());
  document.getElementById('homeJournalSub').textContent = wroteToday
    ? `✓ Ai scris deja azi • ${journal.length} intrări în arhivă`
    : `${journal.length} intrări salvate • Scrie 3 propoziții azi`;

  // Word of the Day
  const dayIdx = Math.floor(Date.now() / DAY_MS) % vocab.length;
  currentWotd = vocab[dayIdx] || vocab[0];
  if (currentWotd) {
    document.getElementById('wotdCat').textContent = currentWotd.cat || 'Bază';
    document.getElementById('wotdIt').textContent = currentWotd.it;
    document.getElementById('wotdPron').textContent = currentWotd.pron ? `/${currentWotd.pron}/` : '';
    document.getElementById('wotdRo').textContent = currentWotd.ro;
    document.getElementById('wotdEx').textContent = currentWotd.exIt || '';
    document.getElementById('wotdSaveBtn').classList.toggle('bookmarked', isBookmarked(currentWotd.id));
  }
}

function speakWotd(btn) { if (currentWotd) ProntoAudio.speakIt(currentWotd.it, null, btn); }

function toggleWotdBookmark() {
  if (!currentWotd) return;
  const saved = toggleBookmark(currentWotd.id);
  document.getElementById('wotdSaveBtn').classList.toggle('bookmarked', saved);
}

// =========================================================
// TAB 3: MEMORIE (DICȚIONAR, 16 VERBE, GRAMATICĂ)
// =========================================================
function setMemoryTab(tab) {
  ProntoAudio.sfxTap();
  activeMemTab = tab;
  document.getElementById('memTabDict').classList.toggle('active', tab === 'dict');
  document.getElementById('memTabVerbs').classList.toggle('active', tab === 'verbs');
  document.getElementById('memTabGram').classList.toggle('active', tab === 'gram');

  document.getElementById('mem-dict').classList.toggle('hidden', tab !== 'dict');
  document.getElementById('mem-verbs').classList.toggle('hidden', tab !== 'verbs');
  document.getElementById('mem-gram').classList.toggle('hidden', tab !== 'gram');
  renderMemory();
}

function renderMemory() {
  if (activeMemTab === 'dict') { renderVocabFilters(); renderVocabList(); }
  else if (activeMemTab === 'verbs') renderVerbExplorer();
  else renderGrammar(activeGrammarSec);
}

function renderVocabFilters() {
  const filters = ['Toate', 'Salvate', 'Minat', 'Slăbiciuni', 'Stăpânite', 'Noi', ...getAllCategories().filter(c => c !== 'Toate' && c !== 'Minat')];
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
    const st = srs[w.id];
    const m = getWordMastery(w.id);
    const isLeech = (st?.lapses || 0) >= 2;
    const dot = isLeech ? 'dot-leech' : (m === 'mastered' ? 'dot-mastered' : (m === 'learning' ? 'dot-learning' : 'dot-new'));
    const intTag = st && st.interval >= 1 ? ` • ${st.interval}z` : '';
    const row = document.createElement('div');
    row.className = 'vocab-row';
    row.innerHTML = `
      <div style="flex:1;min-width:0;">
        <div style="font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px;">
          <span class="dot ${dot}"></span><span>${escapeHtml(w.it)}</span>
        </div>
        <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(w.ro)}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${escapeHtml(w.cat || 'Personal')}${w.pron ? ` • /${escapeHtml(w.pron)}/` : ''}${intTag}</div>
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
  saveState(); closeModal('wordModal'); renderVocabFilters(); renderVocabList();
}

function deleteCurrentModalWord() {
  const id = document.getElementById('editWordId').value;
  if (!id || !confirm('Ștergi definitiv acest cuvânt?')) return;
  vocab = vocab.filter(w => w.id !== id);
  delete srs[id];
  meta.bookmarks = meta.bookmarks.filter(b => b !== id);
  saveState(); closeModal('wordModal'); renderVocabFilters(); renderVocabList();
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

// --- 16-Verb Explorer + Active Typing Conjugation Test ---
let verbDrillActive = false;

function renderVerbExplorer() {
  const el = document.getElementById('verbExplorerBody');
  const v = VERB_DOJO_DATA[selectedVerbIdx] || VERB_DOJO_DATA[0];
  const tenses = ['Presente', 'Passato Prossimo', 'Imperfetto', 'Futuro'];

  if (verbDrillActive) {
    const pIdx = Math.floor(Math.random() * 6);
    const pron = VERB_DOJO_PRONOUNS[pIdx];
    const answer = v.tenses[selectedVerbTense][pIdx];
    let checked = false;

    el.innerHTML = `
      <div class="clean-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="tag-badge info">Test activ • ${selectedVerbTense}</span>
          <button class="nav-ghost-btn" style="padding:0;font-size:13px;" id="vExitDrill">Înapoi la tabel</button>
        </div>
        <div class="serif" style="font-size:26px;font-weight:700;text-align:center;margin:8px 0 4px;">${escapeHtml(v.inf)}</div>
        <div style="font-size:14px;color:var(--text-secondary);text-align:center;margin-bottom:16px;">${escapeHtml(v.ro)} • pentru <strong style="color:var(--accent-bright);">${pron}</strong></div>
        <input id="vDrillInp" class="type-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" placeholder="${pron} ...">
        ${accentBarHtml('vDrillInp')}
        <button class="btn-primary" id="vDrillCheck">Verifică</button>
        <div class="feedback-strip" id="vDrillFb"></div>
        <button class="btn-secondary hidden" id="vDrillNext" style="margin-top:10px;">Altă persoană / verb →</button>
      </div>
    `;
    document.getElementById('vExitDrill').onclick = () => { verbDrillActive = false; renderVerbExplorer(); };
    const goCheck = () => {
      if (checked) return;
      const inp = document.getElementById('vDrillInp');
      const val = inp.value.trim();
      if (!val) return;
      checked = true; inp.disabled = true;
      document.getElementById('vDrillCheck').classList.add('hidden');
      const okExact = normalizeStr(val) === normalizeStr(answer);
      const okLoose = stripAccents(val) === stripAccents(answer);
      const fb = document.getElementById('vDrillFb');
      const sp = `${pron.split('/')[0].trim()} ${answer}`;
      if (okExact) {
        ProntoAudio.sfxCorrect(); recordStudyTime(15, 1);
        fb.className = 'feedback-strip ok';
        fb.innerHTML = `<strong>Corect:</strong> ${escapeHtml(sp)}<br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(v.note)}</span>`;
        ProntoAudio.speakIt(sp);
      } else if (okLoose) {
        ProntoAudio.sfxCorrect(); recordStudyTime(15, 1);
        fb.className = 'feedback-strip warn';
        fb.innerHTML = `<strong>Aproape perfect (accente):</strong> ${escapeHtml(sp)}`;
        ProntoAudio.speakIt(sp);
      } else {
        ProntoAudio.sfxWrong();
        fb.className = 'feedback-strip err';
        fb.innerHTML = `<strong>Forma corectă:</strong> ${escapeHtml(sp)}<br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(v.note)}</span>`;
      }
      document.getElementById('vDrillNext').classList.remove('hidden');
    };
    document.getElementById('vDrillCheck').onclick = goCheck;
    document.getElementById('vDrillNext').onclick = () => {
      selectedVerbIdx = Math.floor(Math.random() * VERB_DOJO_DATA.length);
      renderVerbExplorer();
    };
    document.getElementById('vDrillInp').onkeydown = (e) => { if (e.key === 'Enter') checked ? document.getElementById('vDrillNext').click() : goCheck(); };
    return;
  }

  el.innerHTML = `
    <div class="scroll-pills">
      ${VERB_DOJO_DATA.map((item, i) => `<button class="chip ${i === selectedVerbIdx ? 'active' : ''}" data-vi="${i}">${escapeHtml(item.inf)}</button>`).join('')}
    </div>
    <div class="clean-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div>
          <div class="serif" style="font-size:23px;font-weight:700;">${escapeHtml(v.inf)}</div>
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
      <p style="margin:12px 0 14px;font-size:12px;color:var(--text-secondary);border-top:1px solid var(--border);padding-top:10px;">${escapeHtml(v.note)}</p>
      <button class="btn-primary" id="vStartDrill">Testează-te activ prin scriere</button>
    </div>
  `;
  el.querySelectorAll('[data-vi]').forEach(b => b.onclick = () => { selectedVerbIdx = Number(b.dataset.vi); renderVerbExplorer(); });
  el.querySelectorAll('[data-vt]').forEach(b => b.onclick = () => { selectedVerbTense = b.dataset.vt; renderVerbExplorer(); });
  el.querySelectorAll('[data-say]').forEach(td => td.onclick = () => ProntoAudio.speakIt(td.dataset.say));
  document.getElementById('vStartDrill').onclick = () => { verbDrillActive = true; renderVerbExplorer(); };
}

function renderGrammar(section, clickedBtn = null) {
  activeGrammarSec = section;
  if (clickedBtn) {
    document.querySelectorAll('#grammarPills .chip').forEach(c => c.classList.remove('active'));
    clickedBtn.classList.add('active');
  }
  const el = document.getElementById('grammarBody');
  el.innerHTML = '';

  if (section === 'falsi' || section === 'slang') {
    const cat = section === 'falsi' ? 'Falsi Amici' : 'Slang';
    vocab.filter(w => w.cat === cat).forEach(item => {
      const c = document.createElement('div'); c.className = 'clean-card';
      c.innerHTML = `<div style="font-weight:700;font-size:15px;margin-bottom:3px;">${escapeHtml(item.it)} — <span style="color:var(--accent-bright);">${escapeHtml(item.ro)}</span></div>${item.note ? `<div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">${escapeHtml(item.note)}</div>` : ''}<button class="bubble-say" style="margin:0;" data-s="${escapeHtml(item.exIt)}">${escapeHtml(item.exIt)}</button>`;
      c.querySelector('[data-s]').onclick = (e) => ProntoAudio.speakIt(item.exIt, null, e.currentTarget);
      el.appendChild(c);
    });
  } else if (section === 'pronunciation') {
    GRAMMAR_DATA.pronunciation.forEach(item => {
      const c = document.createElement('div'); c.className = 'clean-card';
      c.innerHTML = `<div style="font-weight:700;font-size:15px;margin-bottom:4px;">${escapeHtml(item.rule)}</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${escapeHtml(item.sound)}</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${item.examples.map(ex => `<button class="bubble-say" style="margin:0;" data-s="${escapeHtml(ex.split('(')[0].trim())}">${escapeHtml(ex)}</button>`).join('')}</div>`;
      c.querySelectorAll('[data-s]').forEach(b => b.onclick = (e) => ProntoAudio.speakIt(b.dataset.s, 0.85, e.currentTarget));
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

// =========================================================
// TAB 4: SISTEM (CEFR, 7-DAY FORECAST, HEATMAP, iOS NOTIFICATIONS & WIDGET)
// =========================================================
function renderSystem() {
  applySettingsUI();

  // CEFR Readiness
  const cefr = getCefrStats();
  document.getElementById('cefrCurrentBadge').textContent = `Nivel ${cefr.current}`;
  document.getElementById('cefrBars').innerHTML = ['A1', 'A2', 'B1'].map(lv => {
    const d = cefr.levels[lv];
    return `
      <div class="cefr-row">
        <div class="cefr-head"><span>${lv} • ${d.mature} stăpânite / ${d.active} active</span><span class="num">${d.pct}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${d.pct}%;"></div></div>
      </div>
    `;
  }).join('');

  // 7-Day SRS Review Forecast
  const now = Date.now();
  const buckets = [0, 0, 0, 0, 0, 0, 0];
  Object.values(srs).forEach(st => {
    if (!st || !st.nextReview) return;
    const diffDays = Math.floor((st.nextReview - now) / DAY_MS);
    if (diffDays <= 0) buckets[0]++;
    else if (diffDays < 7) buckets[diffDays]++;
  });
  const total7 = buckets.reduce((a, b) => a + b, 0);
  document.getElementById('forecastTotal').textContent = `${total7} carduri`;
  const maxB = Math.max(5, ...buckets);
  const labels = ['Azi', 'Mâine', '+2z', '+3z', '+4z', '+5z', '+6z'];
  document.getElementById('forecastChart').innerHTML = buckets.map((cnt, i) => {
    const pct = Math.max(8, Math.round((cnt / maxB) * 100));
    return `<div class="f-col"><span class="f-val">${cnt}</span><div class="f-bar" style="height:${pct}%;"></div><span class="f-lbl">${labels[i]}</span></div>`;
  }).join('');

  // 91-Day Consistency Heatmap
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
}

// --- Native iOS Calendar Recurring Reminder (.ics) ---
function downloadIcsReminder() {
  const timeVal = document.getElementById('reminderTime').value || '19:30';
  const [hh, mm] = timeVal.split(':').map(x => String(x).padStart(2, '0'));
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const appUrl = window.location.href.split('#')[0];

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pronto Studio//Italiana//RO',
    'BEGIN:VEVENT',
    `UID:pronto-daily-${Date.now()}@pronto.local`,
    `DTSTAMP:${ymd}T${hh}${mm}00`,
    `DTSTART:${ymd}T${hh}${mm}00`,
    'DURATION:PT15M',
    'RRULE:FREQ=DAILY',
    'SUMMARY:Pronto • 15 min Italiană',
    `DESCRIPTION:Recapitulare SRS + Shadowing + Jurnal. Deschide: ${appUrl}`,
    `URL:${appUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Timpul pentru 15 minute de italiană în Pronto!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'pronto-memento-zilnic.ics';
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  ProntoAudio.sfxCorrect();
  showToast('Deschide fișierul .ics în Calendar pentru notificări zilnice');
}

// --- iOS Scriptable Widget Generator (Auto-uses current GitHub Pages URL!) ---
function buildWidgetScriptString() {
  const base = window.location.origin + window.location.pathname.replace(/index\.html$/, '');
  const cleanBase = base.endsWith('/') ? base : base + '/';
  return `// Pronto Studio — Widget iOS (Scriptable)
const URL_BAZA = "${cleanBase}";

async function loadVocab() {
  const fm = FileManager.local();
  const cachePath = fm.joinPath(fm.documentsDirectory(), "pronto_widget_vocab.json");
  try {
    const req = new Request(URL_BAZA + "vocab.json");
    req.timeoutInterval = 8;
    const data = await req.loadJSON();
    if (Array.isArray(data) && data.length > 0) {
      fm.writeString(cachePath, JSON.stringify(data));
      return data;
    }
  } catch (e) {}
  if (fm.fileExists(cachePath)) return JSON.parse(fm.readString(cachePath));
  return [{ it: "Poco a poco", ro: "Puțin câte puțin", pron: "po-co a po-co", cat: "Expresii", exIt: "Poco a poco l'italiano diventa naturale." }];
}

const list = await loadVocab();
const w = list[Math.floor(Date.now() / 86400000) % list.length];
const widget = new ListWidget();
widget.url = URL_BAZA;
widget.setPadding(16, 16, 16, 16);
const grad = new LinearGradient();
grad.colors = [new Color("#111623"), new Color("#07090f")];
grad.locations = [0, 1];
widget.backgroundGradient = grad;

const tag = widget.addText("PRONTO • " + (w.cat || "IT").toUpperCase());
tag.font = Font.boldSystemFont(10);
tag.textColor = new Color("#34d399");
widget.addSpacer(6);

const wt = widget.addText(w.it);
wt.font = Font.boldSystemFont(21);
wt.textColor = Color.white();
wt.minimumScaleFactor = 0.7;

if (w.pron) {
  const pt = widget.addText("/" + w.pron + "/");
  pt.font = Font.mediumSystemFont(11);
  pt.textColor = new Color("#38bdf8");
}
widget.addSpacer(4);

const rt = widget.addText(w.ro);
rt.font = Font.semiboldSystemFont(14);
rt.textColor = new Color("#cbd5e1");

if (w.exIt && config.widgetFamily !== "accessoryRectangular") {
  widget.addSpacer(6);
  const et = widget.addText(w.exIt);
  et.font = Font.italicSystemFont(11);
  et.textColor = new Color("#64748b");
  et.lineLimit = 2;
}

if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();`;
}

async function copyWidgetScript() {
  const code = buildWidgetScriptString();
  try {
    await navigator.clipboard.writeText(code);
    ProntoAudio.sfxCorrect();
    showToast('Cod Widget copiat! Lipește-l în aplicația Scriptable');
  } catch (e) {
    downloadWidgetFile();
  }
}

function downloadWidgetFile() {
  const blob = new Blob([buildWidgetScriptString()], { type: 'text/javascript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'pronto-widget.js';
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  showToast('pronto-widget.js descărcat pentru Scriptable');
}

function updateSettings() {
  settings.theme = document.getElementById('settingTheme').value;
  settings.dailyGoalMins = Number(document.getElementById('settingGoalMins').value) || 15;
  settings.sfx = document.getElementById('settingSfx').value;
  settings.voiceURI = document.getElementById('settingVoice').value;
  settings.speechRate = Number(document.getElementById('settingSpeechRate').value) || 0.95;
  saveState(); applySettingsUI(); renderToday();
  showToast('Setări salvate');
}

function exportBackup() {
  const payload = { app: 'Pronto Studio v7', version: 7, exportedAt: new Date().toISOString(), vocab, srs, meta, settings, journal, customTexts };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `pronto-studio-backup-${todayKey()}.json`;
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
      journal = data.journal || [];
      customTexts = data.customTexts || [];
      meta = Object.assign(meta, data.meta || {});
      settings = Object.assign(settings, data.settings || {});
      saveState(); applySettingsUI(); renderToday(); renderSystem();
      showToast('Backup restaurat');
    } catch (err) { showToast('Fișier backup invalid'); }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function exportAnkiTsv() {
  const rows = vocab.map(w => [w.it, w.ro, w.pron || '', w.exIt || '', w.exRo || '', w.cat || ''].map(s => String(s).replace(/\t|\n/g, ' ')).join('\t'));
  const blob = new Blob([rows.join('\n')], { type: 'text/tab-separated-values;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `pronto-anki-${todayKey()}.tsv`;
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  showToast('Export Anki (.tsv) descărcat');
}

function resetAllProgress() {
  if (!confirm('Resetezi progresul SRS, jurnalul și statisticile? Cuvintele și textele personalizate rămân.')) return;
  srs = {};
  journal = [];
  meta = { streak: 0, lastStudyDate: null, goalCelebratedDate: null, dailySeconds: {}, completedStories: [], masteredPatterns: [], shadowedIds: [], bookmarks: [], totalReps: 0 };
  saveState(); renderToday(); renderSystem();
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
  renderToday();

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
