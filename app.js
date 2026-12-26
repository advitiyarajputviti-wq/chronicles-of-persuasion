/* ============================================================================
   CHRONICLES OF PERSUASION — Interactive Application Controller
   Connects window.MEDIA_DATA + window.MediaAudioEngine to the DOM.
   Zero dependencies, zero fetch(), full file:// & HTTP compatibility.
   ============================================================================ */

(function () {
  const DATA = window.MEDIA_DATA;
  const AUDIO = window.MediaAudioEngine;
  if (!DATA || !DATA.eras) return;

  const state = {
    eraId: 1,
    activeTab: "tools",
    showAll: false,
    campaignFilter: "all",
    flippedCards: new Set()
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getEra(id) {
    return DATA.eras.find((e) => e.id === Number(id)) || DATA.eras[0];
  }

  function hexToHue(hex) {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.substring(0, 2), 16) / 255;
    const g = parseInt(clean.substring(2, 4), 16) / 255;
    const b = parseInt(clean.substring(4, 6), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    if (d === 0) return 0;
    let h = 0;
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  }

  /* ------------------------------------------------------------------------
     SVG 120° Triadic Color Wheel Builder
     ------------------------------------------------------------------------ */
  function buildTriadWheelSVG(triad) {
    const cx = 50, cy = 50, rRing = 37, rTri = 29;
    let slices = "";
    for (let i = 0; i < 12; i++) {
      const a0 = ((i * 30 - 90) * Math.PI) / 180;
      const a1 = (((i + 1) * 30 - 90) * Math.PI) / 180;
      const x0 = cx + rRing * Math.cos(a0);
      const y0 = cy + rRing * Math.sin(a0);
      const x1 = cx + rRing * Math.cos(a1);
      const y1 = cy + rRing * Math.sin(a1);
      const x2 = cx + 22 * Math.cos(a1);
      const y2 = cy + 22 * Math.sin(a1);
      const x3 = cx + 22 * Math.cos(a0);
      const y3 = cy + 22 * Math.sin(a0);
      const fill = `hsl(${i * 30}, 68%, 48%)`;
      slices += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rRing} ${rRing} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A 22 22 0 0 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z" fill="${fill}" opacity="0.45" />`;
    }

    const baseHue = hexToHue(triad.c1.hex);
    const pts = [triad.c1.hex, triad.c2.hex, triad.c3.hex].map((hex, idx) => {
      const deg = baseHue + idx * 120 - 90;
      const rad = (deg * Math.PI) / 180;
      return {
        hex,
        x: cx + rTri * Math.cos(rad),
        y: cy + rTri * Math.sin(rad)
      };
    });

    const polyPoints = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const dots = pts
      .map(
        (p) =>
          `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="7.5" fill="${p.hex}" stroke="#ffffff" stroke-width="2" />`
      )
      .join("");

    return `
      <svg class="triad-wheel-svg" viewBox="0 0 100 100" role="img" aria-label="120 degree triadic harmony wheel">
        <circle cx="50" cy="50" r="45" fill="rgba(10,14,22,0.85)" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        ${slices}
        <polygon points="${polyPoints}" fill="rgba(255,255,255,0.08)" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round" />
        ${dots}
        <text x="50" y="53" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="IBM Plex Mono, monospace" font-weight="700">120°</text>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Apply Active Era Theme Tokens
     ------------------------------------------------------------------------ */
  function applyTriadTheme(era) {
    const root = document.documentElement;
    root.setAttribute("data-era", String(era.id));
    root.style.setProperty("--triad-1", era.triad.c1.hex);
    root.style.setProperty("--triad-2", era.triad.c2.hex);
    root.style.setProperty("--triad-3", era.triad.c3.hex);
    root.style.setProperty("--triad-1-text", era.triad.c1.textOn);
    root.style.setProperty("--triad-2-text", era.triad.c2.textOn);
    root.style.setProperty("--triad-3-text", era.triad.c3.textOn);
    root.style.setProperty("--era-bg-tint", era.triad.bgTint);
    root.style.setProperty("--era-surface-dark", era.triad.surfaceDark);
  }

  /* ------------------------------------------------------------------------
     Render Static Navigation Elements (Timeline Ribbon, Era Rail, Quick Pills)
     ------------------------------------------------------------------------ */
  function renderTimelineRibbon() {
    const el = $("#timeline-ribbon");
    el.innerHTML = DATA.eras
      .map(
        (era) => `
        <button class="ribbon-era ${era.id === state.eraId ? "is-active" : ""}"
                type="button" role="tab" aria-selected="${era.id === state.eraId}"
                data-era-id="${era.id}"
                style="--card-c1:${era.triad.c1.hex}; --card-c2:${era.triad.c2.hex}; --card-c3:${era.triad.c3.hex};">
          <img class="ribbon-thumb" src="${esc(era.artStyle.artworkPath)}" alt="${esc(era.shortName)} illustration">
          <span class="ribbon-era-year">${esc(era.years)}</span>
          <span class="ribbon-era-name">${esc(era.shortName)}</span>
          <span class="ribbon-dots" aria-hidden="true">
            <i style="background:${era.triad.c1.hex}"></i>
            <i style="background:${era.triad.c2.hex}"></i>
            <i style="background:${era.triad.c3.hex}"></i>
          </span>
        </button>`
      )
      .join("");
  }

  function renderEraRail() {
    const el = $("#era-rail");
    el.innerHTML = DATA.eras
      .map(
        (era) => `
        <button class="era-pill ${era.id === state.eraId ? "is-active" : ""}"
                type="button" role="tab" aria-selected="${era.id === state.eraId}"
                data-era-id="${era.id}">
          <span class="era-pill-num">0${era.id}</span>
          <span>${esc(era.shortName)}</span>
        </button>`
      )
      .join("");
  }

  function renderQuickAudioPills() {
    const el = $("#dock-quick-pills");
    el.innerHTML = DATA.eras
      .map(
        (era) => `
        <button class="quick-pill ${era.id === state.eraId ? "is-active" : ""}"
                type="button" data-quick-audio="${era.id}"
                title="Play Era ${era.id}: ${esc(era.audio.label)}">${era.id}</button>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render Master Era Stage & 5 Deep-Dive Dossier Panels
     ------------------------------------------------------------------------ */
  function renderStage() {
    const era = getEra(state.eraId);
    applyTriadTheme(era);

    // Header visual + meta
    const img = $("#stage-artwork-img");
    img.src = era.artStyle.artworkPath;
    img.alt = `${era.shortName} — ${era.artStyle.movement}`;
    $("#stage-artwork-caption").textContent = era.artStyle.artworkCaption;
    $("#stage-art-badge").textContent = era.artStyle.movement.split("&")[0].trim();

    $("#stage-years-badge").textContent = era.years;
    $("#stage-dominant-pill").textContent = `Dominant: ${era.dominantMedium.name.split("&")[0].trim()}`;
    $("#stage-era-num-pill").textContent = `Era 0${era.id} of 08`;

    $("#stage-title").textContent = era.title;
    $("#stage-subtitle").textContent = era.subtitle;

    $("#stage-tagline").textContent = `“${era.famousCampaign.tagline}”`;
    $("#stage-tagline-sec").textContent = era.famousCampaign.secondaryTagline
      ? `Companion line: “${era.famousCampaign.secondaryTagline}”`
      : "";

    $("#stage-audio-name").textContent = era.audio.label;
    $("#stage-audio-cue").textContent = era.audio.nostalgicCue;
    $("#stage-play-label").textContent = `Hear Era 0${era.id}`;

    // Triadic color wheel & swatches
    $("#triad-wheel-container").innerHTML = buildTriadWheelSVG(era.triad);
    $("#triad-name").textContent = era.triad.name;
    $("#triad-swatches-list").innerHTML = [era.triad.c1, era.triad.c2, era.triad.c3]
      .map(
        (c) => `
        <div class="swatch-row">
          <span class="swatch-chip" style="background:${c.hex}"></span>
          <span class="swatch-hex">${c.hex}</span>
          <span class="swatch-role">— ${esc(c.name)} (${esc(c.role)})</span>
        </div>`
      )
      .join("");

    // Panel 1: Media & Era Tools
    const segColors = [era.triad.c1.hex, era.triad.c2.hex, era.triad.c3.hex, "#64748b"];
    const barSegs = era.mediaShare
      .map(
        (m, i) =>
          `<div class="share-bar-seg" style="width:${m.pct}%; background:${segColors[i % segColors.length]}" title="${esc(m.label)}: ${m.pct}%"></div>`
      )
      .join("");
    const legendItems = era.mediaShare
      .map(
        (m, i) =>
          `<span class="share-legend-item"><i style="background:${segColors[i % segColors.length]}"></i><strong>${m.pct}%</strong> ${esc(m.label)}</span>`
      )
      .join("");

    $("#panel-tools").innerHTML = `
      <h4 class="panel-heading">Dominant Medium &amp; Hardware Tools (${esc(era.years)})</h4>
      <div class="dominant-box">
        <span class="card-kicker">#1 Most-Used Medium of This Era</span>
        <h4>${esc(era.dominantMedium.name)}</h4>
        <p>${esc(era.dominantMedium.why)}</p>
        <div class="share-bar-track" aria-label="Era media type share breakdown">${barSegs}</div>
        <div class="share-legend">${legendItems}</div>
      </div>
      <div class="grid-3">
        ${era.tools
          .map(
            (t) => `
          <div class="info-card">
            <span class="tool-card-year">${esc(t.year)}</span>
            <h4>${esc(t.name)}</h4>
            <span class="tool-card-role">${esc(t.role)}</span>
            <p>${esc(t.mechanism)}</p>
          </div>`
          )
          .join("")}
      </div>
    `;

    // Panel 2: Famous Campaign, Propaganda Evolution & Today's Echo
    $("#panel-campaign").innerHTML = `
      <h4 class="panel-heading">Propaganda, Famous Campaign &amp; How It Affects Us Today</h4>
      <div class="grid-2">
        <div class="info-card">
          <span class="card-kicker">Propaganda &amp; Marketing Evolution</span>
          <h4>${esc(era.propagandaEvolution.stageTitle)}</h4>
          <p>${esc(era.propagandaEvolution.summary)}</p>
          <ul class="tactics-list">
            ${era.propagandaEvolution.tactics.map((tac) => `<li>${esc(tac)}</li>`).join("")}
          </ul>
        </div>
        <div class="info-card">
          <span class="card-kicker">Landmark Media &amp; Campaign</span>
          <h4>${esc(era.famousCampaign.name)} (${esc(era.famousCampaign.year)})</h4>
          <p style="margin-bottom:0.65rem;"><strong>Organization / Creators:</strong> ${esc(era.famousCampaign.organization)}</p>
          <p style="margin-bottom:0.75rem;">${esc(era.famousCampaign.story)}</p>
          <div style="padding-top:0.65rem; border-top:1px solid rgba(255,255,255,0.1);">
            <span class="card-kicker" style="margin-bottom:0.2rem;">Also Iconic: ${esc(era.famousMedia.title)} (${esc(era.famousMedia.year)})</span>
            <p>${esc(era.famousMedia.description)}</p>
          </div>
        </div>
      </div>
      <div class="today-echo-box">
        <span class="card-kicker">Living Legacy — Why It Still Shapes Humans Today</span>
        <h4>How “${esc(era.famousCampaign.tagline)}” Echoes in the Modern World</h4>
        <p>${esc(era.famousCampaign.modernImpact)}</p>
      </div>
    `;

    // Panel 3: Patrons of Power
    $("#panel-patrons").innerHTML = `
      <h4 class="panel-heading">Patrons of Power: Who Funded It vs. Who Profited Most</h4>
      <div class="grid-2">
        <div class="patron-card patron-growth">
          <span class="card-kicker">The Patron Who Helped It Grow</span>
          <h4>${esc(era.patrons.growthPatron.name)}</h4>
          <span class="patron-meta">${esc(era.patrons.growthPatron.period)} · ${esc(era.patrons.growthPatron.role)}</span>
          <p>${esc(era.patrons.growthPatron.howTheyScaledIt)}</p>
        </div>
        <div class="patron-card patron-benefit">
          <span class="card-kicker">The Patron Who Benefited the Most</span>
          <h4>${esc(era.patrons.beneficiaryPatron.name)}</h4>
          <span class="patron-meta">Sector: ${esc(era.patrons.beneficiaryPatron.sector)}</span>
          <p>${esc(era.patrons.beneficiaryPatron.howTheyProfited)}</p>
        </div>
      </div>
    `;

    // Panel 4: Human Brain & Psychology
    $("#panel-psychology").innerHTML = `
      <h4 class="panel-heading">Cognitive Shift: ${esc(era.psychology.headline)}</h4>
      <div class="info-card">
        <span class="card-kicker">What This Era Did to the Human Brain</span>
        <p style="font-size:0.96rem; color:#edf2f9;">${esc(era.psychology.brainShift)}</p>
        <div class="psych-shift-grid">
          <div class="psych-before">
            <span class="card-kicker" style="color:#cbd5e1;">Before This Medium</span>
            <p>${esc(era.psychology.beforeVsAfter.before)}</p>
          </div>
          <div class="psych-after">
            <span class="card-kicker">After This Medium Took Over</span>
            <p style="color:#f8fafc;">${esc(era.psychology.beforeVsAfter.after)}</p>
          </div>
        </div>
      </div>
      <div class="grid-2" style="margin-top:1rem;">
        ${era.psychology.mechanisms
          .map(
            (m) => `
          <div class="mech-card">
            <h5>${esc(m.term)}</h5>
            <p>${esc(m.explanation)}</p>
          </div>`
          )
          .join("")}
      </div>
    `;

    // Panel 5: Art Style, Famous Artists & Triadic Color Theory
    $("#panel-art").innerHTML = `
      <h4 class="panel-heading">Era Art Style &amp; Master Artists</h4>
      <div class="info-card" style="margin-bottom:1rem;">
        <span class="card-kicker">Visual Movement Attached to This Medium</span>
        <h4>${esc(era.artStyle.movement)}</h4>
        <p>${esc(era.artStyle.visualGrammar)}</p>
        <p style="margin-top:0.55rem; color:var(--triad-3); font-family:var(--era-mono-font); font-size:0.78rem;">
          Palette Theory: ${esc(era.triad.name)} — ${esc(era.triad.angleNote)}
        </p>
      </div>
      <div class="grid-3">
        ${era.artStyle.famousArtists
          .map(
            (a) => `
          <div class="artist-card">
            <h5>${esc(a.name)}</h5>
            <span class="artist-lifespan">${esc(a.lifespan)}</span>
            <p>${esc(a.contribution)}</p>
          </div>`
          )
          .join("")}
      </div>
    `;

    // Update Dock metadata
    $("#dock-sound-title").textContent = era.audio.label;
    $("#dock-era-meta").textContent = `ERA 0${era.id} · ${era.years}`;

    // Sync active highlights across rails
    $$(".ribbon-era").forEach((b) => {
      const active = Number(b.dataset.eraId) === era.id;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    $$(".era-pill").forEach((b) => {
      const active = Number(b.dataset.eraId) === era.id;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    $$(".quick-pill").forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.quickAudio) === era.id);
    });
    $$(".atlas-col").forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.atlasEra) === era.id);
    });

    updateAtlasInspector(era.id);
    syncTabUI();
  }

  function syncTabUI() {
    const panelsWrap = $("#dossier-panels");
    panelsWrap.classList.toggle("show-all-panels", state.showAll);

    const expandBtn = $("#expand-all-btn");
    expandBtn.setAttribute("aria-pressed", String(state.showAll));
    expandBtn.textContent = state.showAll ? "Collapse to Tab View" : "Expand All Details";

    $$(".dossier-tab").forEach((btn) => {
      const isAct = btn.dataset.tab === state.activeTab;
      btn.classList.toggle("is-active", isAct && !state.showAll);
      btn.setAttribute("aria-selected", String(isAct));
    });
    $$(".dossier-panel").forEach((p) => {
      p.classList.toggle("is-active", p.id === `panel-${state.activeTab}`);
    });
  }

  /* ------------------------------------------------------------------------
     Section 2: Dominance Atlas (Stacked Historical Chart)
     ------------------------------------------------------------------------ */
  function renderDominanceAtlas() {
    $("#atlas-legend").innerHTML = DATA.mediaCategories
      .map(
        (cat) =>
          `<span class="atlas-legend-item"><i style="background:${cat.color}"></i>${esc(cat.label)}</span>`
      )
      .join("");

    $("#atlas-bars").innerHTML = DATA.dominanceTimeline
      .map((entry) => {
        const segs = DATA.mediaCategories
          .map((cat) => {
            const val = entry.shares[cat.key] || 0;
            if (!val) return "";
            return `<div class="atlas-seg" style="height:${val}%; background:${cat.color}" title="${esc(cat.label)}: ${val}%"></div>`;
          })
          .join("");
        return `
          <button class="atlas-col ${entry.eraId === state.eraId ? "is-active" : ""}" type="button" data-atlas-era="${entry.eraId}">
            <div class="atlas-stack">${segs}</div>
            <span class="atlas-year">${esc(entry.years)}</span>
            <span class="atlas-name">${esc(entry.label)}</span>
          </button>
        `;
      })
      .join("");

    updateAtlasInspector(state.eraId);
  }

  function updateAtlasInspector(eraId) {
    const entry = DATA.dominanceTimeline.find((d) => d.eraId === Number(eraId)) || DATA.dominanceTimeline[0];
    const era = getEra(entry.eraId);
    const breakdown = DATA.mediaCategories
      .map((c) => ({ label: c.label, pct: entry.shares[c.key] || 0 }))
      .filter((x) => x.pct > 0)
      .sort((a, b) => b.pct - a.pct)
      .map((x) => `${x.label} ${x.pct}%`)
      .join(" · ");

    $("#atlas-inspector").innerHTML = `
      <div>
        <span class="card-kicker">Dominant Ruler · ${esc(entry.years)}</span>
        <h4>${esc(entry.ruler)}</h4>
        <p>${esc(breakdown)}</p>
      </div>
      <button class="btn-primary-triad" type="button" data-jump-era="${era.id}" style="padding:0.55rem 0.95rem; font-size:0.82rem;">
        Inspect Era 0${era.id} &amp; Hear Audio →
      </button>
    `;
  }

  /* ------------------------------------------------------------------------
     Section 3: Propaganda, Campaigning & Marketing Engine
     ------------------------------------------------------------------------ */
  function renderPersuasionEngine() {
    $("#persuasion-grid").innerHTML = DATA.persuasionEvolution
      .map((step) => {
        const era = getEra(step.eraId);
        return `
          <article class="persuasion-card" style="--step-accent:${era.triad.c2.hex};">
            <div class="persuasion-top">
              <span class="persuasion-num">${esc(step.step)}</span>
              <span class="persuasion-years">${esc(step.years)}</span>
            </div>
            <span class="persuasion-mode">${esc(step.mode)}</span>
            <h3>${esc(step.title)}</h3>
            <div class="persuasion-shift">${esc(step.shift)}</div>
            <p>${esc(step.summary)}</p>
            <div class="persuasion-meta-foot">
              <div><strong>Lever:</strong> ${esc(step.keyLever)}</div>
              <div style="margin-top:0.25rem;"><strong>Milestone:</strong> ${esc(step.example)}</div>
            </div>
            <button class="btn-open-era" type="button" data-jump-era="${step.eraId}" style="margin-top:0.4rem; align-self:flex-start;">
              Open Era 0${step.eraId} →
            </button>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 4: Filterable Hall of Famous Campaigns
     ------------------------------------------------------------------------ */
  function renderCampaignHall() {
    const items =
      state.campaignFilter === "all"
        ? DATA.eras
        : DATA.eras.filter((e) => e.campaignCategory === state.campaignFilter);

    $("#campaigns-grid").innerHTML = items
      .map((era) => {
        const isToday = state.flippedCards.has(era.id);
        return `
          <article class="campaign-card" style="--card-c1:${era.triad.c1.hex}; --card-c2:${era.triad.c2.hex}; --card-c3:${era.triad.c3.hex};">
            <div class="campaign-art">
              <img src="${esc(era.artStyle.artworkPath)}" alt="${esc(era.famousCampaign.name)}" loading="lazy">
              <span class="campaign-year-tag">${esc(era.famousCampaign.year)}</span>
              <button class="campaign-play-mini" type="button" data-play-only="${era.id}" title="Play ${esc(era.audio.label)}">▶</button>
            </div>
            <div class="campaign-body">
              <div class="campaign-name">${esc(era.famousCampaign.name)}</div>
              <div class="campaign-tagline">“${esc(era.famousCampaign.tagline)}”</div>
              <p class="campaign-copy">
                <strong>${isToday ? "Today's Impact:" : "Then:"}</strong>
                ${esc(isToday ? era.famousCampaign.modernImpact : era.famousCampaign.story)}
              </p>
              <div class="campaign-footer">
                <button class="btn-flip" type="button" data-flip-card="${era.id}">
                  ${isToday ? "↺ Show Original Story" : "View Today's Impact →"}
                </button>
                <button class="btn-open-era" type="button" data-jump-era="${era.id}" title="Jump to Era ${era.id} Dossier">
                  Era 0${era.id}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 5: Nostalgia Media Soundboard Vault
     ------------------------------------------------------------------------ */
  function renderSoundboard() {
    $("#soundboard-grid").innerHTML = DATA.eras
      .map(
        (era) => `
        <button class="sound-pad" type="button" data-pad-era="${era.id}"
                style="--card-c1:${era.triad.c1.hex}; --card-c2:${era.triad.c2.hex}; --card-c3:${era.triad.c3.hex};">
          <div class="pad-top">
            <span class="pad-machine">${esc(era.audio.machineName)}</span>
            <span class="pad-play-dot" aria-hidden="true">▶</span>
          </div>
          <h4>${esc(era.audio.label)}</h4>
          <div class="pad-cue">${esc(era.audio.nostalgicCue)}</div>
          <div class="pad-takeaway">
            <strong>Brain hook:</strong> ${esc(era.psychology.mechanisms[0].term)}
          </div>
        </button>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Era Selection & Audio Triggering
     ------------------------------------------------------------------------ */
  function selectEra(id, { playSound = false, clickSound = true, scrollToStage = false } = {}) {
    const clamped = Math.max(1, Math.min(DATA.eras.length, Number(id)));
    state.eraId = clamped;

    // If ambient bed is running, switch ambient to match new era
    if (AUDIO.ambientEraId !== null && AUDIO.ambientEraId !== clamped) {
      AUDIO.toggleAmbient(clamped);
    }

    renderStage();

    if (playSound) {
      AUDIO.playEraSignature(clamped);
    } else if (clickSound) {
      AUDIO.playTactileClick(clamped);
    }

    if (scrollToStage) {
      $("#era-dossier").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function syncAudioUI(audioState) {
    const muteBtn = $("#mute-toggle-btn");
    muteBtn.classList.toggle("is-muted", audioState.muted);
    muteBtn.setAttribute("aria-pressed", String(audioState.muted));
    $("#mute-icon").textContent = audioState.muted ? "🔇" : "🔊";
    $("#mute-label").textContent = audioState.muted ? "Muted" : "Audio On";

    $("#stage-play-btn").classList.toggle("is-playing", audioState.isPlayingSignature);
    $("#dock-play-btn").classList.toggle("is-playing", audioState.isPlayingSignature);

    const ambBtn = $("#dock-ambient-btn");
    const ambOn = audioState.ambientEraId !== null;
    ambBtn.classList.toggle("is-on", ambOn);
    ambBtn.setAttribute("aria-pressed", String(ambOn));
    ambBtn.textContent = ambOn ? `Ambient 0${audioState.ambientEraId} On` : "Ambient Off";
  }

  /* ------------------------------------------------------------------------
     Live 60fps Oscilloscope Canvas
     ------------------------------------------------------------------------ */
  function startOscilloscope() {
    const canvas = $("#oscilloscope");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const buf = new Uint8Array(128);
    let phase = 0;

    function draw() {
      requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const era = getEra(state.eraId);
      const hasAudio = AUDIO.getWaveformData(buf);
      let energy = 0;
      if (hasAudio) {
        for (let i = 0; i < buf.length; i++) energy += Math.abs(buf[i] - 128);
      }

      ctx.lineWidth = 2;
      ctx.strokeStyle = energy > 22 ? era.triad.c3.hex : era.triad.c1.hex;
      ctx.beginPath();

      if (hasAudio && energy > 8) {
        const slice = w / buf.length;
        for (let i = 0; i < buf.length; i++) {
          const v = buf[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * slice, y);
        }
      } else {
        phase += 0.04;
        for (let x = 0; x < w; x += 4) {
          const y = h / 2 + Math.sin(x * 0.045 + phase) * 2.5;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     Event Delegation & Controls
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Hero CTA
    $("#hero-enter-btn").addEventListener("click", () => {
      selectEra(1, { playSound: true, scrollToStage: true });
    });

    // Era Prev / Next
    $("#era-prev-btn").addEventListener("click", () => {
      selectEra(state.eraId === 1 ? 8 : state.eraId - 1, { playSound: false, clickSound: true });
    });
    $("#era-next-btn").addEventListener("click", () => {
      selectEra(state.eraId === 8 ? 1 : state.eraId + 1, { playSound: false, clickSound: true });
    });

    // Stage & Dock play buttons
    $("#stage-play-btn").addEventListener("click", () => AUDIO.playEraSignature(state.eraId));
    $("#dock-play-btn").addEventListener("click", () => AUDIO.playEraSignature(state.eraId));

    // Ambient toggle
    $("#dock-ambient-btn").addEventListener("click", () => AUDIO.toggleAmbient(state.eraId));

    // Volume & Mute
    $("#dock-volume").addEventListener("input", (e) => AUDIO.setVolume(e.target.value));
    $("#mute-toggle-btn").addEventListener("click", () => AUDIO.setMuted(!AUDIO.muted));

    // Dossier Tabs
    $$(".dossier-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        state.showAll = false;
        AUDIO.playTactileClick(state.eraId);
        syncTabUI();
      });
    });

    // Expand All Details toggle
    $("#expand-all-btn").addEventListener("click", () => {
      state.showAll = !state.showAll;
      AUDIO.playTactileClick(state.eraId);
      syncTabUI();
    });

    // Hall of Campaigns filter buttons
    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.campaignFilter = btn.dataset.filter;
        $$(".filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        AUDIO.playTactileClick(state.eraId);
        renderCampaignHall();
      });
    });

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      const ribbon = e.target.closest("[data-era-id]");
      if (ribbon) {
        selectEra(Number(ribbon.dataset.eraId), { playSound: true });
        return;
      }

      const atlas = e.target.closest("[data-atlas-era]");
      if (atlas) {
        selectEra(Number(atlas.dataset.atlasEra), { playSound: false, clickSound: true });
        return;
      }

      const jump = e.target.closest("[data-jump-era]");
      if (jump) {
        selectEra(Number(jump.dataset.jumpEra), { playSound: true, scrollToStage: true });
        return;
      }

      const quick = e.target.closest("[data-quick-audio]");
      if (quick) {
        selectEra(Number(quick.dataset.quickAudio), { playSound: true });
        return;
      }

      const playOnly = e.target.closest("[data-play-only]");
      if (playOnly) {
        AUDIO.playEraSignature(Number(playOnly.dataset.playOnly));
        return;
      }

      const flip = e.target.closest("[data-flip-card]");
      if (flip) {
        const id = Number(flip.dataset.flipCard);
        if (state.flippedCards.has(id)) state.flippedCards.delete(id);
        else state.flippedCards.add(id);
        AUDIO.playTactileClick(id);
        renderCampaignHall();
        return;
      }

      const pad = e.target.closest("[data-pad-era]");
      if (pad) {
        const id = Number(pad.dataset.padEra);
        pad.classList.add("is-triggered");
        setTimeout(() => pad.classList.remove("is-triggered"), 420);
        selectEra(id, { playSound: true });
        return;
      }
    });

    // Keyboard navigation when not typing in inputs
    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") {
        selectEra(state.eraId === 8 ? 1 : state.eraId + 1, { playSound: false, clickSound: true });
      } else if (e.key === "ArrowLeft") {
        selectEra(state.eraId === 1 ? 8 : state.eraId - 1, { playSound: false, clickSound: true });
      }
    });

    AUDIO.onStateChange = syncAudioUI;
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  renderTimelineRibbon();
  renderEraRail();
  renderQuickAudioPills();
  renderDominanceAtlas();
  renderPersuasionEngine();
  renderCampaignHall();
  renderSoundboard();
  renderStage();
  bindEvents();
  startOscilloscope();
})();
