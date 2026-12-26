/* =========================================================
   PRONTO v6 — Lightweight 60fps Confetti & Micro-Delight FX
   ========================================================= */

const ProntoFX = (() => {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;

  const COLORS = ['#10b981', '#34d399', '#38bdf8', '#facc15', '#f8fafc', '#f43f5e'];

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
      const angle = (Math.random() * Math.PI * 0.8) + Math.PI * 1.1; // upward burst
      const speed = 5 + Math.random() * 10;
      particles.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * 0.55 + (Math.random() * 60 - 30),
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
        vy: Math.sin(angle) * speed - 3 - Math.random() * 4,
        size: 5 + Math.random() * 6,
        color: COLORS[i % COLORS.length],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        tilt: Math.random() * Math.PI,
        vTilt: 0.08 + Math.random() * 0.14,
        life: 1.0,
        decay: 0.008 + Math.random() * 0.008
      });
    }
    if (!rafId) loop();
  }

  function loop() {
    if (!ctx) { rafId = null; return; }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += 0.28; // gravity
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.tilt += p.vTilt;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > window.innerHeight + 30) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 1.4);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.scale(1, Math.cos(p.tilt));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      rafId = null;
    }
  }

  function floatBadge(text) {
    const el = document.createElement('div');
    el.className = 'float-badge';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }

  return { celebrate, floatBadge };
})();
