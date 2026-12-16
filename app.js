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
    const activePage = page === "lutador" ? "lutadores" : page;
    document.querySelectorAll(".main-tab[data-page]").forEach((link) => {
      const active = link.dataset.page === activePage;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function setupTabs(containerId, onChange) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      container.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      onChange(btn.dataset.value);
    });
  }

  function renderAll() {
    renderStats();
    renderNews();
    renderChampions();
    renderPles();
    renderMatches();
    renderLutadores();
    renderTagTeams();
    renderGroups();
    renderFeuds();

    const footerEl = document.getElementById("footer-updated");
    if (footerEl && data.updatedAt) {
      const [y, m, d] = data.updatedAt.split("-");
      footerEl.textContent = `Atualizado em ${d}/${m}/${y}`;
    }
  }

  async function loadLiveJson() {
    if (!window.location.protocol.startsWith("http")) return;
    try {
      const res = await fetch(`./data.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && Array.isArray(json.champions) && Array.isArray(json.roster)) {
        data = {
          updatedAt: json.updatedAt || data.updatedAt,
          wrestlerImages: { ...data.wrestlerImages, ...(json.wrestlerImages || {}) },
          champions: json.champions,
          roster: json.roster,
          weeklyMatches: Array.isArray(json.weeklyMatches) ? json.weeklyMatches : data.weeklyMatches,
          matchHistory: Array.isArray(json.matchHistory) ? json.matchHistory : data.matchHistory,
          upcomingMatches: Array.isArray(json.upcomingMatches) ? json.upcomingMatches : data.upcomingMatches,
          ples: Array.isArray(json.ples) ? json.ples : data.ples,
          feuds: Array.isArray(json.feuds) ? json.feuds : data.feuds,
          tagTeams: Array.isArray(json.tagTeams) ? json.tagTeams : data.tagTeams,
          groups: Array.isArray(json.groups) ? json.groups : data.groups
        };
      }
    } catch (_) {
      // Mantém fallback de data.js
    }
  }

  async function init() {
    state.view = document.body.dataset.page === "all"
      ? "all"
      : document.body.dataset.page || "all";
    applyActiveNavigation();
    document.addEventListener("error", (event) => {
      const image = event.target;
      if (!(image instanceof HTMLImageElement) || !image.dataset.fallbackSrc) return;
      const fallback = image.dataset.fallbackSrc;
      delete image.dataset.fallbackSrc;
      image.src = fallback;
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

    renderAll();
    applyView();
  }

  document.addEventListener("DOMContentLoaded", init);
