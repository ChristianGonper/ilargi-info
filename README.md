# ILARGI — Public Project Showcase

Public static showcase website for **ILARGI** (*Interactive Lunar Analyzer for Radiance, Geometry, and Intervisibility*), created for the **NASA Space Apps Challenge 2026** (*Lunar Landing Site Navigator*).

This repository is intentionally maintained separately from the main application source repository ([`ChristianGonper/ilargi`](https://github.com/ChristianGonper/ilargi)) so that the complete project overview, demonstration video, architecture, validation results, and NASA data references remain publicly accessible without modifying the codebase under evaluation.

## Live Links

- **Project Showcase:** `https://christiangonper.github.io/ilargi-info/`
- **Interactive Web App:** [https://ilargi.pages.dev/](https://ilargi.pages.dev/)
- **Video Demonstration:** [https://youtu.be/WsDkvYXPDQI](https://youtu.be/WsDkvYXPDQI)
- **Main Source Code:** [https://github.com/ChristianGonper/ilargi](https://github.com/ChristianGonper/ilargi)

## Structure

- `index.html`: Semantic HTML5 entry point and metadata.
- `styles/`: Modular Vanilla CSS (`tokens.css`, `base.css`, `layout.css`, `components.css`).
- `scripts/`: Native ES modules for rendering (`render.js`), sticky outline scroll-spy (`navigation.js`), image lightbox (`lightbox.js`), and bilingual content (`i18n/en.js`, `i18n/es.js`).
- `assets/images/`: Screenshots, mascot artwork, and scientific/system diagrams.
- `.github/workflows/pages.yml`: Automated GitHub Pages deployment.

## Local Preview

Because the site uses native ES modules (`type="module"`), serve it over any local HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
