// ============================================================
// DevFlow Studio — Tools JavaScript
// Real, working browser-based developer utilities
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
    { threshold: 0.1 }
  );
  document.querySelectorAll('[data-animate]').forEach((el) => {
    el.classList.add('will-animate');
    observer.observe(el);
  });
};

// ── Navbar Scroll ──────────────────────────────────────────
const initNavbar = () => {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  }, { passive: true });
  nav.classList.toggle('nav--scrolled', window.scrollY > 50);
};

// ── Tool Switcher ──────────────────────────────────────────
const initToolSwitcher = () => {
  const sidebarItems = document.querySelectorAll('.sidebar-nav-item');
  const panels = document.querySelectorAll('.tool-panel');

  const switchTool = (toolId) => {
    sidebarItems.forEach((item) => {
      item.classList.toggle('active', item.dataset.tool === toolId);
    });
    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${toolId}`);
    });
  };

  sidebarItems.forEach((item) => {
    item.addEventListener('click', () => switchTool(item.dataset.tool));
  });

  // Footer tool links
  document.querySelectorAll('[data-tool-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchTool(link.dataset.toolLink);
      document.getElementById('tools-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
};

// ── Utility: Show Copied Badge ─────────────────────────────
const showCopied = (badgeId) => {
  const badge = document.getElementById(badgeId);
  if (!badge) return;
  badge.classList.add('show');
  setTimeout(() => badge.classList.remove('show'), 2000);
};

const copyToClipboard = (text, badgeId) => {
  navigator.clipboard.writeText(text).then(() => showCopied(badgeId));
};

// ── Tool 1: JSON Formatter ─────────────────────────────────
const initJsonTool = () => {
  const input = document.getElementById('json-input');
  const output = document.getElementById('json-output');
  const stats = document.getElementById('json-stats');

  const updateStats = (text) => {
    try {
      const parsed = JSON.parse(text);
      const keys = JSON.stringify(parsed).match(/"[^"]+"\s*:/g)?.length || 0;
      stats.innerHTML = `
        <span class="stat-pill">📊 <strong>${text.length}</strong> chars</span>
        <span class="stat-pill">🔑 <strong>${keys}</strong> keys</span>
        <span class="stat-pill">✅ <strong>Valid</strong> JSON</span>
      `;
    } catch {
      stats.innerHTML = `<span class="stat-pill" style="color:var(--color-error)">❌ Invalid JSON</span>`;
    }
  };

  document.getElementById('json-format-btn')?.addEventListener('click', () => {
    try {
      const parsed = JSON.parse(input.value);
      const formatted = JSON.stringify(parsed, null, 2);
      output.textContent = formatted;
      output.style.color = 'var(--color-accent-light)';
      updateStats(input.value);
    } catch (e) {
      output.textContent = `❌ Error: ${e.message}`;
      output.style.color = 'var(--color-error)';
      stats.innerHTML = '';
    }
  });

  document.getElementById('json-minify-btn')?.addEventListener('click', () => {
    try {
      const parsed = JSON.parse(input.value);
      const minified = JSON.stringify(parsed);
      output.textContent = minified;
      output.style.color = 'var(--color-accent-light)';
      updateStats(input.value);
    } catch (e) {
      output.textContent = `❌ Error: ${e.message}`;
      output.style.color = 'var(--color-error)';
    }
  });

  document.getElementById('json-copy-btn')?.addEventListener('click', () => {
    if (output.textContent && output.textContent !== 'Formatted JSON will appear here...') {
      copyToClipboard(output.textContent, 'json-copied');
    }
  });

  document.getElementById('json-clear-btn')?.addEventListener('click', () => {
    input.value = '';
    output.textContent = 'Formatted JSON will appear here...';
    stats.innerHTML = '';
    output.style.color = '';
  });

  // Live validation on type
  input?.addEventListener('input', () => {
    if (input.value.trim()) updateStats(input.value);
  });
};

// ── Tool 2: Base64 Encoder/Decoder ────────────────────────
const initBase64Tool = () => {
  const input = document.getElementById('b64-input');
  const output = document.getElementById('b64-output');
  const stats = document.getElementById('b64-stats');

  const updateStats = (inputLen, outputLen) => {
    const ratio = inputLen > 0 ? ((outputLen / inputLen) * 100).toFixed(0) : 0;
    stats.innerHTML = `
      <span class="stat-pill">📥 <strong>${inputLen}</strong> chars input</span>
      <span class="stat-pill">📤 <strong>${outputLen}</strong> chars output</span>
      <span class="stat-pill">📊 <strong>${ratio}%</strong> ratio</span>
    `;
  };

  document.getElementById('b64-encode-btn')?.addEventListener('click', () => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(input.value)));
      output.textContent = encoded;
      updateStats(input.value.length, encoded.length);
    } catch (e) {
      output.textContent = `❌ Encode failed: ${e.message}`;
    }
  });

  document.getElementById('b64-decode-btn')?.addEventListener('click', () => {
    try {
      const decoded = decodeURIComponent(escape(atob(input.value.trim())));
      output.textContent = decoded;
      updateStats(input.value.length, decoded.length);
    } catch (e) {
      output.textContent = `❌ Decode failed — is this valid Base64?`;
    }
  });

  document.getElementById('b64-copy-btn')?.addEventListener('click', () => {
    if (output.textContent && !output.textContent.startsWith('Result')) {
      copyToClipboard(output.textContent, 'b64-copied');
    }
  });

  document.getElementById('b64-swap-btn')?.addEventListener('click', () => {
    const outText = output.textContent;
    if (outText && !outText.startsWith('Result') && !outText.startsWith('❌')) {
      input.value = outText;
      output.textContent = 'Result will appear here...';
      stats.innerHTML = '';
    }
  });
};

// ── Tool 3: Gradient Generator ────────────────────────────
const initGradientTool = () => {
  const preview = document.getElementById('gradient-preview');
  const output = document.getElementById('grad-output');
  const color1 = document.getElementById('grad-color1');
  const color2 = document.getElementById('grad-color2');
  const type = document.getElementById('grad-type');
  const angleInput = document.getElementById('grad-angle');
  const angleVal = document.getElementById('grad-angle-val');

  const updateGradient = () => {
    const c1 = color1.value;
    const c2 = color2.value;
    const t = type.value;
    const angle = angleInput.value;
    angleVal.textContent = `${angle}°`;

    let css = '';
    if (t === 'linear') {
      css = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
    } else if (t === 'radial') {
      css = `radial-gradient(circle, ${c1}, ${c2})`;
    } else {
      css = `conic-gradient(from ${angle}deg, ${c1}, ${c2}, ${c1})`;
    }

    preview.style.background = css;
    output.textContent = `background: ${css};`;
  };

  [color1, color2, type, angleInput].forEach((el) => {
    el?.addEventListener('input', updateGradient);
  });

  document.getElementById('grad-copy-css-btn')?.addEventListener('click', () => {
    copyToClipboard(output.textContent, 'grad-copied');
  });

  document.getElementById('grad-random-btn')?.addEventListener('click', () => {
    const randomHex = () => '#' + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
    color1.value = randomHex();
    color2.value = randomHex();
    angleInput.value = Math.floor(Math.random() * 360);
    updateGradient();
  });

  updateGradient(); // Initialize
};

// ── Tool 4: Color Palette Generator ───────────────────────
const hexToHsl = (hex) => {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      default: h = ((r - g) / d + 4) / 6;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
};

const hslToHex = (h, s, l) => {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return '#' + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
};

const getLuminance = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const initPaletteTool = () => {
  const baseInput = document.getElementById('palette-base');
  const modeSelect = document.getElementById('palette-mode');
  const display = document.getElementById('palette-display');
  const output = document.getElementById('palette-output');

  let currentPalette = [];

  const generatePalette = () => {
    const hex = baseInput.value;
    const [h, s, l] = hexToHsl(hex);
    const mode = modeSelect.value;
    let colors = [];

    if (mode === 'analogous') {
      colors = [-40, -20, 0, 20, 40].map((offset) => hslToHex((h + offset + 360) % 360, s, l));
    } else if (mode === 'complementary') {
      colors = [hex, hslToHex((h + 30) % 360, s, l), hslToHex((h + 180) % 360, s, l), hslToHex((h + 210) % 360, s, l), hslToHex((h + 150) % 360, s, l)];
    } else if (mode === 'triadic') {
      colors = [hex, hslToHex((h + 60) % 360, s, l), hslToHex((h + 120) % 360, s, l), hslToHex((h + 180) % 360, s, l), hslToHex((h + 240) % 360, s, l)];
    } else { // shades
      colors = [hslToHex(h, s, 20), hslToHex(h, s, 35), hslToHex(h, s, 50), hslToHex(h, s, 65), hslToHex(h, s, 80)];
    }

    currentPalette = colors;
    renderPalette(colors);
    renderCSSOutput(colors);
  };

  const renderPalette = (colors) => {
    display.innerHTML = '';
    colors.forEach((color, i) => {
      const lum = getLuminance(color);
      const textColor = lum > 0.4 ? '#000' : '#fff';
      const swatch = document.createElement('div');
      swatch.className = 'palette-swatch';
      swatch.style.background = color;
      swatch.style.color = textColor;
      swatch.textContent = color.toUpperCase();
      swatch.setAttribute('role', 'listitem');
      swatch.setAttribute('aria-label', `Color ${color}. Click to copy.`);
      swatch.setAttribute('tabindex', '0');
      swatch.title = `Click to copy ${color}`;

      const copySwatch = () => {
        navigator.clipboard.writeText(color).then(() => {
          swatch.textContent = '✓ Copied!';
          setTimeout(() => { swatch.textContent = color.toUpperCase(); }, 1500);
        });
      };

      swatch.addEventListener('click', copySwatch);
      swatch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copySwatch(); }
      });
      display.appendChild(swatch);
    });
  };

  const renderCSSOutput = (colors) => {
    const vars = colors.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n');
    output.textContent = `:root {\n${vars}\n}`;
  };

  document.getElementById('palette-generate-btn')?.addEventListener('click', generatePalette);
  baseInput?.addEventListener('input', generatePalette);
  modeSelect?.addEventListener('change', generatePalette);

  document.getElementById('palette-copy-css-btn')?.addEventListener('click', () => {
    copyToClipboard(output.textContent, 'palette-copied');
  });

  generatePalette(); // Initialize
};

// ── Initialize All ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initNavbar();
  initToolSwitcher();
  initJsonTool();
  initBase64Tool();
  initGradientTool();
  initPaletteTool();
});
