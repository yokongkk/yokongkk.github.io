# Yongxin Kong — Academic Website (`yokongkk.github.io`)

Minimalist, fast-scanning multi-page static academic website for **Dr. Yongxin Kong** (`https://yokongkk.github.io/`), modeled on `kexinhuang.com` with a pure `#FFFFFF` single-column editorial layout (`max-width: 760px`).

## File Structure

```text
yokongkk.github.io/
├── .nojekyll
├── index.html          # Lean Home: Bio + 3 Questions + Collaborators + What's New + 5 Flagship Pubs + 3 Event Photos
├── research.html       # Deep Dive: 3 Research Themes (with 2 SVG diagrams) + Full Pubs by Year + Open-Source Code/Data
├── events.html         # Multi-photo gallery & stories for Berlin Science Week, HCA Singapore, and NCI Atlas Builders
├── css/
│   └── styles.css      # Pure white canvas, Inter/system typography, clean slash-links, responsive photo grid + lightbox
├── js/
│   ├── data.js         # Single config file for links, ORCID, news, publications, and event photo arrays
│   └── main.js         # Lightbox zoom, inline BibTeX toggle/copy on research.html, graceful SVG image fallbacks
├── assets/
│   ├── img/
│   │   └── avatar-placeholder.svg        # Minimal monogram fallback until profile.jpg is dropped in
│   ├── photos/
│   │   └── README.md                     # Instructions for dropping real .jpg/.png event photos
│   ├── diagrams/
│   │   ├── hraftu-pipeline.svg           # Rendered only on research.html
│   │   └── atlas-audit-bridge.svg        # Rendered only on research.html
│   └── cv/
│       └── README.md                     # Instructions for adding Yongxin_Kong_CV.pdf
├── robots.txt
├── sitemap.xml
└── README.md
```

## Local Preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/` (`index.html`, `research.html`, and `events.html`).

## Adding Personal Assets & Updating Content

1. **Portrait Photo**: Drop your photo at `assets/img/profile.jpg`. It loads automatically (falling back to `assets/img/avatar-placeholder.svg` when absent).
2. **Event Photos**: Drop real `.jpg` files into `assets/photos/` matching `berlin-2026-1.jpg`, `hca-singapore-2025-1.jpg`, and `nci-atlas-builders-2023-1.jpg` (or add more photos per event inside `EVENTS_GALLERY` in `js/data.js`; see `assets/photos/README.md`). Until real files exist, clean typographic SVG placeholders display automatically.
3. **CV PDF**: Place `Yongxin_Kong_CV.pdf` in `assets/cv/` and set `SITE_CONFIG.cvAvailable = true` in `js/data.js`.
4. **ORCID**: Paste your ORCID URL into `SITE_CONFIG.orcidUrl` in `js/data.js` (auto-hidden when empty).

## Deploying to GitHub Pages

```bash
git init -b main
git add .nojekyll index.html research.html events.html css js assets robots.txt sitemap.xml README.md
git commit -m "Deploy minimalist academic website (yokongkk.github.io)"
git remote add origin git@github.com:yokongkk/yokongkk.github.io.git
git push -u origin main
```

In GitHub repository settings (`Settings → Pages`), set **Source** to **Deploy from a branch**, Branch: `main`, Folder: `/ (root)`.
