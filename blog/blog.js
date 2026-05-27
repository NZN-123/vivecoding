// ============================================================
// DevFlow Studio — Blog JavaScript
// ============================================================

// ── Scroll Reveal ──────────────────────────────────────────
const initScrollReveal = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay) || 0;
          setTimeout(() => entry.target.classList.add('is-visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('[data-animate]').forEach((el) => {
    el.classList.add('will-animate');
    observer.observe(el);
  });
};

// ── Stagger Children ───────────────────────────────────────
const initStaggerChildren = () => {
  document.querySelectorAll('[data-stagger]').forEach((container) => {
    Array.from(container.children).forEach((child, i) => {
      child.dataset.animate = '';
      child.dataset.delay = i * 80;
    });
  });
};

// ── Navbar Scroll ──────────────────────────────────────────
const initNavbar = () => {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  }, { passive: true });
};

// ── Filter Tabs ────────────────────────────────────────────
const initFilterTabs = () => {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('#blog-grid .blog-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      // Show/hide cards
      cards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s var(--easing-default) both';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
};

// ── Search ─────────────────────────────────────────────────
const initSearch = () => {
  const input = document.getElementById('blog-search');
  const cards = document.querySelectorAll('#blog-grid .blog-card');
  if (!input) return;

  const performSearch = () => {
    const query = input.value.toLowerCase().trim();

    cards.forEach((card) => {
      const title = card.querySelector('.blog-card-title')?.textContent.toLowerCase() || '';
      const excerpt = card.querySelector('.blog-card-excerpt')?.textContent.toLowerCase() || '';
      const match = !query || title.includes(query) || excerpt.includes(query);
      card.style.display = match ? '' : 'none';
    });
  };

  input.addEventListener('input', performSearch);

  const btn = document.getElementById('search-btn');
  btn?.addEventListener('click', performSearch);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') performSearch();
  });
};

// ── Newsletter ─────────────────────────────────────────────
const initNewsletter = () => {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value;
    const btn = form.querySelector('button[type="submit"]');

    btn.textContent = '✓ Subscribed!';
    btn.disabled = true;
    btn.style.background = 'linear-gradient(135deg, #10B981, #06B6D4)';

    setTimeout(() => {
      btn.textContent = 'Subscribe';
      btn.disabled = false;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
};

// ── Initialize ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initStaggerChildren();
  initScrollReveal();
  initNavbar();
  initFilterTabs();
  initSearch();
  initNewsletter();
});
