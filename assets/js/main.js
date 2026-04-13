/**
 * Alliance Power Solutions — Main JavaScript
 * Handles: scroll animations, year fill, navbar scroll state
 */

// ============================================================
// YEAR FILL
// ============================================================
(function() {
  const year = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = year;

  // Also fill any .year-placeholder elements (subpages)
  document.querySelectorAll('.year-placeholder').forEach(el => {
    el.textContent = year;
  });
})();

// ============================================================
// NAVBAR SCROLL STATE
// ============================================================
(function() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;

  function onScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 20) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on load
})();

// Inject scrolled navbar style
(function() {
  const style = document.createElement('style');
  style.textContent = `
    .navbar--scrolled {
      background-color: rgba(13, 17, 23, 0.97) !important;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 1px 24px rgba(0,0,0,0.3);
    }
    .navbar {
      transition: background-color 200ms cubic-bezier(0.23, 1, 0.32, 1),
                  box-shadow 200ms cubic-bezier(0.23, 1, 0.32, 1);
    }
  `;
  document.head.appendChild(style);
})();

// ============================================================
// SCROLL ANIMATIONS — Intersection Observer
// ============================================================
(function() {
  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  document.querySelectorAll('[data-animate]').forEach((el, index) => {
    // Stagger children in the same parent
    const siblings = el.parentElement
      ? Array.from(el.parentElement.querySelectorAll('[data-animate]'))
      : [];
    const siblingIndex = siblings.indexOf(el);

    if (siblingIndex > 0) {
      el.style.transitionDelay = `${Math.min(siblingIndex * 70, 350)}ms`;
    }

    observer.observe(el);
  });
})();

// ============================================================
// HERO ANIMATIONS — stagger on page load
// ============================================================
(function() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroElements = {
    eyebrow:  0,
    headline: 120,
    body:     240,
    cta:      340,
    license:  430,
  };

  Object.entries(heroElements).forEach(([key, delay]) => {
    const el = document.querySelector(`[data-animate-hero="${key}"]`);
    if (!el) return;
    el.style.animationDelay = `${delay}ms`;
  });
})();

// ============================================================
// SMOOTH ANCHOR SCROLL (for #hash links)
// ============================================================
(function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navbarHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')
      ) || 72;

      const targetY = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });
})();

// ============================================================
// FOCUS TRAP — (for Alpine.js mobile menu accessibility)
// Alpine handles the toggle, but we ensure Escape closes menu
// ============================================================
(function() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Trigger Alpine's mobileOpen = false
      const navbar = document.querySelector('[x-data]');
      if (navbar && navbar._x_dataStack) {
        // Alpine 3 — dispatch custom event to close
        navbar.dispatchEvent(new CustomEvent('close-menu'));
      }
    }
  });
})();