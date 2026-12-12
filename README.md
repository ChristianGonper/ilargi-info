# ILARGI — Project Overview & Public Showcase

Public static showcase website for **ILARGI** (*Interactive Lunar Analyzer for Radiance, Geometry, and Intervisibility*), selected as a **Global Nominee (Bilbao)** in the **NASA Space Apps Challenge 2026** (*Lunar Landing Site Navigator*).

**[Open the showcase (English)](https://christiangonper.github.io/ilargi-info/)** · **[Abrir en español](https://christiangonper.github.io/ilargi-info/?lang=es)** · **[Try the live app](https://ilargi.pages.dev/)** · **[Watch demo video](https://youtu.be/WsDkvYXPDQI)** · **[Application source code](https://github.com/ChristianGonper/ilargi)**

![ILARGI web application home screen](assets/images/app-home.png)

## Why this repository exists

The official NASA Space Apps Challenge submission page is restricted to signed-in participants, making it inaccessible to the general public. This standalone static site mirrors and presents the complete project documentation publicly—without mixing static showcase content into the main application repository ([`ChristianGonper/ilargi`](https://github.com/ChristianGonper/ilargi)).

## What the site includes

- **Bilingual experience (`EN` / `ES`):** Defaults to English with instant switching to Spanish (`?lang=es`) and persisted language preference.
- **Complete project overview:** Summary, dual-mode breakdown (*Mission Analysis* and *Explore with ILARGI*), embedded YouTube demonstration, and the *Lunar Landing Site Navigator* challenge brief.
- **Technical deep dive (sections 00–08):** Physics backbone (NAIF SPICE + LRO LOLA DEMs in the local ENU frame), system architecture, technology stack, AI-assisted engineering workflow, JPL Horizons validation benchmarks, and future roadmap.
- **Interactive media viewer:** Full-resolution screenshots and technical diagrams with an accessible zoom lightbox and keyboard navigation.
- **Full data provenance:** Direct links to all 11 NASA datasets and 7 partner/literature references used in ILARGI.

## Repository structure

```text
.
├── index.html                  # Semantic HTML5 shell, SEO/OpenGraph metadata, lightbox dialog
├── styles/
│   ├── tokens.css              # Palette, typography, spacing, and motion tokens
│   ├── base.css                # Reset, dark color-scheme, typography, accessibility helpers
│   ├── layout.css              # Sticky header, hero, reading grid, sticky outline, footer
│   └── components.css          # Buttons, language toggle, video embed, figures, metrics, lightbox
├── scripts/
│   ├── main.js                 # Bootstrap, language state, URL synchronization
│   ├── render.js               # Modular DOM renderer
│   ├── navigation.js           # IntersectionObserver scroll-spy and mobile outline
│   ├── lightbox.js             # Accessible image viewer (Esc, arrow keys, backdrop close)
│   ├── data/links.js           # Shared external links, NASA/partner references, asset paths
│   └── i18n/                   # Complete English (en.js) and Spanish (es.js) dictionaries
├── assets/images/              # Application screenshots, mascot artwork, and technical diagrams
└── .github/workflows/pages.yml # Automated GitHub Pages deployment on push to main
```

## Local preview

The site uses pure HTML, Vanilla CSS, and native ES modules with no build step. Serve it with any local HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` (or `http://localhost:8000/?lang=es`).

## Deployment

Every push to `main` automatically deploys the static site to GitHub Pages via [`.github/workflows/pages.yml`](.github/workflows/pages.yml) at [https://christiangonper.github.io/ilargi-info/](https://christiangonper.github.io/ilargi-info/).
