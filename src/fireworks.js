/**
 * Live Fireworks Canvas (Let's Celebrate Card) & Surprise Modal Confetti Burst
 */
export function initFireworks() {
  const card = document.getElementById('celebrate-card');
  const canvas = document.getElementById('fireworks-canvas');
  if (!card || !canvas) return;
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;
  const sparks = [];
  const colors = ['#FFE99A', '#FFD75A', '#FFF6D6', '#00D936', '#8CFF36'];

  function resize() {
    const rect = card.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnBurst(cx, cy, count = 42) {
    const palette = Math.random() < 0.72 ? ['#FFE99A', '#FFD75A', '#FFF8E8'] : ['#00D936', '#8CFF36', '#FFE99A'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = 0.8 + Math.random() * 2.5;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
        size: 1.4 + Math.random() * 1.8,
        color: palette[i % palette.length]
      });
    }
  }

  resize();
  spawnBurst(w * 0.25, h * 0.34, 44);
  spawnBurst(w * 0.76, h * 0.28, 48);

  let timer = 0;
  function loop() {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    timer++;
    if (timer % 75 === 0) {
      spawnBurst(w * (0.15 + Math.random() * 0.7), h * (0.18 + Math.random() * 0.38), 38);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.025;
      s.vx *= 0.985;
      s.life -= s.decay;

      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  loop();
  card.addEventListener('click', (e) => {
    const rect = card.getBoundingClientRect();
    spawnBurst(e.clientX - rect.left, e.clientY - rect.top, 52);
  });
  window.addEventListener('resize', resize, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => resize());
    ro.observe(card);
  }
}

export function launchSurpriseConfetti() {
  const canvas = document.getElementById('modal-confetti-canvas');
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = window.innerHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const items = [];
  const palette = ['#FFD75A', '#FFE99A', '#00D936', '#8CFF36', '#FFF8E8'];

  for (let i = 0; i < 95; i++) {
    items.push({
      x: Math.random() * w,
      y: -20 - Math.random() * h * 0.5,
      vx: (Math.random() - 0.5) * 2.4,
      vy: 1.6 + Math.random() * 2.6,
      size: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.1,
      isHeart: i % 5 === 0,
      color: palette[i % palette.length]
    });
  }

  let active = true;
  function drawHeart(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.35);
    ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.35);
    ctx.bezierCurveTo(x - size * 0.5, y + size * 0.7, x, y + size * 0.9, x, y + size * 1.1);
    ctx.bezierCurveTo(x, y + size * 0.9, x + size * 0.5, y + size * 0.7, x + size * 0.5, y + size * 0.35);
    ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.35);
    ctx.fill();
  }

  function frame() {
    if (!active) return;
    ctx.clearRect(0, 0, w, h);

    for (const p of items) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > h + 20) {
        p.y = -15;
        p.x = Math.random() * w;
      }

      ctx.save();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.9;
      if (p.isHeart) {
        drawHeart(p.x, p.y, p.size * 1.35);
      } else {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.size * 0.6, -p.size * 0.3, p.size * 1.2, p.size * 0.6);
      }
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }

  frame();
  return () => {
    active = false;
    ctx.clearRect(0, 0, w, h);
  };
}
