/**
 * Ambient Floating Golden Sparkles & Subtle Confetti Canvas
 */
export function initAmbientParticles() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;

  const particles = [];
  const COUNT = prefersReduced ? 18 : 64;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle(randomY = false) {
    const isConfetti = Math.random() < 0.22;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 12,
      r: isConfetti ? 2.5 + Math.random() * 2.5 : 1 + Math.random() * 2.2,
      vy: -(0.18 + Math.random() * 0.42),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.65,
      twinkleSpeed: 0.015 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
      isConfetti,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      color: Math.random() < 0.82 ? '#FFD75A' : '#00D936'
    };
  }

  resize();
  for (let i = 0; i < COUNT; i++) {
    particles.push(createParticle(true));
  }

  let rafId = 0;
  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += p.twinkleSpeed;
      if (!prefersReduced) {
        p.x += p.vx + Math.sin(p.phase * 0.6) * 0.12;
        p.y += p.vy;
        p.rot += p.vRot;
      }

      if (p.y < -16) {
        particles[i] = createParticle(false);
        continue;
      }
      if (p.x < -16) p.x = width + 12;
      if (p.x > width + 16) p.x = -12;

      const glowAlpha = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
      ctx.save();
      ctx.globalAlpha = glowAlpha;
      if (p.isConfetti) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
      } else {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        grad.addColorStop(0, '#FFF6CC');
        grad.addColorStop(0.45, p.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (!prefersReduced) {
      rafId = requestAnimationFrame(render);
    }
  }

  render();
  window.addEventListener('resize', resize, { passive: true });
  return () => cancelAnimationFrame(rafId);
}
