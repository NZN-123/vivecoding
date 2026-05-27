---
name: component-builder
description: "Build UI components (cards, buttons, nav, hero sections, grids) following the DevFlow Studio glassmorphism dark design system. Trigger when creating new UI elements, sections, or page layouts."
version: "1.0.0"
---

# Component Builder Skill

Use this skill when creating any new UI component for DevFlow Studio.
Always reference `DESIGN.md` tokens. Always use `style.css` variables.

---

## Step-by-Step Process

1. **Identify the component type** — card, button, nav, hero, grid, modal, badge, etc.
2. **Check DESIGN.md** for the relevant component guideline section.
3. **Use existing CSS variables** — never hardcode colors or sizes.
4. **Add `data-animate` attribute** to the outermost element for scroll-reveal.
5. **Add ARIA attributes** if the component is interactive.
6. **Add hover/focus states** — every interactive element must have both.

---

## Component Templates

### Glass Card
```html
<article class="card" data-animate>
  <div class="card-icon">
    <svg><!-- icon --></svg>
  </div>
  <h3 class="card-title">Title</h3>
  <p class="card-desc">Description text here.</p>
  <a href="#" class="card-link">Learn more →</a>
</article>
```

```css
/* Already in style.css — just use the class */
.card { /* glassmorphism, hover glow, transform */ }
```

### Feature Grid (3-column responsive)
```html
<section class="section" id="features-section" aria-label="Features">
  <div class="container">
    <div class="section-header" data-animate>
      <span class="section-tag">Features</span>
      <h2 class="section-title gradient-text">What We Offer</h2>
      <p class="section-subtitle">Description</p>
    </div>
    <div class="grid-3" data-animate>
      <!-- .card items here -->
    </div>
  </div>
</section>
```

### Hero Section
```html
<section class="hero" id="hero-section" aria-label="Hero">
  <div class="hero-bg-effects" aria-hidden="true">
    <div class="hero-orb hero-orb--purple"></div>
    <div class="hero-orb hero-orb--cyan"></div>
  </div>
  <div class="container">
    <div class="hero-content" data-animate>
      <span class="hero-badge">Badge Text</span>
      <h1 class="hero-title">
        Main Headline<br>
        <span class="gradient-text">Gradient Part</span>
      </h1>
      <p class="hero-subtitle">Subtitle text here.</p>
      <div class="hero-actions">
        <a href="#" class="btn btn-primary">Primary CTA</a>
        <a href="#" class="btn btn-ghost">Secondary CTA</a>
      </div>
    </div>
  </div>
</section>
```

### Navigation
```html
<nav class="nav" id="main-nav" role="navigation" aria-label="Main Navigation">
  <div class="container nav-container">
    <a href="/" class="nav-logo" aria-label="DevFlow Studio Home">
      <span class="nav-logo-icon">⚡</span>
      <span class="nav-logo-text">DevFlow<span class="gradient-text">Studio</span></span>
    </a>
    <ul class="nav-links" role="list">
      <li><a href="/" class="nav-link active">Home</a></li>
      <li><a href="/blog/" class="nav-link">Blog</a></li>
      <li><a href="/tools/" class="nav-link">Tools</a></li>
    </ul>
    <a href="#contact" class="btn btn-primary btn-sm">Get Started</a>
  </div>
</nav>
```

---

## Component Checklist

Before finalizing any component:
- [ ] Uses CSS variables from `style.css` (not hardcoded values)
- [ ] Has `data-animate` attribute for scroll-reveal
- [ ] Has hover and focus-visible states
- [ ] Has appropriate ARIA role/label if interactive
- [ ] Mobile-responsive (works at 320px width)
- [ ] No inline styles except for dynamic JS-driven values
