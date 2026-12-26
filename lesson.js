/* =========================================================
   PRONTO v6 — Complete Animated Guided Lesson Engine
   Covers all 8 words/lesson, Smart Typo Diff (Levenshtein),
   Silent Mode fallback ("Nu pot asculta acum"), Bookmarks,
   Live Speaking Waves & Canvas Confetti Celebrations
   ========================================================= */

let lessonCtx = null;

function getWordsByIds(ids) {
  const map = new Map(vocab.map(w => [w.id, w]));
  return ids.map(id => map.get(id)).filter(Boolean);
}

function accentBarHtml(inputId) {
  const chars = ['à', 'è', 'é', 'ì', 'ò', 'ù', "'"];
  return `<div class="accent-bar">${chars.map(c =>
    `<button class="accent-key" type="button" onclick="insertLessonAccent('${inputId}', this.textContent)">${c}</button>`
  ).join('')}</div>`;
}

function insertLessonAccent(inputId, ch) {
  const inp = document.getElementById(inputId);
  if (!inp || inp.disabled) return;
  const s = inp.selectionStart ?? inp.value.length;
  const e = inp.selectionEnd ?? inp.value.length;
  inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e);
  inp.focus();
  inp.setSelectionRange(s + ch.length, s + ch.length);
  inp.dispatchEvent(new Event('input'));
}

// --- Smart Levenshtein Typo Tolerance + Visual Character Diff ---
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function buildTypoDiffHtml(correctStr, userStr) {
  const cLower = correctStr.toLowerCase();
  const uLower = userStr.toLowerCase();
  let html = '';
  let ui = 0;
  for (let ci = 0; ci < correctStr.length; ci++) {
    if (ui < uLower.length && cLower[ci] === uLower[ui]) {
      html += escapeHtml(correctStr[ci]);
      ui++;
    } else if (ui + 1 < uLower.length && cLower[ci] === uLower[ui + 1]) {
      // Extra char typed by user -> skip it
      ui += 2;
      html += escapeHtml(correctStr[ci]);
    } else {
      html += `<span class="diff-mark">${escapeHtml(correctStr[ci])}</span>`;
      if (ci + 1 < cLower.length && ui < uLower.length && cLower[ci + 1] === uLower[ui]) {
        // Missing char in user input -> keep ui
      } else {
        ui++;
      }
    }
  }
  return html;
}

// --- Build Complete Guided Lesson Covering ALL 8 Words ---
function buildGuidedLessonSteps(unit, node) {
  const words = getWordsByIds(node.wordIds || []);
  const steps = [];
  if (words.length === 0) return steps;

  if (unit && unit.tip && node.id.endsWith('_n1')) {
    steps.push({ kind: 'tip', title: `${unit.title} — ${unit.subtitle}`, body: unit.tip });
  }

  // Round 1: Words 1–4
  words.slice(0, 2).forEach(w => steps.push({ kind: 'intro', word: w }));

  if (words[0]) {
    const w = words[0];
    const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
    steps.push({
      kind: 'choice', kicker: 'Traducere', promptMain: w.it, speak: w.it,
      options: shuffle([w, ...dist]).map(o => ({ text: o.ro, ok: o.id === w.id })),
      answerText: w.ro, word: w
    });
  }
  if (words[1]) {
    const w = words[1];
    const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
    steps.push({
      kind: 'listen', promptTitle: 'Ascultă și alege traducerea', speak: w.it,
      options: shuffle([w, ...dist]).map(o => ({ text: o.ro, ok: o.id === w.id })),
      answerText: `${w.it} — ${w.ro}`, word: w
    });
  }

  words.slice(2, 4).forEach(w => steps.push({ kind: 'intro', word: w }));

  const firstFour = words.slice(0, 4);
  if (firstFour.length >= 3) steps.push({ kind: 'match', pairs: firstFour });

  // Round 2: Words 5–8 (ensures ALL 8 words are taught and tested!)
  if (words.length > 4) {
    words.slice(4, 6).forEach(w => steps.push({ kind: 'intro', word: w }));

    if (words[4]) {
      const w = words[4];
      const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
      steps.push({
        kind: 'choice', kicker: 'Cum spui în italiană?', promptMain: w.ro, speak: null,
        options: shuffle([w, ...dist]).map(o => ({ text: o.it, ok: o.id === w.id })),
        answerText: w.it, word: w
      });
    }
    if (words[5]) {
      const w = words[5];
      const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
      steps.push({
        kind: 'choice', kicker: 'Traducere', promptMain: w.it, speak: w.it,
        options: shuffle([w, ...dist]).map(o => ({ text: o.ro, ok: o.id === w.id })),
        answerText: w.ro, word: w
      });
    }

    words.slice(6, 8).forEach(w => steps.push({ kind: 'intro', word: w }));

    const lastFour = words.slice(4, 8);
    if (lastFour.length >= 3) steps.push({ kind: 'match', pairs: lastFour });
  }

  // Context Sentence Builder from one of the lesson's words
  const bw = shuffle(words).find(w => w.exIt && w.exIt.split(/\s+/).length >= 4 && w.exIt.split(/\s+/).length <= 8);
  if (bw) {
    const tokens = bw.exIt.split(/\s+/);
    const decoys = ['molto', 'sempre', 'oggi', 'bene'].filter(d => !tokens.map(t => t.toLowerCase()).includes(d)).slice(0, 2);
    steps.push({ kind: 'builder', ro: bw.exRo, tokens, decoys, answerText: bw.exIt, word: bw });
  }

  // Smart Typing Challenge
  const tw = shuffle(words).find(w => !w.it.includes('/') && w.it.length <= 20) || words[0];
  steps.push({ kind: 'type', promptMain: tw.ro, answerText: tw.it, word: tw });

  return steps;
}

// --- Build Unit Checkpoint Steps ---
function buildCheckpointSteps(unit, node) {
  const pool = vocab.filter(w => (node.cats || []).includes(w.cat));
  const picked = shuffle(pool.length >= 6 ? pool : vocab).slice(0, 6);
  const steps = [];

  picked.slice(0, 3).forEach((w, idx) => {
    const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
    const rev = idx % 2 === 1;
    steps.push({
      kind: 'choice',
      kicker: rev ? 'Alege varianta în italiană' : 'Alege traducerea corectă',
      promptMain: rev ? w.ro : w.it,
      speak: rev ? null : w.it,
      options: shuffle([w, ...dist]).map(o => ({ text: rev ? o.it : o.ro, ok: o.id === w.id })),
      answerText: rev ? w.it : w.ro, word: w
    });
  });

  picked.slice(3, 5).forEach(w => {
    const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
    steps.push({
      kind: 'listen', promptTitle: 'Ascultă și alege traducerea', speak: w.it,
      options: shuffle([w, ...dist]).map(o => ({ text: o.ro, ok: o.id === w.id })),
      answerText: `${w.it} — ${w.ro}`, word: w
    });
  });

  shuffle(CLOZE_DRILLS_DATA).slice(0, 2).forEach(c => {
    steps.push({
      kind: 'choice', kicker: 'Gramatică', promptMain: c.sentence, subText: c.ro, speak: null,
      options: shuffle(c.options).map(o => ({ text: o, ok: o === c.answer })), answerText: c.answer, tip: c.tip
    });
  });

  steps.push(makeVerbStep(node.level === 'A1' ? ['Presente'] : ['Presente', 'Passato Prossimo', 'Futuro']));

  const sb = SENTENCE_BUILDER_DATA[Math.floor(Math.random() * SENTENCE_BUILDER_DATA.length)];
  steps.push({ kind: 'builder', ro: sb.ro, tokens: sb.it, decoys: sb.decoys || [], answerText: sb.it.join(' ') });

  const tw = picked.find(w => !w.it.includes('/')) || picked[0];
  steps.push({ kind: 'type', promptMain: tw.ro, answerText: tw.it, word: tw });

  return steps;
}

function makeVerbStep(allowedTenses) {
  const v = VERB_DOJO_DATA[Math.floor(Math.random() * VERB_DOJO_DATA.length)];
  const tense = allowedTenses[Math.floor(Math.random() * allowedTenses.length)];
  const pIdx = Math.floor(Math.random() * 6);
  const pron = VERB_DOJO_PRONOUNS[pIdx];
  const ans = v.tenses[tense][pIdx];
  const dist = shuffle(v.tenses[tense].filter(x => x !== ans)).slice(0, 3);
  while (dist.length < 3) {
    const cand = VERB_DOJO_DATA[Math.floor(Math.random() * VERB_DOJO_DATA.length)].tenses[tense][pIdx];
    if (cand !== ans && !dist.includes(cand)) dist.push(cand);
  }
  return {
    kind: 'choice',
    kicker: `Conjugare • ${tense}`,
    promptMain: `${v.inf} (${v.ro})`,
    subText: `${pron} ___`,
    speak: null,
    options: shuffle([ans, ...dist]).map(o => ({ text: `${pron} ${o}`, ok: o === ans })),
    answerText: `${pron} ${ans}`,
    tip: v.note
  };
}

// --- Adaptive Mixed Workout Builder ---
function startMixedWorkout(focus = 'all') {
  ProntoAudio.sfxTap();
  const steps = [];
  const leeches = getLeeches();
  const weakPool = leeches.length >= 3 ? shuffle(leeches) : shuffle(vocab);

  if (focus === 'verbs') {
    const tenses = ['Presente', 'Passato Prossimo', 'Imperfetto', 'Futuro'];
    for (let i = 0; i < 8; i++) steps.push(makeVerbStep(tenses));
  } else if (focus === 'listening') {
    shuffle(vocab).slice(0, 4).forEach(w => {
      const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
      steps.push({
        kind: 'listen', promptTitle: 'Ascultă și alege traducerea', speak: w.it,
        options: shuffle([w, ...dist]).map(o => ({ text: o.ro, ok: o.id === w.id })),
        answerText: `${w.it} — ${w.ro}`, word: w
      });
    });
    shuffle(DICTATION_DATA).slice(0, 4).forEach(d => {
      steps.push({ kind: 'dictation', it: d.it, ro: d.ro, answerText: d.it });
    });
  } else if (focus === 'grammar') {
    shuffle(CLOZE_DRILLS_DATA).slice(0, 4).forEach(c => {
      steps.push({
        kind: 'choice', kicker: 'Prepoziții & Acorduri', promptMain: c.sentence, subText: c.ro, speak: null,
        options: shuffle(c.options).map(o => ({ text: o, ok: o === c.answer })), answerText: c.answer, tip: c.tip
      });
    });
    shuffle(vocab.filter(w => w.cat === 'Falsi Amici')).slice(0, 2).forEach(w => {
      const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
      steps.push({
        kind: 'choice', kicker: 'Falso Amico', promptMain: w.it, speak: w.it,
        options: shuffle([w, ...dist]).map(o => ({ text: o.ro, ok: o.id === w.id })), answerText: w.ro, tip: w.note, word: w
      });
    });
    shuffle(SENTENCE_BUILDER_DATA).slice(0, 2).forEach(sb => {
      steps.push({ kind: 'builder', ro: sb.ro, tokens: sb.it, decoys: sb.decoys || [], answerText: sb.it.join(' ') });
    });
  } else {
    weakPool.slice(0, 2).forEach(w => {
      const dist = shuffle(vocab.filter(x => x.id !== w.id)).slice(0, 3);
      steps.push({
        kind: 'choice', kicker: leeches.length ? 'Cuvânt dificil SRS' : 'Vocabular', promptMain: w.it, speak: w.it,
        options: shuffle([w, ...dist]).map(o => ({ text: o.ro, ok: o.id === w.id })), answerText: w.ro, word: w
      });
    });
    steps.push(makeVerbStep(['Presente', 'Passato Prossimo', 'Imperfetto', 'Futuro']));
    steps.push(makeVerbStep(['Presente', 'Passato Prossimo']));

    shuffle(CLOZE_DRILLS_DATA).slice(0, 2).forEach(c => {
      steps.push({
        kind: 'choice', kicker: 'Gramatică', promptMain: c.sentence, subText: c.ro, speak: null,
        options: shuffle(c.options).map(o => ({ text: o, ok: o === c.answer })), answerText: c.answer, tip: c.tip
      });
    });

    const d = DICTATION_DATA[Math.floor(Math.random() * DICTATION_DATA.length)];
    steps.push({ kind: 'dictation', it: d.it, ro: d.ro, answerText: d.it });

    const sb = SENTENCE_BUILDER_DATA[Math.floor(Math.random() * SENTENCE_BUILDER_DATA.length)];
    steps.push({ kind: 'builder', ro: sb.ro, tokens: sb.it, decoys: sb.decoys || [], answerText: sb.it.join(' ') });

    steps.push({ kind: 'match', pairs: shuffle(vocab).slice(0, 4) });

    const tw = weakPool.find(w => !w.it.includes('/') && w.it.length <= 18) || vocab[0];
    steps.push({ kind: 'type', promptMain: tw.ro, answerText: tw.it, word: tw });
  }

  document.getElementById('reviewOverlay').classList.remove('open');
  const titleMap = { all: 'Antrenament Mixt', verbs: 'Conjugare Verbe', listening: 'Ascultare & Dictare', grammar: 'Gramatică & Falsi Amici' };
  launchLessonSession({ unit: null, node: { id: null, title: titleMap[focus] || 'Antrenament' }, steps });
}

function startGuidedLesson(unit, node) {
  launchLessonSession({ unit, node, steps: buildGuidedLessonSteps(unit, node) });
}

function startCheckpointLesson(unit, node) {
  launchLessonSession({ unit, node, steps: buildCheckpointSteps(unit, node) });
}

function launchLessonSession({ unit, node, steps }) {
  lessonCtx = {
    unit,
    node,
    queue: steps.slice(),
    totalInitial: steps.length,
    completedSteps: 0,
    attempts: 0,
    correctAttempts: 0,
    startTime: Date.now(),
    silentMode: false,
    currentSelection: null,
    builderPlaced: [],
    stepChecked: false
  };
  document.getElementById('lessonShell').classList.add('open');
  renderLessonStep();
}

function confirmExitLesson() {
  if (!lessonCtx || lessonCtx.completedSteps === 0 || confirm('Ieși din sesiunea curentă?')) {
    ProntoAudio.stopSpeech();
    document.getElementById('lessonShell').classList.remove('open');
    lessonCtx = null;
    renderHome();
  }
}

// Convert any audio-required step into a clean text equivalent when user taps "Nu pot asculta acum"
function convertStepToSilent(step) {
  if (step.kind === 'listen') {
    return {
      kind: 'choice',
      kicker: 'Traducere (mod silențios)',
      promptMain: step.speak,
      speak: null,
      options: step.options,
      answerText: step.word ? step.word.ro : step.answerText,
      word: step.word,
      isRetry: step.isRetry
    };
  }
  if (step.kind === 'dictation') {
    const tokens = step.it.split(/\s+/);
    const decoys = ['molto', 'bene'].filter(d => !tokens.map(t => t.toLowerCase()).includes(d)).slice(0, 1);
    return {
      kind: 'builder',
      ro: step.ro,
      tokens,
      decoys,
      answerText: step.it,
      isRetry: step.isRetry
    };
  }
  return step;
}

function enableLessonSilentMode() {
  if (!lessonCtx) return;
  ProntoAudio.stopSpeech();
  ProntoAudio.sfxTap();
  lessonCtx.silentMode = true;
  lessonCtx.queue = lessonCtx.queue.map(convertStepToSilent);
  showToast('Mod silențios activat pentru această sesiune');
  renderLessonStep();
}

function resetLessonFooter(text, disabled = false) {
  const footer = document.getElementById('lessonFooter');
  footer.className = 'lesson-footer';
  const fb = document.getElementById('lessonFbMsg');
  fb.classList.add('hidden');
  fb.innerHTML = '';
  const btn = document.getElementById('lessonActionBtn');
  btn.textContent = text;
  btn.disabled = disabled;
}

function renderLessonStep() {
  if (!lessonCtx) return;

  const pct = lessonCtx.totalInitial
    ? Math.min(100, Math.round((lessonCtx.completedSteps / lessonCtx.totalInitial) * 100))
    : 0;
  document.getElementById('lessonBarFill').style.width = `${pct}%`;
  document.getElementById('lessonStepNum').textContent = `${Math.min(lessonCtx.completedSteps + 1, lessonCtx.totalInitial)}/${lessonCtx.totalInitial}`;

  if (lessonCtx.queue.length === 0) {
    renderLessonComplete();
    return;
  }

  let step = lessonCtx.queue[0];
  if (lessonCtx.silentMode && (step.kind === 'listen' || step.kind === 'dictation')) {
    step = convertStepToSilent(step);
    lessonCtx.queue[0] = step;
  }

  lessonCtx.currentSelection = null;
  lessonCtx.builderPlaced = [];
  lessonCtx.stepChecked = false;

  const stage = document.getElementById('lessonStage');
  stage.innerHTML = '<div class="step-enter" id="stepEnterWrap"></div>';
  const wrap = document.getElementById('stepEnterWrap');

  const retryTag = step.isRetry ? '<div class="step-kicker retry">Să reluăm greșeala</div>' : '';

  if (step.kind === 'tip') {
    wrap.innerHTML = `
      <div class="intro-panel">
        <div class="step-kicker accent">Notă rapidă de curs</div>
        <div style="font-size:21px;font-weight:700;margin:8px 0 12px;">${escapeHtml(step.title)}</div>
        <p style="font-size:15px;color:var(--text-secondary);margin:0;line-height:1.6;">${escapeHtml(step.body)}</p>
      </div>
    `;
    resetLessonFooter('Am înțeles', false);
    document.getElementById('lessonActionBtn').onclick = () => {
      ProntoAudio.sfxTap();
      lessonCtx.queue.shift();
      lessonCtx.completedSteps++;
      renderLessonStep();
    };
    return;
  }

  if (step.kind === 'intro') {
    const w = step.word;
    wrap.innerHTML = `
      <div class="intro-panel">
        <button class="icon-circle ${isBookmarked(w.id) ? 'bookmarked' : ''}" id="iBookmark" style="position:absolute;top:16px;right:16px;width:36px;height:36px;" aria-label="Salvează">
          <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </button>
        <div class="step-kicker accent">Cuvânt nou</div>
        <div class="intro-it">${escapeHtml(w.it)}</div>
        ${w.pron ? `<div class="intro-pron">/${escapeHtml(w.pron)}/</div>` : ''}
        <div class="intro-ro">${escapeHtml(w.ro)}</div>
        <div style="display:flex;justify-content:center;gap:10px;margin-bottom:18px;">
          <button class="btn-secondary" style="width:auto;padding:9px 18px;" id="iPlay">
            <span class="sp-icon">Ascultă</span>
            <span class="eq-bars"><i></i><i></i><i></i></span>
          </button>
          <button class="btn-secondary" style="width:auto;padding:9px 14px;" id="iSlow">
            <span class="sp-icon">0.6×</span>
            <span class="eq-bars"><i></i><i></i><i></i></span>
          </button>
        </div>
        ${w.note ? `<div class="intro-note">${escapeHtml(w.note)}</div>` : ''}
        ${w.exIt ? `<div class="intro-ex"><div style="font-weight:600;margin-bottom:2px;">${escapeHtml(w.exIt)}</div><div style="font-size:13px;color:var(--text-secondary);">${escapeHtml(w.exRo || '')}</div></div>` : ''}
      </div>
    `;
    document.getElementById('iBookmark').onclick = (e) => {
      const saved = toggleBookmark(w.id);
      e.currentTarget.classList.toggle('bookmarked', saved);
    };
    const playBtn = document.getElementById('iPlay');
    playBtn.onclick = () => ProntoAudio.speakIt(w.it, null, playBtn);
    document.getElementById('iSlow').onclick = (e) => ProntoAudio.speakIt(w.it, 0.65, e.currentTarget);
    if (settings.autoSpeak === 'on' && !lessonCtx.silentMode) ProntoAudio.speakIt(w.it, null, playBtn);

    resetLessonFooter('Continuă', false);
    document.getElementById('lessonActionBtn').onclick = () => {
      ProntoAudio.sfxTap();
      lessonCtx.queue.shift();
      lessonCtx.completedSteps++;
      renderLessonStep();
    };
    return;
  }

  if (step.kind === 'choice') {
    wrap.innerHTML = `
      ${retryTag}
      <div class="step-kicker">${escapeHtml(step.kicker || 'Alege varianta corectă')}</div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:${step.subText ? '6px' : '22px'};">
        ${step.speak && !lessonCtx.silentMode ? '<button class="icon-circle" id="chSpeak" aria-label="Ascultă"><svg class="sp-icon" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span class="eq-bars"><i></i><i></i><i></i></span></button>' : ''}
        <h2 class="step-heading" style="margin:0;">${escapeHtml(step.promptMain)}</h2>
      </div>
      ${step.subText ? `<p style="margin:0 0 20px;font-size:14px;color:var(--text-secondary);">${escapeHtml(step.subText)}</p>` : ''}
      <div class="choice-stack" id="lChoices"></div>
    `;
    if (step.speak && !lessonCtx.silentMode) {
      const spBtn = document.getElementById('chSpeak');
      spBtn.onclick = () => ProntoAudio.speakIt(step.speak, null, spBtn);
      if (settings.autoSpeak === 'on') ProntoAudio.speakIt(step.speak, null, spBtn);
    }

    const stack = document.getElementById('lChoices');
    step.options.forEach((opt, idx) => {
      const b = document.createElement('button');
      b.className = 'choice-btn';
      b.textContent = opt.text;
      b.onclick = () => {
        if (lessonCtx.stepChecked) return;
        ProntoAudio.sfxTap();
        stack.querySelectorAll('.choice-btn').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected');
        lessonCtx.currentSelection = idx;
        document.getElementById('lessonActionBtn').disabled = false;
      };
      stack.appendChild(b);
    });

    resetLessonFooter('Verifică', true);
    document.getElementById('lessonActionBtn').onclick = () => evaluateStep(step);
    return;
  }

  if (step.kind === 'listen') {
    wrap.innerHTML = `
      ${retryTag}
      <div class="step-kicker">Ascultare</div>
      <h2 class="step-heading">${escapeHtml(step.promptTitle)}</h2>
      <div class="listen-bar">
        <button class="listen-main-btn" id="lPlay" aria-label="Ascultă">
          <svg class="sp-icon" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
        <button class="listen-slow-btn" id="lSlow">Lent 0.6×</button>
      </div>
      <div class="choice-stack" id="lChoices"></div>
      <button class="cant-listen-btn" onclick="enableLessonSilentMode()">Nu pot asculta acum</button>
    `;
    const playBtn = document.getElementById('lPlay');
    playBtn.onclick = () => ProntoAudio.speakIt(step.speak, null, playBtn);
    document.getElementById('lSlow').onclick = (e) => ProntoAudio.speakIt(step.speak, 0.65, e.currentTarget);
    ProntoAudio.speakIt(step.speak, null, playBtn);

    const stack = document.getElementById('lChoices');
    step.options.forEach((opt, idx) => {
      const b = document.createElement('button');
      b.className = 'choice-btn'; b.textContent = opt.text;
      b.onclick = () => {
        if (lessonCtx.stepChecked) return;
        ProntoAudio.sfxTap();
        stack.querySelectorAll('.choice-btn').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected');
        lessonCtx.currentSelection = idx;
        document.getElementById('lessonActionBtn').disabled = false;
      };
      stack.appendChild(b);
    });

    resetLessonFooter('Verifică', true);
    document.getElementById('lessonActionBtn').onclick = () => evaluateStep(step);
    return;
  }

  if (step.kind === 'dictation') {
    const words = step.it.split(/\s+/);
    const tiles = shuffle(words).map((t, i) => ({ id: i, text: t }));
    wrap.innerHTML = `
      ${retryTag}
      <div class="step-kicker">Dictare audio</div>
      <h2 class="step-heading">Reconstruiește fraza auzită</h2>
      <div class="listen-bar" style="margin:10px 0 20px;">
        <button class="listen-main-btn" id="dPlay" aria-label="Ascultă">
          <svg class="sp-icon" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span class="eq-bars"><i></i><i></i><i></i></span>
        </button>
        <button class="listen-slow-btn" id="dSlow">Lent 0.6×</button>
      </div>
      <div class="builder-zone" id="lBuildZ"></div>
      <div class="word-bank" id="lBuildB"></div>
      <button class="cant-listen-btn" onclick="enableLessonSilentMode()">Nu pot asculta acum</button>
    `;
    const playBtn = document.getElementById('dPlay');
    playBtn.onclick = () => ProntoAudio.speakIt(step.it, null, playBtn);
    document.getElementById('dSlow').onclick = (e) => ProntoAudio.speakIt(step.it, 0.65, e.currentTarget);
    ProntoAudio.speakIt(step.it, null, playBtn);
    wireBuilderTiles(tiles, step);
    return;
  }

  if (step.kind === 'builder') {
    const tiles = shuffle([...step.tokens, ...(step.decoys || [])]).map((t, i) => ({ id: i, text: t }));
    wrap.innerHTML = `
      ${retryTag}
      <div class="step-kicker">Construiește propoziția</div>
      <h2 class="step-heading" style="font-size:20px;">${escapeHtml(step.ro)}</h2>
      <div class="builder-zone" id="lBuildZ"></div>
      <div class="word-bank" id="lBuildB"></div>
    `;
    wireBuilderTiles(tiles, step);
    return;
  }

  if (step.kind === 'type') {
    wrap.innerHTML = `
      ${retryTag}
      <div class="step-kicker">Scrie în italiană</div>
      <h2 class="step-heading">${escapeHtml(step.promptMain)}</h2>
      <input id="lTypeInp" class="type-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Scrie traducerea...">
      ${accentBarHtml('lTypeInp')}
    `;
    const inp = document.getElementById('lTypeInp');
    resetLessonFooter('Verifică', true);
    inp.oninput = () => {
      if (!lessonCtx.stepChecked) document.getElementById('lessonActionBtn').disabled = inp.value.trim().length === 0;
    };
    inp.onkeydown = (e) => {
      if (e.key === 'Enter' && inp.value.trim()) {
        if (!lessonCtx.stepChecked) evaluateStep(step);
        else document.getElementById('lessonActionBtn').click();
      }
    };
    document.getElementById('lessonActionBtn').onclick = () => evaluateStep(step);
    return;
  }

  if (step.kind === 'match') {
    let selIt = null, selRo = null, doneCnt = 0;
    wrap.innerHTML = `
      <div class="step-kicker">Potrivire rapidă</div>
      <h2 class="step-heading" style="font-size:20px;">Atinge perechile italiană ↔ română</h2>
      <div class="match-grid"><div class="match-col" id="lmIt"></div><div class="match-col" id="lmRo"></div></div>
    `;
    resetLessonFooter('Potrivește toate perechile', true);

    const pick = (side, btn) => {
      if (btn.classList.contains('matched')) return;
      ProntoAudio.sfxTap();
      if (side === 'it') { if (selIt) selIt.classList.remove('selected'); selIt = btn; btn.classList.add('selected'); }
      else { if (selRo) selRo.classList.remove('selected'); selRo = btn; btn.classList.add('selected'); }
      if (selIt && selRo) {
        const a = selIt, b = selRo; selIt = null; selRo = null;
        if (a.dataset.id === b.dataset.id) {
          a.classList.remove('selected'); b.classList.remove('selected');
          a.classList.add('matched'); b.classList.add('matched');
          ProntoAudio.sfxMatch(); doneCnt++;
          if (doneCnt === step.pairs.length) {
            lessonCtx.attempts++; lessonCtx.correctAttempts++;
            showStepFeedback('ok', 'Toate perechile au fost potrivite.');
          }
        } else {
          a.classList.remove('selected'); b.classList.remove('selected');
          a.classList.add('shake'); b.classList.add('shake');
          ProntoAudio.sfxWrong();
          setTimeout(() => { a.classList.remove('shake'); b.classList.remove('shake'); }, 280);
        }
      }
    };
    shuffle(step.pairs).forEach(p => { const b = document.createElement('button'); b.className = 'match-tile'; b.textContent = p.it; b.dataset.id = p.id; b.onclick = () => pick('it', b); document.getElementById('lmIt').appendChild(b); });
    shuffle(step.pairs).forEach(p => { const b = document.createElement('button'); b.className = 'match-tile'; b.textContent = p.ro; b.dataset.id = p.id; b.onclick = () => pick('ro', b); document.getElementById('lmRo').appendChild(b); });
  }
}

function wireBuilderTiles(tiles, step) {
  const draw = () => {
    const z = document.getElementById('lBuildZ');
    const b = document.getElementById('lBuildB');
    z.innerHTML = lessonCtx.builderPlaced.length ? '' : '<span style="color:var(--text-muted);font-size:13px;">Selectează cuvintele în ordine...</span>';
    b.innerHTML = '';
    lessonCtx.builderPlaced.forEach((t, idx) => {
      const el = document.createElement('button');
      el.className = 'word-chip placed'; el.textContent = t.text;
      el.onclick = () => { if (!lessonCtx.stepChecked) { ProntoAudio.sfxTap(); lessonCtx.builderPlaced.splice(idx, 1); draw(); } };
      z.appendChild(el);
    });
    const used = new Set(lessonCtx.builderPlaced.map(x => x.id));
    tiles.forEach(t => {
      const el = document.createElement('button');
      el.className = 'word-chip' + (used.has(t.id) ? ' used' : ''); el.textContent = t.text;
      el.onclick = () => { if (!lessonCtx.stepChecked && !used.has(t.id)) { ProntoAudio.sfxTap(); lessonCtx.builderPlaced.push(t); draw(); } };
      b.appendChild(el);
    });
    document.getElementById('lessonActionBtn').disabled = lessonCtx.builderPlaced.length === 0;
  };
  resetLessonFooter('Verifică', true);
  draw();
  document.getElementById('lessonActionBtn').onclick = () => evaluateStep(step);
}

function evaluateStep(step) {
  if (lessonCtx.stepChecked) return;
  lessonCtx.stepChecked = true;
  lessonCtx.attempts++;

  let status = 'err'; // 'ok' | 'warn' | 'err'
  let detailHtml = step.tip ? escapeHtml(step.tip) : '';

  if (step.kind === 'choice' || step.kind === 'listen') {
    const idx = lessonCtx.currentSelection;
    const isOk = !!(step.options[idx] && step.options[idx].ok);
    status = isOk ? 'ok' : 'err';
    document.querySelectorAll('#lChoices .choice-btn').forEach((b, i) => {
      if (step.options[i].ok) b.classList.add('correct');
      else if (i === idx && !isOk) b.classList.add('wrong');
    });
    if (step.word && isOk && !lessonCtx.silentMode) ProntoAudio.speakIt(step.word.it);
  } else if (step.kind === 'builder' || step.kind === 'dictation') {
    const u = lessonCtx.builderPlaced.map(x => x.text).join(' ');
    const isOk = stripAccents(u) === stripAccents(step.answerText);
    status = isOk ? 'ok' : 'err';
    if (isOk) {
      if (!lessonCtx.silentMode) ProntoAudio.speakIt(step.answerText);
      if (step.ro) detailHtml = escapeHtml(step.ro);
    }
  } else if (step.kind === 'type') {
    const inp = document.getElementById('lTypeInp');
    inp.disabled = true;
    const val = inp.value.trim();
    const valid = step.answerText.split('/').map(s => s.trim());

    const exact = valid.some(a => normalizeStr(a) === normalizeStr(val));
    const loose = valid.some(a => stripAccents(a) === stripAccents(val));
    const typoMatch = valid.find(a => a.length >= 4 && levenshtein(stripAccents(a), stripAccents(val)) === 1);

    if (exact) {
      status = 'ok';
      if (!lessonCtx.silentMode) ProntoAudio.speakIt(step.answerText);
    } else if (loose) {
      status = 'warn';
      detailHtml = `Atenție la accente: <strong>${escapeHtml(step.answerText)}</strong>`;
      if (!lessonCtx.silentMode) ProntoAudio.speakIt(step.answerText);
    } else if (typoMatch) {
      status = 'warn';
      detailHtml = `Mică greșeală de tastare: <strong>${buildTypoDiffHtml(typoMatch, val)}</strong>`;
      if (!lessonCtx.silentMode) ProntoAudio.speakIt(typoMatch);
    } else {
      status = 'err';
    }
  }

  const passed = status === 'ok' || status === 'warn';
  if (step.word) {
    const next = computeNextSrs(getCardSrs(step.word.id), passed ? 2 : 0);
    srs[step.word.id] = { reps: next.reps, interval: next.interval, ease: next.ease, nextReview: next.nextReview, lapses: next.lapses };
  }

  if (passed) {
    lessonCtx.correctAttempts++;
    ProntoAudio.sfxCorrect();
    showStepFeedback(status, detailHtml || 'Bravissimo!');
  } else {
    ProntoAudio.sfxWrong();
    lessonCtx.queue.push(Object.assign({}, step, { isRetry: true }));
    showStepFeedback('err', `Răspuns corect: <strong>${escapeHtml(step.answerText)}</strong>${detailHtml ? `<br>${detailHtml}` : ''}`);
  }
}

function showStepFeedback(status, htmlMsg) {
  const footer = document.getElementById('lessonFooter');
  footer.className = 'lesson-footer fb-' + status;
  const fb = document.getElementById('lessonFbMsg');
  fb.classList.remove('hidden');

  const color = status === 'ok' ? 'var(--accent-bright)' : (status === 'warn' ? 'var(--warn)' : 'var(--danger)');
  const title = status === 'ok' ? 'Corect' : (status === 'warn' ? 'Acceptat — verifică litera' : 'Mai încercăm o dată la final');
  fb.innerHTML = `<div class="lesson-fb-title" style="color:${color};">${title}</div><div>${htmlMsg}</div>`;

  const btn = document.getElementById('lessonActionBtn');
  btn.textContent = 'Continuă';
  btn.disabled = false;
  btn.onclick = () => {
    const done = lessonCtx.queue.shift();
    if ((status === 'ok' || status === 'warn') && !done.isRetry) lessonCtx.completedSteps++;
    renderLessonStep();
  };
}

function renderLessonComplete() {
  document.getElementById('lessonBarFill').style.width = '100%';
  ProntoAudio.sfxVictory();
  ProntoFX.celebrate(85);

  const sec = Math.max(45, Math.round((Date.now() - lessonCtx.startTime) / 1000));
  const minDisp = sec >= 60 ? `${Math.floor(sec / 60)}m ${sec % 60}s` : `${sec}s`;
  const acc = lessonCtx.attempts ? Math.round((lessonCtx.correctAttempts / lessonCtx.attempts) * 100) : 100;

  if (lessonCtx.node && lessonCtx.node.id) {
    markNodeCompleted(lessonCtx.node.id, sec);
  } else {
    recordStudyTime(sec, lessonCtx.attempts || 1);
  }

  const stage = document.getElementById('lessonStage');
  stage.innerHTML = `
    <div class="step-enter" style="margin:auto 0;text-align:center;">
      <div style="width:66px;height:66px;border-radius:50%;background:var(--accent-soft);color:var(--accent-bright);display:inline-flex;align-items:center;justify-content:center;margin:0 auto 16px;box-shadow:0 0 30px var(--accent-glow);">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h2 style="font-size:26px;font-weight:700;letter-spacing:-0.5px;margin:0 0 6px;">Bravissimo!</h2>
      <p style="font-size:14px;color:var(--text-secondary);margin:0 0 26px;">${escapeHtml(lessonCtx.node.title)}</p>
      <div class="stat-grid num" style="text-align:center;">
        <div class="stat-tile"><div class="stat-label">Acuratețe</div><div class="stat-val" style="color:var(--accent-bright);">${acc}%</div></div>
        <div class="stat-tile"><div class="stat-label">Durată</div><div class="stat-val">${minDisp}</div></div>
      </div>
    </div>
  `;

  resetLessonFooter('Înapoi acasă', false);
  document.getElementById('lessonActionBtn').onclick = () => {
    document.getElementById('lessonShell').classList.remove('open');
    lessonCtx = null;
    renderHome();
    if (document.getElementById('view-progress').classList.contains('active')) renderProgress();
  };
}
