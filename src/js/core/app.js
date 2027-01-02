((app) => {
  const {
    closeModal,
    data,
    initLutadores,
    loadNews,
    pleFromLocation,
    renderChampions,
    renderFeuds,
    renderGroups,
    renderLutadores,
    renderMatches,
    renderNews,
    renderPleDetail,
    renderPles,
    renderStats,
    renderTagTeams,
    setupTabs,
    state,
    store,
    wrestlerFromLocation
  } = app;

  /* Single-page view switcher */
  function applyView() {
    const page = document.body.dataset.page || "all";
    const section = page === "lutador" ? "lutadores" : page;
    document.querySelectorAll(".section[data-section]").forEach((sec) => {
      const show = state.view === "all" || sec.dataset.section === section;
      sec.classList.toggle("hidden", !show);
    });
  }

  function applyActiveNavigation() {
    const page = document.body.dataset.page || "all";
    const activePage = page === "lutador" ? "lutadores" : page === "ple" ? "ples" : page;
    document.querySelectorAll(".main-tab[data-page]").forEach((link) => {
      const active = link.dataset.page === activePage;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const more = document.querySelector(".more-nav");
    if (more) {
      const activeInMore = ["duplas", "grupos", "rivalidades"].includes(activePage);
      more.classList.toggle("active", activeInMore);
      const syncMoreNav = () => {
        const mobileNav = typeof window.matchMedia === "function" && window.matchMedia("(max-width: 720px)").matches;
        // Mobile: o menu vira trilha inline e fica expandido.
        // Desktop: nunca abrir sozinho; o <details> abre só no clique do usuário.
        more.open = mobileNav;
      };
      syncMoreNav();
      if (typeof window.matchMedia === "function") {
        const mq = window.matchMedia("(max-width: 720px)");
        if (typeof mq.addEventListener === "function") mq.addEventListener("change", syncMoreNav);
      }
    }
  }

  function setPageTitle(label) {
    const title = `${label} — Painel de Tudo WWE`;
    if (document.title !== title) document.title = title;
    const og = document.querySelector('meta[property="og:title"]');
    if (og && og.getAttribute("content") !== title) og.setAttribute("content", title);
  }

  function renderBreadcrumb() {
    const nav = document.getElementById("breadcrumb");
    if (!nav) return;
    const page = document.body.dataset.page || "all";
    if (page === "all") {
      nav.hidden = true;
      nav.innerHTML = "";
      return;
    }
    const labels = {
      noticias: "Notícias",
      campeoes: "Campeões",
      ples: "PLEs",
      ple: "PLEs",
      lutas: "Lutas",
      lutadores: "Lutadores",
      duplas: "Duplas",
      grupos: "Grupos",
      rivalidades: "Rivalidades",
      guia: "Guia",
      lutador: "Lutadores"
    };
    nav.hidden = false;
    nav.innerHTML = "";
    const homeLink = document.createElement("a");
    homeLink.href = "index.html";
    homeLink.textContent = "Início";
    nav.appendChild(homeLink);

    const sep1 = document.createElement("span");
    sep1.setAttribute("aria-hidden", "true");
    sep1.textContent = "→";
    nav.appendChild(sep1);

    if (page === "lutador") {
      const rosterLink = document.createElement("a");
      rosterLink.href = "lutadores.html";
      rosterLink.textContent = "Lutadores";
      nav.appendChild(rosterLink);

      const sep2 = document.createElement("span");
      sep2.setAttribute("aria-hidden", "true");
      sep2.textContent = "→";
      nav.appendChild(sep2);

      const current = document.createElement("span");
      const label = state.lutSelected || "Perfil não encontrado";
      current.setAttribute("aria-current", "page");
      current.textContent = label;
      nav.appendChild(current);
      setPageTitle(label);
      const heading = document.getElementById("lut-heading");
      if (heading && !state.lutSelected) heading.textContent = label;
    } else if (page === "ple") {
      const plesLink = document.createElement("a");
      plesLink.href = "ples.html";
      plesLink.textContent = "PLEs";
      nav.appendChild(plesLink);

      const sep2 = document.createElement("span");
      sep2.setAttribute("aria-hidden", "true");
      sep2.textContent = "→";
      nav.appendChild(sep2);

      const currentPle = pleFromLocation();
      const current = document.createElement("span");
      const label = currentPle ? currentPle.name : "Evento não encontrado";
      current.setAttribute("aria-current", "page");
      current.textContent = label;
      nav.appendChild(current);
      setPageTitle(label);

      const pleHeading = document.getElementById("ple-heading");
      if (pleHeading && currentPle) pleHeading.textContent = currentPle.name;
    } else {
      const current = document.createElement("span");
      current.setAttribute("aria-current", "page");
      current.textContent = labels[page] || page;
      nav.appendChild(current);
    }
  }

  function renderAll() {
    renderBreadcrumb();
    renderStats();
    renderNews();
    renderChampions();
    renderPles();
    renderPleDetail();
    renderMatches();
    renderLutadores();
    renderTagTeams();
    renderGroups();
    renderFeuds();

    const footerEl = document.getElementById("footer-updated");
    if (footerEl) {
      const parts = [];
      if (store.news?.generatedAt) {
        const genDate = new Date(store.news.generatedAt);
        if (!Number.isNaN(genDate.getTime())) {
          const brt = genDate.toLocaleString("pt-BR", {
            timeZone: "America/Sao_Paulo",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
          });
          parts.push(`Coleta em ${brt} (Brasília)`);
        }

      }
      if (data.updatedAt) {
        const [y, m, d] = data.updatedAt.split("-");
        const baseLabel = `Base de dados ${d}/${m}/${y}`;
        const ageDays = Math.floor((Date.now() - Date.parse(`${data.updatedAt}T00:00:00Z`)) / (1000 * 60 * 60 * 24));
        const suffix = state.liveDataFallback ? " (cache local)" : ageDays > 7 ? " (pode estar defasada)" : "";
        parts.push(`${baseLabel}${suffix}`);
      }
      footerEl.textContent = parts.join(" • ") || "Atualização indisponível";
    }
  }

  async function loadLiveJson() {
    if (!window.location.protocol.startsWith("http")) return;
    try {
      const res = await fetch(`./data/data.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) {
        state.liveDataFallback = true;
        return;
      }
      const json = await res.json();
      if (json && Array.isArray(json.champions) && Array.isArray(json.roster)) {
        Object.assign(data, {
          updatedAt: json.updatedAt || data.updatedAt,
          statusUpdates: Array.isArray(json.statusUpdates) ? json.statusUpdates : data.statusUpdates,
          wrestlerImages: { ...data.wrestlerImages, ...(json.wrestlerImages || {}) },
          showImages: { ...(data.showImages || {}), ...(json.showImages || {}) },
          champions: json.champions,
          roster: json.roster,
          weeklyMatches: Array.isArray(json.weeklyMatches) ? json.weeklyMatches : data.weeklyMatches,
          matchHistory: Array.isArray(json.matchHistory) ? json.matchHistory : data.matchHistory,
          upcomingMatches: Array.isArray(json.upcomingMatches) ? json.upcomingMatches : data.upcomingMatches,
          ples: Array.isArray(json.ples) ? json.ples : data.ples,
          feuds: Array.isArray(json.feuds) ? json.feuds : data.feuds,
          tagTeams: Array.isArray(json.tagTeams) ? json.tagTeams : data.tagTeams,
          groups: Array.isArray(json.groups) ? json.groups : data.groups
        });
      }
    } catch (_) {
      state.liveDataFallback = true;
    }
  }

  async function init() {
    state.view = document.body.dataset.page === "all"
      ? "all"
      : document.body.dataset.page || "all";
    applyActiveNavigation();
    if (typeof app.initGuide === "function") app.initGuide();
    document.addEventListener("error", (event) => {
      const image = event.target;
      if (!(image instanceof HTMLImageElement) || !image.dataset.fallbackSrc) return;
      const fallback = image.dataset.fallbackSrc;
      delete image.dataset.fallbackSrc;
      image.src = fallback;
      const movePlayer = image.closest("[data-move-gif]");
      if (movePlayer) movePlayer.dataset.moveGif = "preview";
      const catalogCard = image.closest("[data-move-state]");
      if (catalogCard) catalogCard.dataset.moveState = "preview";
      const guideStage = image.closest("[data-guide-gif]");
      if (guideStage) guideStage.dataset.guideGif = "fallback";
    }, true);
    await loadLiveJson();
    await loadNews();
    if (document.body.dataset.page === "lutador") {
      const selected = wrestlerFromLocation();
      state.lutSelected = selected ? selected.name : null;
      state.lutView = "perfil";
    }

    setupTabs("champ-tabs", (val) => {
      state.champBrand = val;
      renderChampions();
    });

    setupTabs("ple-tabs", (val) => {
      state.pleStatus = val;
      renderPles();
    });

    const pleYearSelect = document.getElementById("ple-year-select");
    if (pleYearSelect) {
      pleYearSelect.addEventListener("change", (event) => {
        state.pleYear = event.target.value;
        renderPles();
      });
    }

    const pleSearchInput = document.getElementById("ple-search");
    if (pleSearchInput) {
      pleSearchInput.addEventListener("input", (event) => {
        state.pleSearch = event.target.value;
        renderPles();
      });
    }

    setupTabs("matches-tabs", (val) => {
      state.matchShow = val;
      renderMatches();
    });

    setupTabs("tag-tabs", (val) => {
      state.tagBrand = val;
      renderTagTeams();
    });

    setupTabs("group-tabs", (val) => {
      state.groupBrand = val;
      renderGroups();
    });

    setupTabs("news-tabs", (val) => {
      state.newsFilter = val;
      renderNews();
    });

    initLutadores();

    const modalClose = document.getElementById("modal-close");
    if (modalClose) modalClose.addEventListener("click", closeModal);
    const detailModal = document.getElementById("detail-modal");
    if (detailModal) {
      detailModal.addEventListener("click", (e) => {
        if (e.target.id === "detail-modal") closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    window.addEventListener("popstate", () => {
      const page = document.body.dataset.page || "all";
      if (page === "lutador") {
        const selected = wrestlerFromLocation();
        state.lutSelected = selected ? selected.name : null;
        renderLutadores();
      } else if (page === "ple") {
        renderBreadcrumb();
        renderPleDetail();
      }
    });

    renderAll();
    if (typeof app.renderMoveCatalog === "function") app.renderMoveCatalog();
    if (typeof app.initHubFilters === "function") app.initHubFilters();
    applyView();
  }

  app.init = init;
  app.renderBreadcrumb = renderBreadcrumb;
  document.addEventListener("DOMContentLoaded", init);
})(window.WWEApp);
