---
name: "DevFlow Studio"
description: "AI-native developer portfolio and resource hub. Dark glassmorphism aesthetic with neon purple-cyan accent palette."
version: "1.0.0"
tokens:
  colors:
    primary: "#7C3AED"
    primary-light: "#A78BFA"
    primary-dark: "#5B21B6"
    accent: "#06B6D4"
    accent-light: "#67E8F9"
    accent-dark: "#0891B2"
    success: "#10B981"
    warning: "#F59E0B"
    error: "#EF4444"
    background: "#0A0A0F"
    background-alt: "#0F0F1A"
    surface-glass: "rgba(255, 255, 255, 0.04)"
    surface-glass-hover: "rgba(255, 255, 255, 0.08)"
    border-glass: "rgba(255, 255, 255, 0.10)"
    border-glow: "rgba(124, 58, 237, 0.40)"
    text-primary: "#F0EEFF"
    text-secondary: "#A89FC8"
    text-muted: "#635D7D"
  typography:
    font-heading: "'Outfit', sans-serif"
    font-body: "'Inter', sans-serif"
    font-mono: "'JetBrains Mono', monospace"
    size-xs: "0.75rem"
    size-sm: "0.875rem"
    size-base: "1rem"
    size-lg: "1.125rem"
    size-xl: "1.25rem"
    size-2xl: "1.5rem"
    size-3xl: "1.875rem"
    size-4xl: "2.25rem"
    size-5xl: "3rem"
    size-6xl: "3.75rem"
    weight-normal: "400"
    weight-medium: "500"
    weight-semibold: "600"
    weight-bold: "700"
    weight-extrabold: "800"
  spacing:
    xs: "0.25rem"
    sm: "0.5rem"
    md: "1rem"
    lg: "1.5rem"
    xl: "2rem"
    2xl: "3rem"
    3xl: "4rem"
    4xl: "6rem"
  radius:
    sm: "6px"
    md: "10px"
    lg: "16px"
    xl: "24px"
    full: "9999px"
  blur:
    sm: "8px"
    md: "16px"
    lg: "32px"
  shadow:
    glow-primary: "0 0 20px rgba(124, 58, 237, 0.35)"
    glow-accent: "0 0 20px rgba(6, 182, 212, 0.35)"
    card: "0 8px 32px rgba(0, 0, 0, 0.40)"
    card-hover: "0 16px 48px rgba(0, 0, 0, 0.60)"
  animation:
    duration-fast: "150ms"
    duration-base: "250ms"
    duration-slow: "400ms"
    duration-slower: "600ms"
    easing-default: "cubic-bezier(0.4, 0, 0.2, 1)"
    easing-bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)"
---

# DESIGN.md — DevFlow Studio Design System

This file is the **design source of truth** for DevFlow Studio.
AI agents **must reference this document** before writing any CSS or modifying any visual element.
Think of this as the executable spec for the design—treat each token as sacred.

---

## Visual Philosophy

**"Neon Noir meets Precision Engineering"**

DevFlow Studio should feel like stepping into a next-generation developer console — dark, focused, and powerful, with bursts of vivid neon color that communicate energy and forward motion. Every element should feel **intentional, premium, and alive**.

### Core Principles

1. **Dark First** — The background is near-black (`#0A0A0F`). Never fight this with light backgrounds.
2. **Glass, Not Flat** — Cards and surfaces use glassmorphism (`backdrop-filter: blur`). Never use solid opaque backgrounds for cards.
3. **Neon Accents, Not Floods** — Purple and cyan are accent colors. Use them for highlights, CTAs, borders, and glows. Never flood an entire section with them.
4. **Motion is Mandatory** — Static pages feel dead. Every interactive element must have a transition. Scroll-reveal animations are required.
5. **Typography Leads** — Headings in `Outfit` are the visual centerpiece. Make them big, bold, and slightly gradient.

---

## Color System

### Primary Palette

| Role | Variable | Value | Use When |
|------|----------|-------|----------|
| Primary | `--color-primary` | `#7C3AED` | CTAs, primary buttons, key highlights |
| Primary Light | `--color-primary-light` | `#A78BFA` | Hover states, secondary accents |
| Primary Dark | `--color-primary-dark` | `#5B21B6` | Active/pressed states |
| Accent | `--color-accent` | `#06B6D4` | Secondary highlights, badges, tags |
| Accent Light | `--color-accent-light` | `#67E8F9` | Gradient endpoints, glow effects |

### Background & Surface

| Role | Variable | Value | Use When |
|------|----------|-------|----------|
| Background | `--color-bg` | `#0A0A0F` | Page background |
| Background Alt | `--color-bg-alt` | `#0F0F1A` | Alternating sections |
| Surface Glass | `--color-surface` | `rgba(255,255,255,0.04)` | Card backgrounds |
| Surface Hover | `--color-surface-hover` | `rgba(255,255,255,0.08)` | Card hover state |
| Border Glass | `--color-border` | `rgba(255,255,255,0.10)` | Card borders |
| Border Glow | `--color-border-glow` | `rgba(124,58,237,0.40)` | Focused/hovered borders |

### ❌ Color Don'ts
- Never use pure white (`#FFFFFF`) as a text color — use `--color-text-primary` instead
- Never use primary or accent colors as full-section backgrounds
- Never use grey tones from outside the palette — stick to the defined text hierarchy

---

## Typography

### Font Loading
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### Type Scale Usage

| Level | Size | Weight | Font | Use |
|-------|------|--------|------|-----|
| Display | 3.75rem–6rem | 800 | Outfit | Hero headlines only |
| H1 | 3rem | 700 | Outfit | Page titles |
| H2 | 1.875rem | 700 | Outfit | Section titles |
| H3 | 1.5rem | 600 | Outfit | Card titles, subsections |
| H4 | 1.25rem | 600 | Inter | Sub-items |
| Body | 1rem | 400 | Inter | Paragraphs |
| Small | 0.875rem | 400 | Inter | Metadata, captions |
| Code | 0.875rem | 400 | JetBrains Mono | Code snippets |

### Heading Gradient Rule
Hero and section headings MUST use a gradient text treatment:
```css
.gradient-text {
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

## Component Guidelines

### Cards
```css
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(var(--blur-md));
  padding: var(--spacing-xl);
  transition: all var(--duration-base) var(--easing-default);
}
.card:hover {
  background: var(--color-surface-hover);
  border-color: var(--color-border-glow);
  box-shadow: var(--shadow-glow-primary);
  transform: translateY(-4px);
}
```

### Buttons

**Primary Button:**
```css
.btn-primary {
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: #fff;
  border: none;
  border-radius: var(--radius-full);
  padding: 0.75rem 2rem;
  font-weight: 600;
  transition: all var(--duration-base) var(--easing-default);
}
.btn-primary:hover {
  box-shadow: var(--shadow-glow-primary);
  transform: translateY(-2px) scale(1.02);
}
```

**Ghost Button:**
```css
.btn-ghost {
  background: transparent;
  color: var(--color-primary-light);
  border: 1px solid var(--color-border-glow);
  border-radius: var(--radius-full);
}
```

### Navigation
- Always sticky, `position: fixed`, with `backdrop-filter: blur(20px)` and dark semi-transparent background
- Nav links have a subtle underline slide-in animation on hover
- Active page is indicated with gradient text color

### Tags / Badges
```css
.tag {
  background: rgba(124, 58, 237, 0.15);
  color: var(--color-primary-light);
  border: 1px solid rgba(124, 58, 237, 0.30);
  border-radius: var(--radius-full);
  padding: 0.25rem 0.75rem;
  font-size: var(--text-sm);
}
```

---

## Animation Rules

### Required Patterns

1. **Scroll Reveal** — All major content blocks use `data-animate` attribute with IntersectionObserver
2. **Hover Transitions** — Every interactive element has `transition: all 250ms cubic-bezier(0.4,0,0.2,1)`
3. **Staggered Children** — Lists and card grids use CSS `animation-delay` for stagger effect

### Forbidden Animations
- No layout-breaking animations (`width`, `height` transitions — use `transform` instead)
- No `animation: spin` on anything except loading spinners
- No flashing/strobing effects
- Keep animation duration under 600ms for UI feedback

---

## Do's and Don'ts

### ✅ Do
- Use `transform` and `opacity` for animations (GPU-accelerated)
- Use `clamp()` for fluid typography
- Use CSS Grid for layout, Flexbox for alignment
- Add `aria-label` to all icon-only buttons
- Use `loading="lazy"` on all images
- Add `:focus-visible` styles for keyboard accessibility

### ❌ Don't
- Don't use `!important` unless absolutely unavoidable
- Don't add drop-shadows with white/light colors (looks cheap on dark bg)
- Don't create new CSS files — everything goes in `style.css`
- Don't use `px` for font sizes (use `rem`)
- Don't use `#000` black — use `var(--color-bg)`
- Don't mix glassmorphism with neumorphism in the same component

---

## Agent Prompt Guide

When prompting the AI to build UI with this design system, say:
> "Referencing `DESIGN.md`, create a [component] using the glassmorphism card pattern, gradient heading, and primary/accent color palette."

To add animations:
> "Apply the scroll-reveal animation pattern from `skills/animation-enhancer.md` to the new section."

To optimize SEO:
> "Run the `seo-optimizer` skill on `blog/index.html`."

---

*Version 1.0.0 | DevFlow Studio Design System*
