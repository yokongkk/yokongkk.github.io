import {
  SITE_CONFIG,
  WHATS_NEW,
  PUBLICATIONS,
  RESEARCH_THEMES,
  OPEN_SOURCE_ITEMS,
  EVENTS_GALLERY
} from "./data.js?v=20261208";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getCvHref() {
  return SITE_CONFIG.cvAvailable
    ? SITE_CONFIG.cvPdfPath
    : `mailto:${SITE_CONFIG.email}?subject=CV%20Request`;
}

/**
 * Generates a clean, minimalist neutral-gray/navy typographic SVG data URI
 * shown when an event photo .jpg has not yet been dropped into assets/photos/.
 */
function buildEventPlaceholderSvg(title, cityYear) {
  const safeTitle = escapeHtml(title);
  const safeMeta = escapeHtml(cityYear);

  const words = title.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = (current + " " + word).trim();
    if (candidate.length <= 28 || current === "") {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  const clampedLines = lines.slice(0, 3);
  const startY = clampedLines.length === 3 ? 148 : 162;
  const titleSvg = clampedLines
    .map(
      (line, idx) =>
        `<text x="40" y="${startY + idx * 28}" fill="#1E3A5F" font-family="'Open Sans', -apple-system, BlinkMacSystemFont, sans-serif" font-size="19.5" font-weight="600">${escapeHtml(line)}</text>`
    )
    .join("");
  const metaY = startY + clampedLines.length * 28 + 14;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" role="img" aria-label="${safeTitle}">
    <rect width="480" height="360" fill="#F3F4F6"/>
    <rect x="14" y="14" width="452" height="332" rx="6" fill="none" stroke="#D1D5DB" stroke-width="1.25"/>
    <line x1="40" y1="${startY - 34}" x2="88" y2="${startY - 34}" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round"/>
    ${titleSvg}
    <text x="40" y="${metaY}" fill="#4B5563" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13.5">${safeMeta}</text>
    <text x="40" y="316" fill="#9CA3AF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5">Photo placeholder · drop .jpg in assets/photos/</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/* =========================================================================
   Shared Header CV Link & Image Fallback Utilities
   ========================================================================= */
function initHeaderCvLinks() {
  const cvHref = getCvHref();
  document.querySelectorAll("[data-cv-link]").forEach((anchor) => {
    anchor.setAttribute("href", cvHref);
    if (SITE_CONFIG.cvAvailable) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    } else {
      anchor.removeAttribute("target");
      anchor.removeAttribute("rel");
    }
  });
}

function attachAvatarFallback(imgEl) {
  if (!imgEl) return;
  const applyFallback = () => {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "true";
    imgEl.src = SITE_CONFIG.avatarFallbackPath;
  };
  imgEl.addEventListener("error", applyFallback);
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    applyFallback();
  }
}

function attachPhotoFallback(imgEl, title, cityYear) {
  if (!imgEl) return;
  const applyFallback = () => {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "true";
    imgEl.src = buildEventPlaceholderSvg(title, cityYear);
  };
  imgEl.addEventListener("error", applyFallback);
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    applyFallback();
  }
}

/* =========================================================================
   Lightbox Modal for Event Photos (index.html & events.html)
   ========================================================================= */
let lightboxState = {
  items: [],
  currentIndex: 0
};

function ensureLightboxDom() {
  let modal = document.getElementById("photo-lightbox");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "photo-lightbox";
  modal.className = "lightbox";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Event photo viewer");
  modal.hidden = true;

  modal.innerHTML = `
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <div class="lightbox-dialog">
      <button type="button" class="lightbox-close" data-lightbox-close aria-label="Close photo">&times;</button>
      <div class="lightbox-media-wrap">
        <button type="button" class="lightbox-nav lightbox-prev" data-lightbox-prev aria-label="Previous photo">&lsaquo;</button>
        <img id="lightbox-img" class="lightbox-img" src="" alt="" />
        <button type="button" class="lightbox-nav lightbox-next" data-lightbox-next aria-label="Next photo">&rsaquo;</button>
      </div>
      <div class="lightbox-meta">
        <div class="lightbox-header-line">
          <div id="lightbox-title" class="lightbox-title"></div>
          <a id="lightbox-link" class="lightbox-link" href="" target="_blank" rel="noopener noreferrer" hidden></a>
        </div>
        <div id="lightbox-caption" class="lightbox-caption"></div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  modal.querySelector("[data-lightbox-prev]").addEventListener("click", () => {
    stepLightbox(-1);
  });

  modal.querySelector("[data-lightbox-next]").addEventListener("click", () => {
    stepLightbox(1);
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  return modal;
}

function renderLightboxCurrent() {
  const modal = ensureLightboxDom();
  const item = lightboxState.items[lightboxState.currentIndex];
  if (!item) return;

  const img = modal.querySelector("#lightbox-img");
  const titleEl = modal.querySelector("#lightbox-title");
  const linkEl = modal.querySelector("#lightbox-link");
  const captionEl = modal.querySelector("#lightbox-caption");
  const prevBtn = modal.querySelector("[data-lightbox-prev]");
  const nextBtn = modal.querySelector("[data-lightbox-next]");

  img.src = item.renderedSrc;
  img.alt = item.alt || item.title;
  titleEl.textContent = item.title;
  captionEl.textContent = item.caption || "";

  if (linkEl) {
    if (item.linkUrl) {
      linkEl.href = item.linkUrl;
      linkEl.textContent = `${item.linkLabel || "Event Page"} ↗`;
      linkEl.hidden = false;
    } else {
      linkEl.hidden = true;
    }
  }

  const multiple = lightboxState.items.length > 1;
  prevBtn.hidden = !multiple;
  nextBtn.hidden = !multiple;
}

function openLightbox(items, startIndex = 0) {
  lightboxState = { items, currentIndex: startIndex };
  const modal = ensureLightboxDom();
  renderLightboxCurrent();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const modal = document.getElementById("photo-lightbox");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  const len = lightboxState.items.length;
  if (len <= 1) return;
  lightboxState.currentIndex = (lightboxState.currentIndex + delta + len) % len;
  renderLightboxCurrent();
}

function bindPhotoGalleryClicks(containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-lightbox-trigger]");
    if (!trigger) return;
    event.preventDefault();

    const groupName = trigger.getAttribute("data-lightbox-group") || "default";
    const groupTriggers = Array.from(
      container.querySelectorAll(`[data-lightbox-trigger][data-lightbox-group="${groupName}"]`)
    );

    const items = groupTriggers.map((btn) => {
      const img = btn.querySelector("img");
      return {
        renderedSrc: img ? img.currentSrc || img.src : "",
        alt: img ? img.alt : "",
        title: btn.getAttribute("data-photo-title") || "",
        caption: btn.getAttribute("data-photo-caption") || "",
        linkUrl: btn.getAttribute("data-photo-url") || "",
        linkLabel: btn.getAttribute("data-photo-link-label") || ""
      };
    });

    const clickedIndex = Math.max(0, groupTriggers.indexOf(trigger));
    openLightbox(items, clickedIndex);
  });
}

/* =========================================================================
   Page Renderers
   ========================================================================= */
function renderHomePage() {
  const avatarImg = document.getElementById("hero-avatar");
  if (avatarImg) {
    attachAvatarFallback(avatarImg);
  }

  // Slash links below portrait
  const slashContainer = document.getElementById("hero-slash-links");
  if (slashContainer) {
    const links = [
      { label: "Google Scholar", url: SITE_CONFIG.scholarUrl, external: true },
      { label: "GitHub", url: SITE_CONFIG.githubUrl, external: true }
    ];
    if (SITE_CONFIG.orcidUrl && SITE_CONFIG.orcidUrl.trim() !== "") {
      links.push({ label: "ORCID", url: SITE_CONFIG.orcidUrl.trim(), external: true });
    }
    links.push(
      { label: "ResearchGate", url: SITE_CONFIG.researchGateUrl, external: true },
      { label: "Email", url: `mailto:${SITE_CONFIG.email}`, external: false },
      { label: "CV", url: getCvHref(), external: SITE_CONFIG.cvAvailable }
    );

    slashContainer.innerHTML = links
      .map((item) => {
        const attrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapeHtml(item.url)}" ${attrs}>${escapeHtml(item.label)}</a>`;
      })
      .join('<span class="slash-sep" aria-hidden="true"> / </span>');
  }

  // What's New
  const newsList = document.getElementById("whats-new-list");
  if (newsList) {
    newsList.innerHTML = WHATS_NEW.map(
      (item) => `
      <li class="news-item">
        <span class="news-date">${escapeHtml(item.date)}</span>
        <span class="news-text">${item.html}</span>
      </li>`
    ).join("");
  }

  // Selected Publications (Top 5 in clean CNS Reference Format)
  const selectedPubs = document.getElementById("selected-publications-list");
  if (selectedPubs) {
    const topFive = PUBLICATIONS.filter((p) => p.selected);
    selectedPubs.classList.add("ref-list");
    selectedPubs.innerHTML = topFive
      .map((pub) => `<li class="ref-item">${pub.citationHtml}</li>`)
      .join("");
  }

  // Consortium & Field Moments (3-photo row on homepage)
  const momentsGrid = document.getElementById("home-events-grid");
  if (momentsGrid) {
    const homeEvents = EVENTS_GALLERY.filter((ev) => ev.featuredOnHome !== false).slice(0, 3);
    momentsGrid.innerHTML = homeEvents.map((ev) => {
      const leadPhoto = ev.photos[0];
      return `
      <figure class="moment-card">
        <button
          type="button"
          class="photo-trigger"
          data-lightbox-trigger
          data-lightbox-group="home-moments"
          data-photo-title="${escapeHtml(ev.shortTitle)}"
          data-photo-caption="${escapeHtml(ev.homeCaption)}"
          aria-label="Inspect photo: ${escapeHtml(ev.shortTitle)}"
        >
          <img
            src="${escapeHtml(leadPhoto.src)}"
            alt="${escapeHtml(leadPhoto.alt)}"
            class="moment-img"
            data-fallback-title="${escapeHtml(ev.shortTitle)}"
            data-fallback-meta="${escapeHtml(ev.fallbackCityYear)}"
            loading="lazy"
          />
        </button>
        <figcaption class="moment-caption">
          <a class="moment-title" href="${escapeHtml(ev.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ev.shortTitle)}</a>
          <span class="moment-meta">${escapeHtml(ev.homeCaption)}</span>
        </figcaption>
      </figure>`;
    }).join("");

    momentsGrid.querySelectorAll("img[data-fallback-title]").forEach((img) => {
      attachPhotoFallback(
        img,
        img.getAttribute("data-fallback-title") || "",
        img.getAttribute("data-fallback-meta") || ""
      );
    });

    bindPhotoGalleryClicks("#home-events-grid");
  }
}

function renderResearchPage() {
  // 4 Research Themes (Left text, right diagram with click-to-lightbox zoom)
  const themesContainer = document.getElementById("research-themes");
  if (themesContainer) {
    themesContainer.innerHTML = RESEARCH_THEMES.map((theme) => {
      const diagramHtml = theme.diagram
        ? `<figure class="theme-figure">
            <button
              type="button"
              class="photo-trigger theme-figure-trigger"
              data-lightbox-trigger
              data-lightbox-group="research-themes"
              data-photo-title="${escapeHtml(theme.title)}"
              data-photo-caption="${escapeHtml(theme.diagram.caption || "")}"
              aria-label="Inspect figure: ${escapeHtml(theme.title)}"
            >
              <span class="diagram-crop-box">
                <img src="${escapeHtml(theme.diagram.src)}" alt="${escapeHtml(theme.diagram.alt)}" class="diagram-img ${theme.diagram.zoom2x ? "diagram-img--zoom2x" : ""}" loading="lazy" />
              </span>
            </button>
            ${theme.diagram.caption ? `<figcaption class="diagram-caption">${escapeHtml(theme.diagram.caption)}</figcaption>` : ""}
          </figure>`
        : "";

      const linksHtml = theme.links
        .map(
          (link) =>
            `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
        )
        .join('<span class="slash-sep" aria-hidden="true"> / </span>');

      const keywordsHtml = theme.keywords
        ? `<div class="theme-keywords">${escapeHtml(theme.keywords)}</div>`
        : "";

      return `
      <article class="theme-block ${theme.diagram ? "theme-block--split" : ""}" id="${escapeHtml(theme.id)}">
        <div class="theme-text-col">
          <h3 class="theme-title">${escapeHtml(theme.title)}</h3>
          ${keywordsHtml}
          <p class="theme-summary">${theme.summaryHtml}</p>
          <div class="pub-links">${linksHtml}</div>
        </div>
        ${diagramHtml}
      </article>`;
    }).join("");

    bindPhotoGalleryClicks("#research-themes");
  }

  // Flat Chronological Publications List (CNS Reference Format, no year dividers)
  const pubsList = document.getElementById("publications-list");
  if (pubsList) {
    pubsList.innerHTML = PUBLICATIONS.map(
      (pub) => `<li class="ref-item">${pub.citationHtml}</li>`
    ).join("");
  }

  // Open-Source Software & Datasets
  const openSourceList = document.getElementById("open-source-list");
  if (openSourceList) {
    openSourceList.innerHTML = OPEN_SOURCE_ITEMS.map((item) => {
      const extras =
        item.extraLinks && item.extraLinks.length
          ? ' <span class="slash-sep">/</span> ' +
            item.extraLinks
              .map(
                (l) =>
                  `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
              )
              .join(' <span class="slash-sep">/</span> ')
          : "";
      return `
      <li class="code-item">
        <a class="code-name" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)}</a>${extras}
        <span class="code-sep">&mdash;</span>
        <span class="code-summary">${escapeHtml(item.summary)}</span>
      </li>`;
    }).join("");
  }

  initResearchToc();
}

function initResearchToc() {
  const tocLinks = Array.from(document.querySelectorAll(".research-toc .toc-link"));
  if (!tocLinks.length) return;

  const sectionIds = tocLinks
    .map((link) => link.getAttribute("href")?.replace(/^#/, ""))
    .filter(Boolean);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;

  const setActive = (activeId) => {
    tocLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace(/^#/, "");
      link.classList.toggle("is-active", targetId === activeId);
    });
  };

  tocLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.replace(/^#/, "");
      if (targetId) setActive(targetId);
    });
  });

  if (typeof IntersectionObserver === "undefined") return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-10% 0px -65% 0px",
      threshold: 0
    }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function renderEventsPage() {
  const eventsRoot = document.getElementById("events-gallery-list");
  if (!eventsRoot) return;

  // Flatten all event photos into a compact Instagram-style 3-column grid
  const tiles = [];
  EVENTS_GALLERY.forEach((ev) => {
    ev.photos.forEach((photo) => {
      tiles.push({ ev, photo });
    });
  });

  eventsRoot.className = "ig-grid";
  eventsRoot.innerHTML = tiles
    .map(({ ev, photo }) => {
      const fullCaption = `${ev.locationMeta} — ${photo.caption || ev.homeCaption}`;
      return `
      <figure class="ig-card" id="${escapeHtml(ev.id)}">
        <button
          type="button"
          class="photo-trigger ig-photo-trigger"
          data-lightbox-trigger
          data-lightbox-group="events-ig"
          data-photo-title="${escapeHtml(ev.fullTitle)}"
          data-photo-caption="${escapeHtml(fullCaption)}"
          data-photo-url="${escapeHtml(ev.officialUrl)}"
          data-photo-link-label="${escapeHtml(ev.officialLinkLabel)}"
          aria-label="Inspect photo: ${escapeHtml(ev.fullTitle)}"
        >
          <img
            src="${escapeHtml(photo.src)}"
            alt="${escapeHtml(photo.alt)}"
            class="ig-photo-img"
            data-fallback-title="${escapeHtml(ev.shortTitle)}"
            data-fallback-meta="${escapeHtml(ev.fallbackCityYear)}"
            loading="lazy"
          />
          <span class="ig-hover-overlay" aria-hidden="true">
            <span class="ig-hover-meta">${escapeHtml(ev.locationMeta)}</span>
          </span>
        </button>
        <figcaption class="ig-caption">
          <a class="ig-title" href="${escapeHtml(ev.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ev.shortTitle)}</a>
          <span class="ig-meta">${escapeHtml(ev.locationMeta)}</span>
        </figcaption>
      </figure>`;
    })
    .join("");

  eventsRoot.querySelectorAll("img[data-fallback-title]").forEach((img) => {
    attachPhotoFallback(
      img,
      img.getAttribute("data-fallback-title") || "",
      img.getAttribute("data-fallback-meta") || ""
    );
  });

  bindPhotoGalleryClicks("#events-gallery-list");
}

/* =========================================================================
   Bootstrap by Page
   ========================================================================= */
function init() {
  initHeaderCvLinks();
  const page = document.body.getAttribute("data-page");
  if (page === "home") renderHomePage();
  if (page === "research") renderResearchPage();
  if (page === "events") renderEventsPage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
