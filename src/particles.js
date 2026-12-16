/**
 * Smooth Scroll-Driven PNG Frame Sequence Background on #ambient-canvas
 */
const FRAME_DIR = 'Animated_transition_with_sparkles_c5834448-png-frames%20copy';
const TOTAL_FRAMES = 112;

function frameUrl(index) {
  const num = String(index + 1).padStart(3, '0');
  return `${FRAME_DIR}/ezgif-frame-${num}.png`;
}

export function initAmbientParticles() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frames = new Array(TOTAL_FRAMES).fill(null);
  const loaded = new Array(TOTAL_FRAMES).fill(false);

  let width = 0;
  let height = 0;
  let dpr = 1;
  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawnKey = '';
  let dirty = true;
  let rafId = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    dirty = true;
  }

  function updateTargetFromScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    targetFrame = progress * (TOTAL_FRAMES - 1);
  }

  function findNearestLoaded(index) {
    if (loaded[index]) return frames[index];
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const right = index + offset;
      if (right < TOTAL_FRAMES && loaded[right]) return frames[right];
      const left = index - offset;
      if (left >= 0 && loaded[left]) return frames[left];
    }
    return null;
  }

  function drawCover(img, alpha = 1) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = (width - drawW) * 0.5;
    const dy = (height - drawH) * 0.5;
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  function drawFrame(framePos) {
    const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, framePos));
    const idxA = Math.floor(clamped);
    const idxB = Math.min(TOTAL_FRAMES - 1, idxA + 1);
    const frac = clamped - idxA;

    const imgA = findNearestLoaded(idxA);
    const imgB = loaded[idxB] ? frames[idxB] : null;
    if (!imgA && !imgB) return;

    ctx.clearRect(0, 0, width, height);
    if (imgA) {
      drawCover(imgA, 1);
    }
    if (loaded[idxA] && imgB && imgB !== imgA && frac > 0.01) {
      drawCover(imgB, frac);
    }
    ctx.globalAlpha = 1;
  }

  function loadFrame(index) {
    return new Promise((resolve) => {
      if (frames[index]) {
        resolve();
        return;
      }
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        loaded[index] = true;
        dirty = true;
        resolve();
      };
      img.onerror = () => resolve();
      frames[index] = img;
      img.src = frameUrl(index);
    });
  }

  // Progressive preloading: first frame -> evenly spaced keyframes -> remaining frames in batches
  async function preloadFrames() {
    await loadFrame(0);
    if (prefersReduced) {
      drawFrame(0);
      return;
    }

    const order = [];
    const seen = new Set([0]);
    for (const step of [8, 4, 2, 1]) {
      for (let i = 0; i < TOTAL_FRAMES; i += step) {
        if (!seen.has(i)) {
          seen.add(i);
          order.push(i);
        }
      }
    }

    const CONCURRENCY = 6;
    let cursor = 0;
    async function worker() {
      while (cursor < order.length) {
        const nextIdx = order[cursor++];
        await loadFrame(nextIdx);
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  }

  resize();
  updateTargetFromScroll();
  currentFrame = targetFrame;
  preloadFrames();

  let lastTime = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) > 0.002) {
      const ease = 1 - Math.exp(-10 * dt);
      currentFrame += diff * ease;
      dirty = true;
    } else if (diff !== 0) {
      currentFrame = targetFrame;
      dirty = true;
    }

    const key = `${currentFrame.toFixed(3)}:${width}x${height}`;
    if (dirty || key !== lastDrawnKey) {
      drawFrame(currentFrame);
      lastDrawnKey = key;
      dirty = false;
    }

    rafId = requestAnimationFrame(tick);
  }

  const onScroll = () => updateTargetFromScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize, { passive: true });

  if (!prefersReduced) {
    rafId = requestAnimationFrame(tick);
  }

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', resize);
  };
}
