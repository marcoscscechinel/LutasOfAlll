(() => {
const app = window.WWEApp = {};
const REFERENCE_DATE = new Date();

const data = {
    updatedAt: typeof DATA_UPDATED_AT !== "undefined" ? DATA_UPDATED_AT : "2026-12-09",
    statusUpdates: typeof STATUS_UPDATES !== "undefined" ? STATUS_UPDATES : [],
    wrestlerImages: typeof WRESTLER_IMAGES !== "undefined" ? WRESTLER_IMAGES : {},
    showImages: typeof SHOW_IMAGES !== "undefined" ? SHOW_IMAGES : {
      raw: "src/img/events/raw.svg",
      smackdown: "src/img/events/smackdown.svg"
    },
    champions: typeof CHAMPIONS !== "undefined" ? CHAMPIONS : [],
    roster: typeof ROSTER !== "undefined" ? ROSTER : [],
    weeklyMatches: typeof WEEKLY_MATCHES !== "undefined" ? WEEKLY_MATCHES : [],
    matchHistory: typeof MATCH_HISTORY !== "undefined" ? MATCH_HISTORY : [],
    upcomingMatches: typeof UPCOMING_MATCHES !== "undefined" ? UPCOMING_MATCHES : [],
    ples: typeof PLES !== "undefined" ? PLES : [],
    feuds: typeof FEUDS !== "undefined" ? FEUDS : [],
    tagTeams: typeof TAG_TEAMS !== "undefined" ? TAG_TEAMS : [],
    groups: typeof GROUPS !== "undefined" ? GROUPS : []
  };

const store = {
    news: { generatedAt: null, items: [], sources: [], counts: { total: 0 } }
  };

const state = {
    view: "all",
    champBrand: "all",
    pleStatus: "all",
    pleYear: "all",
    pleSearch: "",
    matchShow: "all",
    tagBrand: "all",
    groupBrand: "all",

    lutView: "painel",
    lutReturnView: "painel",
    lutSelected: null,
    lutDetailTab: "historia",
    lutSearch: "",
    lutBrand: "all",
    lutDivision: "all",
    lutChampOnly: false,
    lutGroup: "all",

    newsFilter: "all"
  };

function safeExternalUrl(raw) {
  const value = String(raw ?? "").trim();
  if (!/^https?:\/\//i.test(value) || /[\u0000-\u001f\u007f]/.test(value)) return "noticias.html";
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "noticias.html";
    if (parsed.username || parsed.password) return "noticias.html";
    return parsed.href;
  } catch {
    return "noticias.html";
  }
}

function safeAssetUrl(raw, fallback = "") {
  const value = String(raw ?? "").trim();
  if (!value || /[\u0000-\u001f\u007f]/.test(value)) return fallback;
  if (/^https?:\/\//i.test(value)) {
    try {
      const parsed = new URL(value);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return fallback;
      if (parsed.username || parsed.password) return fallback;
      return parsed.href;
    } catch {
      return fallback;
    }
  }
  // Caminhos locais do projeto são permitidos; outros esquemas (javascript:, data:, vbscript:) não.
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return fallback;
  if (value.startsWith("//") || value.includes("\\") || /(^|\/)\.\.(\/|$)/.test(value)) return fallback;
  return value;
}

const PLE_MONTHS = {
  janeiro: "01", fevereiro: "02", marco: "03", "março": "03", abril: "04",
  maio: "05", junho: "06", julho: "07", agosto: "08", setembro: "09",
  outubro: "10", novembro: "11", dezembro: "12"
};

function pleDateKey(ple) {
  const iso = String(ple?.dateIso || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const label = String(ple?.date || "");
  const monthMatch = label.match(/(janeiro|fevereiro|março|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+(?:de\s+)?(\d{4})/i);
  if (monthMatch) {
    const month = PLE_MONTHS[monthMatch[1].toLowerCase()];
    return `${monthMatch[2]}-${month}-01`;
  }
  const yearMatch = label.match(/\b(20\d{2})\b/);
  return yearMatch ? `${yearMatch[1]}-12-31` : "";
}

function comparePles(a, b) {
  const aUpcoming = a?.status === "upcoming";
  const bUpcoming = b?.status === "upcoming";
  if (aUpcoming !== bUpcoming) return aUpcoming ? -1 : 1;
  const aDate = pleDateKey(a);
  const bDate = pleDateKey(b);
  if (aDate !== bDate) {
    if (!aDate) return 1;
    if (!bDate) return -1;
    return aUpcoming ? aDate.localeCompare(bDate) : bDate.localeCompare(aDate);
  }
  return String(a?.name || "").localeCompare(String(b?.name || ""), "pt-BR")
    || String(a?.id || "").localeCompare(String(b?.id || ""));
}

function sortPles(list) {
  return (Array.isArray(list) ? list.slice() : []).sort(comparePles);
}

function nextPle(ples, todayIso) {
  const today = todayIso || REFERENCE_DATE.toISOString().slice(0, 10);
  return sortPles(ples).find((ple) => {
    if (!ple || ple.status !== "upcoming") return false;
    const date = pleDateKey(ple);
    return !date || date >= today;
  }) || null;
}

function wrestlerSlug(name) {
    return name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

function wrestlerFromLocation() {
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id) return null;
    return data.roster.find((wrestler) =>
      wrestlerSlug(wrestler.name) === id.toLowerCase() ||
      wrestler.name.toLocaleLowerCase("pt-BR") === id.toLocaleLowerCase("pt-BR")
    ) || null;
  }

function syncWrestlerLocation(name) {
    if (document.body.dataset.page !== "lutador") return;
    const url = new URL(window.location.href);
    url.searchParams.set("id", wrestlerSlug(name));
    window.history.replaceState({}, "", url);
  }

  function getInitials(name) {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }

function createFallbackSvg(name) {
    const initials = getInitials(name);
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <rect width="120" height="120" fill="hsl(${hue}, 48%, 34%)"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="42">${initials}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

function createAvatarImg(name, sizeClass = "") {
    const img = document.createElement("img");
    img.className = `wrestler-avatar ${sizeClass}`.trim();
    img.alt = name;
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.src = safeAssetUrl(data.wrestlerImages && data.wrestlerImages[name], createFallbackSvg(name));
    img.onerror = function () {
      this.onerror = null;
      this.src = createFallbackSvg(name);
    };
    return img;
  }

function createAvatarStack(names, sizeClass = "") {
    const wrap = document.createElement("div");
    wrap.className = "avatar-stack";
    names.forEach((name) => wrap.appendChild(createAvatarImg(name, sizeClass)));
    return wrap;
  }

function getBrandBadge(brand) {
    const span = document.createElement("span");
    if (brand === "raw") {
      span.className = "badge badge-raw";
      span.textContent = "Raw";
    } else if (brand === "smackdown") {
      span.className = "badge badge-sd";
      span.textContent = "SmackDown";
    } else if (brand === "ple") {
      span.className = "badge badge-cross";
      span.textContent = "PLE";
    } else {
      span.className = "badge badge-cross";
      span.textContent = "Interbrand";
    }
    return span;
  }

function daysSince(isoDate) {
    const start = new Date(`${isoDate}T00:00:00`);
    return Math.max(0, Math.floor((REFERENCE_DATE - start) / (1000 * 60 * 60 * 24)));
  }

  /* Modal */
function openModal({ names, title, subtitle, sections }) {
    const modal = document.getElementById("detail-modal");
    const header = document.getElementById("modal-header");
    const body = document.getElementById("modal-body");

    header.innerHTML = "";
    body.innerHTML = "";

    header.appendChild(createAvatarStack(names, "lg"));
    const titleWrap = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.id = "modal-title";
    h3.textContent = title;
    titleWrap.appendChild(h3);

    if (subtitle) {
      const sub = document.createElement("div");
      sub.className = "champ-sub";
      sub.textContent = subtitle;
      titleWrap.appendChild(sub);
    }
    header.appendChild(titleWrap);

    sections.forEach((sec) => {
      if (!sec.text) return;
      const box = document.createElement("div");
      box.className = "modal-section";
      const h4 = document.createElement("h4");
      h4.textContent = sec.label;
      const p = document.createElement("p");
      p.textContent = sec.text;
      box.appendChild(h4);
      box.appendChild(p);
      body.appendChild(box);
    });

    modal.setAttribute("aria-labelledby", "modal-title");
    modal.classList.add("open");
  }

  function closeModal() {
    const modal = document.getElementById("detail-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.removeAttribute("aria-labelledby");
  }

  function setupTabs(containerId, onChange) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.addEventListener("click", (event) => {
      const btn = event.target.closest(".tab-btn");
      if (!btn) return;
      container.querySelectorAll(".tab-btn").forEach((button) => button.classList.remove("active"));
      btn.classList.add("active");
      onChange(btn.dataset.value);
    });
  }

  function appendWrestlerLinks(container, names, fallbackLabel) {
    const list = Array.isArray(names) ? names.filter(Boolean) : [];
    if (!list.length) {
      container.textContent = fallbackLabel || "A anunciar";
      return;
    }
    const rosterSet = new Set((data.roster || []).map((w) => w.name));
    list.forEach((name, index) => {
      if (index > 0) {
        container.appendChild(document.createTextNode(index === list.length - 1 ? " & " : ", "));
      }
      if (rosterSet.has(name)) {
        const link = document.createElement("a");
        link.className = "inline-profile-link";
        link.href = `lutador.html?id=${encodeURIComponent(wrestlerSlug(name))}`;
        link.textContent = name;
        container.appendChild(link);
      } else {
        container.appendChild(document.createTextNode(name));
      }
    });
  }

  function pleSlug(pleOrName) {
    if (pleOrName && typeof pleOrName === "object" && pleOrName.id) return pleOrName.id;
    return wrestlerSlug(String(pleOrName || ""));
  }

  function pleFromLocation() {
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id) return null;
    const needle = id.toLowerCase();
    return (data.ples || []).find((ple) =>
      String(ple.id || "").toLowerCase() === needle || pleSlug(ple.name) === needle
    ) || null;
  }

  function createEventBannerSvg(title, subtitle = "", theme = "ple") {
    const colors = theme === "raw"
      ? { accent: "#d9383a", bg1: "#181115", bg2: "#101216" }
      : theme === "smackdown"
        ? { accent: "#2d7ff9", bg1: "#101622", bg2: "#101216" }
        : { accent: "#dfb55d", bg1: "#181512", bg2: "#101216" };
    const safe = (v) => String(v || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${colors.bg1}"/><stop offset="100%" stop-color="${colors.bg2}"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#g)"/>
      <rect x="44" y="42" width="6" height="366" fill="${colors.accent}"/>
      <text x="72" y="220" fill="#f3f1ec" font-family="Arial Narrow, sans-serif" font-size="48" font-weight="800">${safe(title)}</text>
      <text x="72" y="275" fill="#c4bfb6" font-family="Inter, Arial, sans-serif" font-size="22">${safe(subtitle)}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

Object.assign(app, {
  REFERENCE_DATE,
  appendWrestlerLinks,
  closeModal,
  comparePles,
  createAvatarStack,
  createEventBannerSvg,
  createFallbackSvg,
  data,
  daysSince,
  getBrandBadge,
  nextPle,
  openModal,
  pleDateKey,
  pleFromLocation,
  pleSlug,
  safeAssetUrl,
  safeExternalUrl,
  setupTabs,
  sortPles,
  state,
  store,
  syncWrestlerLocation,
  wrestlerFromLocation,
  wrestlerSlug
});
})();
