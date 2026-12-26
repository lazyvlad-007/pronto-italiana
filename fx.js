/* =========================================================
   PRONTO STUDIO v7.2 — 60fps Canvas Confetti, Fire Embers & Ripples
   ========================================================= */

const ProntoFX = (() => {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;

  const CONFETTI_COLORS = ['#10b981', '#34d399', '#38bdf8', '#facc15', '#f8fafc', '#f43f5e'];
  const EMBER_COLORS = ['#f97316', '#fb923c', '#facc15', '#fef08a', '#ef4444', '#fbbf24'];
  const BLUE_EMBER_COLORS = ['#38bdf8', '#7dd3fc', '#60a5fa', '#e0f2fe', '#22d3ee'];

  function ensureCanvas() {
    if (!canvas) {
      canvas = document.getElementById('fxCanvas');
      if (canvas) ctx = canvas.getContext('2d');
    }
    if (canvas) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function celebrate(count = 68) {
    ensureCanvas();
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 0.85) + Math.PI * 1.08;
      const speed = 5 + Math.random() * 10;
      particles.push({
        kind: 'confetti',
        x: w * (0.2 + Math.random() * 0.6),
        y: h * 0.55 + (Math.random() * 50 - 25),
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
        vy: Math.sin(angle) * speed - 3 - Math.random() * 4,
        size: 5 + Math.random() * 6,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        tilt: Math.random() * Math.PI,
        vTilt: 0.08 + Math.random() * 0.14,
        life: 1.0,
        decay: 0.0085 + Math.random() * 0.008
      });
    }
    if (!rafId) loop();
  }

  function embers(count = 44, ox = null, oy = null, cool = false) {
    ensureCanvas();
    if (!ctx) return;
    const x0 = ox !== null ? ox : window.innerWidth * 0.5;
    const y0 = oy !== null ? oy : window.innerHeight * 0.46;
    const palette = cool ? BLUE_EMBER_COLORS : EMBER_COLORS;

    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * 8;
      particles.push({
        kind: 'ember',
        x: x0 + (Math.random() - 0.5) * 48,
        y: y0 + (Math.random() - 0.5) * 24,
        vx: spread * (0.4 + Math.random() * 0.7),
        vy: -(2.5 + Math.random() * 6.5),
        size: 2.2 + Math.random() * 4.2,
        color: palette[i % palette.length],
        wobble: Math.random() * Math.PI * 2,
        wobbleSpd: 0.12 + Math.random() * 0.15,
        life: 1.0,
        decay: 0.011 + Math.random() * 0.012
      });
    }
    if (!rafId) loop();
  }

  function loop() {
    if (!ctx) { rafId = null; return; }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= p.decay;

      if (p.kind === 'ember') {
        p.wobble += p.wobbleSpd;
        p.x += p.vx + Math.sin(p.wobble) * 0.9;
        p.y += p.vy;
        p.vy *= 0.985;
        p.vx *= 0.97;
        if (p.life <= 0 || p.y < -30) { particles.splice(i, 1); continue; }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.3));
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, p.size * p.life), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        p.vy += 0.28;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.tilt += p.vTilt;
        if (p.life <= 0 || p.y > window.innerHeight + 30) { particles.splice(i, 1); continue; }

        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 1.4);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    }

    if (particles.length > 0) rafId = requestAnimationFrame(loop);
    else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); rafId = null; }
  }

  function floatBadge(text, variant = 'green') {
    const el = document.createElement('div');
    el.className = 'float-badge' + (variant === 'fire' ? ' fire' : '');
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  // Global lightweight pointer ripple on .btn-primary & .list-row
  function initRipples() {
    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest('.btn-primary, .list-row, .srs-btn');
      if (!target || target.disabled) return;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.4;
      const rip = document.createElement('span');
      rip.className = 'tap-ripple';
      rip.style.width = rip.style.height = `${size}px`;
      rip.style.left = `${e.clientX - rect.left - size / 2}px`;
      rip.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(rip);
      setTimeout(() => rip.remove(), 550);
    }, { passive: true });
  }

  return { celebrate, embers, floatBadge, initRipples };
})();
