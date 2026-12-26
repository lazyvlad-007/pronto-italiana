/* =========================================================
   PRONTO STUDIO v7.1 — Core Engine, Smart Matcher, Memory & iOS Tools
   ========================================================= */

const DAY_MS = 24 * 60 * 60 * 1000;

let vocab = [];
let srs = {};
let journal = [];      // [{ id, date, promptIt, text, wordCount }]
let customTexts = [];  // [{ id, title, createdAt, paragraphs: [str, ...] }]
let meta = {
  streak: 0,
  bestStreak: 0,
  streakFreezes: 1,
  frozenDates: [],
  lastStudyDate: null,
  streakIgnitedDate: null,
  goalCelebratedDate: null,
  dailySeconds: {},
  completedStories: [],
  masteredPatterns: [],
  patternAlts: {},     // { pat01: ['userAcceptedVariant', ...] }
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
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[’`]/g, "'")
    .replace(/[?!.,;:«»"()…]/g, '')
    .replace(/\s+/g, ' ');
}

function stripAccents(str) {
  return normalizeStr(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/'/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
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

// =========================================================
// PRONTO SMART ACCESSIBLE ANSWER MATCHER
// Supports: Curated + Custom Synonyms, Cross-Vocab Synonyms,
// Optional Articles, Full-Sentence / Blank-Overlap Input,
// Gender Agreement & Damerau-Levenshtein Typo Tolerance
// =========================================================
const ProntoMatcher = (() => {
  const ARTICLE_SPACE_RX = /^(il|lo|la|i|gli|le|un|uno|una|del|dello|della|dei|degli|delle|al|allo|alla|ai|agli|alle)\s+/i;
  const ARTICLE_APOS_RX  = /^(l'|un'|dell'|all'|nell'|dall'|sull')/i;

  function stripLeadingArticle(str) {
    const s = String(str || '').trim().replace(/[’`]/g, "'");
    if (ARTICLE_APOS_RX.test(s)) return s.replace(ARTICLE_APOS_RX, '').trim();
    return s.replace(ARTICLE_SPACE_RX, '').trim();
  }

  // Optimal String Alignment (Damerau-Levenshtein): adjacent swapped letters cost 1!
  function damerauLevenshtein(a, b) {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) d[i][0] = i;
    for (let j = 0; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[m][n];
  }

  function genderVariants(str) {
    const clean = String(str || '').trim();
    const out = [clean];
    if (/^[a-zàèéìòù]+$/i.test(clean) && clean.length >= 4) {
      if (clean.endsWith('o')) out.push(clean.slice(0, -1) + 'a', clean.slice(0, -1) + 'i', clean.slice(0, -1) + 'e');
      else if (clean.endsWith('a')) out.push(clean.slice(0, -1) + 'o', clean.slice(0, -1) + 'e', clean.slice(0, -1) + 'i');
    }
    return out;
  }

  function findCrossVocabAlts(wordObj) {
    if (!wordObj || !wordObj.ro) return [];
    const roTokens = (s) =>
      String(s || '')
        .replace(/\(.*?\)/g, '')
        .split(/[/,;]/)
        .map(p => stripAccents(p))
        .filter(p => p.length >= 3);

    const targetSet = new Set(roTokens(wordObj.ro));
    if (targetSet.size === 0) return [];
    const found = [];

    vocab.forEach(other => {
      if (other.id === wordObj.id) return;
      const parts = roTokens(other.ro);
      if (parts.some(p => targetSet.has(p))) {
        other.it.split('/').forEach(x => {
          const c = x.replace(/\.\.\./g, '').trim();
          if (c) found.push(c);
        });
        if (Array.isArray(other.alt)) other.alt.forEach(a => found.push(a));
      }
    });
    return found;
  }

  function evaluateAnswer(userInput, opts) {
    // opts: { primary, alts: [], template: null, wordObj: null, allowGender: true }
    const rawUser = String(userInput || '').trim();
    if (!rawUser) return { ok: false, kind: 'empty', matched: opts.primary };

    const primary = String(opts.primary || '').replace(/\.\.\./g, '').trim();
    const uNorm = normalizeStr(rawUser);
    const uPlain = stripAccents(rawUser);
    const uNoArt = stripAccents(stripLeadingArticle(rawUser));

    const altList = [];
    const seen = new Set();
    const addAlt = (s) => {
      const c = String(s || '').replace(/\.\.\./g, '').trim();
      if (!c) return;
      const k = stripAccents(c);
      if (!k || seen.has(k)) return;
      seen.add(k);
      altList.push(c);
    };

    primary.split('/').forEach(addAlt);
    if (opts.wordObj && opts.wordObj.it) opts.wordObj.it.split('/').forEach(addAlt);
    (opts.alts || []).forEach(addAlt);
    if (opts.wordObj && Array.isArray(opts.wordObj.alt)) opts.wordObj.alt.forEach(addAlt);
    if (opts.wordObj) findCrossVocabAlts(opts.wordObj).forEach(addAlt);

    const contextForms = [];
    if (opts.template && opts.template.includes('___')) {
      const [before, after] = opts.template.split('___');
      const prevTok = before.trim().split(/\s+/).pop() || '';
      const nextTok = after.trim().split(/\s+/)[0] || '';
      const allBases = [primary, ...altList];
      allBases.forEach(cand => {
        contextForms.push({ text: opts.template.replace('___', cand), base: cand });
        if (prevTok) contextForms.push({ text: `${prevTok} ${cand}`, base: cand });
        if (nextTok) contextForms.push({ text: `${cand} ${nextTok}`, base: cand });
        if (prevTok && nextTok) contextForms.push({ text: `${prevTok} ${cand} ${nextTok}`, base: cand });
      });
    }

    const pNorm = normalizeStr(primary);
    const pPlain = stripAccents(primary);
    const pNoArt = stripAccents(stripLeadingArticle(primary));

    // 1. Exact primary match
    if (uNorm === pNorm) return { ok: true, kind: 'exact', matched: primary };

    // 2. Exact context form match for primary (full sentence or blank+neighbor overlap)
    for (const cf of contextForms) {
      if (stripAccents(cf.base) === pPlain && normalizeStr(cf.text) === uNorm) {
        return { ok: true, kind: 'exact', matched: primary };
      }
    }

    // 3. Primary accent/apostrophe-relaxed match
    if (uPlain === pPlain) return { ok: true, kind: 'accent', matched: primary };

    // 4. Primary article-optional match ("pane" for "Il pane" or "il pane" for "pane")
    if (pNoArt && uNoArt && (uNoArt === pNoArt || uPlain === pNoArt || uNoArt === pPlain)) {
      const primaryHasArt = stripLeadingArticle(primary).toLowerCase() !== primary.toLowerCase();
      return { ok: true, kind: primaryHasArt ? 'article' : 'exact', matched: primary };
    }

    // 5. Synonym / slash-variant / cross-vocab synonym match
    for (const alt of altList) {
      const aNorm = normalizeStr(alt);
      const aPlain = stripAccents(alt);
      const aNoArt = stripAccents(stripLeadingArticle(alt));
      if (aPlain === pPlain) continue;

      if (uNorm === aNorm || uPlain === aPlain) {
        return { ok: true, kind: 'synonym', matched: alt };
      }
      if (aNoArt && uNoArt && (uNoArt === aNoArt || uPlain === aNoArt || uNoArt === aPlain)) {
        return { ok: true, kind: 'synonym', matched: alt };
      }
    }

    // 6. Accent-free context forms (full sentence or neighbor overlap)
    for (const cf of contextForms) {
      if (stripAccents(cf.text) === uPlain) {
        const isPrimary = stripAccents(cf.base) === pPlain;
        return { ok: true, kind: isPrimary ? 'exact' : 'synonym', matched: cf.base };
      }
    }

    // 7. Gender/number agreement variants for adjectives/participles
    if (opts.allowGender !== false && uNoArt.length >= 4) {
      for (const base of [primary, ...altList]) {
        const stripped = stripLeadingArticle(base);
        for (const gv of genderVariants(stripped)) {
          if (stripAccents(gv) === uNoArt) {
            return { ok: true, kind: 'synonym', matched: base };
          }
        }
      }
    }

    // 8. Damerau-Levenshtein typo tolerance (1 typo for >=4 chars, 2 typos for >=10 chars)
    const maxDist = (len) => (len >= 10 ? 2 : (len >= 4 ? 1 : 0));

    if (maxDist(pPlain.length) > 0 && damerauLevenshtein(pPlain, uPlain) <= maxDist(pPlain.length)) {
      return { ok: true, kind: 'typo', matched: primary };
    }
    if (pNoArt && uNoArt && maxDist(pNoArt.length) > 0 && damerauLevenshtein(pNoArt, uNoArt) <= maxDist(pNoArt.length)) {
      return { ok: true, kind: 'typo', matched: primary };
    }
    for (const alt of altList) {
      const aPlain = stripAccents(alt);
      const tol = maxDist(aPlain.length);
      if (tol > 0 && damerauLevenshtein(aPlain, uPlain) <= tol) {
        return { ok: true, kind: 'typo_syn', matched: alt };
      }
    }

    return { ok: false, kind: 'wrong', matched: primary };
  }

  return { damerauLevenshtein, stripLeadingArticle, evaluateAnswer };
})();

function levenshtein(a, b) {
  return ProntoMatcher.damerauLevenshtein(a, b);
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

// --- Persistence (merges curated synonyms cleanly into existing saved vocab!) ---
async function initState() {
  const saved = await ProntoDB.load();
  const defaultMap = new Map(DEFAULT_VOCAB.map(w => [w.id, w]));

  if (saved) {
    if (Array.isArray(saved.vocab) && saved.vocab.length > 0) {
      const savedMap = new Map(saved.vocab.map(w => [w.id, w]));
      vocab = saved.vocab.map(w => {
        const def = defaultMap.get(w.id);
        if (def && Array.isArray(def.alt)) {
          const mergedAlt = Array.from(new Set([...(Array.isArray(w.alt) ? w.alt : []), ...def.alt]));
          return Object.assign({}, w, { alt: mergedAlt });
        }
        return w;
      });
      DEFAULT_VOCAB.forEach(w => { if (!savedMap.has(w.id)) vocab.push(w); });
    } else {
      vocab = DEFAULT_VOCAB.slice();
    }

    if (saved.srs && typeof saved.srs === 'object') srs = saved.srs;
    if (Array.isArray(saved.journal)) journal = saved.journal;
    if (Array.isArray(saved.customTexts)) customTexts = saved.customTexts;
    if (saved.meta && typeof saved.meta === 'object') {
      meta.streak = saved.meta.streak || 0;
      meta.bestStreak = Math.max(saved.meta.bestStreak || 0, meta.streak);
      meta.streakFreezes = typeof saved.meta.streakFreezes === 'number' ? saved.meta.streakFreezes : 1;
      meta.frozenDates = Array.isArray(saved.meta.frozenDates) ? saved.meta.frozenDates : [];
      meta.lastStudyDate = saved.meta.lastStudyDate || null;
      meta.streakIgnitedDate = saved.meta.streakIgnitedDate || null;
      meta.goalCelebratedDate = saved.meta.goalCelebratedDate || null;
      meta.dailySeconds = saved.meta.dailySeconds || {};
      meta.completedStories = Array.isArray(saved.meta.completedStories) ? saved.meta.completedStories : [];
      meta.masteredPatterns = Array.isArray(saved.meta.masteredPatterns) ? saved.meta.masteredPatterns : [];
      meta.patternAlts = saved.meta.patternAlts && typeof saved.meta.patternAlts === 'object' ? saved.meta.patternAlts : {};
      meta.shadowedIds = Array.isArray(saved.meta.shadowedIds) ? saved.meta.shadowedIds : [];
      meta.bookmarks = Array.isArray(saved.meta.bookmarks) ? saved.meta.bookmarks : [];
      meta.totalReps = saved.meta.totalReps || 0;
    }
    if (saved.settings && typeof saved.settings === 'object') {
      settings = Object.assign(settings, saved.settings);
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
  const twoDaysAgo = dateKeyOffset(2);
  if (meta.lastStudyDate && meta.lastStudyDate !== today && meta.lastStudyDate !== yesterday) {
    if (meta.lastStudyDate === twoDaysAgo && meta.streak > 0 && meta.streakFreezes > 0) {
      // Auto-consume 1 Streak Freeze to save yesterday!
      meta.streakFreezes = Math.max(0, meta.streakFreezes - 1);
      if (!meta.frozenDates.includes(yesterday)) meta.frozenDates.push(yesterday);
      meta.lastStudyDate = yesterday;
      saveState();
      setTimeout(() => {
        ProntoAudio.sfxFreeze();
        ProntoFX.embers(28, null, null, true);
        showToast(`Scutul de îngheț ❄️ ți-a salvat seria de ${meta.streak} zile!`);
      }, 650);
    } else {
      meta.streak = 0;
    }
  }
}

function saveState() {
  ProntoDB.save({ vocab, srs, meta, settings, journal, customTexts });
}

function addUserSynonymToWord(wordId, synonymText) {
  const clean = String(synonymText || '').trim();
  if (!wordId || !clean) return;
  const w = vocab.find(x => x.id === wordId);
  if (!w) return;
  if (!Array.isArray(w.alt)) w.alt = [];
  if (!w.alt.some(a => stripAccents(a) === stripAccents(clean))) {
    w.alt.push(clean);
    saveState();
  }
}

function addUserPatternAlt(patternId, altText) {
  const clean = String(altText || '').trim();
  if (!patternId || !clean) return;
  if (!meta.patternAlts) meta.patternAlts = {};
  if (!Array.isArray(meta.patternAlts[patternId])) meta.patternAlts[patternId] = [];
  if (!meta.patternAlts[patternId].some(a => stripAccents(a) === stripAccents(clean))) {
    meta.patternAlts[patternId].push(clean);
    saveState();
  }
}

function recordStudyTime(seconds, reps = 1) {
  const today = todayKey();
  const yesterday = dateKeyOffset(1);
  let justIgnited = false;
  let earnedFreeze = false;

  if (meta.lastStudyDate !== today) {
    if (meta.lastStudyDate === yesterday) meta.streak = (meta.streak || 0) + 1;
    else meta.streak = 1;
    meta.lastStudyDate = today;
    if (meta.streak > (meta.bestStreak || 0)) meta.bestStreak = meta.streak;
    if (meta.streak > 0 && meta.streak % 7 === 0 && (meta.streakFreezes || 0) < 3) {
      meta.streakFreezes = (meta.streakFreezes || 0) + 1;
      earnedFreeze = true;
    }
    if (meta.streakIgnitedDate !== today) {
      meta.streakIgnitedDate = today;
      justIgnited = true;
    }
  }

  const prev = meta.dailySeconds[today] || 0;
  const next = prev + Math.max(5, Math.round(seconds));
  meta.dailySeconds[today] = next;
  meta.totalReps = (meta.totalReps || 0) + reps;

  const goalSec = (settings.dailyGoalMins || 15) * 60;
  const hitGoalNow = prev < goalSec && next >= goalSec && meta.goalCelebratedDate !== today;
  if (hitGoalNow) meta.goalCelebratedDate = today;

  saveState();
  updateHeaderBadges();

  if (justIgnited) {
    setTimeout(() => showStreakIgnitionModal(meta.streak, earnedFreeze), 320);
  } else if (hitGoalNow) {
    setTimeout(() => {
      ProntoFX.celebrate(70);
      ProntoAudio.sfxVictory();
      showToast('Obiectivul zilnic completat!');
    }, 300);
  }
}

// --- Bookmarks & SRS Math ---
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

// =========================================================
// STREAK FLAME SYSTEM (FOCULEȚE + TIERS + FREEZES + MODALS)
// =========================================================
function getStreakTier(streak) {
  if (!streak || streak <= 0) return { cls: 'tier-cold',   name: 'Foc stins',        next: 1,  nextName: 'Scânteie' };
  if (streak < 3)             return { cls: 'tier-spark',  name: 'Scânteie',         next: 3,  nextName: 'Flacără Vie' };
  if (streak < 7)             return { cls: 'tier-flame',  name: 'Flacără Vie',      next: 7,  nextName: 'Flacără Albastră' };
  if (streak < 14)            return { cls: 'tier-blue',   name: 'Flacără Albastră', next: 14, nextName: 'Plasmă' };
  if (streak < 30)            return { cls: 'tier-plasma', name: 'Plasmă',           next: 30, nextName: 'Flacără Solară' };
  return                             { cls: 'tier-solar',  name: 'Flacără Solară',   next: null, nextName: 'Maestru' };
}

function isStreakLitToday() {
  return meta.lastStudyDate === todayKey() && (meta.streak || 0) > 0;
}

function getTimeLeftToday() {
  const now = new Date();
  const rem = Math.max(1, (24 * 60) - (now.getHours() * 60 + now.getMinutes()));
  return { hours: Math.floor(rem / 60), mins: rem % 60, hourNow: now.getHours() };
}

function renderFlameSvg(size = 'sm', lit = true, tierCls = 'tier-flame') {
  const wrapCls = `${tierCls} ${lit ? 'is-lit' : ''}`;
  return `
    <span class="${wrapCls}" style="display:inline-flex;align-items:center;justify-content:center;">
      <svg class="flame-svg flame-${size}" viewBox="0 0 32 32" aria-hidden="true">
        <circle class="flame-spark flame-spark-1" cx="10" cy="6" r="1.4"/>
        <circle class="flame-spark flame-spark-2" cx="22" cy="8" r="1.1"/>
        <path class="flame-outer" d="M16.4 2.5c.6 5.1-3.4 7.7-4.8 11.4-.9 2.3-.5 4.4.6 5.8-.9-.8-1.5-2.1-1.6-3.7-2.4 2.1-3.6 4.9-3.6 7.4 0 4.6 3.9 7.6 9 7.6s9-3.1 9-8.1c0-5.4-3.7-9.6-4.7-13.2-.6 2.1-1.9 3.6-3.2 4.3 1.3-3.1 1.3-7.6-.7-11.5z"/>
        <path class="flame-mid" d="M16.2 10.8c.4 3.4-2.1 5.1-2.9 7.6-.6 1.6-.2 3.1.5 4-.7-.5-1.1-1.4-1.2-2.4-1.5 1.4-2.2 3.2-2.2 4.9 0 3.1 2.4 5.1 5.6 5.1s5.6-2.1 5.6-5.4c0-3.5-2.3-6.2-3-8.6-.4 1.3-1.2 2.3-2 2.7.8-2 .8-5-.4-7.9z"/>
        <path class="flame-core" d="M16 19.2c-1.8 1.6-2.8 3.4-2.8 5.2 0 1.9 1.3 3.2 2.8 3.2s2.8-1.3 2.8-3.2c0-1.8-1-3.6-2.8-5.2z"/>
      </svg>
    </span>
  `;
}

function renderStreakWeekStrip(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const labels = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const now = new Date();
  const jsDay = now.getDay();
  const monOffset = jsDay === 0 ? 6 : jsDay - 1;
  const tier = getStreakTier(Math.max(1, meta.streak || 0));
  el.innerHTML = '';

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(now.getDate() - monOffset + i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const isToday = key === todayKey();
    const isLit = (meta.dailySeconds[key] || 0) >= 10 || (isToday && isStreakLitToday());
    const isFrozen = !isLit && (meta.frozenDates || []).includes(key);

    const cell = document.createElement('div');
    cell.className = 'sw-day' + (isToday ? ' today' : '') + (isLit ? ' lit' : '') + (isFrozen ? ' frozen' : '');

    let iconHtml = '<span class="sw-empty-dot"></span>';
    if (isLit) {
      iconHtml = renderFlameSvg('sm', true, tier.cls);
    } else if (isFrozen) {
      iconHtml = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/></svg>';
    }

    cell.innerHTML = `<span class="sw-icon">${iconHtml}</span><span>${labels[i]}</span>`;
    el.appendChild(cell);
  }
}

function openStreakModal() {
  ProntoAudio.sfxTap();
  const lit = isStreakLitToday();
  const streak = meta.streak || 0;
  const tier = getStreakTier(streak);
  const tLeft = getTimeLeftToday();
  const milestones = [
    { d: 3,   lbl: 'Flacără' },
    { d: 7,   lbl: '1 Săpt.' },
    { d: 14,  lbl: '2 Săpt.' },
    { d: 30,  lbl: '1 Lună' },
    { d: 60,  lbl: '2 Luni' },
    { d: 100, lbl: '100 Zile' }
  ];

  const body = document.getElementById('streakModalBody');
  body.innerHTML = `
    <div style="text-align:center;margin-bottom:16px;">
      <div style="margin-bottom:6px;">${renderFlameSvg('lg', lit || streak > 0, tier.cls)}</div>
      <div class="num" style="font-size:38px;font-weight:800;letter-spacing:-1.2px;line-height:1;">${streak} ${streak === 1 ? 'zi' : 'zile'}</div>
      <div style="margin-top:6px;display:inline-flex;gap:6px;align-items:center;">
        <span class="tag-badge ${lit ? 'green' : 'warn'}">${tier.name}</span>
        ${tier.next ? `<span class="tag-badge">Următorul nivel: ${tier.next}z</span>` : '<span class="tag-badge green">Nivel maxim</span>'}
      </div>
      <p style="font-size:13px;color:var(--text-secondary);margin:10px 0 0;">
        ${lit
          ? 'Focul tău este aprins și în siguranță astăzi ✓'
          : (streak > 0 ? `Fă o sesiune scurtă în următoarele ${tLeft.hours}h ${tLeft.mins}m pentru a menține seria.` : 'Completează un singur card sau frază azi ca să aprinzi primul foc.')}
      </p>
    </div>

    <div class="streak-week" id="modalStreakWeek" style="cursor:default;"></div>

    <div class="telemetry-bar num" style="margin-bottom:14px;">
      <div class="tele-cell"><div class="tele-label">Record</div><div class="tele-val">${meta.bestStreak || 0}z</div></div>
      <div class="tele-cell"><div class="tele-label">Scuturi ❄️</div><div class="tele-val" style="color:var(--info);">${meta.streakFreezes || 0} / 3</div></div>
      <div class="tele-cell"><div class="tele-label">Zile active</div><div class="tele-val">${Object.keys(meta.dailySeconds || {}).filter(k => meta.dailySeconds[k] > 0).length}</div></div>
    </div>

    <div style="font-size:12px;color:var(--text-secondary);background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin-bottom:14px;">
      <strong>Scut de îngheț (❄️):</strong> Dacă sari o singură zi, un scut se activează automat și îți protejează focul. Câștigi +1 scut la fiecare 7 zile la rând.
    </div>

    <div class="section-caption" style="margin:0 0 6px;"><span>Borne de consecvență</span></div>
    <div class="milestone-grid num">
      ${milestones.map(m => {
        const ok = (meta.bestStreak || 0) >= m.d;
        return `<div class="ms-pill ${ok ? 'unlocked' : ''}"><div class="ms-num">${ok ? '🔥 ' : ''}${m.d}z</div><div class="ms-lbl">${m.lbl}</div></div>`;
      }).join('')}
    </div>

    <button class="btn-secondary" onclick="syncStreakToWidget()">Actualizează Widget-ul Streak pe iPhone</button>
  `;

  renderStreakWeekStrip('modalStreakWeek');
  document.getElementById('streakModal').classList.add('open');
  if (lit) ProntoFX.embers(22, window.innerWidth * 0.5, window.innerHeight * 0.42, tier.cls === 'tier-blue');
}

function showStreakIgnitionModal(newStreak, earnedFreeze) {
  const tier = getStreakTier(newStreak);
  document.getElementById('igniteFlameWrap').innerHTML = renderFlameSvg('lg', true, tier.cls);
  document.getElementById('igniteNum').textContent = `${newStreak}`;
  document.getElementById('igniteTitle').textContent = newStreak === 1 ? 'Primul foc aprins!' : `${newStreak} zile la rând!`;
  document.getElementById('igniteSub').textContent = earnedFreeze
    ? `Nivel: ${tier.name} • Ai câștigat și +1 Scut de îngheț ❄️!`
    : `Nivel: ${tier.name} • Focul tău este în siguranță pentru azi.`;

  document.getElementById('igniteModal').classList.add('open');
  ProntoAudio.sfxIgnite();
  ProntoFX.embers(56, window.innerWidth * 0.5, window.innerHeight * 0.45, tier.cls === 'tier-blue');
  if (newStreak % 7 === 0 || newStreak === 3 || newStreak === 30) {
    setTimeout(() => ProntoFX.celebrate(60), 260);
  }
}

// --- Header & Settings ---
function updateHeaderBadges() {
  const cefr = getCefrStats();
  document.getElementById('hdrCefr').textContent = cefr.current;

  const streak = meta.streak || 0;
  const lit = isStreakLitToday();
  const tier = getStreakTier(streak);
  const { hourNow } = getTimeLeftToday();
  const atRisk = streak > 0 && !lit && hourNow >= 18;

  document.body.classList.toggle('streak-at-risk', atRisk);

  const chip = document.getElementById('hdrFlameBtn');
  chip.className = `flame-chip num ${tier.cls}${lit ? ' lit-today' : ''}${atRisk ? ' at-risk' : ''}`;
  document.getElementById('hdrFlameSvg').innerHTML = renderFlameSvg('sm', lit, lit ? tier.cls : (streak > 0 ? 'tier-spark' : 'tier-cold'));
  document.getElementById('hdrStreak').textContent = String(streak);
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
  const circ = 2 * Math.PI * 31;
  document.getElementById('dailyRingCircle').style.strokeDashoffset = (circ * (1 - ratio)).toFixed(1);
  document.getElementById('dailyRingWrap').classList.toggle('goal-met', ratio >= 1);
  document.getElementById('dailyRingVal').textContent = String(minsToday);
  document.getElementById('dailyRingUnit').textContent = `/ ${goalMins}m`;

  // Weekly flame strip & evening streak-risk countdown
  renderStreakWeekStrip('todayStreakWeek');
  const riskBar = document.getElementById('todayRiskBar');
  const tLeft = getTimeLeftToday();
  const litToday = isStreakLitToday();
  if ((meta.streak || 0) > 0 && !litToday && tLeft.hourNow >= 18) {
    riskBar.classList.remove('hidden');
    riskBar.classList.toggle('urgent', tLeft.hourNow >= 21);
    document.getElementById('todayRiskText').textContent = tLeft.hourNow >= 21
      ? `Salvează seria de ${meta.streak} zile înainte de 00:00!`
      : `Focul de ${meta.streak} zile scade — fă 5 min azi`;
    document.getElementById('todayRiskTimer').textContent = `${tLeft.hours}h ${tLeft.mins}m`;
  } else {
    riskBar.classList.add('hidden');
  }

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
    ? 'Acceptă sinonime naturale, articole opționale și mici greșeli de tastare'
    : `${Math.min(10, fresh)} cuvinte noi cu propoziții, sinonime și audio`;

  document.getElementById('homeShadowSub').textContent = `${meta.shadowedIds.length}/${SHADOWING_DATA.length} fraze exersate • Microfon + comparație`;
  document.getElementById('homePatSub').textContent = `${meta.masteredPatterns.length}/${PATTERNS_DATA.length} structuri active • Gândește în italiană`;
  const wroteToday = journal.some(j => j.date === todayKey());
  document.getElementById('homeJournalSub').textContent = wroteToday
    ? `✓ Ai scris deja azi • ${journal.length} intrări în arhivă`
    : `${journal.length} intrări salvate • Scrie 3 propoziții azi`;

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
    if (q) {
      const alts = Array.isArray(w.alt) ? w.alt.join(' ') : '';
      return normalizeStr(`${w.it} ${w.ro} ${alts} ${w.cat || ''} ${w.exIt || ''}`).includes(q);
    }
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
    const altPreview = Array.isArray(w.alt) && w.alt.length ? ` • ≈ ${w.alt.slice(0, 2).join(', ')}` : '';
    const row = document.createElement('div');
    row.className = 'vocab-row';
    row.innerHTML = `
      <div style="flex:1;min-width:0;">
        <div style="font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px;">
          <span class="dot ${dot}"></span><span>${escapeHtml(w.it)}</span>
        </div>
        <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(w.ro)}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${escapeHtml(w.cat || 'Personal')}${escapeHtml(altPreview)}${intTag}</div>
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
  document.getElementById('formAlt').value = ex && Array.isArray(ex.alt) ? ex.alt.join(', ') : '';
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
  const altRaw = document.getElementById('formAlt').value.trim();
  const alt = altRaw ? altRaw.split(/[,;]/).map(s => s.trim()).filter(Boolean) : [];
  if (!it || !ro) { showToast('Completează italiană și română'); return; }

  if (id) {
    const idx = vocab.findIndex(w => w.id === id);
    if (idx !== -1) vocab[idx] = { ...vocab[idx], it, ro, pron, cat, exIt, exRo, alt };
    showToast('Cuvânt actualizat');
  } else {
    vocab.unshift({ id: 'u_' + Date.now(), it, ro, pron, cat, exIt, exRo, alt, level: 'Personal' });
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

// --- 16-Verb Explorer + Accessible Conjugation Drill (Accepts Pronouns + Gender Agreement + Typos) ---
let verbDrillActive = false;

function buildVerbAcceptedForms(pron, answer) {
  const forms = [answer];
  const pronOpts = pron.split('/').map(p => p.trim());
  // Add feminine agreement for essere past participles (andato->andata, andati->andate, etc.)
  const baseForms = [answer];
  if (/\b(stato|andato|venuto|uscito)\b/.test(answer)) {
    baseForms.push(answer.replace(/\b(stat|andat|venut|uscit)o\b/, '$1a'));
  }
  if (/\b(stati|andati|venuti|usciti)\b/.test(answer)) {
    baseForms.push(answer.replace(/\b(stat|andat|venut|uscit)i\b/, '$1e'));
  }
  baseForms.forEach(bf => {
    forms.push(bf);
    pronOpts.forEach(p => forms.push(`${p} ${bf}`));
  });
  return Array.from(new Set(forms));
}

function renderVerbExplorer() {
  const el = document.getElementById('verbExplorerBody');
  const v = VERB_DOJO_DATA[selectedVerbIdx] || VERB_DOJO_DATA[0];
  const tenses = ['Presente', 'Passato Prossimo', 'Imperfetto', 'Futuro'];

  if (verbDrillActive) {
    const pIdx = Math.floor(Math.random() * 6);
    const pron = VERB_DOJO_PRONOUNS[pIdx];
    const answer = v.tenses[selectedVerbTense][pIdx];
    const acceptedForms = buildVerbAcceptedForms(pron, answer);
    let checked = false;

    el.innerHTML = `
      <div class="clean-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span class="tag-badge info">Test activ • ${selectedVerbTense}</span>
          <button class="nav-ghost-btn" style="padding:0;font-size:13px;" id="vExitDrill">Înapoi la tabel</button>
        </div>
        <div class="serif" style="font-size:26px;font-weight:700;text-align:center;margin:8px 0 4px;">${escapeHtml(v.inf)}</div>
        <div style="font-size:14px;color:var(--text-secondary);text-align:center;margin-bottom:16px;">${escapeHtml(v.ro)} • pentru <strong style="color:var(--accent-bright);">${pron}</strong></div>
        <input id="vDrillInp" class="type-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" placeholder="${pron} ... (cu sau fără pronume)">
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

      const res = ProntoMatcher.evaluateAnswer(val, { primary: answer, alts: acceptedForms, allowGender: false });
      const fb = document.getElementById('vDrillFb');
      const sp = `${pron.split('/')[0].trim()} ${answer}`;
      if (res.ok) {
        ProntoAudio.sfxCorrect(); recordStudyTime(15, 1);
        if (res.kind === 'exact' || res.kind === 'synonym') {
          fb.className = 'feedback-strip ok';
          fb.innerHTML = `<strong>Corect!</strong> ${escapeHtml(sp)}<br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(v.note)}</span>`;
        } else if (res.kind === 'accent') {
          fb.className = 'feedback-strip warn';
          fb.innerHTML = `<strong>Corect (atenție la accente):</strong> ${escapeHtml(sp)}`;
        } else {
          fb.className = 'feedback-strip warn';
          fb.innerHTML = `<strong>Acceptat (mic typo):</strong> ${buildTypoDiffHtml(res.matched, val)}`;
        }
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

function downloadIcsReminder() {
  const timeVal = document.getElementById('reminderTime').value || '19:30';
  const [hh, mm] = timeVal.split(':').map(x => String(x).padStart(2, '0'));
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const appUrl = window.location.href.split('#')[0];

  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pronto Studio//Italiana//RO',
    'BEGIN:VEVENT', `UID:pronto-daily-${Date.now()}@pronto.local`,
    `DTSTAMP:${ymd}T${hh}${mm}00`, `DTSTART:${ymd}T${hh}${mm}00`,
    'DURATION:PT15M', 'RRULE:FREQ=DAILY',
    'SUMMARY:Pronto • 15 min Italiană',
    `DESCRIPTION:Recapitulare SRS + Shadowing + Jurnal. Deschide: ${appUrl}`,
    `URL:${appUrl}`,
    'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY',
    'DESCRIPTION:Timpul pentru 15 minute de italiană în Pronto!',
    'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'pronto-memento-zilnic.ics';
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  ProntoAudio.sfxCorrect();
  showToast('Deschide fișierul .ics în Calendar pentru notificări zilnice');
}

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

// --- Widget 2: Dynamic Streak & Reminder Scriptable Widget ---
function buildStreakWidgetScriptString() {
  const base = window.location.origin + window.location.pathname.replace(/index\.html$/, '');
  const cleanBase = base.endsWith('/') ? base : base + '/';
  const s = meta.streak || 0;
  const b = meta.bestStreak || 0;
  const d = meta.lastStudyDate || '';
  const f = meta.streakFreezes || 0;

  return `// Pronto Studio — Widget Dinamic Streak & Memento (Scriptable iOS)
// Redenumește scriptul EXACT: ProntoStreak
const URL_BAZA = "${cleanBase}";

function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dateOffset(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

const fm = FileManager.local();
const statePath = fm.joinPath(fm.documentsDirectory(), "pronto_streak_state.json");
let state = { streak: ${s}, best: ${b}, date: "${d}", freezes: ${f} };
try { if (fm.fileExists(statePath)) state = JSON.parse(fm.readString(statePath)); } catch (e) {}

const qp = args.queryParameters || {};
if (qp.streak !== undefined) {
  state = {
    streak: Math.max(0, parseInt(qp.streak, 10) || 0),
    best: Math.max(0, parseInt(qp.best, 10) || 0),
    date: qp.date || "",
    freezes: Math.max(0, parseInt(qp.freezes, 10) || 0),
    syncedAt: Date.now()
  };
  try { fm.writeString(statePath, JSON.stringify(state)); } catch (e) {}
  if (!config.runsInWidget) {
    const a = new Alert();
    a.title = "Pronto Streak Sincronizat";
    a.message = "Seria de " + state.streak + " zile a fost actualizată pe widget!";
    a.addAction("Înapoi la Pronto");
    a.addCancelAction("OK");
    if ((await a.presentAlert()) === 0) Safari.open(URL_BAZA);
    Script.complete();
    return;
  }
}

const today = todayKey();
const yesterday = dateOffset(1);
const now = new Date();
const hour = now.getHours();
const rem = Math.max(1, (24 * 60) - (hour * 60 + now.getMinutes()));
const hLeft = Math.floor(rem / 60), mLeft = rem % 60;

const doneToday = state.date === today;
let eff = state.streak || 0;
if (state.date && state.date !== today && state.date !== yesterday && eff > 0) eff = 0;

let colors, accentHex, badgeText, headline, subline, flameEmoji;
const quotes = ["Avanti così!", "Ottimo lavoro!", "La costanza vince!", "Bravissimo!", "Un passo al giorno!"];
const quote = quotes[now.getDate() % quotes.length];

if (doneToday && eff > 0) {
  colors = [new Color("#064e3b"), new Color("#071318")];
  accentHex = "#34d399"; flameEmoji = "🔥";
  badgeText = "FOC APRINS AZI ✓";
  headline = eff + (eff === 1 ? " zi" : " zile") + " la rând";
  subline = quote + " Record: " + Math.max(state.best || 0, eff) + "z";
} else if (eff === 0) {
  colors = [new Color("#1e293b"), new Color("#090d16")];
  accentHex = "#38bdf8"; flameEmoji = "✨";
  badgeText = "PRONTO • SERIE NOUĂ";
  headline = "Aprinde primul foc";
  subline = "5–15 min de italiană azi";
} else if (hour >= 21) {
  colors = [new Color("#7f1d1d"), new Color("#1c070a")];
  accentHex = "#fb7185"; flameEmoji = "🚨";
  badgeText = "ULTIMELE " + hLeft + "h " + mLeft + "m!";
  headline = "Salvează " + eff + (eff === 1 ? " zi" : " zile") + "!";
  subline = "Focul se stinge la 00:00 — intră 5 min";
} else if (hour >= 18) {
  colors = [new Color("#7c2d12"), new Color("#180b06")];
  accentHex = "#fb923c"; flameEmoji = "🔥";
  badgeText = "FOCUL SCADE • " + hLeft + "h " + mLeft + "m";
  headline = "Menține " + eff + (eff === 1 ? " zi" : " zile");
  subline = "Nu lăsa seria să se stingă diseară!";
} else {
  colors = [new Color("#1c1917"), new Color("#0b0c12")];
  accentHex = "#fbbf24"; flameEmoji = "🔥";
  badgeText = "PRONTO • STREAK";
  headline = eff + (eff === 1 ? " zi" : " zile") + " active";
  subline = "Fă sesiunea de azi să păstrezi focul";
}

const widget = new ListWidget();
widget.url = URL_BAZA;
widget.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
const grad = new LinearGradient();
grad.colors = colors; grad.locations = [0, 1];
widget.backgroundGradient = grad;

if (config.widgetFamily === "accessoryCircular") {
  const s = widget.addText(flameEmoji + "\\n" + eff);
  s.font = Font.boldSystemFont(15); s.centerAlignText();
} else if (config.widgetFamily === "accessoryRectangular") {
  widget.setPadding(4, 6, 4, 6);
  const t1 = widget.addText(flameEmoji + " " + eff + "z • " + (doneToday ? "Complet azi ✓" : "Mai ai " + hLeft + "h " + mLeft + "m"));
  t1.font = Font.boldSystemFont(13);
  const t2 = widget.addText(doneToday ? quote : "Deschide Pronto pentru italiană");
  t2.font = Font.regularSystemFont(11); t2.textOpacity = 0.8;
} else {
  widget.setPadding(16, 16, 16, 16);
  const top = widget.addStack();
  top.centerAlignContent();
  const badge = top.addText(badgeText);
  badge.font = Font.boldSystemFont(10); badge.textColor = new Color(accentHex);
  top.addSpacer();
  if ((state.freezes || 0) > 0) {
    const fr = top.addText("❄️ " + state.freezes);
    fr.font = Font.boldSystemFont(11); fr.textColor = new Color("#7dd3fc");
  }
  widget.addSpacer(8);
  const mid = widget.addStack(); mid.centerAlignContent();
  const ico = mid.addText(flameEmoji); ico.font = Font.systemFont(30);
  mid.addSpacer(8);
  const hs = mid.addStack(); hs.layoutVertically();
  const ht = hs.addText(headline); ht.font = Font.boldSystemFont(20); ht.textColor = Color.white(); ht.minimumScaleFactor = 0.72;
  const st = hs.addText(subline); st.font = Font.mediumSystemFont(12); st.textColor = new Color("#cbd5e1"); st.lineLimit = 2;
  widget.addSpacer();
  const ft = widget.addText(doneToday ? "Apasă pentru lectură sau shadowing →" : "Apasă acum pentru a aprinde focul →");
  ft.font = Font.semiboldSystemFont(10); ft.textColor = new Color(accentHex);
}

if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();`;
}

async function copyStreakWidgetScript() {
  const code = buildStreakWidgetScriptString();
  try {
    await navigator.clipboard.writeText(code);
    ProntoAudio.sfxCorrect();
    showToast('Cod ProntoStreak copiat! Creează scriptul „ProntoStreak” în Scriptable');
  } catch (e) {
    downloadStreakWidgetFile();
  }
}

function downloadStreakWidgetFile() {
  const blob = new Blob([buildStreakWidgetScriptString()], { type: 'text/javascript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'pronto-streak-widget.js';
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  showToast('pronto-streak-widget.js descărcat pentru Scriptable');
}

function syncStreakToWidget() {
  ProntoAudio.sfxTap();
  const params = new URLSearchParams({
    streak: String(meta.streak || 0),
    best: String(meta.bestStreak || 0),
    date: meta.lastStudyDate || '',
    freezes: String(meta.streakFreezes || 0)
  });
  showToast('Deschid Scriptable pentru sincronizarea widget-ului...');
  window.location.href = `scriptable:///run/ProntoStreak?${params.toString()}`;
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
  const payload = { app: 'Pronto Studio v7.2', version: 7.2, exportedAt: new Date().toISOString(), vocab, srs, meta, settings, journal, customTexts };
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
  meta = { streak: 0, bestStreak: 0, streakFreezes: 1, frozenDates: [], lastStudyDate: null, streakIgnitedDate: null, goalCelebratedDate: null, dailySeconds: {}, completedStories: [], masteredPatterns: [], patternAlts: {}, shadowedIds: [], bookmarks: [], totalReps: 0 };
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
  ProntoFX.initRipples();
  renderToday();

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
