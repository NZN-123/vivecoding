---
name: seo-optimizer
description: "Add or audit SEO metadata for any HTML page: title tags, meta descriptions, Open Graph tags, Twitter cards, canonical URLs, structured data (JSON-LD), heading hierarchy, and semantic HTML. Trigger when creating a new page or when asked to optimize SEO."
version: "1.0.0"
---

# SEO Optimizer Skill

Use this skill when creating a new HTML page or when improving SEO on existing pages.
Run through the entire checklist systematically.

---

## Step-by-Step Process

1. **Audit existing `<head>`** — check for missing or duplicate meta tags.
2. **Set page-specific title** — follow the `[Page Name] | DevFlow Studio` pattern.
3. **Write meta description** — 150–160 chars, action-oriented, includes keyword.
4. **Add Open Graph tags** — for social sharing previews.
5. **Add Twitter Card tags** — for Twitter/X sharing.
6. **Set canonical URL** — prevent duplicate content issues.
7. **Check heading hierarchy** — exactly one `<h1>` per page.
8. **Add JSON-LD structured data** — Website + BreadcrumbList minimum.
9. **Verify semantic HTML** — `<main>`, `<article>`, `<section>`, `<aside>`, `<nav>`, `<footer>`.
10. **Add `lang` attribute** to `<html>` tag.

---

## Required `<head>` Template

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  
  <!-- Primary SEO -->
  <title>[Page Name] | DevFlow Studio</title>
  <meta name="description" content="[150-160 char description with primary keyword]">
  <meta name="keywords" content="[comma, separated, keywords]">
  <meta name="author" content="DevFlow Studio">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://devflow.studio/[path]">

  <!-- Open Graph (Facebook, LinkedIn) -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="[Page Name] | DevFlow Studio">
  <meta property="og:description" content="[Same as meta description]">
  <meta property="og:url" content="https://devflow.studio/[path]">
  <meta property="og:image" content="https://devflow.studio/assets/og-image.png">
  <meta property="og:site_name" content="DevFlow Studio">
  <meta property="og:locale" content="en_US">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@devflowstudio">
  <meta name="twitter:title" content="[Page Name] | DevFlow Studio">
  <meta name="twitter:description" content="[Same as meta description]">
  <meta name="twitter:image" content="https://devflow.studio/assets/og-image.png">

  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta name="theme-color" content="#7C3AED">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  
  <!-- Styles -->
  <link rel="stylesheet" href="/style.css">
</head>
```

---

## JSON-LD Structured Data Templates

### Website (add to all pages)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "DevFlow Studio",
  "url": "https://devflow.studio",
  "description": "AI-native developer portfolio and resource hub",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://devflow.studio/tools?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
</script>
```

### Article (for blog posts)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "[Article Title]",
  "description": "[Article Description]",
  "author": { "@type": "Person", "name": "[Author Name]" },
  "datePublished": "[ISO 8601 date]",
  "publisher": {
    "@type": "Organization",
    "name": "DevFlow Studio",
    "logo": { "@type": "ImageObject", "url": "https://devflow.studio/logo.png" }
  }
}
</script>
```

---

## SEO Checklist

- [ ] `<html lang="en">` set
- [ ] Unique `<title>` tag (max 60 chars)
- [ ] `<meta name="description">` (150-160 chars)
- [ ] Exactly one `<h1>` on the page
- [ ] Heading hierarchy: h1 → h2 → h3 (no skips)
- [ ] All images have descriptive `alt` attributes
- [ ] All images have `loading="lazy"` (except LCP hero image)
- [ ] `<main>` wraps primary content
- [ ] All links have descriptive text (not "click here")
- [ ] Open Graph tags present
- [ ] Twitter Card tags present
- [ ] Canonical URL set
- [ ] JSON-LD Website schema present
- [ ] Page loads in under 2 seconds (no render-blocking resources)
