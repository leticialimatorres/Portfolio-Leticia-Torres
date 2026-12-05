/**
 * Lógica de renderização e interatividade do portfólio.
 * Funciona tanto na página inicial (index.html) quanto na página de estudo de caso (projeto.html).
 * Os dados dos projetos ficam isolados em `projects.js`.
 */

(function () {
  const filterBarEl = document.getElementById("filter-bar");
  const projectsGridEl = document.getElementById("projects-grid");

  const caseArticleEl = document.getElementById("case-article");
  const caseNumberEl = document.getElementById("case-number");
  const caseTagsEl = document.getElementById("case-tags");
  const casePrevEl = document.getElementById("case-prev");
  const caseNextEl = document.getElementById("case-next");

  const menuToggleBtn = document.getElementById("menu-toggle");
  const mobileMenuEl = document.getElementById("mobile-menu");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  let activeFilter = "Todos";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTagList(focusTags = [], areaTags = []) {
    const focusHtml = focusTags
      .map((tag) => `<span class="tag tag-focus">${escapeHtml(tag)}</span>`)
      .join("");
    const areaHtml = areaTags
      .map((tag) => `<span class="tag tag-area">${escapeHtml(tag)}</span>`)
      .join("");
    return focusHtml + areaHtml;
  }

  function renderFilters() {
    if (!filterBarEl || typeof FOCUS_FILTERS === "undefined") return;

    filterBarEl.innerHTML = FOCUS_FILTERS.map((filter) => {
      const isActive = filter === activeFilter;
      return `
        <button
          type="button"
          class="filter-pill ${isActive ? "is-active" : ""}"
          data-filter="${escapeHtml(filter)}"
          role="tab"
          aria-selected="${isActive ? "true" : "false"}"
        >
          ${escapeHtml(filter)}
        </button>
      `;
    }).join("");

    filterBarEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    if (activeFilter === "Todos") return PROJECTS;
    return PROJECTS.filter((p) => (p.focusTags || []).includes(activeFilter));
  }

  function renderProjects() {
    if (!projectsGridEl || typeof PROJECTS === "undefined") return;
    const list = getFilteredProjects();

    if (list.length === 0) {
      projectsGridEl.innerHTML = `
        <p style="color: var(--ink-secondary); grid-column: 1 / -1;">
          Nenhum projeto encontrado para o filtro selecionado.
        </p>
      `;
      return;
    }

    projectsGridEl.innerHTML = list
      .map((project) => {
        const coverHtml = project.coverHtml
          ? project.coverHtml
          : project.cover
          ? `<img src="${escapeHtml(project.cover)}" alt="Capa do projeto ${escapeHtml(project.title)}" loading="lazy" />`
          : `
            <div class="card-cover-placeholder">
              <div class="placeholder-top">
                <span>${escapeHtml(project.number || "")}</span>
                <span class="placeholder-badge">Capa do Projeto</span>
              </div>
              <div class="placeholder-center">
                + Espaço para imagem de capa
              </div>
            </div>
          `;

        const projectUrl = `projeto.html?id=${encodeURIComponent(project.id)}`;

        return `
          <a
            href="${projectUrl}"
            class="project-card"
            aria-label="Abrir estudo de caso: ${escapeHtml(project.title)}"
          >
            <div class="card-cover">${coverHtml}</div>
            <div class="card-body">
              <div class="card-tags">
                ${renderTagList(project.focusTags, project.areaTags)}
              </div>
              <h3 class="card-title">${escapeHtml(project.title)}</h3>
              <p class="card-summary">${escapeHtml(project.summary)}</p>
              <div class="card-footer">
                <span>${escapeHtml(project.year || "")}</span>
                <span class="card-cta">
                  Ver estudo de caso <span class="card-cta-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function renderParagraphs(block) {
    if (Array.isArray(block.paragraphs) && block.paragraphs.length > 0) {
      return block.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    if (block.body) {
      return `<p>${escapeHtml(block.body)}</p>`;
    }
    return "";
  }

  function renderMediaSlot(mediaType, src, placeholderLabel, caption, altText, portrait = false) {
    let inner = "";
    if (src) {
      const mediaTag =
        mediaType === "video"
          ? `<video src="${escapeHtml(src)}" controls autoplay loop muted playsinline preload="metadata"></video>`
          : `<img src="${escapeHtml(src)}" alt="${escapeHtml(altText || placeholderLabel || "Imagem do projeto")}" loading="lazy" />`;

      inner = portrait
        ? `
          <div class="iphone-mockup iphone-mockup-lg">
            <div class="iphone-screen">
              <div class="iphone-island" aria-hidden="true"></div>
              ${mediaTag}
            </div>
          </div>
        `
        : mediaTag;
    } else {
      const badge = mediaType === "video" ? "ESPAÇO PARA VÍDEO / GIF" : "ESPAÇO PARA IMAGEM";
      inner = `
        <div class="case-placeholder-box">
          <span class="case-placeholder-title">${badge}</span>
          <p class="case-placeholder-hint">${escapeHtml(placeholderLabel || "Adicione o arquivo de mídia em projects.js")}</p>
        </div>
      `;
    }

    const captionHtml = caption
      ? `<div class="case-caption">${escapeHtml(caption)}</div>`
      : "";

    const frameClass = portrait ? "case-media-frame case-media-portrait" : "case-media-frame";

    return `
      <div class="case-block-media ${portrait ? "is-portrait" : ""}">
        <div class="${frameClass}">${inner}</div>
        ${captionHtml}
      </div>
    `;
  }

  function renderBlock(block) {
    if (block.type === "text") {
      return `
        <section class="case-block-text">
          ${block.title ? `<h3>${escapeHtml(block.title)}</h3>` : ""}
          ${renderParagraphs(block)}
        </section>
      `;
    }

    if (block.type === "media") {
      return renderMediaSlot(
        block.mediaType || "image",
        block.src,
        block.placeholderLabel,
        block.caption,
        block.placeholderLabel,
        Boolean(block.portrait)
      );
    }

    if (block.type === "split") {
      return `
        <section class="case-block-split">
          <div class="case-split-text">
            ${block.title ? `<h3>${escapeHtml(block.title)}</h3>` : ""}
            ${renderParagraphs(block)}
          </div>
          ${renderMediaSlot(
            block.mediaType || "image",
            block.src,
            block.placeholderLabel,
            block.caption,
            block.title,
            Boolean(block.portrait)
          )}
        </section>
      `;
    }

    if (block.type === "gallery") {
      const isPlain = Boolean(block.plain);
      const itemsHtml = (block.items || [])
        .map(
          (item) => {
            const imgTag = `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption || "Imagem do projeto")}" loading="lazy" />`;
            const frameContent = isPlain
              ? imgTag
              : `
                <div class="iphone-mockup iphone-mockup-sm">
                  <div class="iphone-screen">
                    <div class="iphone-island" aria-hidden="true"></div>
                    ${imgTag}
                  </div>
                </div>
              `;
            return `
            <figure class="case-gallery-item">
              <div class="case-gallery-frame">
                ${frameContent}
              </div>
              ${item.caption ? `<figcaption class="case-gallery-caption">${escapeHtml(item.caption)}</figcaption>` : ""}
            </figure>
          `;
          }
        )
        .join("");

      return `
        <section class="case-block-gallery">
          ${block.title ? `<h3 class="case-gallery-title">${escapeHtml(block.title)}</h3>` : ""}
          <div class="case-gallery-grid" style="--gallery-cols: ${Math.min((block.items || []).length, 4)};">
            ${itemsHtml}
          </div>
        </section>
      `;
    }

    if (block.type === "dataviz") {
      return renderDataVizBlock(block);
    }

    return "";
  }

  function renderDataVizBlock(block) {
    const headerHtml = `
      <div class="dv-header">
        <div>
          ${block.kicker ? `<div class="dv-kicker"><span class="dv-neon-dot" aria-hidden="true"></span>${escapeHtml(block.kicker)}</div>` : ""}
          ${block.title ? `<h3 class="dv-title">${escapeHtml(block.title)}</h3>` : ""}
        </div>
        ${block.badge ? `<span class="dv-badge">${escapeHtml(block.badge)}</span>` : ""}
      </div>
    `;

    let bodyHtml = "";

    if (block.variant === "kpi-strip") {
      bodyHtml = `
        <div class="dv-kpi-grid">
          ${(block.items || [])
            .map(
              (item) => `
              <div class="dv-kpi-card ${item.accent ? "is-accent" : ""}">
                <span class="dv-kpi-value" ${item.countTo != null ? `data-countup="${item.countTo}" data-suffix="${escapeHtml(item.suffix || "")}"` : ""}>${escapeHtml(item.value)}</span>
                <span class="dv-kpi-label">${escapeHtml(item.label)}</span>
                ${item.note ? `<span class="dv-kpi-note">${escapeHtml(item.note)}</span>` : ""}
              </div>
            `
            )
            .join("")}
        </div>
      `;
    } else if (block.variant === "subject-bars") {
      bodyHtml = `
        <div class="dv-subject-layout">
          <div class="dv-bars-stack">
            ${(block.bars || [])
              .map(
                (bar) => `
                <div class="dv-bar-row ${bar.muted ? "is-muted" : ""}">
                  <div class="dv-bar-meta">
                    <span>${escapeHtml(bar.label)}</span>
                    <span class="dv-bar-pct" data-countup="${bar.pct}" data-suffix="%">${bar.pct}%</span>
                  </div>
                  <div class="dv-bar-track">
                    <div class="dv-bar-fill" style="--target-w: ${bar.pct}%;"></div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
          ${
            block.quote
              ? `
              <div class="dv-quote-box">
                <span class="dv-quote-tag">${escapeHtml(block.quote.tag || "Relato em entrevista")}</span>
                <p class="dv-quote-text">“${escapeHtml(block.quote.text)}”</p>
              </div>
            `
              : ""
          }
        </div>
      `;
    } else if (block.variant === "weekly-chart") {
      const maxVal = Math.max(
        1,
        ...(block.weeks || []).flatMap((w) => [Number(w.schoolA) || 0, Number(w.schoolB) || 0])
      );
      bodyHtml = `
        <div class="dv-legend">
          <span class="dv-legend-item"><span class="dv-swatch is-neon"></span>${escapeHtml(block.labelA || "Escola A")}</span>
          <span class="dv-legend-item"><span class="dv-swatch is-gray"></span>${escapeHtml(block.labelB || "Escola B (2 sedes)")}</span>
        </div>
        <div class="dv-chart-grid">
          ${(block.weeks || [])
            .map((w) => {
              const hA = Math.round(((Number(w.schoolA) || 0) / maxVal) * 100);
              const hB = Math.round(((Number(w.schoolB) || 0) / maxVal) * 100);
              return `
                <div class="dv-week-col">
                  <div class="dv-week-bars">
                    <div class="dv-vbar-wrap">
                      <span class="dv-vbar-val" data-countup="${w.schoolA}">${w.schoolA}</span>
                      <div class="dv-vbar is-a" style="--target-h: ${hA}%;"></div>
                    </div>
                    <div class="dv-vbar-wrap">
                      <span class="dv-vbar-val" data-countup="${w.schoolB}">${w.schoolB}</span>
                      <div class="dv-vbar is-b" style="--target-h: ${hB}%;"></div>
                    </div>
                  </div>
                  <span class="dv-week-label">${escapeHtml(w.label)}</span>
                </div>
              `;
            })
            .join("")}
        </div>
        ${
          (block.insights || []).length
            ? `
            <div class="dv-insight-strip">
              ${block.insights
                .map(
                  (ins) => `
                  <div class="dv-insight-pill ${ins.accent ? "is-neon" : ""}">
                    <strong>${escapeHtml(ins.title)}:</strong> ${escapeHtml(ins.text)}
                  </div>
                `
                )
                .join("")}
            </div>
          `
            : ""
        }
      `;
    } else if (block.variant === "friction-grid" || block.variant === "solution-matrix") {
      const gridClass = block.columns === 2 ? "dv-cards-2" : "dv-cards-3";
      bodyHtml = `
        <div class="${gridClass}">
          ${(block.cards || [])
            .map(
              (c) => `
              <div class="dv-diag-card">
                ${c.tag ? `<span class="dv-diag-tag">${escapeHtml(c.tag)}</span>` : ""}
                <h4 class="dv-diag-title">${escapeHtml(c.title)}</h4>
                <p class="dv-diag-desc">${escapeHtml(c.desc)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }

    return `
      <section class="dv-section">
        ${headerHtml}
        ${bodyHtml}
      </section>
    `;
  }

  function initDataVizAnimations() {
    const sections = document.querySelectorAll(".dv-section");
    if (!sections.length) return;

    const animateCounter = (el) => {
      const target = Number(el.dataset.countup);
      if (Number.isNaN(target)) return;
      const suffix = el.dataset.suffix || "";
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    const revealSection = (sec) => {
      if (sec.classList.contains("is-visible")) return;
      sec.classList.add("is-visible");
      sec.querySelectorAll("[data-countup]").forEach(animateCounter);
    };

    if (!("IntersectionObserver" in window)) {
      sections.forEach(revealSection);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealSection(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function renderCasePage() {
    if (!caseArticleEl || typeof PROJECTS === "undefined" || PROJECTS.length === 0) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    let index = PROJECTS.findIndex((p) => p.id === idParam);
    if (index === -1) index = 0;

    const project = PROJECTS[index];
    document.title = `${project.title} — Letícia Torres`;

    if (caseNumberEl) {
      caseNumberEl.textContent = project.number || `0${index + 1}`;
    }
    if (caseTagsEl) {
      caseTagsEl.innerHTML = renderTagList(project.focusTags, project.areaTags);
    }

    const coverContent = project.coverHtml
      ? project.coverHtml
      : project.cover
      ? `<img src="${escapeHtml(project.cover)}" alt="Capa: ${escapeHtml(project.title)}" />`
      : `
        <div class="case-placeholder-box">
          <span class="case-placeholder-title">CAPA DO PROJETO</span>
          <p class="case-placeholder-hint">Espaço reservado para a imagem ou vídeo de capa. Adicione o caminho no campo <code>cover</code> em <code>projects.js</code>.</p>
        </div>
      `;

    const metricsHtml = (project.intro?.metrics || [])
      .map(
        (m) => `
          <div class="case-metric-card">
            <span class="case-metric-label">${escapeHtml(m.label)}</span>
            <span class="case-metric-value">${escapeHtml(m.value)}</span>
          </div>
        `
      )
      .join("");

    const referencesHtml = (project.intro?.references || []).length
      ? `
        <div class="case-references">
          <span class="case-references-label">Referências de mercado</span>
          <ul>
            ${project.intro.references.map((ref) => `<li>${escapeHtml(ref)}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const blocksHtml = (project.blocks || []).map(renderBlock).join("");

    caseArticleEl.innerHTML = `
      <header class="case-header">
        <h1 class="case-title">${escapeHtml(project.title)}</h1>
        <div class="case-meta-line">
          <span>Papel: ${escapeHtml(project.role || "UX/UI Designer")}</span>
          <span>•</span>
          <span>Período: ${escapeHtml(project.year || "")}</span>
        </div>
      </header>

      <div class="case-cover">
        <div class="case-cover-frame">${coverContent}</div>
        ${project.coverCaption ? `<div class="case-caption">${escapeHtml(project.coverCaption)}</div>` : ""}
      </div>

      <section class="case-intro" aria-label="Introdução do projeto">
        <div class="case-intro-col">
          <h3>Introdução</h3>
          <p>${escapeHtml(project.intro?.overview || "")}</p>
          ${referencesHtml}
        </div>
        <div class="case-intro-col">
          <h3>Desafio</h3>
          <p>${escapeHtml(project.intro?.challenge || "")}</p>
          <h3>Estratégia &amp; Resultado</h3>
          <p>${escapeHtml(project.intro?.outcome || "")}</p>
        </div>
      </section>

      ${metricsHtml ? `<div class="case-metrics">${metricsHtml}</div>` : ""}

      ${blocksHtml}
    `;

    const prevIdx = (index - 1 + PROJECTS.length) % PROJECTS.length;
    const nextIdx = (index + 1) % PROJECTS.length;

    if (casePrevEl) {
      casePrevEl.href = `projeto.html?id=${encodeURIComponent(PROJECTS[prevIdx].id)}`;
    }
    if (caseNextEl) {
      caseNextEl.href = `projeto.html?id=${encodeURIComponent(PROJECTS[nextIdx].id)}`;
    }

    initDataVizAnimations();
  }

  // Menu mobile
  if (menuToggleBtn && mobileMenuEl) {
    menuToggleBtn.addEventListener("click", () => {
      const isExpanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
      menuToggleBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenuEl.hidden = isExpanded;
    });

    mobileMenuEl.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggleBtn.setAttribute("aria-expanded", "false");
        mobileMenuEl.hidden = true;
      });
    });
  }

  // Copiar e-mail
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        const original = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copiado!";
        setTimeout(() => {
          copyEmailBtn.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  renderFilters();
  renderProjects();
  renderCasePage();
})();
