/* =========================================================
   PRONTO v7 — Shadowing Voice Recorder & Live Mic Meter
   100% private local recording (iOS Safari MP4 / WebM fallback)
   ========================================================= */

const ProntoRecorder = (() => {
  let mediaRecorder = null;
  let stream = null;
  let chunks = [];
  let audioCtx = null;
  let analyser = null;
  let meterRaf = null;
  let lastUrl = null;
  let playbackAudio = null;
  let isRecording = false;

  function isSupported() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
  }

  function pickMimeType() {
    const candidates = ['audio/mp4', 'audio/aac', 'audio/webm;codecs=opus', 'audio/webm'];
    for (const m of candidates) {
      try {
        if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m;
      } catch (e) {}
    }
    return '';
  }

  async function start(onLevel) {
    if (!isSupported()) {
      throw new Error('Înregistrarea audio nu este suportată în acest browser.');
    }
    stopPlayback();
    if (isRecording) return;

    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = [];
    const mime = pickMimeType();
    mediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    // Live audio level meter
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && typeof onLevel === 'function') {
        audioCtx = new AC();
        const src = audioCtx.createMediaStreamSource(stream);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        const dataArr = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          if (!isRecording || !analyser) return;
          analyser.getByteTimeDomainData(dataArr);
          let sum = 0;
          for (let i = 0; i < dataArr.length; i++) {
            const v = (dataArr[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / dataArr.length);
          onLevel(Math.min(1, rms * 4.5));
          meterRaf = requestAnimationFrame(tick);
        };
        tick();
      }
    } catch (e) {}

    isRecording = true;
    mediaRecorder.start();
  }

  function stop() {
    return new Promise((resolve) => {
      if (!isRecording || !mediaRecorder) { resolve(lastUrl); return; }
      isRecording = false;
      if (meterRaf) { cancelAnimationFrame(meterRaf); meterRaf = null; }
      if (audioCtx) { try { audioCtx.close(); } catch (e) {} audioCtx = null; analyser = null; }

      mediaRecorder.onstop = () => {
        if (lastUrl) { try { URL.revokeObjectURL(lastUrl); } catch (e) {} }
        const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/mp4' });
        lastUrl = URL.createObjectURL(blob);
        cleanupStream();
        resolve(lastUrl);
      };

      try { mediaRecorder.stop(); } catch (e) { cleanupStream(); resolve(null); }
    });
  }

  function cleanupStream() {
    if (stream) {
      stream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} });
      stream = null;
    }
  }

  function playRecording(onEnd) {
    if (!lastUrl) return false;
    stopPlayback();
    playbackAudio = new Audio(lastUrl);
    playbackAudio.onended = () => { if (typeof onEnd === 'function') onEnd(); };
    playbackAudio.onerror = () => { if (typeof onEnd === 'function') onEnd(); };
    playbackAudio.play().catch(() => { if (typeof onEnd === 'function') onEnd(); });
    return true;
  }

  function stopPlayback() {
    if (playbackAudio) {
      try { playbackAudio.pause(); playbackAudio.currentTime = 0; } catch (e) {}
      playbackAudio = null;
    }
  }

  function clearRecording() {
    stopPlayback();
    if (lastUrl) { try { URL.revokeObjectURL(lastUrl); } catch (e) {} lastUrl = null; }
  }

  return {
    isSupported,
    isRecording: () => isRecording,
    hasRecording: () => !!lastUrl,
    start,
    stop,
    playRecording,
    stopPlayback,
    clearRecording
  };
})();
