---
name: animation-enhancer
description: "Add smooth, performant animations and transitions to existing UI: scroll-reveal with IntersectionObserver, staggered grid animations, hover micro-interactions, particle/orb backgrounds, typewriter effects, and counter animations. Trigger when asked to make a page feel more alive or dynamic."
version: "1.0.0"
---

# Animation Enhancer Skill

Use this skill when adding animations to DevFlow Studio pages.
All animations MUST use `transform` and `opacity` only (GPU-accelerated).
Never animate `width`, `height`, `top`, `left`, or `margin`.

---

## Step-by-Step Process

1. **Add `data-animate` attributes** to all content blocks that should reveal on scroll.
2. **Add `data-delay` attributes** for staggered children (value in milliseconds: 0, 100, 200...).
3. **Initialize IntersectionObserver** in the page's JS file.
4. **Add hover micro-interactions** via CSS transitions (already in `style.css` for cards/buttons).
5. **Add ambient orbs** to hero sections for visual depth.
6. **Optional:** Add typewriter effect to hero headline.
7. **Optional:** Add counter animation to stats sections.

---

## JavaScript: Core Animation Engine

Add this to every page's JS file (or in a `<script>` at the bottom of HTML):

```js
// ============================================================
// Scroll Reveal Animation (IntersectionObserver)
// ============================================================
const initScrollReveal = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, parseInt(delay));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('[data-animate]').forEach((el) => {
    el.classList.add('will-animate');
    observer.observe(el);
  });
};

// ============================================================
// Staggered Children Animation
// ============================================================
const initStaggerChildren = () => {
  document.querySelectorAll('[data-stagger]').forEach((container) => {
    const children = container.children;
    Array.from(children).forEach((child, index) => {
      child.dataset.animate = '';
      child.dataset.delay = index * 100;
    });
  });
};

// ============================================================
// Counter Animation
// ============================================================
const animateCounter = (el) => {
  const target = parseInt(el.dataset.count);
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString() + (el.dataset.suffix || '');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
    }
  }, 16);
};

const initCounters = () => {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));
};

// ============================================================
// Typewriter Effect
// ============================================================
const initTypewriter = (selector, words, speed = 80, pause = 2000) => {
  const el = document.querySelector(selector);
  if (!el) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      el.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? speed / 2 : speed;
    if (!isDeleting && charIndex === currentWord.length) {
      delay = pause;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(type, delay);
  };
  type();
};

// ============================================================
// Smooth Scroll for Anchor Links
// ============================================================
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
};

// ============================================================
// Navbar Scroll Behavior
// ============================================================
const initNavbar = () => {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  }, { passive: true });
};

// ============================================================
// Initialize All
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initStaggerChildren();
  initScrollReveal();
  initCounters();
  initSmoothScroll();
  initNavbar();
  // initTypewriter('#typewriter', ['Developer', 'Creator', 'Builder']);
});
```

---

## CSS: Animation Keyframes & States

Add these to `style.css` (already included in DevFlow Studio's `style.css`):

```css
/* Scroll Reveal States */
.will-animate {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.6s var(--easing-default), transform 0.6s var(--easing-default);
}
.will-animate.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Fade in from side */
[data-animate="left"].will-animate  { transform: translateX(-28px); }
[data-animate="right"].will-animate { transform: translateX(28px); }
[data-animate="scale"].will-animate { transform: scale(0.92); }

/* Ambient Orbs */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  animation: orbFloat 8s ease-in-out infinite;
}
@keyframes orbFloat {
  0%, 100% { transform: translateY(0) scale(1); }
  50%       { transform: translateY(-20px) scale(1.05); }
}

/* Gradient Shimmer (for loading / skeleton) */
@keyframes shimmer {
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
}
```

---

## HTML Usage Patterns

### Scroll-reveal section
```html
<div data-animate data-delay="0">First item</div>
<div data-animate data-delay="100">Second item (staggered)</div>
<div data-animate data-delay="200">Third item (staggered)</div>
```

### Staggered grid (auto-stagger all children)
```html
<div class="grid-3" data-stagger>
  <!-- children auto-get data-animate & data-delay -->
</div>
```

### Counter
```html
<span data-count="2500" data-suffix="+">0</span>
<span data-count="98" data-suffix="%">0</span>
```

### Typewriter
```html
<span id="typewriter" aria-live="polite"></span>
```
```js
initTypewriter('#typewriter', ['Developer', 'Creator', 'Designer']);
```

---

## Animation Checklist
- [ ] All major sections have `data-animate` on wrapper element
- [ ] Card grids use `data-stagger` for stagger effect
- [ ] Stats use `data-count` for counter animation
- [ ] Hero has ambient orb elements
- [ ] Nav has scroll behavior (opacity/blur change on scroll)
- [ ] No `width`/`height`/`top`/`left` being animated
- [ ] All animations respect `prefers-reduced-motion`

### Reduced Motion Support (always add to CSS)
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
