// AI Academy — Interactive UI Engine
// Integrates: Motion (ESM CDN with graceful fallback), NumberFlow-style rolling digit wheels,
// React Bits hero pointer spotlight, Magic UI card shine, and Liquid Glass navbar condensation.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Mobile Navigation Drawer
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

// 2. Liquid Glass Navbar Scroll State + Scroll Progress Hairline
const topbarWrap = document.getElementById('topbar-wrap');
const scrollBar = document.getElementById('scroll-progress');
function updateScrollUI() {
  const scrollY = window.scrollY || 0;
  if (topbarWrap) topbarWrap.classList.toggle('scrolled', scrollY > 18);
  if (scrollBar) {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
    scrollBar.style.transform = `scaleX(${ratio})`;
  }
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

// 3. React Bits Signature Hero Effect: Lightweight Pointer-Tracking Spotlight
const heroStage = document.getElementById('hero-stage');
if (heroStage && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  heroStage.addEventListener('pointermove', (e) => {
    const rect = heroStage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroStage.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
    heroStage.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
  }, { passive: true });
}

// 4. Magic UI Pointer-Tracking Card Shine (Desktop fine pointer only)
if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.magic-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });
}

// 5. NumberFlow-Style Rolling Digit Counters (Smooth 0-9 Vertical Slot Wheels)
function initNumberFlow() {
  const nodes = document.querySelectorAll('[data-numberflow]');
  if (!nodes.length) return;

  const prepareNode = (el) => {
    const target = String(el.dataset.numberflow || '0');
    const suffix = el.dataset.suffix || '';
    if (reducedMotion) {
      el.textContent = `${target}${suffix}`;
      return null;
    }

    el.textContent = '';
    const reels = [];
    for (const ch of target) {
      if (!/\d/.test(ch)) {
        const span = document.createElement('span');
        span.textContent = ch;
        el.appendChild(span);
        continue;
      }
      const win = document.createElement('span');
      win.className = 'nf-digit-window';
      const reel = document.createElement('span');
      reel.className = 'nf-digit-reel';
      for (let d = 0; d <= 9; d++) {
        const cell = document.createElement('span');
        cell.textContent = String(d);
        reel.appendChild(cell);
      }
      win.appendChild(reel);
      el.appendChild(win);
      reels.push({ reel, digit: Number(ch) });
    }
    if (suffix) {
      const s = document.createElement('span');
      s.className = 'nf-suffix';
      s.textContent = suffix;
      el.appendChild(s);
    }
    return reels;
  };

  const reelMap = new Map();
  nodes.forEach((el) => {
    const reels = prepareNode(el);
    if (reels) reelMap.set(el, reels);
  });

  if (reducedMotion) return;

  const triggerEl = (el) => {
    const reels = reelMap.get(el);
    if (!reels || el.dataset.nfDone === '1') return;
    el.dataset.nfDone = '1';
    reels.forEach(({ reel, digit }, idx) => {
      const startDigit = digit === 0 ? 5 : 0;
      reel.style.transition = 'none';
      reel.style.transform = `translateY(-${startDigit * 10}%)`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          reel.style.transition = `transform ${0.95 + idx * 0.14}s cubic-bezier(0.16, 1, 0.3, 1)`;
          reel.style.transform = `translateY(-${digit * 10}%)`;
        });
      });
    });
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        triggerEl(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  nodes.forEach((el) => io.observe(el));
}
initNumberFlow();

// 6. Motion Library Progressive Enhancement (Cubic-Bezier Entrance & Stagger)
if (!reducedMotion) {
  import('https://cdn.jsdelivr.net/npm/motion@12/+esm')
    .then(({ animate, inView, stagger }) => {
      const ease = [0.22, 1, 0.36, 1];

      document.querySelectorAll('[data-reveal]').forEach((el) => {
        inView(el, () => {
          animate(
            el,
            { opacity: [0, 1], y: [22, 0] },
            { duration: 0.62, easing: ease }
          );
        }, { amount: 0.15 });
      });

      document.querySelectorAll('[data-stagger]').forEach((container) => {
        inView(container, () => {
          const items = container.querySelectorAll(':scope > *');
          if (!items.length) return;
          animate(
            items,
            { opacity: [0, 1], y: [24, 0] },
            { duration: 0.56, delay: stagger(0.055), easing: ease }
          );
        }, { amount: 0.08 });
      });
    })
    .catch(() => {
      // Graceful fallback: elements stay visible with zero layout breakage offline
    });
}
