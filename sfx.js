/* =========================================================
   PRONTO! v5 — Subtle Tactile Web Audio Synth + Speech Engine
   ========================================================= */

const ProntoAudio = (() => {
  let ctx = null;
  let sfxEnabled = true;
  let cachedItVoice = null;
  let cachedRoVoice = null;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function setSfxEnabled(flag) { sfxEnabled = !!flag; }

  function playTone(freq, duration, type = 'sine', vol = 0.05, delay = 0) {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  }

  function sfxTap()     { playTone(480, 0.032, 'sine', 0.024); }
  function sfxFlip()    { playTone(400, 0.045, 'triangle', 0.032); playTone(520, 0.045, 'triangle', 0.025, 0.028); }
  function sfxCorrect() { playTone(587.33, 0.09, 'sine', 0.055, 0); playTone(880.0, 0.14, 'sine', 0.06, 0.07); }
  function sfxWrong()   { playTone(220, 0.11, 'triangle', 0.05, 0); playTone(175, 0.15, 'triangle', 0.045, 0.08); }
  function sfxVictory() { [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, 0.16, 'sine', 0.055, i * 0.08)); }

  function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const load = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      const itVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('it'));
      if (itVoices.length > 0) {
        cachedItVoice =
          itVoices.find(v => /alice|luca|federica|paola|emma/i.test(v.name) && /enhanced|premium|migliorata/i.test(v.name)) ||
          itVoices.find(v => /alice|luca|federica|paola/i.test(v.name)) ||
          itVoices.find(v => v.localService) ||
          itVoices[0];
      }
      const roVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('ro'));
      if (roVoices.length > 0) {
        cachedRoVoice = roVoices.find(v => v.localService) || roVoices[0];
      }
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }

  function speak(text, lang = 'it-IT', rate = 1.0) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window) || !text) { resolve(); return; }
      try {
        window.speechSynthesis.cancel();
        const cleaned = String(text).replace(/\s*\/\s*/g, ', ').replace(/\(.*?\)/g, '').trim();
        if (!cleaned) { resolve(); return; }
        const u = new SpeechSynthesisUtterance(cleaned);
        u.lang = lang;
        u.rate = rate;
        if (lang.startsWith('it') && cachedItVoice) u.voice = cachedItVoice;
        if (lang.startsWith('ro') && cachedRoVoice) u.voice = cachedRoVoice;

        let settled = false;
        const done = () => { if (!settled) { settled = true; resolve(); } };
        u.onend = done;
        u.onerror = done;
        setTimeout(done, Math.max(2500, cleaned.length * 130));
        window.speechSynthesis.speak(u);
      } catch (e) { resolve(); }
    });
  }

  return {
    initVoices, setSfxEnabled,
    sfxTap, sfxFlip, sfxCorrect, sfxWrong, sfxVictory,
    speakIt: (t, r = 1.0) => speak(t, 'it-IT', r),
    speakRo: (t, r = 1.0) => speak(t, 'ro-RO', r),
    stopSpeech
  };
})();
