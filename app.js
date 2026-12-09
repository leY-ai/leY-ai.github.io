/* ==========================================================================
   Interactivité du Portfolio — Yvan Knoepfler (BUT2 GEII · Parcours ESE)
   ========================================================================== */

(function () {
  const grid = document.getElementById("projectsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("projectModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const toast = document.getElementById("toast");

  let tetrisInterval = null;
  let modalTetrisInterval = null;

  /* ------------------------------------------------------------------------
     Schémas techniques SVG sur-mesure (fidèles aux documents SAÉ 2.2 & TP ESE)
     ------------------------------------------------------------------------ */
  function buildWagoSvg() {
    return `
      <div class="custom-cover">
        <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architecture système de contrôle-commande API WAGO SAÉ 2.2">
          <defs>
            <linearGradient id="wagoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#00d4ff" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.08"/>
            </linearGradient>
            <marker id="arrowCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#00d4ff"/>
            </marker>
            <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
            </marker>
          </defs>

          <!-- Background blueprint grid -->
          <rect x="0" y="0" width="560" height="320" fill="#070d1b" rx="8"/>
          <g stroke="#1e293b" stroke-width="0.7" opacity="0.6">
            <line x1="0" y1="64" x2="560" y2="64"/><line x1="0" y1="128" x2="560" y2="128"/>
            <line x1="0" y1="192" x2="560" y2="192"/><line x1="0" y1="256" x2="560" y2="256"/>
            <line x1="112" y1="0" x2="112" y2="320"/><line x1="224" y1="0" x2="224" y2="320"/>
            <line x1="336" y1="0" x2="336" y2="320"/><line x1="448" y1="0" x2="448" y2="320"/>
          </g>

          <!-- Capteurs (Gauche) -->
          <g font-family="JetBrains Mono, monospace" font-size="10.5">
            <rect x="20" y="42" width="142" height="46" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="32" y="61" fill="#38bdf8" font-weight="700">CAPTEUR TEMP.</text>
            <text x="32" y="77" fill="#94a3b8" font-size="9.5">Canal Analogique 1</text>

            <rect x="20" y="108" width="142" height="46" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="32" y="127" fill="#38bdf8" font-weight="700">LUMINOSITÉ LDR</text>
            <text x="32" y="143" fill="#94a3b8" font-size="9.5">Pont 1kΩ · Luxmètre</text>

            <rect x="20" y="174" width="142" height="46" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="32" y="193" fill="#38bdf8" font-weight="700">PRÉSENCE</text>
            <text x="32" y="209" fill="#94a3b8" font-size="9.5">Entrée TOR · Éco/Confort</text>
          </g>

          <!-- Flèches Entrées -> API -->
          <path d="M162 65 L204 105" stroke="#00d4ff" stroke-width="1.6" fill="none" marker-end="url(#arrowCyan)"/>
          <path d="M162 131 L204 131" stroke="#00d4ff" stroke-width="1.6" fill="none" marker-end="url(#arrowCyan)"/>
          <path d="M162 197 L204 158" stroke="#00d4ff" stroke-width="1.6" fill="none" marker-end="url(#arrowCyan)"/>

          <!-- API WAGO (Centre) -->
          <rect x="208" y="64" width="146" height="136" rx="12" fill="url(#wagoGrad)" stroke="#00d4ff" stroke-width="1.8"/>
          <text x="281" y="92" text-anchor="middle" fill="#f8fafc" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700">API WAGO</text>
          <text x="281" y="110" text-anchor="middle" fill="#00d4ff" font-family="JetBrains Mono, monospace" font-size="10">750-841 / 880</text>
          <line x1="224" y1="122" x2="338" y2="122" stroke="#00d4ff" stroke-opacity="0.35"/>
          <text x="281" y="141" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="9.5">CodeSys · CFC + ST</text>
          <text x="281" y="157" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="9.5">Hystérésis + Timer 1h</text>
          <text x="281" y="175" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="9.5">Ethernet IP · IO_Check3</text>

          <!-- IHM Tactile (Bas) -->
          <path d="M281 200 L281 236" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arrowGreen)"/>
          <rect x="180" y="240" width="202" height="54" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="1.3"/>
          <text x="281" y="261" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">IHM SUPERVISION TACTILE</text>
          <text x="281" y="279" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9.5">Consigne T° · Marche/Arrêt · Voyants</text>

          <!-- Flèches API -> Actionneurs -->
          <path d="M354 106 L396 84" stroke="#10b981" stroke-width="1.6" fill="none" marker-end="url(#arrowGreen)"/>
          <path d="M354 156 L396 178" stroke="#10b981" stroke-width="1.6" fill="none" marker-end="url(#arrowGreen)"/>

          <!-- Actionneurs (Droite) -->
          <g font-family="JetBrains Mono, monospace">
            <rect x="400" y="54" width="142" height="62" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.3"/>
            <text x="412" y="75" fill="#fbbf24" font-size="10.5" font-weight="700">GRADATEUR</text>
            <text x="412" y="91" fill="#94a3b8" font-size="9.2">Convecteur (SAÉ 2.1)</text>
            <text x="412" y="105" fill="#94a3b8" font-size="9.2">Anti-commutations</text>

            <rect x="400" y="144" width="142" height="68" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="1.3"/>
            <text x="412" y="165" fill="#6ee7b7" font-size="10.5" font-weight="700">PLAFONNIER</text>
            <text x="412" y="181" fill="#94a3b8" font-size="9.2">Gradation 5 LEDs</text>
            <!-- 5 LEDs indicator -->
            <circle cx="420" cy="197" r="4.5" fill="#00d4ff"/>
            <circle cx="436" cy="197" r="4.5" fill="#00d4ff"/>
            <circle cx="452" cy="197" r="4.5" fill="#00d4ff"/>
            <circle cx="468" cy="197" r="4.5" fill="#00d4ff" opacity="0.35"/>
            <circle cx="484" cy="197" r="4.5" fill="#00d4ff" opacity="0.2"/>
          </g>
        </svg>
      </div>
    `;
  }

  function buildPicSvg() {
    return `
      <div class="custom-cover">
        <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architecture embarquée PIC18F4550 sur Proteus">
          <rect x="0" y="0" width="560" height="320" fill="#070d1b" rx="8"/>
          <g stroke="#1e293b" stroke-width="0.7" opacity="0.55">
            <line x1="0" y1="64" x2="560" y2="64"/><line x1="0" y1="128" x2="560" y2="128"/>
            <line x1="0" y1="192" x2="560" y2="192"/><line x1="0" y1="256" x2="560" y2="256"/>
            <line x1="112" y1="0" x2="112" y2="320"/><line x1="224" y1="0" x2="224" y2="320"/>
            <line x1="336" y1="0" x2="336" y2="320"/><line x1="448" y1="0" x2="448" y2="320"/>
          </g>

          <!-- PIC18F4550 Chip -->
          <rect x="190" y="68" width="140" height="184" rx="10" fill="#111b31" stroke="#00d4ff" stroke-width="2"/>
          <circle cx="260" cy="84" r="6" fill="#070d1b" stroke="#00d4ff" stroke-width="1.2"/>
          <text x="260" y="138" text-anchor="middle" fill="#f8fafc" font-family="Space Grotesk, sans-serif" font-size="15" font-weight="700">PIC18F4550</text>
          <text x="260" y="158" text-anchor="middle" fill="#00d4ff" font-family="JetBrains Mono, monospace" font-size="10">Quartz 8 MHz</text>
          <text x="260" y="176" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9.5">MikroC PRO · C</text>
          <text x="260" y="194" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="9.5">TMR0 IRQ · ADC</text>

          <!-- Pins left/right -->
          <g stroke="#38bdf8" stroke-width="2">
            <line x1="172" y1="100" x2="190" y2="100"/><line x1="172" y1="140" x2="190" y2="140"/>
            <line x1="172" y1="180" x2="190" y2="180"/><line x1="172" y1="220" x2="190" y2="220"/>
            <line x1="330" y1="98" x2="352" y2="98"/><line x1="330" y1="158" x2="352" y2="158"/>
            <line x1="330" y1="220" x2="352" y2="220"/>
          </g>

          <!-- Left peripherals: DS18S20 & Potentiomètre -->
          <g font-family="JetBrains Mono, monospace">
            <rect x="22" y="76" width="146" height="54" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="1.3"/>
            <text x="34" y="98" fill="#6ee7b7" font-size="10.5" font-weight="700">DS18S20 (RE2)</text>
            <text x="34" y="115" fill="#94a3b8" font-size="9.3">Bus 1-Wire · Temp.</text>

            <rect x="22" y="146" width="146" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.3"/>
            <text x="34" y="168" fill="#38bdf8" font-size="10.5" font-weight="700">CAN / ADC (RA0)</text>
            <text x="34" y="185" fill="#94a3b8" font-size="9.3">Seuil Alarme 0–30°C</text>

            <rect x="22" y="216" width="146" height="44" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="1.2"/>
            <text x="34" y="242" fill="#cbd5e1" font-size="9.8">BP Reg / + / - (RD0..3)</text>
          </g>

          <!-- Right peripherals: LCD LM016L & 7 Segments -->
          <g font-family="JetBrains Mono, monospace">
            <rect x="358" y="48" width="180" height="78" rx="8" fill="#0f172a" stroke="#a3e635" stroke-width="1.4"/>
            <text x="370" y="67" fill="#94a3b8" font-size="9">LCD LM016L (PORTB 4-bit)</text>
            <rect x="370" y="75" width="156" height="40" rx="4" fill="#1a2e05" stroke="#65a30d"/>
            <text x="380" y="92" fill="#bef264" font-size="10.5" font-weight="700">Horloge 00:08:40</text>
            <text x="380" y="107" fill="#bef264" font-size="10">Temp=27°C Al=11°C</text>

            <rect x="358" y="144" width="180" height="62" rx="8" fill="#0f172a" stroke="#ef4444" stroke-width="1.3"/>
            <text x="370" y="163" fill="#94a3b8" font-size="9">7-Segments Multiplexé</text>
            <text x="448" y="193" text-anchor="middle" fill="#ff3b5c" font-size="24" font-weight="700" letter-spacing="4">27</text>

            <rect x="358" y="222" width="180" height="44" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.3"/>
            <circle cx="378" cy="244" r="6" fill="#ef4444"/>
            <text x="394" y="248" fill="#fbbf24" font-size="10" font-weight="700">LED ALARME (RC0/RD7)</text>
          </g>
        </svg>
      </div>
    `;
  }

  function buildMicrobitMarkup(idPrefix) {
    let leds = "";
    for (let i = 0; i < 25; i++) {
      leds += `<span class="mb-led" data-idx="${i}"></span>`;
    }
    return `
      <div class="microbit-stage">
        <div class="microbit-board" id="${idPrefix}">
          <span class="mb-btn">A</span>
          <div class="mb-matrix">${leds}</div>
          <span class="mb-btn">B</span>
        </div>
      </div>
    `;
  }

  // Animation fidèle au jeu Tetris 5x5 Micro:Bit (pièces L, I et Carré)
  const TETRIS_FRAMES = [
    { settled: [20, 21, 23, 24], active: [1, 2] },
    { settled: [20, 21, 23, 24], active: [6, 7] },
    { settled: [20, 21, 23, 24], active: [11, 12] },
    { settled: [20, 21, 23, 24], active: [16, 17] },
    { settled: [20, 21, 23, 24, 16, 17], active: [2] },
    { settled: [20, 21, 23, 24, 16, 17], active: [7] },
    { settled: [20, 21, 23, 24, 16, 17], active: [12] },
    { settled: [20, 21, 23, 24, 16, 17], active: [22] },
    // Ligne du bas complète -> flash !
    { settled: [16, 17], active: [20, 21, 22, 23, 24] },
    // Ligne effacée, descente d'un cran
    { settled: [21, 22], active: [0, 5, 6] },
    { settled: [21, 22], active: [5, 10, 11] },
    { settled: [21, 22], active: [10, 15, 16] }
  ];

  function startTetrisLoop(boardId, isModal = false) {
    let step = 0;
    const render = () => {
      const board = document.getElementById(boardId);
      if (!board) return;
      const leds = board.querySelectorAll(".mb-led");
      const frame = TETRIS_FRAMES[step % TETRIS_FRAMES.length];
      leds.forEach((led, idx) => {
        led.classList.remove("on", "active");
        if (frame.settled.includes(idx)) led.classList.add("on");
        if (frame.active.includes(idx)) led.classList.add("active");
      });
      step++;
    };
    render();
    const timer = setInterval(render, 580);
    if (isModal) {
      if (modalTetrisInterval) clearInterval(modalTetrisInterval);
      modalTetrisInterval = timer;
    } else {
      if (tetrisInterval) clearInterval(tetrisInterval);
      tetrisInterval = timer;
    }
  }

  /* ------------------------------------------------------------------------
     Rendu de la grille des projets
     ------------------------------------------------------------------------ */
  function renderCover(project) {
    if (project.coverType === "image") {
      return `<img src="${project.coverSrc}" alt="${project.coverAlt}" loading="lazy">`;
    }
    if (project.coverType === "svg-wago") return buildWagoSvg();
    if (project.coverType === "svg-pic") return buildPicSvg();
    if (project.coverType === "interactive-tetris") return buildMicrobitMarkup("mb-card-board");
    return "";
  }

  function getMediaBadge(project) {
    const hasVideo = project.media.some((m) => m.type === "video");
    if (hasVideo) return "▶ Vidéo + Photo";
    if (project.media.length > 1) return `📷 ${project.media.length} médias`;
    if (project.coverType === "interactive-tetris") return "⚡ Démo 5×5";
    return "📐 Architecture";
  }

  function renderProjects(filter = "all") {
    const filtered =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category.includes(filter));

    grid.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Ouvrir la fiche du projet ${p.title}">
          <div class="project-cover">
            ${renderCover(p)}
            <div class="cover-badge-row">
              <span class="sae-pill">${p.code}</span>
              <span class="media-count-pill">${getMediaBadge(p)}</span>
            </div>
          </div>
          <div class="project-body">
            <div class="project-meta">${p.semester} · ${p.categoryLabel}</div>
            <h3>${p.title}</h3>
            <p>${p.shortDesc}</p>
            <div class="tag-list">
              ${p.tags.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span>Voir la fiche technique</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    if (document.getElementById("mb-card-board")) {
      startTetrisLoop("mb-card-board", false);
    }

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Modale détaillée avec galerie multi-médias
     ------------------------------------------------------------------------ */
  function renderMediaItem(item) {
    if (item.type === "image") {
      return `<img src="${item.src}" alt="${item.caption}">`;
    }
    if (item.type === "video") {
      return `
        <video controls preload="metadata" poster="${item.poster || ""}">
          <source src="${item.src}" type="video/mp4">
          Votre navigateur ne supporte pas la lecture vidéo HTML5.
        </video>
      `;
    }
    if (item.type === "svg-wago") return buildWagoSvg();
    if (item.type === "svg-pic") return buildPicSvg();
    if (item.type === "interactive-tetris") return buildMicrobitMarkup("mb-modal-board");
    return "";
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    modalBadge.textContent = `${project.code} · ${project.semester}`;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = `${project.categoryLabel} — ${project.team}`;

    const thumbsHtml =
      project.media.length > 1
        ? `
          <div class="modal-thumbs" id="modalThumbs">
            ${project.media
              .map((m, idx) => {
                const label =
                  m.type === "video"
                    ? "▶ Vidéo réelle"
                    : idx === 0
                    ? "Photo principale"
                    : `Relevé #${idx}`;
                const thumbImg =
                  m.type === "image"
                    ? `<img src="${m.src}" alt="">`
                    : m.poster
                    ? `<img src="${m.poster}" alt="">`
                    : "";
                return `<button class="thumb-btn ${idx === 0 ? "active" : ""}" data-media-idx="${idx}" type="button">${thumbImg}<span>${label}</span></button>`;
              })
              .join("")}
          </div>
        `
        : "";

    const codeHtml = project.codeSnippet
      ? `
        <div class="modal-block">
          <h4>Extrait de code source</h4>
          <div class="code-block">
            <div class="code-block-head">${project.codeSnippet.filename}</div>
            <pre><code>${escapeHtml(project.codeSnippet.code)}</code></pre>
          </div>
        </div>
      `
      : "";

    modalBody.innerHTML = `
      <div class="modal-media-stage">
        <div class="modal-media-viewport" id="modalViewport">
          ${renderMediaItem(project.media[0])}
        </div>
        <div class="modal-caption" id="modalCaption">${project.media[0].caption}</div>
        ${thumbsHtml}
      </div>

      <div class="modal-metrics">
        ${project.results
          .map(
            (r) => `
            <div class="metric-box">
              <strong>${r.value}</strong>
              <span>${r.label}</span>
            </div>
          `
          )
          .join("")}
      </div>

      <div class="modal-block">
        <h4>Contexte &amp; Objectif</h4>
        <p>${project.context}</p>
      </div>

      <div class="modal-block">
        <h4>Démarche technique &amp; Réalisations</h4>
        <ul class="check-list">
          ${project.steps.map((s) => `<li>${s}</li>`).join("")}
        </ul>
      </div>

      ${codeHtml}

      <div class="modal-block">
        <h4>Compétences BUT GEII &amp; Technologies</h4>
        <div class="tag-list" style="margin-bottom: 0;">
          ${project.competences.map((c) => `<span class="tag tag-green">Compétence : ${c}</span>`).join("")}
          ${project.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    `;

    if (document.getElementById("mb-modal-board")) {
      startTetrisLoop("mb-modal-board", true);
    }

    const thumbs = modalBody.querySelectorAll(".thumb-btn");
    thumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.mediaIdx);
        const item = project.media[idx];
        const viewport = document.getElementById("modalViewport");
        const caption = document.getElementById("modalCaption");
        viewport.innerHTML = renderMediaItem(item);
        caption.textContent = item.caption;
        thumbs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    const vid = modalBody.querySelector("video");
    if (vid) vid.pause();
    if (modalTetrisInterval) {
      clearInterval(modalTetrisInterval);
      modalTetrisInterval = null;
    }
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  modalClose.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     Filtres de projets
     ------------------------------------------------------------------------ */
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });

  /* ------------------------------------------------------------------------
     Menu mobile, Copy Email Toast, Scrollspy & Reveal
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("mobile-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }

  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("yvan.knoepfler@gmail.com");
        showToast("Adresse e-mail copiée : yvan.knoepfler@gmail.com");
      } catch {
        showToast("yvan.knoepfler@gmail.com");
      }
    });
  }

  // Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Scrollspy active link
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => spyObserver.observe(sec));

  // Initialisation
  renderProjects("all");
})();
