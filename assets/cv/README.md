# Curriculum Vitae Archive

Place your compiled CV PDF in this directory with the filename:

```text
assets/cv/Yongxin_Kong_CV.pdf
```

Then open `js/data.js` and update `SITE_CONFIG.cvAvailable` from `false` to `true`:

```javascript
cvPdfPath: "assets/cv/Yongxin_Kong_CV.pdf",
cvAvailable: true
```

When `cvAvailable` is `false`, clicking **CV (PDF)** in the site navigation displays an inline notice with a direct `mailto:yokong@iu.edu` request link instead of a 404 error.
