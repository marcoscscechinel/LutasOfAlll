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

const fallbackNews = (typeof window !== "undefined" && window.NEWS_FALLBACK && Array.isArray(window.NEWS_FALLBACK.items))
  ? {
      generatedAt: window.NEWS_FALLBACK.generatedAt || null,
      items: window.NEWS_FALLBACK.items,
      sources: Array.isArray(window.NEWS_FALLBACK.sources) ? window.NEWS_FALLBACK.sources : [],
      counts: window.NEWS_FALLBACK.counts || { total: window.NEWS_FALLBACK.items.length }
    }
  : { generatedAt: null, items: [], sources: [], counts: { total: 0 } };
const store = {
    news: fallbackNews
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

function createMovePreviewSvg(animType = "slam", label = "") {
  const presets = {
    spear: "strike", kick: "strike", punch: "strike", strike: "strike",
    stomp: "stomp",
    choke: "grapple", submission: "lock",
    aerial: "aerial", splash: "aerial", senton: "aerial", moonsault: "aerial",
    slam: "throw", driver: "throw", powerbomb: "throw", cutter: "throw", ddt: "throw", suplex: "throw"
  };
  const preset = presets[animType] || "throw";
  const gold = "#dfb55d";
  const blue = "#7fb2ff";
  const head = "#f3f1ec";
  const muted = "#8fa2c4";
  const safe = (value) => String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const title = safe(label || animType || "Golpe");
  const line = (x1, y1, x2, y2, color, width = 6) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

  const standing = (color, extra = "") => `
    <circle cx="0" cy="-72" r="10" fill="${head}"/>
    ${line(0, -62, 0, -26, color)}
    ${line(0, -52, -16, -34, color, 5)}
    ${line(0, -52, 16, -34, color, 5)}
    ${line(0, -26, -14, 0, color)}
    ${line(0, -26, 14, 0, color)}
    ${extra}`;

  const burst = (x, y, dur, at = "0.42", spread = 16) => `
    <g opacity="0" stroke="${head}" stroke-width="3" stroke-linecap="round">
      <line x1="${x}" y1="${y}" x2="${x - spread}" y2="${y - spread}" />
      <line x1="${x + 4}" y1="${y}" x2="${x + 4 + spread}" y2="${y}" />
      <line x1="${x}" y1="${y + 4}" x2="${x - spread}" y2="${y + 4 + spread}" />
      <line x1="${x + 4}" y1="${y - spread}" x2="${x + 4 + spread}" y2="${y - spread}" />
      <animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;${at};0.5;0.68;1" dur="${dur}s" repeatCount="indefinite"/>
    </g>`;

  let inner = "";
  if (preset === "strike") {
    inner = `
      <g transform="translate(108 188)">
        ${line(0, -26, -16, 0, gold)}
        ${line(0, -26, 16, 0, gold)}
        <circle cx="0" cy="-72" r="10" fill="${head}"/>
        ${line(0, -62, 0, -26, gold)}
        ${line(0, -52, -16, -34, gold, 5)}
        <g>
          ${line(0, -52, 64, -52, gold, 5)}
          <circle cx="66" cy="-52" r="4" fill="${head}"/>
          <animateTransform attributeName="transform" type="rotate" values="30 0 -52;-22 0 -52;-22 0 -52;30 0 -52" keyTimes="0;0.38;0.55;1" dur="1.8s" repeatCount="indefinite"/>
        </g>
      </g>
      <g transform="translate(204 188)">
        <g>
          ${standing(blue)}
          <animateTransform attributeName="transform" type="rotate" values="0;0;-16;0;0" keyTimes="0;0.38;0.52;0.72;1" dur="1.8s" repeatCount="indefinite"/>
        </g>
      </g>
      ${burst(172, 112, 1.8)}`;
  } else if (preset === "stomp") {
    inner = `
      <g transform="translate(212 184)" opacity="0.95">
        ${line(-8, -12, -34, -22, blue)}
        ${line(-8, -12, -34, -4, blue)}
        ${line(-8, -12, 34, -12, blue)}
        <circle cx="46" cy="-14" r="10" fill="${head}"/>
        ${line(4, -14, 16, -30, blue, 5)}
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;2 -2;-2 0;0 0" keyTimes="0;0.42;0.5;0.6;1" dur="1.7s" repeatCount="indefinite"/>
      </g>
      <g transform="translate(112 188)">
        <g>
          <circle cx="0" cy="-72" r="10" fill="${head}"/>
          ${line(0, -62, 0, -26, gold)}
          ${line(0, -52, -16, -34, gold, 5)}
          ${line(0, -52, 16, -34, gold, 5)}
          ${line(0, -26, -12, 0, gold)}
          <g>
            ${line(0, -26, 44, -16, gold)}
            <animateTransform attributeName="transform" type="rotate" values="20 0 -26;-28 0 -26;-28 0 -26;20 0 -26" keyTimes="0;0.3;0.46;1" dur="1.7s" repeatCount="indefinite"/>
          </g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -30;0 0;0 0" keyTimes="0;0.3;0.46;1" dur="1.7s" repeatCount="indefinite"/>
        </g>
      </g>
      <ellipse cx="176" cy="178" rx="28" ry="7" fill="none" stroke="${gold}" stroke-width="3" opacity="0">
        <animate attributeName="opacity" values="0;0;0.9;0;0" keyTimes="0;0.44;0.5;0.68;1" dur="1.7s" repeatCount="indefinite"/>
        <animate attributeName="rx" values="10;10;30;42;42" keyTimes="0;0.44;0.5;0.68;1" dur="1.7s" repeatCount="indefinite"/>
      </ellipse>`;
  } else if (preset === "aerial") {
    inner = `
      <g transform="translate(212 184)" opacity="0.95">
        ${line(-8, -12, -34, -22, blue)}
        ${line(-8, -12, -34, -4, blue)}
        ${line(-8, -12, 34, -12, blue)}
        <circle cx="46" cy="-14" r="10" fill="${head}"/>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;2 -2;-2 0;0 0" keyTimes="0;0.48;0.56;0.66;1" dur="1.9s" repeatCount="indefinite"/>
      </g>
      <g>
        <g transform="translate(104 124)">
          ${standing(gold)}
          <animateTransform attributeName="transform" type="rotate" values="0 104 188;0 104 188;-70 104 188;-95 104 188;0 104 188" keyTimes="0;0.2;0.5;0.68;1" dur="1.9s" repeatCount="indefinite"/>
        </g>
        <animateTransform attributeName="transform" type="translate" values="0 0;14 -10;88 54;88 54;0 0" keyTimes="0;0.2;0.56;0.7;1" dur="1.9s" repeatCount="indefinite"/>
      </g>
      ${burst(178, 162, 1.9, "0.56", 14)}`;
  } else if (preset === "grapple") {
    inner = `
      <g transform="translate(116 188)">
        <g>
          ${standing(gold)}
          <animateTransform attributeName="transform" type="translate" values="0 0;2 -1;-2 0;0 0" keyTimes="0;0.33;0.66;1" dur="1.6s" repeatCount="indefinite"/>
        </g>
      </g>
      <g transform="translate(188 188)">
        <g>
          ${standing(blue, `<g>
            ${line(0, -52, -30, -34, blue, 5)}
            <animateTransform attributeName="transform" type="rotate" values="0 0 -52;0 0 -52;-30 0 -52;0 0 -52;0 0 -52" keyTimes="0;0.5;0.62;0.74;1" dur="1.6s" repeatCount="indefinite"/>
          </g>`)}
          <animateTransform attributeName="transform" type="rotate" values="0;6;0;6;0" keyTimes="0;0.25;0.5;0.75;1" dur="1.6s" repeatCount="indefinite"/>
        </g>
      </g>
      <g transform="translate(116 188)">
        <g>
          ${line(0, -52, 52, -58, gold, 5)}
          ${line(52, -58, 86, -52, gold, 5)}
          <animateTransform attributeName="transform" type="translate" values="0 0;2 -1;-2 0;0 0" keyTimes="0;0.33;0.66;1" dur="1.6s" repeatCount="indefinite"/>
        </g>
      </g>`;
  } else if (preset === "lock") {
    inner = `
      <g transform="translate(184 184)">
        ${line(-12, -10, -40, -22, blue)}
        ${line(-12, -10, -40, -2, blue)}
        ${line(-12, -10, 26, -10, blue)}
        <circle cx="38" cy="-12" r="10" fill="${head}"/>
        <g>
          ${line(26, -10, 34, -30, blue, 5)}
          <animateTransform attributeName="transform" type="rotate" values="0 26 -10;0 26 -10;-26 26 -10;0 26 -10;0 26 -10" keyTimes="0;0.45;0.58;0.72;1" dur="1.7s" repeatCount="indefinite"/>
        </g>
      </g>
      <g transform="translate(100 188)">
        <g>
          ${standing(gold)}
          <animateTransform attributeName="transform" type="rotate" values="0;0;-15;0;0" keyTimes="0;0.25;0.6;0.85;1" dur="1.7s" repeatCount="indefinite"/>
        </g>
      </g>
      <g transform="translate(100 188)">
        <g>
          ${line(0, -46, 58, -36, gold, 5)}
          ${line(58, -36, 92, -30, gold, 5)}
          <animateTransform attributeName="transform" type="rotate" values="0 0 -46;0 0 -46;-15 0 -46;0 0 -46;0 0 -46" keyTimes="0;0.25;0.6;0.85;1" dur="1.7s" repeatCount="indefinite"/>
        </g>
      </g>`;
  } else {
    inner = `
      <g transform="translate(92 188)">
        <g>
          ${standing(gold)}
          <animateTransform attributeName="transform" type="rotate" values="0;0;18;4;0" keyTimes="0;0.3;0.62;0.78;1" dur="1.9s" repeatCount="indefinite"/>
        </g>
      </g>
      <g transform="translate(204 188)">
        <g>
          ${standing(blue)}
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;-18 -34;34 -8;36 0;36 0;0 0" keyTimes="0;0.28;0.46;0.66;0.78;0.9;1" dur="1.9s" repeatCount="indefinite"/>
          <animateTransform attributeName="transform" type="rotate" values="0;0;18;64;86;86;0" keyTimes="0;0.28;0.46;0.66;0.78;0.9;1" dur="1.9s" repeatCount="indefinite" additive="sum"/>
        </g>
      </g>
      ${burst(206, 160, 1.9, "0.66", 14)}`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="${title} — preview animado local">
    <title>${title} — preview animado local</title>
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#111c33"/><stop offset="1" stop-color="#070b14"/></linearGradient>
      <linearGradient id="mat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a2740"/><stop offset="0.5" stop-color="#2b3f66"/><stop offset="1" stop-color="#1a2740"/></linearGradient>
    </defs>
    <rect width="320" height="240" rx="14" fill="url(#bg)"/>
    <g opacity="0.55" stroke="#2a3a5c" stroke-width="2">
      <line x1="18" y1="34" x2="302" y2="34"/><line x1="18" y1="50" x2="302" y2="50"/><line x1="18" y1="66" x2="302" y2="66"/>
    </g>
    <rect x="16" y="188" width="288" height="10" rx="5" fill="url(#mat)"/>
    <text x="16" y="24" fill="${gold}" font-family="Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">${title.toUpperCase()}</text>
    ${inner}
    <text x="16" y="224" fill="${muted}" font-family="Arial, sans-serif" font-size="10" font-weight="700" letter-spacing="1.2">PREVIEW ANIMADO LOCAL</text>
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
  createMovePreviewSvg,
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
