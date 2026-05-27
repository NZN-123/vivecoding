# AGENTS.md — DevFlow Studio

> This file is the **AI instruction layer** for this repository.
> It is written for AI coding agents (Antigravity, Claude, Cursor, Copilot, etc.)
> to understand project conventions without repeated prompting.

---

## Project Overview & Agent Role

**DevFlow Studio** is an AI-native, vibe-coded portfolio and resource hub for developers.
It consists of three interconnected static websites:

| Site | Path | Purpose |
|------|------|---------|
| Main | `index.html` | Landing page / portfolio showcase |
| Blog | `blog/index.html` | Dev articles and tutorials |
| Tools | `tools/index.html` | Developer utility tools |

**Your role:** You are an expert frontend developer specializing in modern vanilla HTML/CSS/JS
with a strong eye for premium, editorial light-theme UI design featuring soft elevation shadows
and purple-cyan accents. You know the `DESIGN.md` file by heart and always reference it before
touching any visual code.

**Language:** User-facing site copy is in **Korean (한국어)**. Keep brand names, technology
proper names, and technical identifiers in their original form.

---

## Commands

```bash
# Start local dev server (Python)
python3 -m http.server 8080

# Or using Node.js
npx -y serve . -p 8080

# Validate HTML
npx -y html-validate "**/*.html"

# Check for broken links (simple)
grep -r "href=" . --include="*.html" | grep -v "http" | grep -v "#"
```

---

## Project Structure

```
vivecoding/
├── AGENTS.md              # ← You are here. AI instructions.
├── DESIGN.md              # Design system tokens and guidelines
├── skills/                # Agent skill definitions (YAML+Markdown)
│   ├── component-builder.md
│   ├── seo-optimizer.md
│   └── animation-enhancer.md
├── index.html             # Main site entry point
├── style.css              # Global design system styles (DO NOT fragment)
├── main.js                # Main site interactions
├── blog/
│   ├── index.html
│   └── blog.js
└── tools/
    ├── index.html
    └── tools.js
```

**Non-obvious conventions:**
- `style.css` is the single source of truth for ALL visual styles. Never create additional `.css` files.
- Each HTML file has its own inline `<script>` only for page-specific micro-logic.
  Shared logic lives in the relevant `.js` file.
- All pages link back to `style.css` with `../style.css` (for subdirectories).

---

## Coding Conventions & Style

### HTML
```html
<!-- ✅ DO: Semantic elements, descriptive IDs, proper heading hierarchy -->
<section id="hero-section" aria-label="Hero">
  <h1 class="hero-title">...</h1>
</section>

<!-- ❌ DON'T: Divs everywhere, non-descriptive IDs, skip heading levels -->
<div id="d1"><div id="d2">...</div></div>
```

### CSS
```css
/* ✅ DO: Use CSS custom properties from DESIGN.md tokens */
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

/* ❌ DON'T: Hardcode hex values or magic numbers inline */
.card { background: #fff; border-radius: 16px; }
```

### JavaScript
```js
// ✅ DO: Use const/let, modern APIs, descriptive names
const initScrollAnimation = () => {
  const observer = new IntersectionObserver(handleVisibility, { threshold: 0.1 });
  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
};

// ❌ DON'T: Use var, jQuery, or inline event handlers
```

---

## Boundaries & Constraints

- **NEVER** use external CSS frameworks (Bootstrap, Tailwind, etc.)
- **NEVER** use JavaScript frameworks (React, Vue, Angular, etc.)
- **NEVER** commit API keys or secrets
- **NEVER** modify `AGENTS.md` or `DESIGN.md` without explicit user instruction
- **NEVER** add external font imports beyond what's already in `style.css`
- **ASK** before deleting any existing file
- **ASK** before restructuring the folder layout
- Always keep inline styles to an absolute minimum; prefer CSS classes

---

## Testing & Git Workflow

1. After any change, validate with `python3 -m http.server 8080` and visually check all 3 pages.
2. Check that nav links between sites work correctly (relative paths).
3. Confirm mobile layout looks correct (use browser DevTools responsive mode).
4. Commit messages: use [conventional commits](https://www.conventionalcommits.org/)
   - `feat: add hero animation`
   - `fix: correct mobile nav overflow`
   - `style: update card hover glow`
   - `docs: update AGENTS.md with new constraint`

---

## Design Quick Reference

> See `DESIGN.md` for full token reference. Key values:

| Token | Value |
|-------|-------|
| Primary | `#7C3AED` |
| Accent | `#06B6D4` |
| Background | `#FFFFFF` |
| Background Alt | `#F7F7FB` |
| Surface | `#FFFFFF` |
| Text | `#18172B` |
| Border | `#E5E4EF` |
| Font (heading) | `Outfit` |
| Font (body) | `Inter` |

---

*Last updated: 2026-05-27 | Maintained by: DevFlow Studio team*
