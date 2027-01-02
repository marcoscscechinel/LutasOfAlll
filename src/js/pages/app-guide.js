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

  const MATCH_RULES_MATRIX = {
    "singles": { pin: true, sub: true, dq: true, countout: true, special: "1 contra 1" },
    "tag-team": { pin: true, sub: true, dq: true, countout: true, special: "Tag obrigatório" },
    "triple-threat": { pin: true, sub: true, dq: false, countout: false, special: "3 lutadores" },
    "fatal-4-way": { pin: true, sub: true, dq: false, countout: false, special: "4 lutadores" },
    "six-man-tag": { pin: true, sub: true, dq: true, countout: true, special: "3 contra 3" },
    "mixed-tag": { pin: true, sub: true, dq: true, countout: true, special: "M × M / F × F" },
    "two-out-of-three-falls": { pin: true, sub: true, dq: true, countout: true, special: "Vencer 2 de 3" },
    "submission": { pin: false, sub: true, dq: false, countout: false, special: "Só finalização" },
    "last-man-standing": { pin: false, sub: false, dq: false, countout: false, special: "Contagem de 10" },
    "falls-count-anywhere": { pin: true, sub: true, dq: false, countout: false, special: "Fora do ringue" },
    "iron-man": { pin: true, sub: true, dq: true, countout: true, special: "Placar no tempo" },
    "battle-royal": { pin: false, sub: false, dq: false, countout: false, special: "Por cima da corda" },
    "royal-rumble": { pin: false, sub: false, dq: false, countout: false, special: "30 entradas • 90s" },
    "ladder": { pin: false, sub: false, dq: false, countout: false, special: "Pegar cinturão" },
    "money-in-the-bank": { pin: false, sub: false, dq: false, countout: false, special: "Pegar a maleta" },
    "tlc": { pin: false, sub: false, dq: false, countout: false, special: "Mesas/escadas/cad." },
    "tables": { pin: false, sub: false, dq: false, countout: false, special: "Quebrar a mesa" },
    "steel-cage": { pin: true, sub: true, dq: false, countout: false, special: "Escapar da jaula" },
    "hell-in-a-cell": { pin: true, sub: true, dq: false, countout: false, special: "Cela fechada" },
    "elimination-chamber": { pin: true, sub: true, dq: false, countout: false, special: "4 cápsulas • elim." },
    "street-fight": { pin: true, sub: true, dq: false, countout: false, special: "Armas liberadas" }
  };

  function svgEsc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function token(x, y, fill, label, pulse = false) {
    const ring = pulse
      ? `<circle cx="${x}" cy="${y}" r="22" fill="none" stroke="${fill}" stroke-width="2" opacity="0.5"><animate attributeName="r" values="18;28;18" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.7;0.05;0.7" dur="2.2s" repeatCount="indefinite"/></circle>`
      : "";
    return `${ring}<circle cx="${x}" cy="${y}" r="16" fill="${fill}" fill-opacity="0.22" stroke="${fill}" stroke-width="2.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="Inter,Arial,sans-serif">${svgEsc(label)}</text>`;
  }

  function topRing(x = 150, y = 78, w = 340, h = 196, color = "#cbd5e1") {
    return `
      <rect x="${x - 16}" y="${y - 16}" width="${w + 32}" height="${h + 32}" rx="12" fill="#0d1320" stroke="#263149" stroke-width="1.5"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#111827" stroke="${color}" stroke-width="2.5"/>
      <rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" rx="4" fill="none" stroke="#334155" stroke-width="1" stroke-dasharray="4 4"/>
      <circle cx="${x}" cy="${y}" r="6" fill="#f0b429"/><circle cx="${x + w}" cy="${y}" r="6" fill="#f0b429"/>
      <circle cx="${x}" cy="${y + h}" r="6" fill="#f0b429"/><circle cx="${x + w}" cy="${y + h}" r="6" fill="#f0b429"/>`;
  }

  function sideRing(x = 120, y = 232, w = 400, h = 62) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#111827" stroke="#334155" stroke-width="2"/>
      <line x1="${x + 12}" y1="${y - 18}" x2="${x + w - 12}" y2="${y - 18}" stroke="#cbd5e1" stroke-width="2" opacity="0.65"/>
      <line x1="${x + 12}" y1="${y - 38}" x2="${x + w - 12}" y2="${y - 38}" stroke="#cbd5e1" stroke-width="2" opacity="0.5"/>
      <line x1="${x + 12}" y1="${y - 58}" x2="${x + w - 12}" y2="${y - 58}" stroke="#e2e8f0" stroke-width="2.5" opacity="0.8"/>
      <rect x="${x + 4}" y="${y - 72}" width="10" height="76" rx="2" fill="#f0b429"/>
      <rect x="${x + w - 14}" y="${y - 72}" width="10" height="76" rx="2" fill="#f0b429"/>`;
  }

  function badgePill(x, y, text, color = "#f0b429") {
    const w = Math.max(96, text.length * 7.6 + 24);
    return `<g transform="translate(${x - w / 2},${y})"><rect width="${w}" height="24" rx="12" fill="#070b15" fill-opacity="0.92" stroke="${color}" stroke-width="1.4"/><text x="${w / 2}" y="15.5" text-anchor="middle" fill="${color}" font-size="10.5" font-weight="800" letter-spacing="1.1" font-family="Inter,Arial,sans-serif">${svgEsc(text)}</text></g>`;
  }

  function buildSceneContent(id) {
    switch (id) {
      case "singles":
        return `${topRing()}
          <line x1="256" y1="176" x2="384" y2="176" stroke="#f0b429" stroke-width="2" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.4s" repeatCount="indefinite"/></line>
          <text x="320" y="166" text-anchor="middle" fill="#f0b429" font-size="12" font-weight="800" font-family="Inter,Arial,sans-serif">VS</text>
          ${token(236, 176, "#ef4444", "A", true)}${token(404, 176, "#3b82f6", "B", true)}
          ${badgePill(320, 304, "1 CONTRA 1 • PIN / SUB / DQ", "#f0b429")}`;

      case "tag-team":
        return `${topRing()}
          <line x1="150" y1="176" x2="236" y2="176" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="5 4"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.1s" repeatCount="indefinite"/></line>
          <line x1="404" y1="176" x2="490" y2="176" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="5 4"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.1s" repeatCount="indefinite"/></line>
          ${token(122, 176, "#ef4444", "A2")}${token(252, 176, "#ef4444", "A1", true)}
          ${token(388, 176, "#3b82f6", "B1", true)}${token(518, 176, "#3b82f6", "B2")}
          <text x="190" y="164" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="800" font-family="Inter,Arial,sans-serif">TAG</text>
          <text x="450" y="164" text-anchor="middle" fill="#93c5fd" font-size="9.5" font-weight="800" font-family="Inter,Arial,sans-serif">TAG</text>
          ${badgePill(320, 304, "2 CONTRA 2 • TROCA NO APRON", "#06b6d4")}`;

      case "triple-threat":
        return `${topRing()}
          <polygon points="320,118 228,224 412,224" fill="rgba(240,180,41,0.06)" stroke="#f0b429" stroke-width="1.8" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.8s" repeatCount="indefinite"/></polygon>
          ${token(320, 118, "#f0b429", "C", true)}${token(228, 224, "#ef4444", "A", true)}${token(412, 224, "#3b82f6", "B", true)}
          ${badgePill(320, 304, "3 LUTADORES • SEM DQ • SEM COUNT-OUT", "#f0b429")}`;

      case "fatal-4-way":
        return `${topRing()}
          <line x1="216" y1="120" x2="424" y2="232" stroke="#f0b429" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.7"/>
          <line x1="424" y1="120" x2="216" y2="232" stroke="#f0b429" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.7"/>
          ${token(216, 120, "#ef4444", "A", true)}${token(424, 120, "#3b82f6", "B", true)}
          ${token(216, 232, "#a855f7", "C", true)}${token(424, 232, "#14b8a6", "D", true)}
          <circle cx="320" cy="176" r="10" fill="#f0b429"><animate attributeName="r" values="8;13;8" dur="1.8s" repeatCount="indefinite"/></circle>
          ${badgePill(320, 304, "4 LUTADORES • 1° PIN VENCE • SEM DQ", "#f0b429")}`;

      case "six-man-tag":
        return `${topRing()}
          ${token(122, 134, "#ef4444", "A2")}${token(122, 218, "#ef4444", "A3")}${token(252, 176, "#ef4444", "A1", true)}
          ${token(518, 134, "#3b82f6", "B2")}${token(518, 218, "#3b82f6", "B3")}${token(388, 176, "#3b82f6", "B1", true)}
          <line x1="142" y1="138" x2="236" y2="170" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 4"/>
          <line x1="142" y1="214" x2="236" y2="182" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 4"/>
          <line x1="498" y1="138" x2="404" y2="170" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="4 4"/>
          <line x1="498" y1="214" x2="404" y2="182" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="4 4"/>
          ${badgePill(320, 304, "TRIOS (3 × 3) • TAG NO APRON", "#06b6d4")}`;

      case "mixed-tag":
        return `${topRing()}
          <line x1="252" y1="142" x2="388" y2="142" stroke="#f0b429" stroke-width="2" stroke-dasharray="5 4"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.2s" repeatCount="indefinite"/></line>
          <line x1="122" y1="210" x2="518" y2="210" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4 5" opacity="0.7"/>
          ${token(252, 142, "#ef4444", "M", true)}${token(388, 142, "#3b82f6", "M", true)}
          ${token(122, 210, "#f43f5e", "F")}${token(518, 210, "#ec4899", "F")}
          ${badgePill(320, 304, "MISTO • SÓ LUTAM DO MESMO GÊNERO", "#f43f5e")}`;

      case "two-out-of-three-falls":
        return `${topRing()}
          <g transform="translate(215,126)">
            <rect width="210" height="96" rx="10" fill="#070b15" stroke="#f0b429" stroke-width="1.8"/>
            <text x="105" y="25" text-anchor="middle" fill="#a6b0c4" font-size="10" font-weight="700" letter-spacing="1.4" font-family="Inter,Arial,sans-serif">PLACAR DE QUEDAS</text>
            <circle cx="52" cy="60" r="18" fill="#22c55e" fill-opacity="0.25" stroke="#22c55e" stroke-width="2"/><text x="52" y="65" text-anchor="middle" fill="#86efac" font-size="14" font-weight="800" font-family="Inter,Arial,sans-serif">1</text>
            <circle cx="105" cy="60" r="18" fill="#f0b429" fill-opacity="0.22" stroke="#f0b429" stroke-width="2"><animate attributeName="opacity" values="1;0.45;1" dur="1.6s" repeatCount="indefinite"/></circle><text x="105" y="65" text-anchor="middle" fill="#fef08a" font-size="14" font-weight="800" font-family="Inter,Arial,sans-serif">2</text>
            <circle cx="158" cy="60" r="18" fill="#1e293b" stroke="#475569" stroke-width="2"/><text x="158" y="65" text-anchor="middle" fill="#94a3b8" font-size="14" font-weight="800" font-family="Inter,Arial,sans-serif">3</text>
          </g>
          ${badgePill(320, 304, "MELHOR DE 3 QUEDAS • VENCE QUEM FIZER 2", "#22c55e")}`;

      case "submission":
        return `${topRing()}
          <circle cx="320" cy="176" r="62" fill="none" stroke="#f0b429" stroke-width="2" stroke-dasharray="8 6"><animateTransform attributeName="transform" type="rotate" from="0 320 176" to="360 320 176" dur="12s" repeatCount="indefinite"/></circle>
          <circle cx="320" cy="176" r="38" fill="rgba(240,180,41,0.12)" stroke="#f0b429" stroke-width="2.5"/>
          <text x="320" y="172" text-anchor="middle" fill="#fff" font-size="13" font-weight="800" font-family="Inter,Arial,sans-serif">TAP OUT</text>
          <text x="320" y="189" text-anchor="middle" fill="#f0b429" font-size="10" font-weight="700" font-family="Inter,Arial,sans-serif">DESISTÊNCIA</text>
          ${badgePill(320, 304, "SEM PIN • SEM DQ • SÓ FINALIZAÇÃO", "#f0b429")}`;

      case "last-man-standing":
        return `${topRing()}
          <rect x="206" y="128" width="228" height="92" rx="10" fill="#070b15" stroke="#ef4444" stroke-width="1.8"/>
          <text x="320" y="156" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="800" letter-spacing="1.4" font-family="Inter,Arial,sans-serif">CONTAGEM DO ÁRBITRO</text>
          <rect x="234" y="172" width="172" height="16" rx="8" fill="#1e293b"/>
          <rect x="234" y="172" width="172" height="16" rx="8" fill="#ef4444"><animate attributeName="width" values="18;172;18" dur="4s" repeatCount="indefinite"/></rect>
          <text x="320" y="206" text-anchor="middle" fill="#fff" font-size="13" font-weight="800" font-family="Inter,Arial,sans-serif">1  •  2  •  3  …  10</text>
          ${badgePill(320, 304, "NOCAUTE • 10 SEGUNDOS NO CHÃO", "#ef4444")}`;

      case "falls-count-anywhere":
        return `${topRing(200, 96, 240, 148, "#64748b")}
          <rect x="52" y="54" width="536" height="236" rx="14" fill="none" stroke="#f0b429" stroke-width="1.8" stroke-dasharray="10 6"/>
          ${token(116, 170, "#22c55e", "PIN", true)}${token(320, 170, "#f0b429", "PIN", true)}${token(524, 170, "#22c55e", "PIN", true)}
          <text x="320" y="76" text-anchor="middle" fill="#fde68a" font-size="10.5" font-weight="800" letter-spacing="1.3" font-family="Inter,Arial,sans-serif">ARENA INTEIRA • RAMPA • BACKSTAGE</text>
          ${badgePill(320, 304, "PIN / SUB EM QUALQUER LUGAR", "#f0b429")}`;

      case "iron-man":
        return `${topRing()}
          <g transform="translate(200,118)">
            <rect width="240" height="114" rx="10" fill="#070b15" stroke="#38bdf8" stroke-width="2"/>
            <text x="120" y="24" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="800" letter-spacing="1.5" font-family="Inter,Arial,sans-serif">TEMPO FIXO</text>
            <text x="120" y="64" text-anchor="middle" fill="#fff" font-size="38" font-weight="800" font-family="Barlow Condensed,Arial Narrow,sans-serif">30:00</text>
            <circle cx="48" cy="54" r="5" fill="#ef4444"><animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite"/></circle>
            <text x="72" y="96" text-anchor="middle" fill="#fca5a5" font-size="14" font-weight="800" font-family="Inter,Arial,sans-serif">A: 2</text>
            <text x="168" y="96" text-anchor="middle" fill="#93c5fd" font-size="14" font-weight="800" font-family="Inter,Arial,sans-serif">B: 2</text>
          </g>
          ${badgePill(320, 304, "MAIOR PLACAR AO FINAL DO RELÓGIO", "#38bdf8")}`;

      case "battle-royal":
        return `${topRing()}
          ${token(270, 146, "#ef4444", "1")}${token(348, 142, "#3b82f6", "2")}${token(310, 196, "#f0b429", "3")}
          ${token(244, 210, "#a855f7", "4")}${token(392, 198, "#14b8a6", "5")}
          <path d="M412,172 Q495,120 532,194" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.2s" repeatCount="indefinite"/></path>
          <polygon points="536,198 523,190 534,183" fill="#ef4444"/>
          <text x="536" y="220" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="800" font-family="Inter,Arial,sans-serif">FORA!</text>
          ${badgePill(320, 304, "ELIMINAÇÃO POR CIMA DA CORDA SUPERIOR", "#ef4444")}`;

      case "royal-rumble":
        return `${topRing()}
          <line x1="60" y1="176" x2="146" y2="176" stroke="#f0b429" stroke-width="4" stroke-dasharray="8 5"><animate attributeName="stroke-dashoffset" from="26" to="0" dur="1s" repeatCount="indefinite"/></line>
          <polygon points="150,176 138,169 138,183" fill="#f0b429"/>
          <text x="98" y="160" text-anchor="middle" fill="#f0b429" font-size="11" font-weight="800" font-family="Inter,Arial,sans-serif">+1 A CADA 90s</text>
          ${token(260, 152, "#3b82f6", "1")}${token(340, 190, "#ef4444", "2")}${token(384, 140, "#a855f7", "3")}
          <path d="M412,172 Q495,120 532,194" fill="none" stroke="#f0b429" stroke-width="2.5" stroke-dasharray="6 4"/>
          <polygon points="536,198 523,190 534,183" fill="#f0b429"/>
          <text x="536" y="220" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800" font-family="Inter,Arial,sans-serif">2 PÉS</text>
          ${badgePill(320, 304, "30 ENTRADAS • ÚLTIMO NO RINGUE VENCE", "#f0b429")}`;

      case "ladder":
        return `${sideRing()}
          <line x1="320" y1="30" x2="320" y2="86" stroke="#94a3b8" stroke-width="2"/>
          <g><animateTransform attributeName="transform" type="rotate" values="-5 320 30;5 320 30;-5 320 30" dur="3.2s" repeatCount="indefinite"/>
            <rect x="292" y="84" width="56" height="22" rx="11" fill="#f0b429" stroke="#fef08a" stroke-width="2"/>
            <circle cx="320" cy="95" r="7" fill="#78350f"/>
          </g>
          <polygon points="292,232 308,118 332,118 348,232" fill="none" stroke="#e2e8f0" stroke-width="3.5"/>
          <line x1="304" y1="142" x2="336" y2="142" stroke="#e2e8f0" stroke-width="2.5"/>
          <line x1="301" y1="168" x2="339" y2="168" stroke="#e2e8f0" stroke-width="2.5"/>
          <line x1="297" y1="194" x2="343" y2="194" stroke="#e2e8f0" stroke-width="2.5"/>
          ${badgePill(320, 308, "SUBIR A ESCADA E DESPENDURAR O TÍTULO", "#f0b429")}`;

      case "money-in-the-bank":
        return `${sideRing()}
          <line x1="320" y1="28" x2="320" y2="84" stroke="#94a3b8" stroke-width="2"/>
          <g><animateTransform attributeName="transform" type="rotate" values="-6 320 28;6 320 28;-6 320 28" dur="3s" repeatCount="indefinite"/>
            <rect x="296" y="82" width="48" height="30" rx="5" fill="#14b8a6" stroke="#99f6e4" stroke-width="2"/>
            <rect x="310" y="76" width="20" height="7" rx="2" fill="none" stroke="#99f6e4" stroke-width="2"/>
            <text x="320" y="101" text-anchor="middle" fill="#042f2e" font-size="9" font-weight="900" font-family="Inter,Arial,sans-serif">MITB</text>
          </g>
          <polygon points="292,232 308,126 332,126 348,232" fill="none" stroke="#e2e8f0" stroke-width="3.5"/>
          <line x1="303" y1="154" x2="337" y2="154" stroke="#e2e8f0" stroke-width="2.5"/>
          <line x1="299" y1="184" x2="341" y2="184" stroke="#e2e8f0" stroke-width="2.5"/>
          ${badgePill(320, 308, "DESPENDURAR A MALETA • DIREITO AO TÍTULO", "#14b8a6")}`;

      case "tlc":
        return `${sideRing()}
          <line x1="320" y1="28" x2="320" y2="82" stroke="#94a3b8" stroke-width="2"/>
          <g><animateTransform attributeName="transform" type="rotate" values="-5 320 28;5 320 28;-5 320 28" dur="3s" repeatCount="indefinite"/>
            <rect x="292" y="80" width="56" height="22" rx="11" fill="#f0b429" stroke="#fef08a" stroke-width="2"/>
          </g>
          <polygon points="298,232 311,116 329,116 342,232" fill="none" stroke="#e2e8f0" stroke-width="3"/>
          <rect x="166" y="198" width="84" height="8" rx="2" fill="#d97706"/><line x1="176" y1="206" x2="172" y2="232" stroke="#d97706" stroke-width="3"/><line x1="240" y1="206" x2="244" y2="232" stroke="#d97706" stroke-width="3"/>
          <path d="M420,232 L428,194 L452,194 L458,232 M425,212 L455,212" fill="none" stroke="#94a3b8" stroke-width="3"/>
          ${badgePill(320, 308, "MESAS + ESCADAS + CADEIRAS LIBERADAS", "#f97316")}`;

      case "tables":
        return `${sideRing()}
          <rect x="230" y="176" width="180" height="12" rx="3" fill="#d97706" stroke="#fcd34d" stroke-width="1.5"/>
          <line x1="246" y1="188" x2="240" y2="232" stroke="#b45309" stroke-width="4.5"/>
          <line x1="394" y1="188" x2="400" y2="232" stroke="#b45309" stroke-width="4.5"/>
          <path d="M320,96 L320,162" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.1s" repeatCount="indefinite"/></path>
          <polygon points="320,168 312,155 328,155" fill="#ef4444"/>
          ${token(320, 84, "#ef4444", "KO", true)}
          ${badgePill(320, 308, "ARREMESSAR O OPONENTE ATRAVÉS DA MESA", "#f97316")}`;

      case "steel-cage":
        return `${sideRing()}
          <rect x="120" y="76" width="400" height="156" fill="rgba(148,163,184,0.06)" stroke="#cbd5e1" stroke-width="3.5" stroke-dasharray="10 6"/>
          <line x1="220" y1="76" x2="220" y2="232" stroke="#64748b" stroke-width="1.2" opacity="0.6"/>
          <line x1="320" y1="76" x2="320" y2="232" stroke="#64748b" stroke-width="1.2" opacity="0.6"/>
          <line x1="420" y1="76" x2="420" y2="232" stroke="#64748b" stroke-width="1.2" opacity="0.6"/>
          <path d="M320,74 L320,42" stroke="#38bdf8" stroke-width="3"/><polygon points="320,36 312,49 328,49" fill="#38bdf8"/>
          <text x="320" y="64" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="800" font-family="Inter,Arial,sans-serif">TOPO ABERTO • FUGA</text>
          ${badgePill(320, 308, "ESCAPAR POR CIMA/PORTA • PIN • SUB", "#38bdf8")}`;

      case "hell-in-a-cell":
        return `${sideRing()}
          <rect x="86" y="54" width="468" height="240" rx="6" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="4"/>
          <line x1="86" y1="54" x2="554" y2="54" stroke="#fca5a5" stroke-width="6"/>
          <line x1="200" y1="54" x2="200" y2="294" stroke="#ef4444" stroke-width="1.2" opacity="0.45"/>
          <line x1="320" y1="54" x2="320" y2="294" stroke="#ef4444" stroke-width="1.2" opacity="0.45"/>
          <line x1="440" y1="54" x2="440" y2="294" stroke="#ef4444" stroke-width="1.2" opacity="0.45"/>
          <text x="320" y="42" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="800" letter-spacing="1.4" font-family="Inter,Arial,sans-serif">TETO FECHADO • SEM ESCAPE</text>
          ${badgePill(320, 308, "CELA FECHADA • SEM DQ • PIN OU SUB", "#ef4444")}`;

      case "elimination-chamber":
        return `
          <circle cx="320" cy="170" r="126" fill="#0d1320" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="12 6"/>
          <rect x="236" y="106" width="168" height="128" rx="6" fill="#111827" stroke="#cbd5e1" stroke-width="2"/>
          <rect x="176" y="76" width="42" height="54" rx="8" fill="#082f49" stroke="#38bdf8" stroke-width="2"><animate attributeName="stroke-opacity" values="1;0.4;1" dur="2.2s" repeatCount="indefinite"/></rect>
          <rect x="422" y="76" width="42" height="54" rx="8" fill="#082f49" stroke="#38bdf8" stroke-width="2"/>
          <rect x="176" y="210" width="42" height="54" rx="8" fill="#082f49" stroke="#38bdf8" stroke-width="2"/>
          <rect x="422" y="210" width="42" height="54" rx="8" fill="#082f49" stroke="#38bdf8" stroke-width="2"/>
          ${token(286, 170, "#ef4444", "1", true)}${token(354, 170, "#3b82f6", "2", true)}
          ${badgePill(320, 308, "4 CÁPSULAS • 6 LUTADORES • ELIMINAÇÃO", "#38bdf8")}`;

      default:
        return `${topRing(160, 82, 320, 186, "#94a3b8")}
          <rect x="108" y="64" width="424" height="222" rx="12" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="8 6"/>
          <text x="320" y="164" text-anchor="middle" fill="#fff" font-size="22" font-weight="800" letter-spacing="1.6" font-family="Barlow Condensed,Arial Narrow,sans-serif">VALE TUDO</text>
          <text x="320" y="188" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="800" letter-spacing="1.2" font-family="Inter,Arial,sans-serif">NO DQ • NO COUNT-OUT • OBJETOS</text>
          ${badgePill(320, 304, "REGRAS EXTREMAS • PIN OU FINALIZAÇÃO", "#ef4444")}`;
    }
  }

  function createGuideTacticSvg(item) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
      <defs>
        <pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1"/>
        </pattern>
        <radialGradient id="spot" cx="50%" cy="38%" r="58%">
          <stop offset="0%" stop-color="#f0b429" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#070b15" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="#070b15"/>
      <rect width="640" height="360" fill="url(#g)"/>
      <rect width="640" height="360" fill="url(#spot)"/>
      ${buildSceneContent(item.id)}
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function guideGifInfo(item) {
    const map = (app.MEDIA_GIFS && app.MEDIA_GIFS.guide) || {};
    const raw = map[item.id] || (item.scene ? map[item.scene] : "") || "";
    const fallback = createGuideTacticSvg(item);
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
        showLoadNote("info", "Prancheta tática animada ativa (sem GIF real configurado para este combate).");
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
      const matrix = MATCH_RULES_MATRIX[item.id];
      const ruleChip = (label, ok) => `<span class="guide-rule-chip ${ok ? "is-yes" : "is-no"}"><b>${ok ? "✓" : "✕"}</b> ${esc(label)}</span>`;
      const rulesMatrixHtml = matrix
        ? `<div class="guide-rules-matrix" aria-label="Resumo rápido de regras">
            ${ruleChip("Pinfall", matrix.pin)}
            ${ruleChip("Finalização", matrix.sub)}
            ${ruleChip("DQ", matrix.dq)}
            ${ruleChip("Count-out", matrix.countout)}
            <span class="guide-rule-chip is-special">${esc(matrix.special)}</span>
          </div>`
        : "";
      dom.detail.innerHTML = `
        <div class="guide-detail-head">
          <span class="guide-cat-badge" data-cat="${esc(item.category)}">${esc(catLabel)}</span>
          <h3>${esc(item.name)}</h3>
          ${item.aka ? `<p class="guide-detail-aka">Também conhecido como <b>${esc(item.aka)}</b></p>` : ""}
          <p class="guide-detail-tagline">${esc(humanizeGuideCopy(item.tagline))}</p>
        </div>
        ${rulesMatrixHtml}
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
