import { BIRTHDAY_CONFIG } from './config.js';
import { initCountdown } from './countdown.js';
import { initMusicPlayer } from './audio.js';
import { initAmbientParticles } from './particles.js';
import { initFireworks } from './fireworks.js';
import { initModals } from './modals.js';
import { initScrollAnimations } from './scroll.js';

function applyConfiguration(config) {
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };

  document.title = `${config.mainHeadingLine1} ${config.mainHeadingLine2} ♡`;

  setText('top-left-greeting', config.topLeftGreeting);
  setText('top-right-badge', config.topRightBadge);
  setText('hero-ribbon-text', config.heroRibbonText);
  setText('heading-line-1', config.mainHeadingLine1);
  setText('heading-line-2', config.mainHeadingLine2);
  setText('hero-subtitle-text', config.subtitle);
  setText('hero-surprise-btn-text', config.surpriseButtonText);
  setText('balloon-note-text', `${config.balloonNoteText} ♡`);

  setText('countdown-banner-title', config.countdownBannerTitle);
  setText('letter-banner-title', config.letterBannerTitle);
  setText('letter-preview-text', config.letterPreview);
  setText('letter-btn-text', config.letterButtonText);

  setText('music-banner-title', config.musicBannerTitle);
  setText('music-title', config.musicTitle);
  setText('music-subtitle', config.musicSubtitle);

  setText('surprise-banner-title', config.surpriseBannerTitle);
  setText('surprise-card-prompt', config.surpriseCardPrompt);
  setText('surprise-card-btn-text', config.surpriseCardButtonText);

  setText('memories-banner-title', config.memoriesBannerTitle);
  setText('memories-btn-text', config.memoriesButtonText);

  setText('celebrate-title', config.celebrateTitle);
  setText('celebrate-subtitle', config.celebrateSubtitle);

  setText('footer-message-text', config.footerMessage);
  setText('footer-badge-text', config.footerBadge);

  // Surprise modal content
  setText('surprise-modal-tag', config.surpriseModalTag);
  setText('surprise-modal-title', config.surpriseModalTitle);
  setText('surprise-modal-message', config.surpriseModalMessage);

  const wishesList = document.getElementById('surprise-wishes-list');
  wishesList.innerHTML = '';
  config.surpriseWishes.forEach((wish) => {
    const li = document.createElement('li');
    li.textContent = wish;
    wishesList.appendChild(li);
  });

  // Letter modal content
  setText('letter-modal-title', config.letterTitle);
  const letterBody = document.getElementById('letter-modal-body');
  letterBody.innerHTML = '';
  config.letterParagraphs.forEach((para) => {
    const p = document.createElement('p');
    p.textContent = para;
    letterBody.appendChild(p);
  });
  setText('letter-modal-signature', config.letterSignature);
}

function renderPolaroids(config, openMemories) {
  const row = document.getElementById('polaroid-row');
  row.innerHTML = '';

  config.memories.forEach((mem, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'polaroid-card';
    btn.setAttribute('aria-label', `Open ${mem.title}`);

    const img = document.createElement('img');
    img.src = mem.image;
    img.alt = mem.title;

    const label = document.createElement('span');
    label.textContent = mem.title;

    btn.appendChild(img);
    btn.appendChild(label);
    btn.addEventListener('click', () => openMemories(idx));
    row.appendChild(btn);
  });
}

function initNavigation(player) {
  const links = document.querySelectorAll('.nav-link');
  const sectionTargets = {
    home: 'home',
    memories: 'memories-section',
    letter: 'letter-section',
    surprise: 'surprise-section',
    music: 'music-section',
    'for-you': 'celebrate-section'
  };

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      links.forEach((l) => l.classList.remove('is-active'));
      link.classList.add('is-active');

      const nav = link.dataset.nav;
      const targetId = sectionTargets[nav];
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }

      if (nav === 'music') {
        player.togglePlay();
      }
    });
  });

  document.getElementById('footer-play-btn').addEventListener('click', () => {
    player.togglePlay();
  });
}

function initSubtleParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cake = document.querySelector('.cake-stage');
  const balloons = document.querySelector('.balloon-stage');

  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 860) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;

    if (cake) {
      cake.style.transform = `translate3d(${nx * -6}px, ${ny * -4}px, 0)`;
    }
    if (balloons) {
      balloons.style.transform = `translate3d(${nx * 8}px, ${ny * -6}px, 0)`;
    }
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  applyConfiguration(BIRTHDAY_CONFIG);
  initCountdown(BIRTHDAY_CONFIG);
  const player = initMusicPlayer(BIRTHDAY_CONFIG);
  initAmbientParticles();
  initFireworks();
  const modals = initModals(BIRTHDAY_CONFIG);
  renderPolaroids(BIRTHDAY_CONFIG, modals.openMemories);
  initNavigation(player);
  initScrollAnimations();
  initSubtleParallax();
});
