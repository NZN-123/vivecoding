---
name: "DevFlow Studio"
description: "AI-native developer portfolio and resource hub. Clean light theme with purple-cyan accent palette and soft elevation shadows."
version: "2.0.0"
tokens:
  colors:
    primary: "#7C3AED"
    primary-light: "#9D65FA"
    primary-dark: "#5B21B6"
    accent: "#06B6D4"
    accent-light: "#22D3EE"
    accent-dark: "#0891B2"
    success: "#10B981"
    warning: "#F59E0B"
    error: "#EF4444"
    bg: "#FFFFFF"
    bg-alt: "#F7F7FB"
    bg-subtle: "#EEEbF8"
    surface: "#FFFFFF"
    surface-hover: "#F7F6FF"
    border: "#E5E4EF"
    border-strong: "#C8C5E0"
    border-glow: "rgba(124, 58, 237, 0.30)"
    text: "#18172B"
    text-secondary: "#5E5C78"
    text-muted: "#9895B5"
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
    sm: "0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)"
    md: "0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04)"
    lg: "0 8px 24px rgba(0, 0, 0, 0.10), 0 4px 8px rgba(0, 0, 0, 0.04)"
    card: "0 2px 8px rgba(0, 0, 0, 0.06)"
    card-hover: "0 8px 28px rgba(124, 58, 237, 0.12)"
    btn: "0 4px 14px rgba(124, 58, 237, 0.28)"
  animation:
    duration-fast: "150ms"
    duration-base: "240ms"
    duration-slow: "380ms"
    duration-slower: "560ms"
    easing-default: "cubic-bezier(0.4, 0, 0.2, 1)"
    easing-bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)"
---

# DESIGN.md — DevFlow Studio Design System

This file is the **design source of truth** for DevFlow Studio.
AI agents **must reference this document** before writing any CSS or modifying any visual element.
Think of this as the executable spec for the design—treat each token as sacred.

---

## Visual Philosophy

**"Editorial Clarity meets Modern Precision"**

DevFlow Studio should feel like a premium developer publication — bright, focused, and confidence-inspiring. Generous whitespace and clean elevation shadows let typography and content do the talking, while purple and cyan accents add energy at the moments that matter most.

### Core Principles

1. **Light First** — The page background is white (`#FFFFFF`). Alternating sections use a very subtle off-white (`#F7F7FB`). Never use dark hero gradients or near-black backgrounds.
2. **Soft Elevation, Not Glass** — Cards and surfaces use white backgrounds with soft layered shadows. Do NOT use `backdrop-filter` blur on content cards (it's reserved for the sticky nav only).
3. **Purposeful Accents** — Purple and cyan show up in CTAs, gradient text, hover glows, and small tinted tags. Never flood an entire section with brand color.
4. **Motion is Mandatory** — Static pages feel dead. Every interactive element must have a transition. Scroll-reveal animations are required.
5. **Typography Leads** — Headings in `Outfit` are the visual centerpiece. Make them big, bold, and use a purple→cyan gradient on highlight words.

---

## Color System

### Primary Palette

| Role | Variable | Value | Use When |
|------|----------|-------|----------|
| Primary | `--color-primary` | `#7C3AED` | CTAs, primary buttons, key highlights |
| Primary Light | `--color-primary-light` | `#9D65FA` | Hover states, secondary accents |
| Primary Dark | `--color-primary-dark` | `#5B21B6` | Active/pressed states |
| Accent | `--color-accent` | `#06B6D4` | Secondary highlights, badges, tags |
| Accent Light | `--color-accent-light` | `#22D3EE` | Gradient endpoints |

### Background & Surface

| Role | Variable | Value | Use When |
|------|----------|-------|----------|
| Background | `--color-bg` | `#FFFFFF` | Page background |
| Background Alt | `--color-bg-alt` | `#F7F7FB` | Alternating sections |
| Background Subtle | `--color-bg-subtle` | `#EEEbF8` | Tinted surfaces (newsletter, callouts) |
| Surface | `--color-surface` | `#FFFFFF` | Card backgrounds |
| Surface Hover | `--color-surface-hover` | `#F7F6FF` | Card hover state |
| Border | `--color-border` | `#E5E4EF` | Default borders |
| Border Strong | `--color-border-strong` | `#C8C5E0` | Inputs, dividers needing emphasis |
| Border Glow | `--color-border-glow` | `rgba(124,58,237,0.30)` | Focused/hovered borders |

### Text

| Role | Variable | Value | Use When |
|------|----------|-------|----------|
| Text | `--color-text` | `#18172B` | Body copy, headings |
| Text Secondary | `--color-text-secondary` | `#5E5C78` | Descriptions, meta |
| Text Muted | `--color-text-muted` | `#9895B5` | Captions, placeholders |

### ❌ Color Don'ts
- Never use pure black (`#000000`) as a text color — use `--color-text` instead
- Never use primary or accent colors as full-section backgrounds
- Never reintroduce dark/near-black page backgrounds — this site is light-theme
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
Hero and section headings MUST use a gradient text treatment on the highlighted phrase:
```css
.gradient-text {
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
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
  box-shadow: var(--shadow-card);
  padding: var(--space-xl);
  transition: all var(--duration-base) var(--easing-default);
}
.card:hover {
  border-color: var(--color-border-glow);
  box-shadow: var(--shadow-card-hover);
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
  box-shadow: var(--shadow-btn);
  transition: all var(--duration-base) var(--easing-default);
}
.btn-primary:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 8px 20px rgba(124, 58, 237, 0.36);
}
```

**Ghost Button:**
```css
.btn-ghost {
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-full);
}
```

### Navigation
- Always sticky, `position: fixed`, with a translucent white background and `backdrop-filter: blur(12px)`
- After scroll past 50px, navbar background opacity increases (`rgba(255,255,255,0.92)`)
- Nav links have a subtle underline slide-in animation on hover
- Active page is indicated with primary color text and an underline accent

### Tags / Badges
```css
.tag {
  background: rgba(124, 58, 237, 0.08);
  color: var(--color-primary);
  border: 1px solid rgba(124, 58, 237, 0.20);
  border-radius: var(--radius-full);
  padding: 0.25rem 0.75rem;
  font-size: var(--text-sm);
}
```

---

## Animation Rules

### Required Patterns

1. **Scroll Reveal** — All major content blocks use `data-animate` attribute with IntersectionObserver
2. **Hover Transitions** — Every interactive element has `transition: all 240ms cubic-bezier(0.4,0,0.2,1)`
3. **Staggered Children** — Lists and card grids use `data-stagger` with JS-applied delays for the stagger effect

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
- Use soft elevation shadows (`--shadow-card`, `--shadow-md`) instead of color glows

### ❌ Don't
- Don't use `!important` unless absolutely unavoidable
- Don't apply `backdrop-filter` to content cards (reserved for nav)
- Don't create new CSS files — everything goes in `style.css`
- Don't use `px` for font sizes (use `rem`)
- Don't use `#000` black — use `var(--color-text)`
- Don't reintroduce dark backgrounds or glassmorphism cards from v1.0

---

## Localization Note

The site copy is primarily in **Korean** (한국어). When adding new content, write user-facing strings in Korean. Keep brand names (DevFlow Studio), technology proper names (JavaScript, AGENTS.md, CSS, JSON-LD), and technical identifiers in their original form.

---

## Agent Prompt Guide

When prompting the AI to build UI with this design system, say:
> "Referencing `DESIGN.md`, create a [component] using the soft-elevation card pattern, gradient heading, and primary/accent color palette on the light theme."

To add animations:
> "Apply the scroll-reveal animation pattern from `skills/animation-enhancer.md` to the new section."

To optimize SEO:
> "Run the `seo-optimizer` skill on `blog/index.html`."

---

*Version 2.0.0 | DevFlow Studio Design System — Light Theme*
