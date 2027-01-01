((app) => {
  /* ============================================================
     Guia da WWE: palco 3D dos tipos de combate, catálogo com
     filtros por categoria, detalhes da estipulação e glossário
     pesquisável. Segue o mesmo padrão do player de golpes.
     ============================================================ */

  const guideData = app.guideData;
  const guideScenes = app.guideScenes3D;
  if (!guideData || !guideScenes) return;

  const doc = typeof document !== "undefined" ? document : (window.document || null);

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const requestFrame = (cb) => (typeof window.requestAnimationFrame === "function"
    ? window.requestAnimationFrame(cb)
    : setTimeout(() => cb(Date.now()), 16));
  const cancelFrame = (id) => (typeof window.cancelAnimationFrame === "function"
    ? window.cancelAnimationFrame(id) : clearTimeout(id));

  const matchCatLabels = Object.fromEntries(guideData.matchCategories.map((c) => [c.id, c.label]));
  const glossaryCatLabels = Object.fromEntries(guideData.glossaryCategories.map((c) => [c.id, c.label]));

  const esc = (value) => String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  const normalize = (value) => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  function humanizeGuideCopy(value) {
    return String(value || "")
      .replace(/\bface turn\b/gi, "virada para herói")
      .replace(/\bheel turn\b/gi, "virada para vilão")
      .replace(/\bmain event\b/gi, "luta principal")
      .replace(/\bcount-out\b/gi, "contagem fora")
      .replace(/\bsubmission\b/gi, "finalização")
      .replace(/\bpinfall\b/gi, "cobertura")
      .replace(/\bdisqualification\b/gi, "desqualificação")
      .replace(/\bDQ\b/g, "desqualificação")
      .replace(/\bstipulation\b/gi, "regra especial")
      .replace(/\bhigh spot\b/gi, "momento arriscado")
      .replace(/\bspot\b/gi, "momento preparado")
      .replace(/\bbump\b/gi, "queda")
      .replace(/\bbooking\b/gi, "planejamento")
      .replace(/\bheel\b/gi, "vilão")
      .replace(/\bface\b/gi, "herói")
      .replace(/\bwork\b/gi, "roteiro");
  }

  function formatSeconds(value) {
    return `${Math.max(0, value).toFixed(1).replace(".", ",")}s`;
  }

  function prefersReducedMotion() {
    return typeof window.matchMedia === "function"
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  function readInitialMatchId() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const id = params.get("tipo");
      if (id && guideData.matchTypes.some((item) => item.id === id)) return id;
    } catch (_) { /* ignore */ }
    return guideData.matchTypes[0].id;
  }

  let active = null;
  let rafId = 0;
  let lastTs = 0;

  function cancelLoop() {
    if (rafId) {
      cancelFrame(rafId);
      rafId = 0;
    }
    lastTs = 0;
  }

  function ensureLoop() {
    if (rafId || !active) return;
    lastTs = 0;
    rafId = requestFrame(tick);
  }

  function tick(timestamp) {
    rafId = 0;
    const instance = active;
    if (!instance) return;
    const state = instance.state;
    if (!state.playing || !state.inView) return;
    const now = typeof timestamp === "number" ? timestamp : Date.now();
    const dt = lastTs ? Math.min(0.06, Math.max(0, (now - lastTs) / 1000)) : 0;
    lastTs = now;
    const cameraEase = prefersReducedMotion() ? 1 : Math.min(1, dt * 8.5);
    state.cameraYaw += (state.cameraTargetYaw - state.cameraYaw) * cameraEase;
    state.cameraPitch += (state.cameraTargetPitch - state.cameraPitch) * cameraEase;
    state.t += (dt * state.speed) / state.duration;
    if (state.t >= 1) state.t -= Math.floor(state.t);
    instance.draw();
    if (state.playing && state.inView) rafId = requestFrame(tick);
  }

  function renderCategoryTabs(container, categories, activeId, dataAttr, allLabel) {
    if (!container) return;
    const tabs = [{ id: "all", label: allLabel }].concat(categories.map((c) => ({ id: c.id, label: c.label })));
    container.innerHTML = tabs.map((tab) => {
      const isActive = tab.id === activeId;
      return `<button type="button" class="tab-btn${isActive ? " active" : ""}" data-${dataAttr}="${esc(tab.id)}" aria-pressed="${isActive}">${esc(tab.label)}</button>`;
    }).join("");
  }

  function createGuideInstance(stage) {
    const canvas = stage.querySelector("canvas");
    if (!canvas) return null;
    let ctx = null, fallbackCanvas=null, fallbackCtx=null;

    const dom = {
      stage,
      canvas,
      title: stage.querySelector("[data-guide-title]"),
      aka: stage.querySelector("[data-guide-aka]"),
      phase: stage.querySelector("[data-guide-phase]"),
      time: stage.querySelector("[data-guide-time]"),
      scrub: stage.querySelector("[data-guide-scrub]"),
      play: stage.querySelector("[data-guide-play]"),
      speed: stage.querySelector("[data-guide-speed]"),
      reset: stage.querySelector("[data-guide-reset]"),
      prev: stage.querySelector('[data-guide-step="prev"]'),
      next: stage.querySelector('[data-guide-step="next"]'),
      phases: stage.querySelector("[data-guide-phases]"),
      detail: doc ? doc.getElementById("guide-detail") : null,
      cards: doc ? doc.getElementById("guide-matches") : null,
      matchCount: doc ? doc.getElementById("guide-match-count") : null,
      categoryTabs: doc ? doc.getElementById("guide-cat-tabs") : null,
      glossaryTabs: doc ? doc.getElementById("guide-glossary-tabs") : null,
      glossaryList: doc ? doc.getElementById("guide-glossary-list") : null,
      glossaryCount: doc ? doc.getElementById("guide-glossary-count") : null,
      glossarySearch: doc ? doc.getElementById("guide-glossary-search") : null,
      glossaryBlock: doc ? doc.getElementById("guide-glossary") : null,
      loadError: stage.querySelector("[data-guide-error]")
    };

    const state = {
      matchId: "",
      sceneId: "singles",
      duration: 5,
      phases: [],
      category: "all",
      glossaryCategory: "all",
      query: "",
      t: 0,
      playing: false,
      speed: 1,
      userYaw: 0,
      userPitch: 0,
      dragging: false,
      dragX: 0,
      dragY: 0,
      cameraYaw: 0,
      cameraPitch: 0,
      cameraTargetYaw: 0,
      cameraTargetPitch: 0,
      inView: true,
      webglLost: false,
      lastSample: null,
      phaseIndex: -1,
      size: { width: 0, height: 0 }
    };

    const cleanups = [];

    function ensureFallbackCanvas() {
      if (fallbackCanvas) return;
      fallbackCanvas=document.createElement("canvas");
      fallbackCanvas.className="guide-canvas guide-fallback-canvas";
      fallbackCanvas.setAttribute("aria-hidden","true");
      fallbackCanvas.style.position="absolute";
      fallbackCanvas.style.inset="0";
      fallbackCanvas.style.width="100%";
      fallbackCanvas.style.height="100%";
      fallbackCanvas.style.zIndex="1";
      fallbackCanvas.style.pointerEvents="none";
      canvas.insertAdjacentElement("afterend",fallbackCanvas);
      fallbackCtx=fallbackCanvas.getContext?fallbackCanvas.getContext("2d"):null;
    }

    function on(target, type, handler, options) {
      if (!target || typeof target.addEventListener !== "function") return;
      target.addEventListener(type, handler, options);
      cleanups.push(() => {
        try { target.removeEventListener(type, handler, options); } catch (_) { /* ignore */ }
      });
    }

    /* ---------------- Dados derivados ---------------- */

    function visibleMatches() {
      const list = guideData.matchTypes.filter((item) => state.category === "all" || item.category === state.category);
      return list.length ? list : guideData.matchTypes;
    }

    function currentMatch() {
      return guideData.findMatchType(state.matchId);
    }

    function filteredGlossary() {
      const q = normalize(state.query.trim());
      return guideData.glossary.filter((item) => {
        if (state.glossaryCategory !== "all" && item.category !== state.glossaryCategory) return false;
        if (!q) return true;
        const haystack = normalize([item.term, item.aka || "", item.definition, item.example || ""].join(" "));
        return q.split(/\s+/).every((part) => haystack.includes(part));
      });
    }

    /* ---------------- Palco 3D ---------------- */

    function measure() {
      const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: 0, height: 0 };
      let width = Math.round(rect.width || canvas.clientWidth || 0);
      let height = Math.round(rect.height || canvas.clientHeight || 0);
      if (!width || !height) {
        width = 960;
        height = 540;
      }
      width = clamp(width, 240, 1600);
      height = clamp(height, 150, 900);
      const coarsePointer = typeof window.matchMedia === "function"
        && window.matchMedia("(pointer: coarse)").matches;
      const deviceDpr = (typeof window.devicePixelRatio === "number" && window.devicePixelRatio) || 1;
      const dpr = prefersReducedMotion() ? 1 : (coarsePointer ? Math.min(1.25, deviceDpr) : Math.min(2, deviceDpr));
      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (state.size.width !== width || state.size.height !== height
        || canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        state.size = { width, height };
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      if (ctx && ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { width, height, dpr };
    }

    function draw() {
      const { width, height, dpr } = measure();
      let sample = null;
      if (guideScenes.renderGuideSceneThree && !state.webglLost) {
        try {
          sample = guideScenes.renderGuideSceneThree(canvas, width, height, state.sceneId, state.t, {
            userYaw: state.cameraYaw,
            userPitch: state.cameraPitch,
            theme: app.eventTheme?.palette
          });
        } catch (_) {
          state.webglLost = true;
        }
      }
      if (!sample) {
        if (state.webglLost) {
          try {
            ensureFallbackCanvas();
            if (!fallbackCtx) throw new Error("Canvas 2D indisponível");
            fallbackCanvas.width = canvas.width;
            fallbackCanvas.height = canvas.height;
            fallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            sample = guideScenes.renderGuideScene(fallbackCtx, width, height, state.sceneId, state.t, {
              userYaw: state.cameraYaw,
              userPitch: state.cameraPitch
            });
            if (dom.loadError && dom.loadError.hidden) {
              dom.loadError.hidden = false;
              dom.loadError.textContent = "WebGL indisponível; usando fallback 2D leve.";
            }
          } catch (_) {
            if (dom.loadError && dom.loadError.hidden) {
              dom.loadError.hidden = false;
              dom.loadError.textContent = "Não foi possível desenhar esta cena 3D neste navegador.";
            }
            state.playing = false;
            updateHud();
            return null;
          }
        } else {
          if (!ctx && canvas.getContext) ctx = canvas.getContext("2d");
          if (!ctx) {
            if (dom.loadError && dom.loadError.hidden) {
              dom.loadError.hidden = false;
              dom.loadError.textContent = "Cena 3D indisponível neste navegador. Use os botões de etapa e a linha do tempo para acompanhar.";
            }
            updateHud();
            return null;
          }
          sample = guideScenes.renderGuideScene(ctx, width, height, state.sceneId, state.t, {
            userYaw: state.cameraYaw,
            userPitch: state.cameraPitch
          });
        }
      }
      state.lastSample = sample;
      updateHud(sample);
      return sample;
    }

    if (doc) {
      on(doc, "wwe-rapier-failed", () => {
        if (dom.loadError && dom.loadError.hidden) {
          dom.loadError.hidden = false;
          dom.loadError.textContent = "Física avançada indisponível; usando contenção procedural leve.";
        }
      });
      on(doc, "wwe-rapier-ready", () => {
        draw();
      });
    }

    function phaseIndexFor(sample) {
      const phaseName = sample && sample.phase;
      for (let i = 0; i < state.phases.length; i += 1) {
        if (state.phases[i].label === phaseName) return i;
      }
      let index = 0;
      for (let i = 0; i < state.phases.length; i += 1) {
        if (state.t >= state.phases[i].t) index = i;
      }
      return index;
    }

    function updateHud(sample) {
      const s = sample || state.lastSample || { phase: state.phases.length ? state.phases[0].label : "Pronto" };
      const seconds = state.t * state.duration;
      setText(dom.phase, s.phase || "Pronto");
      setText(dom.time, `${formatSeconds(seconds)} / ${formatSeconds(state.duration)}`);
      if (dom.play) {
        const label = state.playing ? "⏸ Pausar" : (state.t >= 1 ? "▶ Repetir" : "▶ Play");
        setText(dom.play, label);
        const pressed = String(state.playing);
        if (dom.play.getAttribute("aria-pressed") !== pressed) dom.play.setAttribute("aria-pressed", pressed);
      }
      if (dom.speed) setText(dom.speed, `${String(state.speed).replace(".", ",")}x`);
      if (dom.scrub && (!doc || doc.activeElement !== dom.scrub)) {
        const value = String(Math.round(state.t * 1000));
        if (dom.scrub.value !== value) dom.scrub.value = value;
      }
      stage.dataset.guideState = state.playing ? "playing" : (state.t >= 1 ? "ended" : "paused");
      stage.dataset.guideProgress = state.t.toFixed(3);
      stage.dataset.guideScene = state.sceneId;

      const index = phaseIndexFor(s);
      if (index !== state.phaseIndex && dom.phases) {
        state.phaseIndex = index;
        Array.from(dom.phases.querySelectorAll("[data-guide-seek]")).forEach((btn, i) => {
          const isCurrent = i === index;
          btn.classList.toggle("active", isCurrent);
          if (isCurrent) btn.setAttribute("aria-current", "step");
          else btn.removeAttribute("aria-current");
        });
      }
    }

    function play() {
      if (state.t >= 1) state.t = 0;
      state.playing = true;
      draw();
      ensureLoop();
    }

    function pause() {
      cancelLoop();
      state.playing = false;
      draw();
    }

    function toggle() {
      if (state.playing) pause();
      else play();
    }

    function reset() {
      cancelLoop();
      state.playing = false;
      state.t = 0;
      state.userYaw = 0;
      state.userPitch = 0;
      state.cameraYaw = 0;
      state.cameraPitch = 0;
      state.cameraTargetYaw = 0;
      state.cameraTargetPitch = 0;
      draw();
    }

    function seek(value, opts = {}) {
      state.t = clamp(Number(value) || 0, 0, 1);
      if (opts.pause) state.playing = false;
      if (state.t >= 1 && !opts.keepPlaying) state.playing = false;
      if (!state.playing) cancelLoop();
      draw();
      if (state.playing) ensureLoop();
    }

    function cycleSpeed() {
      const speeds = [0.5, 1, 1.5];
      const index = speeds.indexOf(state.speed);
      state.speed = speeds[(index + 1) % speeds.length];
      updateHud();
    }

    function step(direction) {
      const list = visibleMatches();
      if (!list.length) return;
      let index = list.findIndex((item) => item.id === state.matchId);
      if (index < 0) index = 0;
      const next = list[(index + direction + list.length) % list.length];
      selectMatch(next.id);
    }

    /* ---------------- Renderização do catálogo e detalhes ---------------- */

    function renderPhases() {
      if (!dom.phases) return;
      dom.phases.innerHTML = state.phases.map((phase, index) =>
        `<button type="button" class="guide-phase-chip" data-guide-seek="${index}" aria-label="Ir para a etapa ${index + 1}: ${esc(phase.label)}"><span class="guide-phase-num">${index + 1}</span><span>${esc(phase.label)}</span></button>`
      ).join("");
      state.phaseIndex = -1;
    }

    function renderCards() {
      if (!dom.cards) return;
      const list = visibleMatches();
      dom.cards.innerHTML = list.map((item) => {
        const selected = item.id === state.matchId;
        const catLabel = matchCatLabels[item.category] || item.category;
        return `<button type="button" class="guide-match-card${selected ? " active" : ""}" data-guide-match="${esc(item.id)}" aria-pressed="${selected}">
          <span class="guide-match-top"><span class="guide-match-cat" data-cat="${esc(item.category)}">${esc(catLabel)}</span><span class="guide-match-cue" aria-hidden="true">${selected ? "● no palco" : "ver cena"}</span></span>
          <strong>${esc(item.name)}</strong>
          ${item.aka ? `<span class="guide-match-aka">${esc(item.aka)}</span>` : ""}
          <small>${esc(item.tagline)}</small>
        </button>`;
      }).join("");
      if (dom.matchCount) {
        const total = guideData.matchTypes.length;
        dom.matchCount.textContent = state.category === "all"
          ? `${total} tipos de combate`
          : `${list.length} de ${total} tipos`;
      }
    }

    function renderDetail() {
      if (!dom.detail) return;
      const item = currentMatch();
      if (!item) {
        dom.detail.innerHTML = "";
        return;
      }
      const catLabel = matchCatLabels[item.category] || item.category;
      const terms = (item.terms || []).map((name) => {
        const found = guideData.findGlossaryTerm(name);
        const label = found ? found.term : name;
        return `<button type="button" class="guide-term-chip" data-guide-term="${esc(label)}" aria-label="Ver o termo ${esc(label)} no glossário">${esc(label)}</button>`;
      }).join("");
      dom.detail.innerHTML = `
        <div class="guide-detail-head">
          <span class="guide-cat-badge" data-cat="${esc(item.category)}">${esc(catLabel)}</span>
          <h3>${esc(item.name)}</h3>
          ${item.aka ? `<p class="guide-detail-aka">Também conhecido como <b>${esc(item.aka)}</b></p>` : ""}
          <p class="guide-detail-tagline">${esc(humanizeGuideCopy(item.tagline))}</p>
        </div>
        <p class="guide-detail-summary">${esc(humanizeGuideCopy(item.summary))}</p>
        <div class="guide-detail-grid">
          <section class="guide-fact guide-fact-win">
            <h4>Como vencer</h4>
            <p>${esc(humanizeGuideCopy(item.howToWin))}</p>
          </section>
          <section class="guide-fact">
            <h4>Regras principais</h4>
            <ul>${(item.rules || []).map((rule) => `<li>${esc(humanizeGuideCopy(rule))}</li>`).join("")}</ul>
          </section>
          <section class="guide-fact guide-fact-trivia">
            <h4>Curiosidade</h4>
            <p>${esc(humanizeGuideCopy(item.trivia))}</p>
          </section>
          ${terms ? `<section class="guide-fact guide-fact-terms">
            <h4>Termos ligados</h4>
            <div class="guide-term-chips">${terms}</div>
          </section>` : ""}
        </div>`;
    }

    function renderGlossary() {
      if (!dom.glossaryList) return;
      const list = filteredGlossary();
      const q = state.query.trim();
      if (dom.glossaryCount) {
        const total = guideData.glossary.length;
        dom.glossaryCount.textContent = q || state.glossaryCategory !== "all"
          ? `${list.length} de ${total} termos`
          : `${total} termos`;
      }
      if (!list.length) {
        dom.glossaryList.innerHTML = `<p class="guide-empty">Não encontrei nenhum termo${q ? ` com “${esc(q)}”` : ""}. Tente outro nome ou limpe o filtro.</p>`;
        return;
      }
      const highlightTerm = normalize(q);
      dom.glossaryList.innerHTML = list.map((item) => {
        const catLabel = glossaryCatLabels[item.category] || item.category;
        const isHighlight = highlightTerm && normalize(item.term) === highlightTerm;
        return `<article class="guide-term${isHighlight ? " highlighted" : ""}" data-guide-term-card="${esc(item.term)}">
          <div class="guide-term-head">
            <h4>${esc(item.term)}</h4>
            <span class="guide-term-cat" data-cat="${esc(item.category)}">${esc(catLabel)}</span>
          </div>
          ${item.aka ? `<p class="guide-term-aka">Também chamado de <b>${esc(item.aka)}</b></p>` : ""}
          <p class="guide-term-def">${esc(humanizeGuideCopy(item.definition))}</p>
          ${item.example ? `<p class="guide-term-example"><b>Exemplo:</b> ${esc(humanizeGuideCopy(item.example))}</p>` : ""}
        </article>`;
      }).join("");
    }

    /* ---------------- Seleção de combate ---------------- */

    function syncUrl() {
      try {
        if (!window.history || typeof window.history.replaceState !== "function") return;
        const url = new URL(window.location.href);
        url.searchParams.set("tipo", state.matchId);
        window.history.replaceState(null, "", url.toString());
      } catch (_) { /* file:// ou ambiente restrito: segue sem atualizar a URL */ }
    }

    function selectMatch(id, opts = {}) {
      const item = guideData.findMatchType(id);
      if (!item) return;
      const sceneId = guideScenes.hasScene(item.scene) ? item.scene : "singles";
      const sceneInfo = guideScenes.getGuideScene(sceneId);
      state.matchId = item.id;
      state.sceneId = sceneId;
      state.duration = Math.max(1, sceneInfo.duration || 5);
      state.phases = sceneInfo.phases || [];
      state.t = 0;
      state.userYaw = 0;
      state.userPitch = 0;
      state.cameraYaw = 0;
      state.cameraPitch = 0;
      state.cameraTargetYaw = 0;
      state.cameraTargetPitch = 0;
      state.lastSample = null;
      state.phaseIndex = -1;
      state.playing = false;
      cancelLoop();

      if (dom.title) setText(dom.title, item.name);
      if (dom.aka) {
        if (item.aka) {
          dom.aka.hidden = false;
          dom.aka.innerHTML = `Também conhecido como <b>${esc(item.aka)}</b>`;
        } else {
          dom.aka.hidden = true;
          dom.aka.textContent = "";
        }
      }
      canvas.setAttribute("aria-label", `Cena 3D do combate ${item.name}${item.aka ? ` (${item.aka})` : ""}`);
      renderPhases();
      renderCards();
      renderDetail();
      draw();
      if (opts.play !== false && !prefersReducedMotion()) play();
      else if (opts.play !== false && prefersReducedMotion()) {
        state.playing = false;
        state.t = 0;
        draw();
      }
      if (opts.syncUrl !== false) syncUrl();
    }

    function showTerm(termName) {
      if (!dom.glossaryBlock) return;
      state.glossaryCategory = "all";
      state.query = termName;
      if (dom.glossarySearch) dom.glossarySearch.value = termName;
      renderCategoryTabs(dom.glossaryTabs, guideData.glossaryCategories, state.glossaryCategory, "guide-glossary-cat", "Todos");
      if (typeof dom.glossarySearch.focus === "function") dom.glossarySearch.focus({ preventScroll: true });
      renderGlossary();
      if (typeof dom.glossaryBlock.scrollIntoView === "function") {
        dom.glossaryBlock.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start"
        });
      }
    }

    /* ---------------- Eventos ---------------- */

    if (dom.categoryTabs) {
      on(dom.categoryTabs, "click", (event) => {
        const btn = event.target && event.target.closest ? event.target.closest("[data-guide-cat]") : null;
        if (!btn) return;
        const value = btn.getAttribute("data-guide-cat") || "all";
        if (value === state.category) return;
        state.category = value;
        renderCategoryTabs(dom.categoryTabs, guideData.matchCategories, state.category, "guide-cat", "Todos");
        const list = visibleMatches();
        if (list.length && !list.some((item) => item.id === state.matchId)) {
          selectMatch(list[0].id);
        } else {
          renderCards();
        }
      });
    }

    if (dom.cards) {
      on(dom.cards, "click", (event) => {
        const btn = event.target && event.target.closest ? event.target.closest("[data-guide-match]") : null;
        if (!btn) return;
        const id = btn.getAttribute("data-guide-match");
        if (id && id !== state.matchId) selectMatch(id);
      });
    }

    if (dom.detail) {
      on(dom.detail, "click", (event) => {
        const btn = event.target && event.target.closest ? event.target.closest("[data-guide-term]") : null;
        if (!btn) return;
        const term = btn.getAttribute("data-guide-term");
        if (term) showTerm(term);
      });
    }

    if (dom.phases) {
      on(dom.phases, "click", (event) => {
        const btn = event.target && event.target.closest ? event.target.closest("[data-guide-seek]") : null;
        if (!btn) return;
        const index = Number(btn.getAttribute("data-guide-seek"));
        const phase = state.phases[index];
        if (!phase) return;
        seek(Math.min(0.999, Math.max(0, phase.t + 0.002)), { pause: true });
      });
    }

    if (dom.glossaryTabs) {
      on(dom.glossaryTabs, "click", (event) => {
        const btn = event.target && event.target.closest ? event.target.closest("[data-guide-glossary-cat]") : null;
        if (!btn) return;
        const value = btn.getAttribute("data-guide-glossary-cat") || "all";
        if (value === state.glossaryCategory) return;
        state.glossaryCategory = value;
        renderCategoryTabs(dom.glossaryTabs, guideData.glossaryCategories, state.glossaryCategory, "guide-glossary-cat", "Todos");
        renderGlossary();
      });
    }

    if (dom.glossarySearch) {
      on(dom.glossarySearch, "input", (event) => {
        state.query = event.target.value || "";
        renderGlossary();
      });
    }

    on(dom.play, "click", toggle);
    on(dom.reset, "click", reset);
    on(dom.speed, "click", cycleSpeed);
    on(dom.prev, "click", () => step(-1));
    on(dom.next, "click", () => step(1));
    on(dom.scrub, "input", (event) => {
      const value = clamp((Number(event.target.value) || 0) / 1000, 0, 1);
      seek(value, { keepPlaying: value < 1 });
      if (value >= 1) state.playing = false;
    });
    on(dom.scrub, "change", () => {
      if (state.playing) ensureLoop();
    });

    on(canvas, "pointerdown", (event) => {
      state.dragging = true;
      state.dragX = event.clientX || 0;
      state.dragY = event.clientY || 0;
      if (canvas.setPointerCapture && event.pointerId != null) {
        try { canvas.setPointerCapture(event.pointerId); } catch (_) { /* ignore */ }
      }
    });
    on(canvas, "pointermove", (event) => {
      if (!state.dragging) return;
      const dx = (event.clientX || 0) - state.dragX;
      const dy = (event.clientY || 0) - state.dragY;
      state.dragX = event.clientX || 0;
      state.dragY = event.clientY || 0;
      state.cameraTargetYaw = clamp(state.cameraTargetYaw + dx * 0.009, -1.25, 1.25);
      state.cameraTargetPitch = clamp(state.cameraTargetPitch + dy * 0.006, -0.22, 0.62);
      state.userYaw = state.cameraTargetYaw;
      state.userPitch = state.cameraTargetPitch;
      if (prefersReducedMotion()) {
        state.cameraYaw = state.cameraTargetYaw;
        state.cameraPitch = state.cameraTargetPitch;
      }
      if (!state.playing) draw();
    });
    on(canvas, "webglcontextlost", (event) => {
      event.preventDefault?.();
      state.webglLost = true;
      draw();
    });
    on(canvas, "webglcontextrestored", () => {
      state.webglLost = false;
      draw();
    });
    const endDrag = () => { state.dragging = false; };
    on(canvas, "pointerup", endDrag);
    on(canvas, "pointercancel", endDrag);
    on(canvas, "pointerleave", endDrag);
    on(canvas, "dblclick", () => {
      state.userYaw = 0;
      state.userPitch = 0;
      state.cameraYaw = 0;
      state.cameraPitch = 0;
      state.cameraTargetYaw = 0;
      state.cameraTargetPitch = 0;
      draw();
    });
    on(canvas, "keydown", (event) => {
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        toggle();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        seek(state.t - 0.05, { pause: true });
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        seek(state.t + 0.05, { pause: true });
      } else if (event.key === "Home") {
        event.preventDefault();
        reset();
      }
    });

    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(() => draw());
      try { observer.observe(canvas); } catch (_) { /* ignore */ }
      cleanups.push(() => {
        try { observer.disconnect(); } catch (_) { /* ignore */ }
      });
    } else {
      on(window, "resize", () => {
        if (!state.playing) draw();
      });
    }

    if (typeof IntersectionObserver === "function") {
      const observer = new IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1];
        const nowVisible = Boolean(entry && entry.isIntersecting);
        if (nowVisible === state.inView) return;
        state.inView = nowVisible;
        if (nowVisible) {
          if (state.playing) ensureLoop();
          else draw();
        } else {
          cancelLoop();
        }
      }, { rootMargin: "120px 0px", threshold: 0.01 });
      try { observer.observe(stage); } catch (_) { /* ignore */ }
      cleanups.push(() => {
        try { observer.disconnect(); } catch (_) { /* ignore */ }
      });
    }

    /* ---------------- Inicialização ---------------- */

    const initialId = readInitialMatchId();
    state.matchId = initialId;
    renderCategoryTabs(dom.categoryTabs, guideData.matchCategories, state.category, "guide-cat", "Todos");
    renderCategoryTabs(dom.glossaryTabs, guideData.glossaryCategories, state.glossaryCategory, "guide-glossary-cat", "Todos");
    renderGlossary();
    selectMatch(initialId, { syncUrl: false });

    const api = {
      el: stage,
      canvas,
      state,
      dom,
      draw,
      play,
      pause,
      toggle,
      reset,
      seek,
      step,
      cycleSpeed,
      selectMatch,
      showTerm,
      renderGlossary,
      refresh() {
        renderCategoryTabs(dom.categoryTabs, guideData.matchCategories, state.category, "guide-cat", "Todos");
        renderCategoryTabs(dom.glossaryTabs, guideData.glossaryCategories, state.glossaryCategory, "guide-glossary-cat", "Todos");
        renderGlossary();
        selectMatch(state.matchId, { syncUrl: false });
      },
      destroy() {
        cancelLoop();
        cleanups.splice(0).forEach((fn) => fn());
      }
    };
    return api;
  }

  function initGuide() {
    if (!doc) return null;
    const stage = doc.querySelector("[data-guide-stage]");
    if (!stage) return null;
    if (active && active.el === stage && active.el.isConnected !== false) {
      active.refresh();
      return active;
    }
    destroyGuide();
    const instance = createGuideInstance(stage);
    active = instance;
    app.guideController = instance;
    return instance;
  }

  if (doc) {
    doc.addEventListener("wwe-three-ready", (event) => {
      if (event.detail?.module === "guide" && active) active.draw();
    });
  }

  function destroyGuide() {
    cancelLoop();
    if (active && typeof active.destroy === "function") active.destroy();
    active = null;
    if (app.guideController) app.guideController = null;
  }

  app.initGuide = initGuide;
  app.destroyGuide = destroyGuide;
  app.getGuideState = () => (active ? active.state : null);
})(window.WWEApp);
