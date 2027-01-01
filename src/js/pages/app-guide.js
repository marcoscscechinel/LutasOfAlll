((app) => {
  /* ============================================================
     Guia da WWE: palco em GIF dos tipos de combate, catálogo com
     filtros por categoria, detalhes da estipulação e glossário
     pesquisável.
     ============================================================ */

  const guideData = app.guideData;
  if (!guideData) return;

  const doc = typeof document !== "undefined" ? document : (window.document || null);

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

  function safeGifUrl(raw) {
    if (typeof app.safeAssetUrl === "function") return app.safeAssetUrl(raw, "");
    const value = String(raw || "").trim();
    return /^https?:\/\//i.test(value) ? value : "";
  }

  function guideGifInfo(item) {
    const map = (app.MEDIA_GIFS && app.MEDIA_GIFS.guide) || {};
    const raw = map[item.id] || (item.scene ? map[item.scene] : "") || "";
    const fallback = typeof app.createEventBannerSvg === "function"
      ? app.createEventBannerSvg(item.name, "Cena real • GIF não disponível", "ple")
      : "";
    const src = safeGifUrl(raw);
    return { src: src || fallback, fallback, hasGif: Boolean(src) };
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
    const gif = stage.querySelector("[data-guide-gif]") || stage.querySelector("img.guide-gif");
    if (!gif) return null;

    const dom = {
      stage,
      gif,
      title: stage.querySelector("[data-guide-title]"),
      aka: stage.querySelector("[data-guide-aka]"),
      prev: stage.querySelector('[data-guide-step="prev"]'),
      next: stage.querySelector('[data-guide-step="next"]'),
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
      category: "all",
      glossaryCategory: "all",
      query: "",
      gifSrc: "",
      hasGif: false
    };

    const cleanups = [];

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

    /* ---------------- Palco em GIF ---------------- */

    function showLoadNote(kind, message) {
      if (!dom.loadError) return;
      dom.loadError.hidden = false;
      dom.loadError.dataset.kind = kind;
      dom.loadError.textContent = message;
    }

    function clearLoadNote() {
      if (!dom.loadError) return;
      dom.loadError.hidden = true;
      dom.loadError.textContent = "";
      delete dom.loadError.dataset.kind;
    }

    function updateGif(item) {
      const info = guideGifInfo(item);
      state.gifSrc = info.src;
      state.hasGif = info.hasGif;
      gif.src = info.src;
      gif.dataset.fallbackSrc = info.fallback;
      gif.alt = `GIF real do combate ${item.name}${item.aka ? ` (${item.aka})` : ""}`;
      gif.loading = "lazy";
      gif.decoding = "async";
      gif.referrerPolicy = "no-referrer";
      stage.dataset.guideScene = item.id;
      stage.dataset.guideGif = info.hasGif ? "url" : "fallback";
      if (info.hasGif) {
        clearLoadNote();
      } else {
        showLoadNote("info", "O GIF real deste tipo de combate ainda não foi configurado; exibindo um cartão com o nome da luta.");
      }
    }

    on(gif, "error", () => {
      showLoadNote("error", "Não foi possível carregar o GIF real; exibindo um cartão com o nome da luta.");
    });

    /* ---------------- Renderização do catálogo e detalhes ---------------- */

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
      state.matchId = item.id;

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
      updateGif(item);
      renderCards();
      renderDetail();
      if (opts.syncUrl !== false) syncUrl();
    }

    function step(direction) {
      const list = visibleMatches();
      if (!list.length) return;
      let index = list.findIndex((item) => item.id === state.matchId);
      if (index < 0) index = 0;
      const next = list[(index + direction + list.length) % list.length];
      selectMatch(next.id);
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

    on(dom.prev, "click", () => step(-1));
    on(dom.next, "click", () => step(1));

    /* ---------------- Inicialização ---------------- */

    const initialId = readInitialMatchId();
    state.matchId = initialId;
    renderCategoryTabs(dom.categoryTabs, guideData.matchCategories, state.category, "guide-cat", "Todos");
    renderCategoryTabs(dom.glossaryTabs, guideData.glossaryCategories, state.glossaryCategory, "guide-glossary-cat", "Todos");
    renderGlossary();
    selectMatch(initialId, { syncUrl: false });

    const api = {
      el: stage,
      gif,
      state,
      dom,
      step,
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
        cleanups.splice(0).forEach((fn) => fn());
      }
    };
    return api;
  }

  let active = null;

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

  function destroyGuide() {
    if (active && typeof active.destroy === "function") active.destroy();
    active = null;
    if (app.guideController) app.guideController = null;
  }

  app.initGuide = initGuide;
  app.destroyGuide = destroyGuide;
  app.getGuideState = () => (active ? active.state : null);
})(window.WWEApp);
