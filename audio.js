/* =========================================================
   PRONTO v6 — iOS Safari-Safe Speech & Warm Musical SFX
   Fixes iOS cancel()->speak() silent bug, unlocks AudioContext
   on first touch, prevents WebKit utterance GC, drives wave UI
   ========================================================= */

const ProntoAudio = (() => {
  let ctx = null;
  let audioUnlocked = false;
  let sfxEnabled = true;
  let preferredVoiceURI = '';
  let defaultRate = 0.95;

  let allVoices = [];
  let cachedItVoice = null;
  let cachedRoVoice = null;

  // Keep strong reference to active utterance (fixes WebKit GC bug!)
  let activeUtterance = null;
  let activeSpeakerEl = null;
  let speakSeq = 0;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Unlock iOS Web Audio + Speech engine on the very first user tap
  function unlockOnGesture() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      const c = ensureCtx();
      if (c) {
        const buf = c.createBuffer(1, 1, 22050);
        const src = c.createBufferSource();
        src.buffer = buf;
        src.connect(c.destination);
        src.start(0);
      }
    } catch (e) {}
    refreshVoices();
  }

  ['touchstart', 'pointerdown', 'click'].forEach(ev => {
    window.addEventListener(ev, unlockOnGesture, { passive: true, capture: true });
  });

  function setSfxEnabled(flag) { sfxEnabled = !!flag; }
  function setDefaultRate(rate) { defaultRate = Number(rate) || 0.95; }
  function setPreferredVoice(uri) {
    preferredVoiceURI = uri || '';
    pickBestVoices();
  }

  // --- Rich Warm Musical SFX (Marimba / Glass Bell Harmonics) ---
  function chime(freq, dur, vol = 0.18, delay = 0, type = 'sine', overtoneRatio = 2.0) {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const now = c.currentTime + delay;

      // Fundamental
      const osc1 = c.createOscillator();
      const g1 = c.createGain();
      osc1.type = type;
      osc1.frequency.setValueAtTime(freq, now);
      g1.gain.setValueAtTime(0.0001, now);
      g1.gain.linearRampToValueAtTime(vol, now + 0.008);
      g1.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc1.connect(g1);
      g1.connect(c.destination);
      osc1.start(now);
      osc1.stop(now + dur + 0.03);

      // Soft warm harmonic overtone
      if (overtoneRatio > 0) {
        const osc2 = c.createOscillator();
        const g2 = c.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * overtoneRatio, now);
        g2.gain.setValueAtTime(0.0001, now);
        g2.gain.linearRampToValueAtTime(vol * 0.25, now + 0.006);
        g2.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.65);
        osc2.connect(g2);
        g2.connect(c.destination);
        osc2.start(now);
        osc2.stop(now + dur + 0.02);
      }
    } catch (e) {}
  }

  function sfxTap() {
    chime(560, 0.045, 0.09, 0, 'sine', 0);
  }

  function sfxFlip() {
    chime(360, 0.075, 0.11, 0, 'triangle', 1.5);
    chime(520, 0.08, 0.09, 0.035, 'sine', 0);
  }

  function sfxBookmark() {
    chime(880, 0.11, 0.12, 0, 'sine', 2.0);
    chime(1174.66, 0.16, 0.12, 0.055, 'sine', 2.0);
  }

  function sfxMatch() {
    chime(659.25, 0.12, 0.15, 0, 'sine', 2.0);
    chime(987.77, 0.18, 0.16, 0.06, 'sine', 2.0);
  }

  function sfxCorrect() {
    // Warm rising C5 -> E5 -> G5 triad
    chime(523.25, 0.14, 0.17, 0, 'sine', 2.0);
    chime(659.25, 0.16, 0.18, 0.06, 'sine', 2.0);
    chime(783.99, 0.26, 0.19, 0.12, 'sine', 2.0);
  }

  function sfxWrong() {
    // Gentle muted double low-thud (non-harsh)
    chime(235, 0.13, 0.16, 0, 'triangle', 0);
    chime(185, 0.20, 0.16, 0.09, 'triangle', 0);
  }

  function sfxIgnite() {
    // Warm rising fire ignition shimmer (D5 -> F#5 -> A5 -> D6)
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((f, i) => {
      chime(f, i === 3 ? 0.50 : 0.18, i === 3 ? 0.22 : 0.16, i * 0.07, 'sine', 2.0);
    });
  }

  function sfxFreeze() {
    chime(1046.5, 0.16, 0.12, 0, 'sine', 2.5);
    chime(1318.5, 0.24, 0.13, 0.08, 'sine', 2.5);
    chime(1568.0, 0.32, 0.14, 0.16, 'sine', 2.0);
  }

  function sfxVictory() {
    // Celebratory 5-note rising fanfare
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((f, i) => {
      chime(f, i === 4 ? 0.55 : 0.20, i === 4 ? 0.22 : 0.17, i * 0.085, 'sine', 2.0);
    });
  }

  // --- Speech Synthesis (iOS Safari Safe) ---
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return [];
    allVoices = window.speechSynthesis.getVoices() || [];
    pickBestVoices();
    return allVoices;
  }

  function pickBestVoices() {
    const itVoices = allVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith('it'));
    if (itVoices.length > 0) {
      if (preferredVoiceURI) {
        const match = itVoices.find(v => v.voiceURI === preferredVoiceURI || v.name === preferredVoiceURI);
        if (match) { cachedItVoice = match; }
      }
      if (!cachedItVoice || (preferredVoiceURI && cachedItVoice.voiceURI !== preferredVoiceURI)) {
        cachedItVoice =
          itVoices.find(v => /alice|luca|federica|paola|emma/i.test(v.name) && /enhanced|premium|migliorata/i.test(v.name)) ||
          itVoices.find(v => /alice|luca|federica|paola/i.test(v.name)) ||
          itVoices.find(v => v.localService) ||
          itVoices[0];
      }
    }
    const roVoices = allVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith('ro'));
    if (roVoices.length > 0) {
      cachedRoVoice = roVoices.find(v => v.localService) || roVoices[0];
    }
  }

  function initVoices(onLoaded) {
    if (!('speechSynthesis' in window)) return;
    const handle = () => {
      refreshVoices();
      if (typeof onLoaded === 'function') onLoaded(getItalianVoices());
    };
    handle();
    window.speechSynthesis.onvoiceschanged = handle;
    // Fallback retry for iOS Safari which loads voices lazily
    setTimeout(handle, 400);
    setTimeout(handle, 1200);
  }

  function getItalianVoices() {
    if (allVoices.length === 0) refreshVoices();
    return allVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith('it'));
  }

  function clearSpeakerVisual() {
    if (activeSpeakerEl) {
      activeSpeakerEl.classList.remove('is-speaking');
      activeSpeakerEl = null;
    }
  }

  function stopSpeech() {
    speakSeq++;
    clearSpeakerVisual();
    activeUtterance = null;
    if ('speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
    }
  }

  function speak(text, lang = 'it-IT', rate = null, triggerEl = null) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window) || !text) { resolve(false); return; }

      const cleaned = String(text)
        .replace(/\s*\/\s*/g, ', ')
        .replace(/\(.*?\)/g, '')
        .replace(/___/g, '...')
        .trim();
      if (!cleaned) { resolve(false); return; }

      const mySeq = ++speakSeq;
      clearSpeakerVisual();
      if (triggerEl && triggerEl.classList) {
        activeSpeakerEl = triggerEl;
        activeSpeakerEl.classList.add('is-speaking');
      }

      if (allVoices.length === 0) refreshVoices();

      const synth = window.speechSynthesis;
      // CRITICAL iOS FIX: Only cancel if actually speaking/pending!
      // Calling cancel() unconditionally right before speak() silences iOS Safari.
      const wasBusy = synth.speaking || synth.pending;
      if (wasBusy) {
        try { synth.cancel(); } catch (e) {}
      }

      const doSpeak = () => {
        if (mySeq !== speakSeq) { resolve(false); return; }
        try {
          const u = new SpeechSynthesisUtterance(cleaned);
          u.lang = lang;
          u.rate = rate !== null ? rate : defaultRate;
          u.pitch = 1.0;
          u.volume = 1.0;

          if (lang.startsWith('it') && cachedItVoice) u.voice = cachedItVoice;
          else if (lang.startsWith('ro') && cachedRoVoice) u.voice = cachedRoVoice;

          activeUtterance = u;

          let settled = false;
          const finish = (ok) => {
            if (settled) return;
            settled = true;
            if (mySeq === speakSeq) {
              clearSpeakerVisual();
              activeUtterance = null;
            }
            resolve(ok);
          };

          u.onend = () => finish(true);
          u.onerror = () => finish(false);
          // Safety watchdog in case iOS drops onend
          setTimeout(() => finish(true), Math.max(2800, cleaned.length * 145));

          synth.speak(u);
          // Secondary iOS quirk: resume if paused
          if (synth.paused) synth.resume();
        } catch (e) {
          clearSpeakerVisual();
          resolve(false);
        }
      };

      // If we didn't cancel, invoke synchronously inside user gesture so iOS allows it!
      if (wasBusy) setTimeout(doSpeak, 45);
      else doSpeak();
    });
  }

  return {
    initVoices,
    getItalianVoices,
    getCurrentItalianVoiceName: () => cachedItVoice ? cachedItVoice.name : 'Sistem iOS (it-IT)',
    setSfxEnabled,
    setDefaultRate,
    setPreferredVoice,
    sfxTap,
    sfxFlip,
    sfxBookmark,
    sfxMatch,
    sfxCorrect,
    sfxWrong,
    sfxIgnite,
    sfxFreeze,
    sfxVictory,
    speakIt: (text, rate = null, el = null) => speak(text, 'it-IT', rate, el),
    speakRo: (text, rate = 1.0, el = null) => speak(text, 'ro-RO', rate, el),
    stopSpeech
  };
})();
