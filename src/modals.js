import { launchSurpriseConfetti } from './fireworks.js';

/**
 * Interactive Modals: Surprise Reveal, Love Letter, and Memories Lightbox
 */
export function initModals(config) {
  let stopConfetti = () => {};
  let currentMemoryIndex = 0;

  const surpriseModal = document.getElementById('surprise-modal');
  const letterModal = document.getElementById('letter-modal');
  const memoriesModal = document.getElementById('memories-modal');

  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDate = document.getElementById('lightbox-date');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbDots = document.getElementById('lightbox-dots');

  function openModal(modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (modal === surpriseModal) {
      stopConfetti();
    }
    const anyOpen = [surpriseModal, letterModal, memoriesModal].some((m) => !m.hidden);
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  function openSurprise() {
    openModal(surpriseModal);
    stopConfetti();
    stopConfetti = launchSurpriseConfetti();
  }

  function openLetter() {
    openModal(letterModal);
  }

  function renderLightbox(index) {
    const memories = config.memories;
    currentMemoryIndex = (index + memories.length) % memories.length;
    const item = memories[currentMemoryIndex];

    lbImg.src = item.image;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbDate.textContent = item.date;
    lbCaption.textContent = item.caption;

    Array.from(lbDots.children).forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentMemoryIndex);
    });
  }

  function openMemories(index = 0) {
    renderLightbox(index);
    openModal(memoriesModal);
  }

  // Build lightbox dots
  lbDots.innerHTML = '';
  config.memories.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'lightbox-dot';
    dot.setAttribute('aria-label', `View memory ${idx + 1}`);
    dot.addEventListener('click', () => renderLightbox(idx));
    lbDots.appendChild(dot);
  });

  // Trigger bindings
  document.getElementById('hero-surprise-btn').addEventListener('click', openSurprise);
  document.getElementById('unlock-surprise-btn').addEventListener('click', openSurprise);
  document.getElementById('footer-star-btn').addEventListener('click', openSurprise);

  document.getElementById('envelope-trigger').addEventListener('click', openLetter);
  document.getElementById('open-letter-btn').addEventListener('click', openLetter);

  document.getElementById('cherish-memories-btn').addEventListener('click', () => openMemories(0));
  document.getElementById('footer-cam-btn').addEventListener('click', () => openMemories(0));
  document.getElementById('footer-heart-btn').addEventListener('click', openLetter);

  document.getElementById('lightbox-prev').addEventListener('click', () => {
    renderLightbox(currentMemoryIndex - 1);
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    renderLightbox(currentMemoryIndex + 1);
  });

  // Close buttons & backdrop click
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-close-modal');
      const modal = document.getElementById(id);
      if (modal) closeModal(modal);
    });
  });

  [surpriseModal, letterModal, memoriesModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [surpriseModal, letterModal, memoriesModal].forEach((m) => {
        if (!m.hidden) closeModal(m);
      });
    } else if (!memoriesModal.hidden && e.key === 'ArrowLeft') {
      renderLightbox(currentMemoryIndex - 1);
    } else if (!memoriesModal.hidden && e.key === 'ArrowRight') {
      renderLightbox(currentMemoryIndex + 1);
    }
  });

  return { openSurprise, openLetter, openMemories };
}
