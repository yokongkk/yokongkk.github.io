# Event Photos (`assets/photos/`)

Drop real `.jpg` or `.png` photos into this folder. Until real files are added, the website automatically renders clean minimalist typographic SVG placeholders with zero broken image icons.

## Default Featured Photo Filenames (Shown on `index.html` & `events.html`)

| Event | Default Filename |
| :--- | :--- |
| Berlin Science Week 2026 — Multiscale Human Touchpoints | `berlin-2026-1.jpg` |
| Human Cell Atlas (HCA) General Meeting 2025 (Singapore) | `hca-singapore-2025-1.jpg` |
| NIH–CZI Junior Investigators Atlas Builders (2023) | `nci-atlas-builders-2023-1.jpg` |

## Adding Multiple Photos per Event (`events.html`)

1. Place additional photos in this directory (for example, `berlin-2026-2.jpg`, `berlin-2026-3.jpg`, `hca-singapore-2025-2.jpg`).
2. Open `js/data.js` and add each photo object to the corresponding event's `photos` array inside `EVENTS_GALLERY`:

```javascript
photos: [
  {
    src: "assets/photos/berlin-2026-1.jpg",
    alt: "Multiscale Human Touchpoints demo at Berlin Science Week 2026",
    caption: "Live HRA–HuBMAP × HPO demonstration at BIH @ Charité, Berlin."
  },
  {
    src: "assets/photos/berlin-2026-2.jpg",
    alt: "Exhibition poster session at Berlin Science Week 2026",
    caption: "Discussing cross-scale anatomy and phenotype linkages with attendees."
  }
]
```

Every photo automatically appears in the responsive gallery on `events.html` and supports click-to-lightbox zoom.
