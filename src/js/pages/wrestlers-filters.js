((app) => {
  const { createFallbackSvg, data, state } = app;
  const LUT_FACTS = typeof WRESTLER_FACTS !== "undefined" ? WRESTLER_FACTS : {};

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function brandShort(brand) {
    return brand === "raw" ? "Raw" : brand === "smackdown" ? "SmackDown" : "Interbrand";
  }

  function brandBadgeClass(brand) {
    return brand === "raw" ? "badge badge-raw" : brand === "smackdown" ? "badge badge-sd" : "badge badge-cross";
  }

  function lutImage(name) {
    const fallback = createFallbackSvg(name);
    const raw = data.wrestlerImages && data.wrestlerImages[name];
    return typeof app.safeAssetUrl === "function" ? app.safeAssetUrl(raw, fallback) : (raw || fallback);
  }

  function lutImageFallbackAttr(name) {
    return `data-fallback-src="${esc(createFallbackSvg(name))}"`;
  }

  function lutGroupsOf(name) {
    const memberships = [];
    (data.groups || []).forEach((group) => {
      const extras = typeof group.extraMembers === "string"
        ? group.extraMembers.split(/,|&/).map((part) => part.trim()).filter(Boolean)
        : [];
      if ((group.members || []).includes(name) || extras.includes(name)) {
        memberships.push({ name: group.name, type: "group", source: group });
      }
    });
    (data.tagTeams || []).forEach((team) => {
      if ((team.members || []).includes(name)) {
        memberships.push({ name: team.name, type: "team", source: team });
      }
    });
    return memberships;
  }

  function lutGroupOptions() {
    const seen = new Set();
    const names = [];
    (data.groups || []).forEach((group) => {
      if (!seen.has(group.name)) {
        seen.add(group.name);
        names.push(group.name);
      }
    });
    (data.tagTeams || []).forEach((team) => {
      if (!seen.has(team.name)) {
        seen.add(team.name);
        names.push(team.name);
      }
    });
    return names.sort((a, b) => a.localeCompare(b, "pt-BR"));
  }

  function lutGroupMembers(groupName) {
    const members = new Set();
    (data.groups || []).forEach((group) => {
      if (group.name !== groupName) return;
      (group.members || []).forEach((name) => members.add(name));
      if (typeof group.extraMembers === "string") {
        group.extraMembers.split(/,|&/).forEach((part) => {
          const clean = part.trim();
          if (clean) members.add(clean);
        });
      }
    });
    (data.tagTeams || []).forEach((team) => {
      if (team.name !== groupName) return;
      (team.members || []).forEach((name) => members.add(name));
    });
    return members;
  }

  function normalizeSearch(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function lutSearchText(wrestler) {
    const facts = LUT_FACTS[wrestler.name] || {};
    const parts = [
      wrestler.name,
      facts.realName,
      wrestler.division,
      brandShort(wrestler.brand),
      wrestler.title
    ].concat(lutGroupsOf(wrestler.name).map((item) => item.name));
    return normalizeSearch(parts.filter(Boolean).join(" "));
  }

  function hasActiveLutFilters() {
    return Boolean(
      state.lutSearch.trim()
      || state.lutBrand !== "all"
      || state.lutDivision !== "all"
      || state.lutChampOnly
      || state.lutGroup !== "all"
    );
  }

  function syncLutFiltersToUrl() {
    if (document.body.dataset.page !== "lutadores") return;
    const url = new URL(window.location.href);
    const params = url.searchParams;
    const setOrDelete = (key, value, defaultValue) => {
      if (!value || value === defaultValue) params.delete(key);
      else params.set(key, value);
    };
    setOrDelete("q", state.lutSearch.trim(), "");
    setOrDelete("brand", state.lutBrand, "all");
    setOrDelete("div", state.lutDivision, "all");
    setOrDelete("champ", state.lutChampOnly ? "1" : "", "");
    setOrDelete("group", state.lutGroup, "all");
    setOrDelete("view", state.lutView === "indice" ? "indice" : "", "");
    window.history.replaceState({}, "", url);
  }

  function restoreLutFiltersFromUrl() {
    if (document.body.dataset.page !== "lutadores") return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const brand = params.get("brand");
    const div = params.get("div");
    const champ = params.get("champ");
    const group = params.get("group");
    const view = params.get("view");

    if (q) {
      state.lutSearch = q;
      const search = document.getElementById("lut-search");
      if (search) search.value = q;
    }
    if (brand && ["raw", "smackdown"].includes(brand)) {
      state.lutBrand = brand;
      document.querySelectorAll("#lut-brand-tabs .tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.value === brand);
      });
    }
    if (div && ["Masculino", "Feminino"].includes(div)) {
      state.lutDivision = div;
      document.querySelectorAll("#lut-div-tabs .tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.value === div);
      });
    }
    if (champ === "1") {
      state.lutChampOnly = true;
      const champToggle = document.getElementById("lut-champ-toggle");
      if (champToggle) {
        champToggle.classList.add("on");
        champToggle.setAttribute("aria-pressed", "true");
      }
    }
    if (group) {
      const groupSelect = document.getElementById("lut-group-select");
      if (groupSelect && Array.from(groupSelect.options).some((opt) => opt.value === group)) {
        state.lutGroup = group;
        groupSelect.value = group;
      }
    }
    if (view === "indice") {
      state.lutView = "indice";
    }
  }

  function lutFiltered() {
    const query = normalizeSearch(state.lutSearch.trim());
    const groupMembers = state.lutGroup === "all" ? null : lutGroupMembers(state.lutGroup);

    return data.roster
      .filter((wrestler) => {
        if (state.lutBrand !== "all" && wrestler.brand !== state.lutBrand) return false;
        if (state.lutDivision !== "all" && wrestler.division !== state.lutDivision) return false;
        if (state.lutChampOnly && !wrestler.title) return false;
        if (groupMembers && !groupMembers.has(wrestler.name)) return false;
        if (query && !lutSearchText(wrestler).includes(query)) return false;
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  const GIMMICK_COLORS = {
    "Cody Rhodes": "#2563eb",
    "Roman Reigns": "#dc2626",
    "CM Punk": "#e11d48",
    "Seth Rollins": "#a855f7",
    "Rhea Ripley": "#9333ea",
    "Gunther": "#b91c1c",
    "Drew McIntyre": "#3b82f6",
    "Jey Uso": "#06b6d4",
    "Jimmy Uso": "#ef4444",
    "Solo Sikoa": "#ea580c",
    "Jacob Fatu": "#f97316",
    "Tiffany Stratton": "#ec4899",
    "Liv Morgan": "#f43f5e",
    "Bianca Belair": "#d946ef",
    "Jade Cargill": "#10b981",
    "Becky Lynch": "#f97316",
    "Bayley": "#f59e0b",
    "Iyo Sky": "#0ea5e9",
    "Asuka": "#14b8a6",
    "LA Knight": "#eab308",
    "Randy Orton": "#84cc16",
    "Kevin Owens": "#ef4444",
    "Sami Zayn": "#f59e0b",
    "Damian Priest": "#a855f7",
    "Finn Bálor": "#dc2626",
    "Dominik Mysterio": "#9333ea",
    "Penta": "#e11d48",
    "Rey Mysterio": "#22c55e",
    "Bron Breakker": "#3b82f6",
    "Charlotte Flair": "#eab308",
    "Nia Jax": "#a855f7",
    "Chelsea Green": "#ec4899",
    "Alexa Bliss": "#c084fc",
    "Uncle Howdy": "#2dd4bf",
    "Trick Williams": "#f59e0b",
    "Stephanie Vaquer": "#e11d48",
    "Lyra Valkyria": "#38bdf8",
    "Roxanne Perez": "#ec4899",
    "Carmelo Hayes": "#eab308"
  };

  function wrestlerAccentColor(nameOrWrestler) {
    const name = typeof nameOrWrestler === "string" ? nameOrWrestler : nameOrWrestler?.name || "";
    if (GIMMICK_COLORS[name]) return GIMMICK_COLORS[name];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 72%, 56%)`;
  }

  function wrestlerThemeStyle(nameOrWrestler) {
    const color = wrestlerAccentColor(nameOrWrestler);
    return `--char-accent: ${color};`;
  }

  function matchesRosterQuery(wrestler, query) {
    const q = normalizeSearch(String(query || "").trim());
    if (!q) return true;
    return lutSearchText(wrestler).includes(q);
  }

  Object.assign(app, {
    esc,
    brandShort,
    brandBadgeClass,
    lutImage,
    lutImageFallbackAttr,
    lutGroupsOf,
    lutGroupOptions,
    normalizeSearch,
    lutSearchText,
    matchesRosterQuery,
    hasActiveLutFilters,
    syncLutFiltersToUrl,
    restoreLutFiltersFromUrl,
    lutFiltered,
    wrestlerAccentColor,
    wrestlerThemeStyle
  });
})(window.WWEApp);
