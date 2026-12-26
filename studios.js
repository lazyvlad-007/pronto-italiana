/* =========================================================
   PRONTO STUDIO v7 — Interactive Fluency Studios
   1. Active SRS Studio (Contextual Cloze | 3D Swipe | Audio Loop)
   2. Shadowing & Voice Recorder Studio (Mic + Waveform + Compare)
   3. Patterns & Chunking Lab (16 High-Leverage Frames)
   4. Daily Italian Journal (Production + Connectors + Read-back)
   5. LingQ-Style Reader & Sentence Miner (Built-in + Custom Texts)
   6. Chat RP Simulator (Imersie Pură mode)
   ========================================================= */

// =========================================================
// 1. ACTIVE SRS STUDIO (CLOZE | CARDS 3D | AUDIO LOOP)
// =========================================================
let activeSrsTab = 'cloze';
let srsCategory = 'Toate';
let srsSpecialMode = 'normal'; // 'normal' | 'leeches' | 'saved' | 'free'

let clozeQueue = [];
let srsQueue = [];
let srsHistory = [];
let srsCurrentCard = null;
let srsFlipped = false;

let hfCategory = 'Toate';
let hfDeck = [];
let hfIndex = 0;
let hfPlaying = false;
let hfSpeed = 0.95;
let hfRunId = 0;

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

function openSrsStudio(tab = 'cloze') {
  ProntoAudio.sfxTap();
  document.getElementById('srsOverlay').classList.add('open');
  setSrsTab(tab);
}

function closeSrsStudio() {
  stopHandsFree();
  ProntoAudio.stopSpeech();
  document.getElementById('srsOverlay').classList.remove('open');
  renderToday();
}

function setSrsTab(tab) {
  ProntoAudio.sfxTap();
  if (activeSrsTab === 'audio' && tab !== 'audio') stopHandsFree();
  activeSrsTab = tab;

  document.getElementById('srsTabCloze').classList.toggle('active', tab === 'cloze');
  document.getElementById('srsTabCards').classList.toggle('active', tab === 'cards');
  document.getElementById('srsTabAudio').classList.toggle('active', tab === 'audio');

  document.getElementById('srs-cloze').classList.toggle('hidden', tab !== 'cloze');
  document.getElementById('srs-cards').classList.toggle('hidden', tab !== 'cards');
  document.getElementById('srs-audio').classList.toggle('hidden', tab !== 'audio');

  document.getElementById('srsDirBtn').style.visibility = tab === 'cards' ? 'visible' : 'hidden';

  if (tab === 'cloze') buildClozeQueue();
  else if (tab === 'cards') buildSrsCardsQueue();
  else buildHandsFreeDeck();
}

// --- 1A. Active Contextual Cloze (Accessible Smart Matcher + One-Tap Synonym Override) ---
function buildClozeTarget(w) {
  const parts = w.it.split('/').map(s => s.replace(/\.\.\./g, '').trim()).filter(Boolean);
  if (w.exIt) {
    for (const part of parts) {
      const core = ProntoMatcher.stripLeadingArticle(part);
      if (core.length >= 3) {
        const escaped = core.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const rx = new RegExp(`\\b(${escaped}[a-zàèéìòù']*)\\b`, 'i');
        const m = w.exIt.match(rx);
        if (m) {
          return {
            hasSentence: true,
            sentenceWithBlank: w.exIt.replace(rx, '___'),
            answer: m[1],
            alts: [...parts, ...(Array.isArray(w.alt) ? w.alt : [])],
            fullIt: w.exIt,
            fullRo: w.exRo || w.ro,
            hintRo: w.ro
          };
        }
      }
    }
  }
  return {
    hasSentence: false,
    sentenceWithBlank: null,
    answer: parts[0] || w.it,
    alts: [...parts, ...(Array.isArray(w.alt) ? w.alt : [])],
    fullIt: w.exIt || parts[0] || w.it,
    fullRo: w.exRo || '',
    hintRo: w.ro
  };
}

function buildClozeQueue() {
  renderCatPills('clozeCatPills', srsCategory, (cat) => {
    srsCategory = cat;
    buildClozeQueue();
  });

  const now = Date.now();
  const pool = srsCategory === 'Toate' ? vocab : vocab.filter(w => (w.cat || 'Personal') === srsCategory);
  const due = [], fresh = [];
  pool.forEach(w => {
    const st = srs[w.id];
    if (!st) fresh.push(w);
    else if (st.nextReview <= now) due.push(w);
  });
  due.sort((a, b) => (srs[a.id].nextReview || 0) - (srs[b.id].nextReview || 0));
  clozeQueue = due.concat(fresh.slice(0, 12));
  renderClozeCard();
}

function renderClozeCard() {
  const work = document.getElementById('clozeWorkArea');
  document.getElementById('clozeQueueText').textContent = `${clozeQueue.length} ${clozeQueue.length === 1 ? 'card' : 'carduri'} rămase`;

  if (clozeQueue.length === 0) {
    work.innerHTML = `
      <div class="clean-card" style="text-align:center;padding:34px 20px;">
        <h3 style="margin:0 0 6px;">Sesiune de memorie completă</h3>
        <p style="font-size:14px;color:var(--text-secondary);margin:0 0 18px;">Toate cuvintele programate au fost rechemate activ.</p>
        <button class="btn-secondary" id="clozeMoreBtn">Încarcă încă 10 cuvinte aleatorii</button>
      </div>
    `;
    document.getElementById('clozeMoreBtn').onclick = () => {
      clozeQueue = shuffle(vocab).slice(0, 10);
      renderClozeCard();
    };
    return;
  }

  const w = clozeQueue[0];
  const ct = buildClozeTarget(w);
  let checked = false;
  let hintClicks = 0;

  work.innerHTML = `
    <div class="clean-card card-pop">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="tag-badge">${escapeHtml(w.cat || 'Personal')} • ${escapeHtml(w.level || 'A1')}</span>
        <div style="display:flex;gap:6px;">
          <button class="icon-circle ${isBookmarked(w.id) ? 'bookmarked' : ''}" style="width:32px;height:32px;" id="clBm" aria-label="Salvează"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></button>
          <button class="icon-circle" style="width:32px;height:32px;" id="clHint" title="Indiciu + Audio" aria-label="Indiciu">
            <span class="sp-icon" style="font-size:13px;font-weight:700;">?</span>
            <span class="eq-bars"><i></i><i></i><i></i></span>
          </button>
        </div>
      </div>

      ${ct.hasSentence
        ? `<div class="cloze-sentence">${escapeHtml(ct.sentenceWithBlank).replace('___', '<span class="cloze-blank" id="clBlankSlot">___</span>')}</div>
           <div style="text-align:center;font-size:14px;color:var(--text-secondary);margin-bottom:4px;">${escapeHtml(ct.fullRo)}</div>
           <div style="text-align:center;font-size:12px;color:var(--accent-bright);font-weight:600;margin-bottom:16px;">Sens: ${escapeHtml(ct.hintRo)}</div>`
        : `<div class="cloze-sentence">${escapeHtml(ct.hintRo)}</div>
           <div style="text-align:center;font-size:13px;color:var(--text-secondary);margin-bottom:16px;">Scrie în italiană (sinonimele valide sunt acceptate)</div>`
      }

      <input id="clInput" class="type-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Scrie în italiană...">
      ${accentBarHtml('clInput')}
      <button class="btn-primary" id="clCheckBtn">Verifică</button>
      <div class="feedback-strip" id="clFb"></div>

      <div id="clSrsRow" class="srs-grid hidden" style="margin-top:14px;">
        <button class="srs-btn srs-again" data-r="0"><strong>Din nou</strong><span id="clInt0">5m</span></button>
        <button class="srs-btn srs-hard"  data-r="1"><strong>Greu</strong><span id="clInt1">12h</span></button>
        <button class="srs-btn srs-good"  data-r="2"><strong>Bine</strong><span id="clInt2">1z</span></button>
        <button class="srs-btn srs-easy"  data-r="3"><strong>Ușor</strong><span id="clInt3">4z</span></button>
      </div>
    </div>
  `;

  const st = getCardSrs(w.id);
  for (let r = 0; r <= 3; r++) {
    document.getElementById(`clInt${r}`).textContent = computeNextSrs(st, r).label;
  }

  document.getElementById('clBm').onclick = (e) => {
    const saved = toggleBookmark(w.id);
    e.currentTarget.classList.toggle('bookmarked', saved);
  };

  document.getElementById('clHint').onclick = (e) => {
    hintClicks++;
    const reveal = ct.answer.slice(0, Math.min(ct.answer.length, hintClicks * 2));
    const slot = document.getElementById('clBlankSlot');
    if (slot) slot.textContent = reveal + (reveal.length < ct.answer.length ? '…' : '');
    else document.getElementById('clInput').placeholder = `Indiciu: ${reveal}…`;
    ProntoAudio.speakIt(ct.answer, 0.8, e.currentTarget);
  };

  const evaluate = () => {
    if (checked) return;
    const inp = document.getElementById('clInput');
    const val = inp.value.trim();
    if (!val) return;
    checked = true;
    inp.disabled = true;
    document.getElementById('clCheckBtn').classList.add('hidden');

    const res = ProntoMatcher.evaluateAnswer(val, {
      primary: ct.answer,
      alts: ct.alts,
      template: ct.sentenceWithBlank,
      wordObj: w,
      allowGender: true
    });

    const slot = document.getElementById('clBlankSlot');
    if (slot) slot.textContent = res.ok && res.kind === 'synonym' ? val : ct.answer;

    const fb = document.getElementById('clFb');
    if (res.kind === 'exact') {
      ProntoAudio.sfxCorrect();
      ProntoFX.embers(14, window.innerWidth * 0.5, window.innerHeight * 0.42);
      fb.className = 'feedback-strip ok';
      fb.innerHTML = `<strong>Exact!</strong> ${escapeHtml(ct.fullIt)}`;
    } else if (res.kind === 'synonym') {
      ProntoAudio.sfxCorrect();
      fb.className = 'feedback-strip ok';
      fb.innerHTML = `<strong>Sinonim valid!</strong> „${escapeHtml(val)}” e corect <span style="font-size:12px;color:var(--text-secondary);">(în card: ${escapeHtml(w.it)})</span><br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(ct.fullIt)}</span>`;
    } else if (res.kind === 'article') {
      ProntoAudio.sfxCorrect();
      fb.className = 'feedback-strip ok';
      fb.innerHTML = `<strong>Corect!</strong> Cu articol: <strong>${escapeHtml(res.matched)}</strong><br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(ct.fullIt)}</span>`;
    } else if (res.kind === 'accent') {
      ProntoAudio.sfxCorrect();
      fb.className = 'feedback-strip warn';
      fb.innerHTML = `<strong>Corect (atenție la accente):</strong> ${escapeHtml(res.matched)}<br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(ct.fullIt)}</span>`;
    } else if (res.kind === 'typo' || res.kind === 'typo_syn') {
      ProntoAudio.sfxCorrect();
      fb.className = 'feedback-strip warn';
      fb.innerHTML = `<strong>Acceptat (mic typo):</strong> ${buildTypoDiffHtml(res.matched, val)}<br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(ct.fullIt)}</span>`;
    } else {
      ProntoAudio.sfxWrong();
      const synList = Array.isArray(w.alt) && w.alt.length ? ` <span style="font-size:12px;color:var(--text-secondary);">(sau: ${escapeHtml(w.alt.slice(0, 3).join(', '))})</span>` : '';
      fb.className = 'feedback-strip err';
      fb.innerHTML = `
        <strong>Varianta din card:</strong> ${escapeHtml(ct.answer)}${synList}<br>
        <span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(ct.fullIt)}</span>
        <button type="button" class="override-btn" id="clOverrideBtn">✓ Era corect — acceptă „${escapeHtml(val)}” ca sinonim</button>
      `;
      document.getElementById('clOverrideBtn').onclick = () => {
        addUserSynonymToWord(w.id, val);
        ProntoAudio.sfxCorrect();
        fb.className = 'feedback-strip ok';
        fb.innerHTML = `<strong>Acceptat și salvat!</strong> Data viitoare „${escapeHtml(val)}” va fi recunoscut automat.<br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(ct.fullIt)}</span>`;
        if (slot) slot.textContent = val;
        showToast(`Sinonim „${val}” salvat pe card`);
      };
    }

    ProntoAudio.speakIt(ct.fullIt);

    const row = document.getElementById('clSrsRow');
    row.classList.remove('hidden');
    row.querySelectorAll('[data-r]').forEach(btn => {
      btn.onclick = () => {
        const r = Number(btn.dataset.r);
        const card = clozeQueue.shift();
        const next = computeNextSrs(getCardSrs(card.id), r);
        srs[card.id] = { reps: next.reps, interval: next.interval, ease: next.ease, nextReview: next.nextReview, lapses: next.lapses };
        if (r === 0) clozeQueue.splice(Math.min(3, clozeQueue.length), 0, card);
        recordStudyTime(18, 1);
        ProntoAudio.sfxTap();
        renderClozeCard();
      };
    });
  };

  document.getElementById('clCheckBtn').onclick = evaluate;
  document.getElementById('clInput').onkeydown = (e) => { if (e.key === 'Enter') evaluate(); };
}

// --- 1B. 3D Swipe Flashcards + Undo ---
function cycleSrsSpecialMode() {
  ProntoAudio.sfxTap();
  if (srsSpecialMode === 'normal') srsSpecialMode = 'leeches';
  else if (srsSpecialMode === 'leeches') srsSpecialMode = 'saved';
  else srsSpecialMode = 'normal';
  buildSrsCardsQueue();
}

function startFreeSrs() { srsSpecialMode = 'free'; buildSrsCardsQueue(); }

function buildSrsCardsQueue() {
  renderCatPills('srsCatPills', srsCategory, (cat) => {
    srsCategory = cat; srsSpecialMode = 'normal'; buildSrsCardsQueue();
  });
  const leeches = getLeeches(), savedW = getSavedWords();
  const spBtn = document.getElementById('srsFilterSpecialBtn');
  if (srsSpecialMode === 'leeches') { spBtn.textContent = `Slăbiciuni (${leeches.length})`; spBtn.style.color = 'var(--warn)'; }
  else if (srsSpecialMode === 'saved') { spBtn.textContent = `Salvate (${savedW.length})`; spBtn.style.color = 'var(--gold)'; }
  else { spBtn.textContent = `Slăbiciuni (${leeches.length}) / Salvate (${savedW.length})`; spBtn.style.color = 'var(--text-secondary)'; }

  const now = Date.now();
  const pool = srsCategory === 'Toate' ? vocab : vocab.filter(w => (w.cat || 'Personal') === srsCategory);
  if (srsSpecialMode === 'leeches') srsQueue = shuffle(leeches);
  else if (srsSpecialMode === 'saved') srsQueue = shuffle(savedW);
  else if (srsSpecialMode === 'free') srsQueue = shuffle(pool);
  else {
    const due = [], fresh = [];
    pool.forEach(w => { const st = srs[w.id]; if (!st) fresh.push(w); else if (st.nextReview <= now) due.push(w); });
    due.sort((a, b) => (srs[a.id].nextReview || 0) - (srs[b.id].nextReview || 0));
    srsQueue = due.concat(fresh.slice(0, 15));
  }
  srsHistory = [];
  document.getElementById('srsUndoBtn').classList.add('hidden');
  showNextSrsCard();
}

function undoLastSrs() {
  if (!srsHistory.length) return;
  ProntoAudio.sfxFlip();
  const snap = srsHistory.pop();
  if (snap.prevSrs) srs[snap.card.id] = snap.prevSrs; else delete srs[snap.card.id];
  const dup = srsQueue.findIndex(w => w.id === snap.card.id);
  if (dup !== -1) srsQueue.splice(dup, 1);
  srsQueue.unshift(snap.card);
  saveState();
  document.getElementById('srsUndoBtn').classList.toggle('hidden', !srsHistory.length);
  showNextSrsCard();
  showToast('Card readus înapoi');
}

function showNextSrsCard() {
  const area = document.getElementById('srsCardArea'), doneBox = document.getElementById('srsDoneBox');
  const layer = document.getElementById('swipeLayer');
  layer.classList.remove('dragging'); layer.style.transform = ''; layer.style.opacity = '1';
  document.getElementById('stampRight').style.opacity = '0'; document.getElementById('stampLeft').style.opacity = '0';

  if (!srsQueue.length) {
    srsCurrentCard = null; area.classList.add('hidden'); doneBox.classList.remove('hidden');
    document.getElementById('srsQueueText').textContent = '0 carduri';
    return;
  }
  area.classList.remove('hidden'); doneBox.classList.add('hidden');
  srsCurrentCard = srsQueue[0]; srsFlipped = false;
  document.getElementById('flashcard3d').classList.remove('is-flipped');
  document.getElementById('srsRevealBox').classList.remove('hidden');
  document.getElementById('srsRatingBox').classList.add('hidden');
  document.getElementById('srsQueueText').textContent = `${srsQueue.length} rămase`;

  const isItFront = settings.direction === 'it-ro';
  const st = getCardSrs(srsCurrentCard.id);
  document.getElementById('frontLangBadge').textContent = isItFront ? 'Italiană' : 'Română';
  document.getElementById('backLangBadge').textContent = isItFront ? 'Română' : 'Italiană';
  document.getElementById('frontCatBadge').textContent = srsCurrentCard.cat || 'Personal';
  document.getElementById('backBoxBadge').textContent = st.reps === 0 ? 'Nou' : (st.interval >= 7 ? `Stabil (${st.interval}z)` : `Nivel ${st.reps}`);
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

  for (let r = 0; r <= 3; r++) document.getElementById('int' + r).textContent = computeNextSrs(st, r).label;
  if (settings.autoSpeak === 'on' && isItFront) ProntoAudio.speakIt(srsCurrentCard.it);
}

function toggleCurrentSrsBookmark() {
  if (!srsCurrentCard) return;
  document.getElementById('srsBookmarkFront').classList.toggle('bookmarked', toggleBookmark(srsCurrentCard.id));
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
  srsHistory.push({ card, prevSrs: srs[card.id] ? Object.assign({}, srs[card.id]) : null });
  if (srsHistory.length > 15) srsHistory.shift();
  const next = computeNextSrs(getCardSrs(card.id), rating);
  srs[card.id] = { reps: next.reps, interval: next.interval, ease: next.ease, nextReview: next.nextReview, lapses: next.lapses };
  if (rating === 0) srsQueue.splice(Math.min(3, srsQueue.length), 0, card);
  document.getElementById('srsUndoBtn').classList.remove('hidden');
  recordStudyTime(12, 1);
  showNextSrsCard();
}

function speakCurrentSrs(rate = null, btn = null) { if (srsCurrentCard) ProntoAudio.speakIt(srsCurrentCard.it, rate, btn); }
function speakCurrentSrsEx(btn = null) { if (srsCurrentCard?.exIt) ProntoAudio.speakIt(srsCurrentCard.exIt, null, btn); }
function toggleSrsDirection() { settings.direction = settings.direction === 'it-ro' ? 'ro-it' : 'it-ro'; saveState(); applySettingsUI(); showNextSrsCard(); }

function initTinderSwipe() {
  const scene = document.getElementById('cardScene'), layer = document.getElementById('swipeLayer');
  const stampR = document.getElementById('stampRight'), stampL = document.getElementById('stampLeft');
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
      curX = dx; layer.style.transform = `translateX(${dx}px) rotate(${dx * 0.055}deg)`;
      const intensity = Math.min(1, Math.abs(dx) / 95);
      stampR.style.opacity = dx > 0 ? String(intensity) : '0';
      stampL.style.opacity = dx < 0 ? String(intensity) : '0';
    }
  });
  const endDrag = (isCancel = false) => {
    if (!dragging) return;
    dragging = false; layer.classList.remove('dragging');
    if (isCancel) { layer.style.transform = ''; stampR.style.opacity = '0'; stampL.style.opacity = '0'; return; }
    if (!moved) { flipSrsCard(); return; }
    if (srsFlipped && Math.abs(curX) > 95) {
      const goRight = curX > 0;
      layer.style.transform = `translateX(${goRight ? 420 : -420}px) rotate(${goRight ? 20 : -20}deg)`;
      layer.style.opacity = '0';
      setTimeout(() => rateSrsCard(goRight ? 2 : 0), 185);
    } else { layer.style.transform = ''; stampR.style.opacity = '0'; stampL.style.opacity = '0'; }
  };
  scene.addEventListener('pointerup', () => endDrag(false));
  scene.addEventListener('pointercancel', () => endDrag(true));
}

// --- 1C. Hands-Free Audio Loop ---
function buildHandsFreeDeck() {
  hfSpeed = settings.speechRate || 0.95;
  document.getElementById('hfSpeedBtn').textContent = `Viteză: ${hfSpeed}×`;
  renderCatPills('hfCatPills', hfCategory, (cat) => { hfCategory = cat; stopHandsFree(); buildHandsFreeDeck(); });
  const pool = hfCategory === 'Toate' ? vocab : vocab.filter(w => (w.cat || 'Personal') === hfCategory);
  hfDeck = shuffle(pool); hfIndex = 0;
  updateHfDisplay('Pregătit', hfDeck[0]?.it || '—', 'Apasă Play pentru redare automată', '');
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
  const sp = [0.75, 0.95, 1.1];
  hfSpeed = sp[(sp.indexOf(hfSpeed) + 1) % sp.length];
  document.getElementById('hfSpeedBtn').textContent = `Viteză: ${hfSpeed}×`;
}

function stopHandsFree() { hfPlaying = false; hfRunId++; ProntoAudio.stopSpeech(); setHfPlayIcon(false); }

function toggleHandsFreePlay() {
  if (hfPlaying) { stopHandsFree(); document.getElementById('hfPhase').textContent = 'Pauză'; }
  else if (hfDeck.length) { hfPlaying = true; setHfPlayIcon(true); runHandsFreeLoop(++hfRunId); }
}

function hfStep(delta) {
  if (!hfDeck.length) return;
  const was = hfPlaying; stopHandsFree();
  hfIndex = (hfIndex + delta + hfDeck.length) % hfDeck.length;
  const item = hfDeck[hfIndex];
  updateHfDisplay('Card', item.it, item.ro, item.exIt || '');
  if (was) { hfPlaying = true; setHfPlayIcon(true); runHandsFreeLoop(++hfRunId); }
}

async function runHandsFreeLoop(runId) {
  while (hfPlaying && hfRunId === runId && hfDeck.length) {
    const item = hfDeck[hfIndex];
    updateHfDisplay('Italiană', item.it, item.pron ? `/${item.pron}/` : '', '');
    await ProntoAudio.speakIt(item.it, hfSpeed); if (hfRunId !== runId) return;
    updateHfDisplay('Gândește...', item.it, 'Tradu în minte', '');
    await sleep(2400); if (hfRunId !== runId) return;
    updateHfDisplay('Română', item.ro, item.it, '');
    await ProntoAudio.speakRo(item.ro, 1.0); if (hfRunId !== runId) return;
    await sleep(550); if (hfRunId !== runId) return;
    if (item.exIt) {
      updateHfDisplay('Context', item.exIt, item.exRo || '', '');
      await ProntoAudio.speakIt(item.exIt, hfSpeed); if (hfRunId !== runId) return;
      await sleep(1000); if (hfRunId !== runId) return;
    }
    recordStudyTime(10, 1);
    hfIndex = (hfIndex + 1) % hfDeck.length;
  }
}

// =========================================================
// 2. SHADOWING & VOICE RECORDER STUDIO (REAL SPEAKING PRACTICE)
// =========================================================
let shadowIdx = 0;

function openShadowingStudio() {
  ProntoAudio.sfxTap();
  ProntoRecorder.clearRecording();
  document.getElementById('shadowOverlay').classList.add('open');
  renderShadowing();
}

function closeShadowingStudio() {
  if (ProntoRecorder.isRecording()) ProntoRecorder.stop();
  ProntoRecorder.clearRecording();
  ProntoAudio.stopSpeech();
  document.getElementById('shadowOverlay').classList.remove('open');
  renderToday();
}

function renderShadowing() {
  const item = SHADOWING_DATA[shadowIdx % SHADOWING_DATA.length];
  document.getElementById('shadowCounter').textContent = `${shadowIdx + 1} / ${SHADOWING_DATA.length}`;
  const done = meta.shadowedIds.includes(item.id);
  const hasRec = ProntoRecorder.hasRecording();

  const body = document.getElementById('shadowBody');
  body.innerHTML = `
    <div class="shadow-card card-pop">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="tag-badge info">${item.level} • ${escapeHtml(item.focus)}</span>
        ${done ? '<span class="tag-badge green">Exersat ✓</span>' : ''}
      </div>
      <div class="shadow-it">${escapeHtml(item.it)}</div>
      <div class="shadow-ro">${escapeHtml(item.ro)}</div>

      <div class="btn-row" style="margin-bottom:18px;">
        <button class="btn-secondary" id="shNativeBtn">
          <span class="sp-icon">Model nativ</span>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
        <button class="btn-secondary" id="shSlowBtn">
          <span class="sp-icon">Model lent 0.7×</span>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
      </div>

      <div class="mic-meter-wrap" id="micMeter">
        ${Array.from({ length: 14 }, () => '<span class="mic-bar"></span>').join('')}
      </div>

      <div style="margin:8px 0 12px;">
        <button class="rec-btn" id="shRecBtn" aria-label="Înregistrează vocea">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
        </button>
      </div>
      <div style="font-size:12px;color:var(--text-muted);" id="shRecHint">${hasRec ? 'Înregistrare gata — compară mai jos' : 'Apasă microfonul și repetă imediat după model'}</div>

      <div class="btn-row ${hasRec ? '' : 'hidden'}" id="shCompareBtns" style="margin-top:16px;">
        <button class="btn-secondary" id="shPlayMine">Ascultă-te pe tine</button>
        <button class="btn-primary" id="shCompareBoth">Compară A/B</button>
      </div>
    </div>

    <div class="btn-row">
      <button class="btn-secondary" id="shPrev">← Anterioară</button>
      <button class="btn-primary" id="shNext">Următoarea frază →</button>
    </div>
  `;

  const bars = body.querySelectorAll('.mic-bar');
  document.getElementById('shNativeBtn').onclick = (e) => ProntoAudio.speakIt(item.it, settings.speechRate, e.currentTarget);
  document.getElementById('shSlowBtn').onclick = (e) => ProntoAudio.speakIt(item.it, 0.7, e.currentTarget);

  const recBtn = document.getElementById('shRecBtn');
  recBtn.onclick = async () => {
    if (ProntoRecorder.isRecording()) {
      await ProntoRecorder.stop();
      recBtn.classList.remove('recording');
      bars.forEach(b => { b.style.height = '8px'; b.classList.remove('live'); });
      if (!meta.shadowedIds.includes(item.id)) meta.shadowedIds.push(item.id);
      recordStudyTime(35, 1);
      ProntoAudio.sfxCorrect();
      renderShadowing();
    } else {
      ProntoAudio.stopSpeech();
      try {
        await ProntoRecorder.start((lvl) => {
          bars.forEach((b, i) => {
            const wave = Math.max(0.18, lvl * (0.6 + 0.6 * Math.sin(Date.now() / 70 + i * 0.7)));
            b.style.height = `${Math.round(6 + wave * 28)}px`;
            b.classList.add('live');
          });
        });
        recBtn.classList.add('recording');
        document.getElementById('shRecHint').textContent = 'Se înregistrează... Apasă din nou pentru Stop';
      } catch (err) {
        showToast('Permite accesul la microfon din Safari pentru Shadowing');
      }
    }
  };

  if (hasRec) {
    document.getElementById('shPlayMine').onclick = () => {
      ProntoAudio.stopSpeech();
      ProntoRecorder.playRecording();
    };
    document.getElementById('shCompareBoth').onclick = async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = '1. Model nativ...';
      await ProntoAudio.speakIt(item.it, settings.speechRate);
      await sleep(450);
      btn.textContent = '2. Vocea ta...';
      ProntoRecorder.playRecording(() => {
        btn.disabled = false;
        btn.textContent = 'Compară A/B';
      });
    };
  }

  document.getElementById('shPrev').onclick = () => {
    ProntoRecorder.clearRecording();
    shadowIdx = (shadowIdx - 1 + SHADOWING_DATA.length) % SHADOWING_DATA.length;
    renderShadowing();
  };
  document.getElementById('shNext').onclick = () => {
    ProntoRecorder.clearRecording();
    shadowIdx = (shadowIdx + 1) % SHADOWING_DATA.length;
    renderShadowing();
  };
}

// =========================================================
// 3. PATTERNS & CHUNKING LAB (THINK IN ITALIAN)
// =========================================================
let activePatIdx = 0;

function openPatternsLab() {
  ProntoAudio.sfxTap();
  document.getElementById('patternsOverlay').classList.add('open');
  renderPatternsLab();
}

function closePatternsLab() {
  ProntoAudio.stopSpeech();
  document.getElementById('patternsOverlay').classList.remove('open');
  renderToday();
}

function renderPatternsLab() {
  document.getElementById('patternsDoneBadge').textContent = `${meta.masteredPatterns.length}/${PATTERNS_DATA.length}`;
  const pat = PATTERNS_DATA[activePatIdx % PATTERNS_DATA.length];
  const isDone = meta.masteredPatterns.includes(pat.id);
  let checked = false;

  const body = document.getElementById('patternsBody');
  body.innerHTML = `
    <div class="scroll-pills" id="patSelectorPills">
      ${PATTERNS_DATA.map((p, i) => `<button class="chip ${i === activePatIdx ? 'active' : ''}" data-pi="${i}">${meta.masteredPatterns.includes(p.id) ? '✓ ' : ''}${i + 1}. ${escapeHtml(p.frame.split('+')[0].trim())}</button>`).join('')}
    </div>

    <div class="clean-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="tag-badge info">${pat.level}</span>
        ${isDone ? '<span class="tag-badge green">Stăpânit ✓</span>' : ''}
      </div>
      <div class="pattern-frame">${escapeHtml(pat.frame)}</div>
      <div style="font-size:15px;font-weight:600;margin-bottom:6px;">${escapeHtml(pat.meaning)}</div>
      <p style="font-size:13px;color:var(--text-secondary);margin:0 0 14px;">${escapeHtml(pat.explain)}</p>

      ${pat.examples.map(ex => `
        <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:11px 13px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <div class="serif" style="font-size:15px;">${escapeHtml(ex.it)}</div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(ex.ro)}</div>
          </div>
          <button class="icon-circle" style="width:34px;height:34px;" data-psay="${escapeHtml(ex.it)}"><svg class="sp-icon" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span class="eq-bars"><i></i><i></i><i></i></span></button>
        </div>
      `).join('')}
    </div>

    <div class="clean-card">
      <div class="section-caption" style="margin:0 0 8px;"><span>Aplică structura activ</span></div>
      <div style="font-size:14px;color:var(--text-secondary);margin-bottom:6px;">${escapeHtml(pat.drill.promptRo)}</div>
      <div class="serif" style="font-size:18px;margin-bottom:14px;">${escapeHtml(pat.drill.template).replace('___', '<span class="cloze-blank" id="patBlank">___</span>')}</div>
      <input id="patInp" class="type-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" placeholder="Completează structura lipsă...">
      ${accentBarHtml('patInp')}
      <button class="btn-primary" id="patCheck">Verifică</button>
      <div class="feedback-strip" id="patFb"></div>
      <button class="btn-secondary hidden" id="patNext" style="margin-top:10px;">Structura următoare →</button>
    </div>
  `;

  body.querySelectorAll('[data-pi]').forEach(b => b.onclick = () => { activePatIdx = Number(b.dataset.pi); renderPatternsLab(); });
  body.querySelectorAll('[data-psay]').forEach(b => b.onclick = (e) => ProntoAudio.speakIt(b.dataset.psay, null, e.currentTarget));

  const check = () => {
    if (checked) return;
    const inp = document.getElementById('patInp');
    const val = inp.value.trim();
    if (!val) return;
    checked = true; inp.disabled = true;
    document.getElementById('patCheck').classList.add('hidden');
    const full = pat.drill.template.replace('___', pat.drill.answer);
    const savedAlts = (meta.patternAlts && Array.isArray(meta.patternAlts[pat.id])) ? meta.patternAlts[pat.id] : [];
    const res = ProntoMatcher.evaluateAnswer(val, {
      primary: pat.drill.answer,
      alts: [...(pat.drill.alt || []), ...savedAlts],
      template: pat.drill.template,
      allowGender: true
    });

    document.getElementById('patBlank').textContent = res.ok && res.kind === 'synonym' ? val : pat.drill.answer;
    const fb = document.getElementById('patFb');
    if (res.ok) {
      if (!meta.masteredPatterns.includes(pat.id)) meta.masteredPatterns.push(pat.id);
      recordStudyTime(30, 1);
      ProntoAudio.sfxCorrect();
      ProntoFX.embers(14, window.innerWidth * 0.5, window.innerHeight * 0.5);
      if (res.kind === 'synonym') {
        fb.className = 'feedback-strip ok';
        fb.innerHTML = `<strong>Variantă validă!</strong> „${escapeHtml(val)}” merge bine (tiparul principal: <strong>${escapeHtml(pat.drill.answer)}</strong>).`;
      } else if (res.kind === 'typo' || res.kind === 'typo_syn') {
        fb.className = 'feedback-strip warn';
        fb.innerHTML = `<strong>Acceptat (mic typo):</strong> ${buildTypoDiffHtml(res.matched, val)}<br><span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(full)}</span>`;
      } else {
        fb.className = 'feedback-strip ok';
        fb.innerHTML = `<strong>Excelent!</strong> ${escapeHtml(full)}`;
      }
      ProntoAudio.speakIt(full);
    } else {
      ProntoAudio.sfxWrong();
      fb.className = 'feedback-strip err';
      fb.innerHTML = `
        <strong>Structura vizată:</strong> ${escapeHtml(pat.drill.answer)}<br>
        <span style="font-size:12px;color:var(--text-secondary);">${escapeHtml(full)}</span>
        <button type="button" class="override-btn" id="patOverrideBtn">✓ Era corect — acceptă „${escapeHtml(val)}”</button>
      `;
      document.getElementById('patOverrideBtn').onclick = () => {
        addUserPatternAlt(pat.id, val);
        if (!meta.masteredPatterns.includes(pat.id)) meta.masteredPatterns.push(pat.id);
        recordStudyTime(30, 1);
        ProntoAudio.sfxCorrect();
        fb.className = 'feedback-strip ok';
        fb.innerHTML = `<strong>Acceptat și salvat!</strong> „${escapeHtml(val)}” a fost adăugat ca variantă validă.`;
        document.getElementById('patternsDoneBadge').textContent = `${meta.masteredPatterns.length}/${PATTERNS_DATA.length}`;
      };
    }
    document.getElementById('patternsDoneBadge').textContent = `${meta.masteredPatterns.length}/${PATTERNS_DATA.length}`;
    document.getElementById('patNext').classList.remove('hidden');
  };

  document.getElementById('patCheck').onclick = check;
  document.getElementById('patNext').onclick = () => { activePatIdx = (activePatIdx + 1) % PATTERNS_DATA.length; renderPatternsLab(); };
  document.getElementById('patInp').onkeydown = (e) => { if (e.key === 'Enter') checked ? document.getElementById('patNext').click() : check(); };
}

// =========================================================
// 4. DAILY ITALIAN JOURNAL (ACTIVE FREE PRODUCTION)
// =========================================================
function openJournalStudio() {
  ProntoAudio.sfxTap();
  document.getElementById('journalOverlay').classList.add('open');
  renderJournalStudio();
}

function closeJournalStudio() {
  ProntoAudio.stopSpeech();
  document.getElementById('journalOverlay').classList.remove('open');
  renderToday();
}

function renderJournalStudio() {
  document.getElementById('journalCountBadge').textContent = `${journal.length} ${journal.length === 1 ? 'intrare' : 'intrări'}`;
  const daySeed = Math.floor(Date.now() / DAY_MS);
  const prompt = JOURNAL_PROMPTS[daySeed % JOURNAL_PROMPTS.length];
  const todayEntry = journal.find(j => j.date === todayKey());

  const vocabSet = new Set();
  vocab.forEach(w => {
    normalizeStr(w.it).split(/\s+/).forEach(tok => { if (tok.length > 2) vocabSet.add(tok); });
  });

  const body = document.getElementById('journalBody');
  body.innerHTML = `
    <div class="clean-card">
      <div class="section-caption" style="margin:0 0 6px;"><span>Tema zilei • ${todayKey()}</span></div>
      <div class="serif" style="font-size:19px;font-weight:700;margin-bottom:4px;">${escapeHtml(prompt.it)}</div>
      <div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px;">${escapeHtml(prompt.ro)}</div>

      <div class="scroll-pills" style="margin-bottom:10px;" id="jConnPills">
        ${JOURNAL_CONNECTORS.map(c => `<button class="chip" type="button" data-conn="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>

      <textarea id="jTextarea" class="journal-area" placeholder="Scrie 2–4 propoziții în italiană...">${escapeHtml(todayEntry ? todayEntry.text : '')}</textarea>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:12px;">
        <span class="num" id="jWordStats">0 cuvinte</span>
        <span id="jVocabHit">0 din vocabularul tău</span>
      </div>

      <div class="btn-row">
        <button class="btn-secondary" id="jReadBack">
          <span class="sp-icon">Ascultă ce ai scris</span>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
        <button class="btn-primary" id="jSaveBtn">Salvează intrarea</button>
      </div>
    </div>

    <div class="section-caption" style="margin-top:20px;"><span>Arhiva jurnalului tău</span><span>${journal.length}</span></div>
    <div id="jArchiveList"></div>
  `;

  const ta = document.getElementById('jTextarea');
  const updateCounts = () => {
    const toks = normalizeStr(ta.value).split(/\s+/).filter(Boolean);
    const hits = toks.filter(t => vocabSet.has(t)).length;
    document.getElementById('jWordStats').textContent = `${toks.length} cuvinte`;
    document.getElementById('jVocabHit').textContent = `${hits} recunoscute în dicționar`;
  };
  ta.oninput = updateCounts;
  updateCounts();

  body.querySelectorAll('[data-conn]').forEach(btn => {
    btn.onclick = () => {
      ProntoAudio.sfxTap();
      const add = btn.dataset.conn + ' ';
      const s = ta.selectionStart ?? ta.value.length;
      ta.value = ta.value.slice(0, s) + add + ta.value.slice(ta.selectionEnd ?? s);
      ta.focus();
      ta.setSelectionRange(s + add.length, s + add.length);
      updateCounts();
    };
  });

  document.getElementById('jReadBack').onclick = (e) => {
    const txt = ta.value.trim();
    if (!txt) { showToast('Scrie cel puțin o propoziție mai întâi'); return; }
    ProntoAudio.speakIt(txt, settings.speechRate, e.currentTarget);
  };

  document.getElementById('jSaveBtn').onclick = () => {
    const txt = ta.value.trim();
    if (txt.length < 6) { showToast('Scrie măcar o propoziție completă'); return; }
    const wordsCnt = txt.split(/\s+/).filter(Boolean).length;
    const idx = journal.findIndex(j => j.date === todayKey());
    if (idx !== -1) {
      journal[idx].text = txt;
      journal[idx].wordCount = wordsCnt;
    } else {
      journal.unshift({ id: 'j_' + Date.now(), date: todayKey(), promptIt: prompt.it, text: txt, wordCount: wordsCnt });
    }
    recordStudyTime(Math.max(60, wordsCnt * 4), 1);
    ProntoAudio.sfxVictory();
    ProntoFX.celebrate(45);
    showToast('Intrare salvată în jurnal');
    renderJournalStudio();
  };

  const arch = document.getElementById('jArchiveList');
  if (!journal.length) {
    arch.innerHTML = '<div class="clean-card" style="text-align:center;color:var(--text-secondary);font-size:13px;">Încă nu ai intrări. Peste 30 de zile vei vedea diferența enormă în scrisul tău.</div>';
  } else {
    journal.forEach(entry => {
      const card = document.createElement('div');
      card.className = 'journal-entry';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="tag-badge violet">${escapeHtml(entry.date)} • ${entry.wordCount} cuv.</span>
          <button class="bubble-say" style="margin:0;" data-jsay="${escapeHtml(entry.text)}">Ascultă</button>
        </div>
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:6px;">${escapeHtml(entry.promptIt)}</div>
        <div class="serif" style="font-size:16px;white-space:pre-wrap;">${escapeHtml(entry.text)}</div>
      `;
      card.querySelector('[data-jsay]').onclick = (e) => ProntoAudio.speakIt(entry.text, null, e.currentTarget);
      arch.appendChild(card);
    });
  }
}

// =========================================================
// 5. TAB 2: LINGQ-STYLE READER & SENTENCE MINER
// =========================================================
let activeReadTab = 'texts';
let activeReaderDoc = null; // { kind: 'story'|'custom', obj }
let readerShowTrans = false;
let readerReading = false;
let readerReadSeq = 0;
let readerSpeed = 0.9;
let readerQuizState = {};
let pendingMine = { word: '', sentence: '', defaultRo: '' };

function setReadTab(tab) {
  ProntoAudio.sfxTap();
  activeReadTab = tab;
  document.getElementById('readTabTexts').classList.toggle('active', tab === 'texts');
  document.getElementById('readTabChat').classList.toggle('active', tab === 'chat');
  document.getElementById('read-texts').classList.toggle('hidden', tab !== 'texts');
  document.getElementById('read-chat').classList.toggle('hidden', tab !== 'chat');
  renderReadTab();
}

function renderReadTab() {
  if (activeReadTab === 'texts') {
    const ctWrap = document.getElementById('customTextsWrap');
    const ctList = document.getElementById('customTextsList');
    if (customTexts.length > 0) {
      ctWrap.classList.remove('hidden');
      document.getElementById('customTextsCount').textContent = String(customTexts.length);
      ctList.innerHTML = customTexts.map(ct => `
        <button class="list-row" data-ct="${ct.id}">
          <div class="row-body">
            <div class="row-title">${escapeHtml(ct.title)}</div>
            <div class="row-sub">${ct.paragraphs.length} paragrafe • Importat ${escapeHtml(ct.createdAt)}</div>
          </div>
          <div class="row-right"><span class="tag-badge info">Custom</span><svg class="chevron" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></div>
        </button>
      `).join('');
      ctList.querySelectorAll('[data-ct]').forEach(b => {
        b.onclick = () => {
          const doc = customTexts.find(x => x.id === b.dataset.ct);
          if (doc) openCustomTextReader(doc);
        };
      });
    } else {
      ctWrap.classList.add('hidden');
    }

    const stEl = document.getElementById('storiesList');
    stEl.innerHTML = STORIES_DATA.map(st => {
      const done = meta.completedStories.includes(st.id);
      return `
        <button class="list-row" data-st="${st.id}">
          <div class="row-body">
            <div class="row-title">${escapeHtml(st.title)}</div>
            <div class="row-sub">${escapeHtml(st.desc)}</div>
          </div>
          <div class="row-right"><span class="tag-badge ${done ? 'green' : ''}">${done ? 'Citit' : st.level}</span><svg class="chevron" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></div>
        </button>
      `;
    }).join('');
    stEl.querySelectorAll('[data-st]').forEach(b => {
      b.onclick = () => {
        const st = STORIES_DATA.find(s => s.id === b.dataset.st);
        if (st) openStoryReader(st);
      };
    });
  } else {
    const chEl = document.getElementById('chatsList');
    chEl.innerHTML = CHAT_RP_DATA.map(rp => `
      <button class="list-row" data-rp="${rp.id}">
        <div class="row-body">
          <div class="row-title">${escapeHtml(rp.title)}</div>
          <div class="row-sub">${escapeHtml(rp.npc)}</div>
        </div>
        <div class="row-right"><span class="tag-badge">${rp.level}</span><svg class="chevron" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></div>
      </button>
    `).join('');
    chEl.querySelectorAll('[data-rp]').forEach(b => {
      b.onclick = () => {
        const rp = CHAT_RP_DATA.find(r => r.id === b.dataset.rp);
        if (rp) openChatRp(rp);
      };
    });
  }
}

function openCustomTextModal() {
  document.getElementById('ctTitle').value = '';
  document.getElementById('ctBody').value = '';
  document.getElementById('customTextModal').classList.add('open');
}

function saveCustomText() {
  const title = document.getElementById('ctTitle').value.trim() || `Text italian (${todayKey()})`;
  const raw = document.getElementById('ctBody').value.trim();
  if (raw.length < 10) { showToast('Lipește un text italian mai lung'); return; }
  const paragraphs = raw.split(/\n+/).map(p => p.trim()).filter(Boolean);
  const doc = { id: 'ct_' + Date.now(), title, createdAt: todayKey(), paragraphs };
  customTexts.unshift(doc);
  saveState();
  closeModal('customTextModal');
  renderReadTab();
  openCustomTextReader(doc);
}

function deleteCustomText(id) {
  if (!confirm('Ștergi acest text importat?')) return;
  customTexts = customTexts.filter(x => x.id !== id);
  saveState();
  closeReader();
  renderReadTab();
  showToast('Text șters');
}

function buildTokenMasteryIndex() {
  const idx = new Map();
  vocab.forEach(w => {
    const status = getWordMastery(w.id);
    const words = normalizeStr(w.it).split(/\s+/);
    words.forEach(tok => {
      if (tok.length <= 2) return;
      const cur = idx.get(tok);
      // Prefer highest mastery if word appears multiple times
      if (!cur || status === 'mastered' || (status === 'learning' && cur.status === 'new')) {
        idx.set(tok, { status, ro: w.ro });
      }
    });
  });
  return idx;
}

function openStoryReader(story) {
  ProntoAudio.sfxTap();
  stopReaderAudio();
  activeReaderDoc = { kind: 'story', obj: story };
  readerShowTrans = false;
  readerQuizState = {};
  readerSpeed = settings.speechRate || 0.9;
  document.getElementById('readerTitle').textContent = story.title;
  document.getElementById('readerTransBtn').style.visibility = 'visible';
  document.getElementById('readerTransBtn').textContent = 'RO: Ascuns';
  document.getElementById('readerOverlay').classList.add('open');
  renderReaderBody();
}

function openCustomTextReader(doc) {
  ProntoAudio.sfxTap();
  stopReaderAudio();
  activeReaderDoc = { kind: 'custom', obj: doc };
  readerShowTrans = false;
  readerSpeed = settings.speechRate || 0.9;
  document.getElementById('readerTitle').textContent = doc.title;
  document.getElementById('readerTransBtn').style.visibility = 'hidden';
  document.getElementById('readerOverlay').classList.add('open');
  renderReaderBody();
}

function closeReader() {
  stopReaderAudio();
  document.getElementById('readerOverlay').classList.remove('open');
  activeReaderDoc = null;
}

function toggleReaderTranslation() {
  readerShowTrans = !readerShowTrans;
  document.getElementById('readerTransBtn').textContent = readerShowTrans ? 'RO: Vizibil' : 'RO: Ascuns';
  renderReaderBody();
}

function stopReaderAudio() {
  readerReading = false;
  readerReadSeq++;
  ProntoAudio.stopSpeech();
  document.querySelectorAll('.story-para.reading').forEach(e => e.classList.remove('reading'));
  const btn = document.getElementById('readerAutoPlayBtn');
  if (btn) btn.classList.remove('is-speaking');
}

function cycleReaderSpeed() {
  const sp = [0.75, 0.9, 1.0];
  readerSpeed = sp[(sp.indexOf(readerSpeed) + 1) % sp.length];
  const el = document.getElementById('readerSpeedBtn');
  if (el) el.textContent = `${readerSpeed}×`;
}

async function toggleReaderAutoPlay() {
  if (!activeReaderDoc) return;
  if (readerReading) { stopReaderAudio(); return; }
  readerReading = true;
  const seq = ++readerReadSeq;
  const btn = document.getElementById('readerAutoPlayBtn');
  if (btn) btn.classList.add('is-speaking');

  const paras = activeReaderDoc.kind === 'story'
    ? activeReaderDoc.obj.paragraphs.map(p => p.it)
    : activeReaderDoc.obj.paragraphs;

  for (let i = 0; i < paras.length; i++) {
    if (!readerReading || seq !== readerReadSeq) return;
    document.querySelectorAll('.story-para').forEach(e => e.classList.remove('reading'));
    const pEl = document.getElementById(`rPara_${i}`);
    if (pEl) { pEl.classList.add('reading'); pEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    await ProntoAudio.speakIt(paras[i], readerSpeed);
    if (!readerReading || seq !== readerReadSeq) return;
    await sleep(320);
  }
  stopReaderAudio();
}

function renderReaderBody() {
  if (!activeReaderDoc) return;
  const isStory = activeReaderDoc.kind === 'story';
  const obj = activeReaderDoc.obj;
  const tokIdx = buildTokenMasteryIndex();

  const body = document.getElementById('readerBody');
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
      <span class="tag-badge ${isStory ? 'green' : 'info'}">${isStory ? `${obj.level} • ${obj.city}` : 'Text propriu • Miner'}</span>
      <div style="display:flex;gap:8px;">
        <button class="btn-secondary" style="width:auto;padding:7px 11px;font-size:12px;" id="readerSpeedBtn" onclick="cycleReaderSpeed()">${readerSpeed}×</button>
        <button class="btn-secondary" style="width:auto;padding:7px 14px;font-size:13px;" id="readerAutoPlayBtn" onclick="toggleReaderAutoPlay()">
          <span class="sp-icon">Ascultă tot</span>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
      </div>
    </div>

    <div class="legend-bar">
      <span><i class="dot dot-mastered"></i> Știut</span>
      <span><i class="dot dot-learning"></i> În curs</span>
      <span><i class="dot" style="background:var(--info);"></i> Nou (atinge pentru a mina în SRS)</span>
    </div>
  `;

  const paras = isStory ? obj.paragraphs : obj.paragraphs.map(t => ({ it: t, ro: '' }));

  paras.forEach((p, pIdx) => {
    const box = document.createElement('div');
    box.className = 'story-para';
    box.id = `rPara_${pIdx}`;

    const htmlToks = p.it.split(/(\s+)/).map(tok => {
      if (/^\s+$/.test(tok)) return tok;
      const clean = tok.toLowerCase().replace(/^[.,!?;:«»"()]+|[.,!?;:«»"()]+$/g, '');
      if (clean.length < 2) return escapeHtml(tok);

      const hit = tokIdx.get(clean);
      const gloss = isStory && obj.glossary ? obj.glossary[clean] : '';
      let cls = 'st-new';
      if (hit && hit.status === 'mastered') cls = 'st-known';
      else if (hit && hit.status === 'learning') cls = 'st-learning';
      else if (!gloss && !hit && clean.length <= 3) cls = '';

      const roHint = gloss || (hit ? hit.ro : '');
      return `<span class="mine-word ${cls}" data-mw="${escapeHtml(clean)}" data-mro="${escapeHtml(roHint)}">${escapeHtml(tok)}</span>`;
    }).join('');

    box.innerHTML = `
      <p class="story-it">${htmlToks}</p>
      ${isStory && readerShowTrans ? `<p class="story-ro">${escapeHtml(p.ro)}</p>` : ''}
      <div style="margin-top:10px;text-align:right;">
        <button class="bubble-say" data-pplay="${pIdx}"><span class="sp-icon">Ascultă paragraf</span><span class="eq-bars"><i></i><i></i><i></i></span></button>
      </div>
    `;
    box.querySelector('[data-pplay]').onclick = (e) => { stopReaderAudio(); ProntoAudio.speakIt(p.it, readerSpeed, e.currentTarget); };
    box.querySelectorAll('.mine-word').forEach(sp => {
      sp.onclick = () => {
        stopReaderAudio();
        openMineModal(sp.dataset.mw, p.it, sp.dataset.mro);
      };
    });
    body.appendChild(box);
  });

  if (isStory && Array.isArray(obj.quiz) && obj.quiz.length) {
    const qH = document.createElement('div');
    qH.className = 'section-caption'; qH.style.marginTop = '20px';
    qH.innerHTML = '<span>Verificare înțelegere</span><span>3 întrebări</span>';
    body.appendChild(qH);

    obj.quiz.forEach((q, qIdx) => {
      const c = document.createElement('div'); c.className = 'clean-card';
      c.innerHTML = `<div style="font-weight:600;font-size:15px;margin-bottom:10px;">${qIdx + 1}. ${escapeHtml(q.q)}</div><div class="choice-stack"></div>`;
      const st = c.querySelector('.choice-stack');
      q.opts.forEach((optText, oIdx) => {
        const b = document.createElement('button'); b.className = 'choice-btn'; b.style.padding = '11px 14px'; b.style.fontSize = '14px'; b.textContent = optText;
        const ch = readerQuizState[qIdx];
        if (ch !== undefined) { if (oIdx === q.ans) b.classList.add('correct'); else if (oIdx === ch) b.classList.add('wrong'); }
        b.onclick = () => { if (readerQuizState[qIdx] !== undefined) return; readerQuizState[qIdx] = oIdx; oIdx === q.ans ? ProntoAudio.sfxCorrect() : ProntoAudio.sfxWrong(); renderReaderBody(); };
        st.appendChild(b);
      });
      body.appendChild(c);
    });

    const doneBtn = document.createElement('button');
    doneBtn.className = 'btn-primary'; doneBtn.textContent = 'Finalizează lectura';
    doneBtn.onclick = () => {
      stopReaderAudio();
      if (!meta.completedStories.includes(obj.id)) meta.completedStories.push(obj.id);
      recordStudyTime(240, 1);
      ProntoAudio.sfxVictory(); ProntoFX.celebrate(60);
      showToast('Lectură finalizată!');
      closeReader(); renderReadTab(); renderToday();
    };
    body.appendChild(doneBtn);
  } else if (!isStory) {
    const delBtn = document.createElement('button');
    delBtn.className = 'btn-danger'; delBtn.style.marginTop = '10px'; delBtn.textContent = 'Șterge textul importat';
    delBtn.onclick = () => deleteCustomText(obj.id);
    body.appendChild(delBtn);
  }
}

function openMineModal(word, sentence, defaultRo) {
  const prettyWord = word.charAt(0).toUpperCase() + word.slice(1);
  pendingMine = { word: prettyWord, sentence, defaultRo: defaultRo || '' };
  document.getElementById('mineWordTitle').textContent = prettyWord;
  document.getElementById('mineSentencePreview').textContent = sentence;
  document.getElementById('mineRoInput').value = defaultRo || '';
  document.getElementById('mineModal').classList.add('open');
  ProntoAudio.speakIt(prettyWord, readerSpeed);
}

function speakMinedWord(btn) { if (pendingMine.word) ProntoAudio.speakIt(pendingMine.word, 0.85, btn); }

function commitMinedCard() {
  const ro = document.getElementById('mineRoInput').value.trim();
  if (!ro) { showToast('Scrie traducerea în română ca să o salvezi'); return; }
  const existing = vocab.find(w => normalizeStr(w.it) === normalizeStr(pendingMine.word));
  if (existing) {
    existing.ro = ro;
    if (!existing.exIt) existing.exIt = pendingMine.sentence;
    if (!isBookmarked(existing.id)) meta.bookmarks.unshift(existing.id);
    showToast('Card actualizat cu propoziția din text');
  } else {
    const newId = 'm_' + Date.now();
    vocab.unshift({
      id: newId, it: pendingMine.word, ro, pron: '', cat: 'Minat',
      exIt: pendingMine.sentence, exRo: '', level: 'Personal'
    });
    meta.bookmarks.unshift(newId);
    showToast(`„${pendingMine.word}” minat în SRS cu context ✓`);
  }
  ProntoAudio.sfxBookmark();
  saveState();
  closeModal('mineModal');
  renderReaderBody();
}

// =========================================================
// 6. CHAT RP SIMULATOR (WITH IMERSIE PURĂ MODE)
// =========================================================
let chatImmersionMode = false;
let activeChatRender = null;

function toggleChatImmersion() {
  ProntoAudio.sfxTap();
  chatImmersionMode = !chatImmersionMode;
  const btn = document.getElementById('chatImmersionBtn');
  btn.textContent = chatImmersionMode ? 'Imersie pură' : 'RO: Vizibil';
  btn.classList.toggle('active-pill', chatImmersionMode);
  if (typeof activeChatRender === 'function') activeChatRender();
}

function openChatRp(rp) {
  ProntoAudio.sfxTap();
  document.getElementById('chatOverlayTitle').textContent = rp.title;
  const immBtn = document.getElementById('chatImmersionBtn');
  immBtn.textContent = chatImmersionMode ? 'Imersie pură' : 'RO: Vizibil';
  immBtn.classList.toggle('active-pill', chatImmersionMode);
  document.getElementById('chatOverlay').classList.add('open');

  let stepIdx = 0, perfects = 0; const msgs = [];
  const pushNpc = (it, ro) => { msgs.push({ who: 'npc', it, ro, peek: false }); ProntoAudio.speakIt(it); };
  pushNpc(rp.steps[0].npcIt, rp.steps[0].npcRo);

  const render = () => {
    const body = document.getElementById('chatOverlayBody');
    body.innerHTML = `<div class="chat-feed" id="cFeed"></div><div id="cCh"></div>`;
    const feed = document.getElementById('cFeed');
    msgs.forEach(m => {
      const b = document.createElement('div'); b.className = `bubble ${m.who}`;
      const showRo = !chatImmersionMode || m.peek;
      b.innerHTML = `
        <div>${escapeHtml(m.it)}</div>
        ${showRo ? `<div class="bubble-ro">${escapeHtml(m.ro)}</div>` : `<div class="bubble-ro" style="opacity:0.5;">Atinge pentru traducere</div>`}
        ${m.who === 'npc' ? '<button class="bubble-say"><span class="sp-icon">Ascultă</span><span class="eq-bars"><i></i><i></i><i></i></span></button>' : ''}
      `;
      if (chatImmersionMode) b.onclick = (e) => { if (!e.target.closest('button')) { m.peek = !m.peek; render(); } };
      if (m.who === 'npc') b.querySelector('.bubble-say').onclick = (e) => ProntoAudio.speakIt(m.it, null, e.currentTarget);
      feed.appendChild(b);
    });
    const box = document.getElementById('cCh');
    if (stepIdx >= rp.steps.length) {
      recordStudyTime(180, 1); ProntoAudio.sfxVictory(); ProntoFX.celebrate(50);
      box.innerHTML = `<div class="clean-card" style="text-align:center;"><div style="font-weight:700;margin-bottom:12px;">Dialog finalizat (${perfects}/${rp.steps.length} replici naturale)</div><button class="btn-primary" onclick="closeChat()">Înapoi</button></div>`;
      return;
    }
    const stack = document.createElement('div'); stack.className = 'choice-stack';
    shuffle(rp.steps[stepIdx].choices).forEach(ch => {
      const btn = document.createElement('button'); btn.className = 'choice-btn';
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
        const ov = document.getElementById('chatOverlay'); ov.scrollTo({ top: ov.scrollHeight, behavior: 'smooth' });
      };
      stack.appendChild(btn);
    });
    box.appendChild(stack);
  };
  activeChatRender = render;
  render();
}

function closeChat() {
  ProntoAudio.stopSpeech();
  activeChatRender = null;
  document.getElementById('chatOverlay').classList.remove('open');
  renderToday();
}
