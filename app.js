/* ============================================================================
   CHRONICLES OF PERSUASION V2 — Clean Museum Infographic Controller
   Connects window.MEDIA_DATA + window.MediaAudioEngine to a crisp linear folio.
   ============================================================================ */

(function () {
  const DATA = window.MEDIA_DATA;
  const AUDIO = window.MediaAudioEngine;
  if (!DATA || !DATA.eras) return;

  const state = { eraId: 1 };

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

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function hexToHue(hex) {
    const c = hex.replace("#", "");
    const r = parseInt(c.slice(0, 2), 16) / 255;
    const g = parseInt(c.slice(2, 4), 16) / 255;
    const b = parseInt(c.slice(4, 6), 16) / 255;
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

  function buildTriadWheelSVG(triad) {
    const cx = 54, cy = 54, rOuter = 44, rInner = 30, rTri = 36;
    let slices = "";
    for (let i = 0; i < 12; i++) {
      const a0 = ((i * 30 - 90) * Math.PI) / 180;
      const a1 = (((i + 1) * 30 - 90) * Math.PI) / 180;
      const x0 = cx + rOuter * Math.cos(a0), y0 = cy + rOuter * Math.sin(a0);
      const x1 = cx + rOuter * Math.cos(a1), y1 = cy + rOuter * Math.sin(a1);
      const x2 = cx + rInner * Math.cos(a1), y2 = cy + rInner * Math.sin(a1);
      const x3 = cx + rInner * Math.cos(a0), y3 = cy + rInner * Math.sin(a0);
      // Desaturated harmonious ring matching the editorial palettes
      slices += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rOuter} ${rOuter} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${rInner} ${rInner} 0 0 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z" fill="hsl(${i * 30}, 36%, 62%)" opacity="0.55" />`;
    }
    const baseHue = hexToHue(triad.anchor);
    const pts = [triad.anchor, triad.accent, triad.support].map((hex, i) => {
      const rad = ((baseHue + i * 120 - 90) * Math.PI) / 180;
      return { hex, x: cx + rTri * Math.cos(rad), y: cy + rTri * Math.sin(rad) };
    });
    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const dots = pts
      .map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="7" fill="${p.hex}" stroke="#FFFFFF" stroke-width="2" />`)
      .join("");

    return `
      <svg class="triad-svg" viewBox="0 0 108 108" role="img" aria-label="120 degree harmonious triadic color wheel">
        ${slices}
        <polygon points="${poly}" fill="rgba(30,36,43,0.05)" stroke="${triad.anchor}" stroke-width="1.6" stroke-linejoin="round" />
        ${dots}
        <text x="54" y="57" text-anchor="middle" fill="${triad.ink}" font-size="9" font-family="IBM Plex Mono, monospace" font-weight="700">120°</text>
      </svg>
    `;
  }

  function applyPalette(era) {
    const r = document.documentElement;
    const t = era.triad;
    r.setAttribute("data-era", String(era.id));
    r.style.setProperty("--triad-canvas", t.canvas);
    r.style.setProperty("--triad-surface", t.surface);
    r.style.setProperty("--triad-line", t.line);
    r.style.setProperty("--triad-ink", t.ink);
    r.style.setProperty("--triad-muted", t.muted);
    r.style.setProperty("--triad-anchor", t.anchor);
    r.style.setProperty("--triad-anchor-text", t.anchorText);
    r.style.setProperty("--triad-accent", t.accent);
    r.style.setProperty("--triad-accent-text", t.accentText);
    r.style.setProperty("--triad-support", t.support);
    r.style.setProperty("--triad-support-text", t.supportText);
  }

  function renderChapterStrip() {
    $("#chapter-strip").innerHTML = DATA.eras
      .map(
        (era) => `
        <button class="chapter-tab ${era.id === state.eraId ? "is-active" : ""}"
                type="button" role="tab" aria-selected="${era.id === state.eraId}"
                data-select-era="${era.id}">
          <span class="chapter-tab-num">0${era.id}</span>
          <span class="chapter-tab-title">${esc(era.shortName)}</span>
          <span class="chapter-tab-year">${esc(era.years)}</span>
        </button>`
      )
      .join("");
  }

  function renderFolio() {
    const era = getEra(state.eraId);
    applyPalette(era);
    AUDIO.loadEra(era.id);

    const prevId = era.id === 1 ? 8 : era.id - 1;
    const nextId = era.id === 8 ? 1 : era.id + 1;
    const prevEra = getEra(prevId);
    const nextEra = getEra(nextId);

    const barColors = [era.triad.anchor, era.triad.accent, era.triad.support, "#8C939C"];

    const companionHtml = era.plate.secondary
      ? `
        <div class="companion-plate">
          <img src="${esc(era.plate.secondary.src)}" alt="${esc(era.plate.secondary.title)}">
          <span>
            <strong>Companion Artifact</strong>
            ${esc(era.plate.secondary.title)} · ${esc(era.plate.secondary.credit)}
          </span>
        </div>`
      : "";

    $("#era-folio").innerHTML = `
      <!-- BAND I: FOCAL ARCHIVAL PLATE & ERA THESIS -->
      <section class="folio-band">
        <div class="band-hero-grid">
          <div class="plate-column">
            <div class="museum-mat">
              <img src="${esc(era.plate.src)}" alt="${esc(era.plate.title)} — ${esc(era.plate.artist)}">
            </div>
            <div class="plate-caption">
              <strong>${esc(era.plate.title)}</strong>
              <span>${esc(era.plate.artist)} · ${esc(era.plate.credit)}</span>
            </div>
            ${companionHtml}
          </div>

          <div class="thesis-column">
            <div class="era-eyebrow">
              <span>Chapter 0${era.id} / 08</span>
              <span class="sep">|</span>
              <span>${esc(era.years)}</span>
              <span class="sep">|</span>
              <span>${esc(era.artStyle.movement.split("&")[0].trim())}</span>
            </div>

            <h2 class="era-title">${esc(era.title)}</h2>
            <p class="era-thesis">${esc(era.thesis)}</p>

            <div class="tagline-quote-box">
              <span class="tagline-kicker">Famous Campaign Tagline</span>
              <div class="tagline-main">“${esc(era.campaign.tagline)}”</div>
              ${era.campaign.secondary ? `<div class="tagline-sub">${esc(era.campaign.secondary)}</div>` : ""}
            </div>

            <div class="archival-player" id="archival-player">
              <div class="player-top">
                <button id="folio-play-btn" class="player-btn" type="button" aria-label="Play archival recording">▶</button>
                <div class="player-meta">
                  <span class="player-kicker">Authentic Archival Audio Recording</span>
                  <span class="player-title">${esc(era.audio.title)}</span>
                  <span class="player-hint">${esc(era.audio.hint)}</span>
                </div>
              </div>
              <div class="player-track-row">
                <div id="progress-track" class="progress-track" role="slider" aria-label="Audio progress" tabindex="0">
                  <div id="progress-fill" class="progress-fill"></div>
                </div>
                <span id="player-time" class="player-time">0:00 / 0:00</span>
              </div>
              <span id="player-credit" class="player-credit">${esc(era.audio.credit)}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- BAND II: MEDIA DOMINANCE & HARDWARE TOOLKIT -->
      <section class="folio-band">
        <div class="band-header">
          <span class="band-roman">II.</span>
          <span class="band-label">Dominant Medium &amp; Era Toolkit</span>
          <span class="band-rule"></span>
        </div>

        <div class="band-dominance-grid">
          <div class="dom-stat-card">
            <div class="dom-big-pct">${era.dominant.pct}%</div>
            <h3 class="dom-title">${esc(era.dominant.name)}</h3>
            <p class="dom-reason">${esc(era.dominant.reason)}</p>
            <div class="share-bar" aria-label="Estimated media share in this era">
              ${era.mediaShare
                .map((m, i) => `<div style="width:${m.pct}%; background:${barColors[i % barColors.length]}" title="${esc(m.label)}: ${m.pct}%"></div>`)
                .join("")}
            </div>
            <div class="share-legend">
              ${era.mediaShare
                .map((m, i) => `<div class="share-legend-item"><i style="background:${barColors[i % barColors.length]}"></i><span><strong>${m.pct}%</strong> ${esc(m.label)}</span></div>`)
                .join("")}
            </div>
          </div>

          <div class="toolkit-grid">
            ${era.tools
              .map(
                (t, idx) => `
              <div class="tool-item">
                <div class="tool-top">
                  <span class="tool-idx">TOOL 0${idx + 1}</span>
                  <span class="tool-year">${esc(t.year)}</span>
                </div>
                <h4>${esc(t.name)}</h4>
                <span class="tool-role">${esc(t.role)}</span>
                <p>${esc(t.desc)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- BAND III: CAMPAIGN ANATOMY & PATRONS OF POWER -->
      <section class="folio-band">
        <div class="band-header">
          <span class="band-roman">III.</span>
          <span class="band-label">Campaign Anatomy &amp; Patrons of Power</span>
          <span class="band-rule"></span>
        </div>

        <div class="band-two-col">
          <div>
            <h3 class="sub-heading">${esc(era.propaganda.stage)}</h3>
            <ul class="tactics-bullets">
              ${era.propaganda.tactics.map((tac) => `<li>${esc(tac)}</li>`).join("")}
            </ul>

            <div class="then-today-grid">
              <div class="then-card">
                <span class="mini-kicker">Then · ${esc(era.campaign.year)}</span>
                <p>${esc(era.campaign.thenText)}</p>
              </div>
              <div class="today-card">
                <span class="mini-kicker">How It Still Affects Us Today</span>
                <p>${esc(era.campaign.todayText)}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="sub-heading">Who Funded It vs. Who Profited Most</h3>
            <div class="patron-flow">
              <div class="patron-node is-growth">
                <span class="mini-kicker">1. Patron Who Helped It Grow</span>
                <h4>${esc(era.patrons.growth.name)}</h4>
                <span class="patron-role">${esc(era.patrons.growth.role)}</span>
                <p>${esc(era.patrons.growth.desc)}</p>
              </div>

              <div class="patron-arrow" aria-hidden="true">
                <span>↓ Powered &amp; Scaled the Medium ↓</span>
              </div>

              <div class="patron-node is-benefit">
                <span class="mini-kicker">2. Patron Who Benefited Most</span>
                <h4>${esc(era.patrons.beneficiary.name)}</h4>
                <span class="patron-role">${esc(era.patrons.beneficiary.role)}</span>
                <p>${esc(era.patrons.beneficiary.desc)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- BAND IV: HUMAN BRAIN PSYCHOLOGY & ART/COLOR THEORY -->
      <section class="folio-band">
        <div class="band-header">
          <span class="band-roman">IV.</span>
          <span class="band-label">Human Brain Psychology &amp; Era Art Theory</span>
          <span class="band-rule"></span>
        </div>

        <div class="band-two-col">
          <div>
            <h3 class="sub-heading">Cognitive Shift of the Period</h3>
            <div class="brain-shift-strip">
              <div class="shift-box">
                <span class="mini-kicker">Before</span>
                <p>${esc(era.psychology.before)}</p>
              </div>
              <div class="shift-arrow" aria-hidden="true">→</div>
              <div class="shift-box is-after">
                <span class="mini-kicker">After</span>
                <p>${esc(era.psychology.after)}</p>
              </div>
            </div>

            <div class="mech-list">
              ${era.psychology.mechanisms
                .map((m) => `<div class="mech-row"><strong>${esc(m.term)}</strong><span>${esc(m.desc)}</span></div>`)
                .join("")}
            </div>
          </div>

          <div>
            <h3 class="sub-heading">${esc(era.artStyle.movement)}</h3>
            <div class="artists-list">
              ${era.artStyle.artists
                .map(
                  (a) => `
                <div class="artist-row">
                  <div class="artist-row-head">
                    <strong>${esc(a.name)}</strong>
                    <em>${esc(a.years)}</em>
                  </div>
                  <p>${esc(a.note)}</p>
                </div>`
                )
                .join("")}
            </div>

            <div class="triad-card">
              ${buildTriadWheelSVG(era.triad)}
              <div>
                <div class="triad-info-title">${esc(era.triad.name)}</div>
                <div class="swatch-line">
                  <span class="swatch-dot" style="background:${era.triad.anchor}"></span>
                  <strong>${esc(era.triad.anchorName)}</strong> <code>${era.triad.anchor}</code>
                </div>
                <div class="swatch-line">
                  <span class="swatch-dot" style="background:${era.triad.accent}"></span>
                  <strong>${esc(era.triad.accentName)}</strong> <code>${era.triad.accent}</code>
                </div>
                <div class="swatch-line">
                  <span class="swatch-dot" style="background:${era.triad.support}"></span>
                  <strong>${esc(era.triad.supportName)}</strong> <code>${era.triad.support}</code>
                </div>
                <div class="triad-ratio">${esc(era.triad.note)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CHAPTER FOOTER PAGER -->
      <div class="chapter-pager">
        <button class="pager-btn" type="button" data-select-era="${prevId}">← 0${prevId} ${esc(prevEra.shortName)}</button>
        <span class="pager-hint">Tip: Use keyboard ← / → arrows to switch chapters</span>
        <button class="pager-btn" type="button" data-select-era="${nextId}">0${nextId} ${esc(nextEra.shortName)} →</button>
      </div>
    `;

    // Wire audio controls for the freshly rendered folio
    const playBtn = $("#folio-play-btn");
    playBtn.addEventListener("click", () => AUDIO.togglePlay(era.id));

    const track = $("#progress-track");
    track.addEventListener("click", (e) => {
      const rect = track.getBoundingClientRect();
      AUDIO.seek((e.clientX - rect.left) / rect.width);
    });

    // Update active highlights across strip & dominance rows
    $$(".chapter-tab").forEach((el) => {
      const active = Number(el.dataset.selectEra) === era.id;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", String(active));
    });
    $$(".dom-row").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.jumpEra) === era.id);
    });
  }

  function renderDominanceChart() {
    $("#dominance-legend").innerHTML = DATA.mediaCategories
      .map((c) => `<span class="legend-chip"><i style="background:${c.color}"></i>${esc(c.label)}</span>`)
      .join("");

    $("#dominance-rows").innerHTML = DATA.dominanceTimeline
      .map((row) => {
        const segs = DATA.mediaCategories
          .map((c) => {
            const pct = row.shares[c.key] || 0;
            return pct ? `<div style="width:${pct}%; background:${c.color}" title="${esc(c.label)}: ${pct}%"></div>` : "";
          })
          .join("");
        return `
          <button class="dom-row ${row.eraId === state.eraId ? "is-active" : ""}" type="button" data-jump-era="${row.eraId}">
            <div class="dom-row-era">
              <strong>0${row.eraId}. ${esc(row.label)}</strong>
              <span>${esc(row.years)}</span>
            </div>
            <div class="dom-row-track">${segs}</div>
            <div class="dom-row-ruler">${esc(row.ruler)}</div>
          </button>`;
      })
      .join("");
  }

  function renderPersuasionSpine() {
    $("#persuasion-spine").innerHTML = DATA.persuasionEvolution
      .map(
        (s) => `
        <article class="spine-card">
          <div class="spine-top">
            <span class="spine-step">${esc(s.step)}</span>
            <span class="spine-years">${esc(s.years)}</span>
          </div>
          <h3>${esc(s.title)}</h3>
          <span class="spine-shift">${esc(s.shift)}</span>
          <p>${esc(s.summary)}</p>
          <button class="spine-link" type="button" data-jump-era="${s.eraId}">Read Chapter 0${s.eraId} →</button>
        </article>`
      )
      .join("");
  }

  function selectEra(id, scrollTop = false) {
    state.eraId = Math.max(1, Math.min(DATA.eras.length, Number(id)));
    renderFolio();
    if (scrollTop) {
      $("#era-folio").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function syncAudioUI(st) {
    const muteBtn = $("#mute-btn");
    muteBtn.classList.toggle("is-muted", st.muted);
    muteBtn.setAttribute("aria-pressed", String(st.muted));
    muteBtn.textContent = st.muted ? "Muted" : "Audio On";

    const playBtn = $("#folio-play-btn");
    const fill = $("#progress-fill");
    const timeEl = $("#player-time");
    const creditEl = $("#player-credit");
    if (!playBtn) return;

    const isCurrent = st.currentEraId === state.eraId;
    playBtn.textContent = isCurrent && st.isPlaying ? "❚❚" : "▶";
    playBtn.setAttribute("aria-label", isCurrent && st.isPlaying ? "Pause archival recording" : "Play archival recording");

    const pct = isCurrent && st.duration > 0 ? (st.currentTime / st.duration) * 100 : 0;
    fill.style.width = `${pct.toFixed(1)}%`;
    timeEl.textContent = isCurrent ? `${fmtTime(st.currentTime)} / ${fmtTime(st.duration)}` : "0:00 / 0:00";

    if (isCurrent && st.error) {
      creditEl.textContent = st.error;
    } else {
      creditEl.textContent = getEra(state.eraId).audio.credit;
    }
  }

  function bindEvents() {
    $("#mute-btn").addEventListener("click", () => AUDIO.setMuted(!AUDIO.muted));

    document.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-select-era]");
      if (tab) {
        selectEra(Number(tab.dataset.selectEra), false);
        return;
      }
      const jump = e.target.closest("[data-jump-era]");
      if (jump) {
        selectEra(Number(jump.dataset.jumpEra), true);
        return;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") selectEra(state.eraId === 8 ? 1 : state.eraId + 1, false);
      else if (e.key === "ArrowLeft") selectEra(state.eraId === 1 ? 8 : state.eraId - 1, false);
    });

    AUDIO.onStateChange = syncAudioUI;
  }

  renderChapterStrip();
  renderDominanceChart();
  renderPersuasionSpine();
  renderFolio();
  bindEvents();
})();
