# ⚡ DevFlow Studio

> **AI-Native Developer Hub** — Vibe coded with AGENTS.md, DESIGN.md, and SKILL files.

[![Vibe Coded](https://img.shields.io/badge/Vibe%20Coded-AI%20Native-7C3AED?style=flat-square)](./AGENTS.md)
[![Design System](https://img.shields.io/badge/Design-DESIGN.md-06B6D4?style=flat-square)](./DESIGN.md)
[![Skills](https://img.shields.io/badge/Skills-3%20SKILL%20Files-10B981?style=flat-square)](./skills/)
[![License](https://img.shields.io/badge/License-MIT-A78BFA?style=flat-square)](#)

---

## 🌐 Sites

| Site | Path | Description |
|------|------|-------------|
| **Main** | `index.html` | Landing page — portfolio, features, project showcase |
| **Blog** | `blog/index.html` | Dev articles, tutorials, filter & search |
| **Tools** | `tools/index.html` | Browser-based dev utilities (JSON, Base64, Gradient, Palette) |

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone <your-repo-url>
cd vivecoding

# Start local dev server
python3 -m http.server 8080

# Then open in browser:
# Main:  http://localhost:8080/
# Blog:  http://localhost:8080/blog/
# Tools: http://localhost:8080/tools/
```

---

## 📁 Repository Structure

```
vivecoding/
├── AGENTS.md              # AI agent instructions (read this first!)
├── DESIGN.md              # Design system tokens + guidelines
├── README.md              # This file
├── skills/
│   ├── component-builder.md   # Skill: Build UI components
│   ├── seo-optimizer.md       # Skill: Optimize SEO metadata
│   └── animation-enhancer.md  # Skill: Add scroll & hover animations
├── index.html             # Main landing page
├── style.css              # Global design system (single source of truth)
├── main.js                # Main site JS (animations, parallax, counters)
├── blog/
│   ├── index.html         # Blog with filter tabs + search
│   └── blog.js
└── tools/
    ├── index.html         # Developer utility tools
    └── tools.js
```

---

## 🤖 AI-Native Files

### `AGENTS.md`
The instruction layer for AI coding agents. Defines the project role, commands, structure, coding conventions, and hard boundaries. Read by Antigravity, Claude, Cursor, Copilot, and any other agent working on this repo.

### `DESIGN.md`
The design source of truth. Contains YAML design tokens (colors, spacing, typography, shadows) and human-readable guidelines for the glassmorphism dark theme. All CSS `var()` values map back to this file.

### `skills/` Directory
Reusable SKILL.md files that teach AI agents specific repeatable tasks:

| Skill | When to Use |
|-------|-------------|
| `component-builder.md` | Creating new UI sections, cards, navbars |
| `seo-optimizer.md` | Adding/auditing SEO meta tags and JSON-LD |
| `animation-enhancer.md` | Adding scroll-reveal, counters, typewriter effects |

---

## 🎨 Design System

**Theme:** Neon Noir Glassmorphism

| Token | Value | Use |
|-------|-------|-----|
| `--color-primary` | `#7C3AED` | CTAs, highlights |
| `--color-accent` | `#06B6D4` | Secondary accents |
| `--color-bg` | `#0A0A0F` | Page background |
| Font Heading | `Outfit` 800 | All headings |
| Font Body | `Inter` 400 | Body text |

See [`DESIGN.md`](./DESIGN.md) for the complete token reference.

---

## ⚡ Developer Tools (in `/tools/`)

| Tool | Description |
|------|-------------|
| 📋 JSON Formatter | Format, validate, and minify JSON with live error detection |
| 🔐 Base64 Encoder | Encode/decode text to/from Base64 with swap functionality |
| 🌈 Gradient Generator | CSS gradient preview with angle, type, and randomize controls |
| 🎨 Color Palette | Generate analogous, complementary, triadic, or shade palettes |

---

## 🛠 Tech Stack

- **Zero dependencies** — Vanilla HTML5, CSS3, ES2024 JavaScript
- **No build step** — Open in browser, works immediately
- **Single CSS file** — `style.css` is the only stylesheet
- **Semantic HTML** — Proper ARIA, heading hierarchy, landmark roles
- **SEO ready** — JSON-LD, OG tags, Twitter cards on every page

---

## 📖 Using AI Agents with This Repo

```
"Referencing AGENTS.md and DESIGN.md, add a testimonials section
 using the component-builder skill. Apply the animation-enhancer
 skill for scroll-reveal."
```

The AI will:
1. Read `AGENTS.md` for project constraints and conventions
2. Read `DESIGN.md` for exact color tokens and component patterns
3. Apply the relevant `skills/*.md` for specialized tasks

---

## 📝 License

MIT — Free to use, fork, and learn from.

---

*Built with ❤️ and AI · DevFlow Studio 2026*
