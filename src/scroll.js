/**
 * Continuous Scroll-Linked Section Transitions & Active Navigation Scroll-Spy
 */
export function initScrollAnimations() {
  const animatedSections = Array.from(
    document.querySelectorAll('.hero-section, .card-section, .bottom-footer')
  );
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    animatedSections.forEach((el) => {
      el.classList.add('is-visible');
      el.style.setProperty('--scroll-offset', '0');
      el.style.setProperty('--scroll-abs', '0');
    });
  } else {
    const state = animatedSections.map((el) => ({
      el,
      current: el.classList.contains('hero-section') ? 0 : 1,
      target: el.classList.contains('hero-section') ? 0 : 1
    }));

    const computeTargets = () => {
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

      for (const item of state) {
        const rect = item.el.getBoundingClientRect();

        if (item.el.classList.contains('hero-section') && scrollY < 32) {
          item.target = 0;
        } else if (
          item.el.classList.contains('bottom-footer') &&
          (scrollY >= maxScroll - 48 || (rect.top >= 0 && rect.bottom <= vh + 12))
        ) {
          item.target = 0;
        } else {
          const elCenter = rect.top + rect.height * 0.5;
          const raw = (elCenter - vh * 0.5) / (vh * 0.85);
          item.target = Math.max(-1.15, Math.min(1.15, raw));
        }

        const inBand = rect.bottom > vh * 0.14 && rect.top < vh * 0.86;
        item.el.classList.toggle('is-visible', inBand || Math.abs(item.target) < 0.65);
      }
    };

    const applyStyles = (item) => {
      const absVal = Math.min(1, Math.abs(item.current));
      item.el.style.setProperty('--scroll-offset', item.current.toFixed(4));
      item.el.style.setProperty('--scroll-abs', absVal.toFixed(4));
    };

    // Initialize synchronously before first frame so nothing flashes
    computeTargets();
    for (const item of state) {
      item.current = item.target;
      applyStyles(item);
    }

    let lastTime = performance.now();
    let active = true;

    const tick = (now) => {
      if (!active) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const ease = 1 - Math.exp(-10 * dt);

      for (const item of state) {
        const diff = item.target - item.current;
        if (Math.abs(diff) > 0.001) {
          item.current += diff * ease;
          applyStyles(item);
        } else if (item.current !== item.target) {
          item.current = item.target;
          applyStyles(item);
        }
      }

      requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', computeTargets, { passive: true });
    window.addEventListener('resize', computeTargets, { passive: true });
    requestAnimationFrame(tick);
  }

  // Scroll-spy to highlight the active navigation item while scrolling
  const navLinks = Array.from(document.querySelectorAll('.top-nav .nav-link'));
  const sectionMap = [
    { id: 'home', nav: 'home' },
    { id: 'memories-section', nav: 'memories' },
    { id: 'letter-section', nav: 'letter' },
    { id: 'surprise-section', nav: 'surprise' },
    { id: 'music-section', nav: 'music' },
    { id: 'celebrate-section', nav: 'for-you' }
  ];

  const setActiveNav = (navName) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === navName);
    });
  };

  if ('IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const match = sectionMap.find((s) => s.id === visible[0].target.id);
          if (match) setActiveNav(match.nav);
        }
      },
      {
        threshold: [0.25, 0.55],
        rootMargin: '-12% 0px -35% 0px'
      }
    );

    sectionMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) spyObserver.observe(el);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 140) {
        setActiveNav('home');
      }
    },
    { passive: true }
  );
}
