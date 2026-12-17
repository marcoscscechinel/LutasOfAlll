((app) => {
  const {
    createFallbackSvg,
    data,
    daysSince,
    setupTabs,
    state,
    syncWrestlerLocation,
    wrestlerSlug
  } = app;

  /* ============================================================
     Lutadores
     ============================================================ */

  const LUT_FACTS = typeof WRESTLER_FACTS !== "undefined" ? WRESTLER_FACTS : {};
  const LUT_PROFILES = typeof WRESTLER_PROFILES !== "undefined" ? WRESTLER_PROFILES : {};
  const PROFILE_DATA_PENDING = "Não consta no cadastro atual; verificar em fonte oficial.";

  const LUT_DETAIL_TABS = [
    { id: "historia", label: "História" },
    { id: "rivalidades", label: "Rivalidades" },
    { id: "aliancas", label: "Alianças" },
    { id: "titulos", label: "Títulos" },
    { id: "timeline", label: "Linha do tempo" },
    { id: "ficha", label: "Ficha técnica" },
    { id: "lutas", label: "Lutas" }
  ];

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
    return data.wrestlerImages[name] || createFallbackSvg(name);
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

  function lutCurrentReign(name) {
    return (data.champions || []).find((champ) => (champ.holders || []).includes(name)) || null;
  }

  function lutFighter(name) {
    return data.roster.find((wrestler) => wrestler.name === name)
      || { name: name, brand: "raw", division: "Masculino", title: "", story: "" };
  }

  /* Monta o dossiê: curado (profiles.js) + derivado de campeões, rivalidades, grupos e lutas. */
  function buildProfile(name) {
    const wrestler = lutFighter(name);
    const wiki = wrestler.wiki || null;
    const wikiFacts = wiki && wiki.fichaTecnica ? {
      realName: wiki.fichaTecnica.nomeReal,
      ringName: wiki.fichaTecnica.nomeDeRingue,
      hometown: wiki.fichaTecnica.cidadeNatal,
      born: wiki.fichaTecnica.dataNascimento,
      height: wiki.fichaTecnica.altura,
      weight: wiki.fichaTecnica.peso,
      wrestlingDebut: wiki.fichaTecnica.estreiaWrestling,
      wweDebut: wiki.fichaTecnica.estreiaWWE,
      finishers: wiki.fichaTecnica.finishers,
      theme: wiki.fichaTecnica.musicaTema
    } : {};
    const facts = Object.assign({}, LUT_FACTS[name] || {}, wikiFacts);
    const curated = wiki ? {
      historia: (wiki.historia || []).map((item) => ({
        title: item.era,
        period: item.periodo,
        paragraphs: item.paragrafos
      })),
      rivalidades: (wiki.rivalidades || []).map((item) => ({
        who: item.oponente,
        period: item.periodo,
        status: item.revisaoPendente ? "A CONFERIR" : "",
        paragraphs: [item.resumo, item.lutasMarcantes && item.lutasMarcantes.length
          ? `Lutas marcantes: ${item.lutasMarcantes.join("; ")}`
          : ""].filter(Boolean),
        when: ""
      })),
      aliancas: (wiki.aliancas || []).map((item) => ({
        who: item.nome,
        period: item.periodo,
        kind: item.status || "Aliança",
        paragraphs: [
          item.membros && item.membros.length ? `Membros: ${item.membros.join(", ")}.` : "",
          item.revisaoPendente ? "Dados desta aliança precisam de conferência." : ""
        ].filter(Boolean)
      })),
      titulos: (wiki.titulos || []).map((item) => ({
        title: item.titulo,
        from: "",
        to: "",
        event: "",
        note: `${item.reinados == null ? "" : `${item.reinados} reinado(s). `}${item.detalhes || ""}${item.revisaoPendente ? " [A CONFERIR]" : ""}`.trim()
      })),
      timeline: (wiki.linhaDoTempo || []).map((item) => ({
        date: item.ano,
        what: item.evento,
        event: item.revisaoPendente ? "A CONFERIR" : ""
      }))
    } : LUT_PROFILES[name] || {};
    facts.ringName = facts.ringName || name;
    facts.realName = facts.realName || PROFILE_DATA_PENDING;
    facts.hometown = facts.hometown || PROFILE_DATA_PENDING;
    facts.born = facts.born || PROFILE_DATA_PENDING;
    facts.height = facts.height || PROFILE_DATA_PENDING;
    facts.weight = facts.weight || PROFILE_DATA_PENDING;
    facts.wrestlingDebut = facts.wrestlingDebut || PROFILE_DATA_PENDING;
    facts.wweDebut = facts.wweDebut || facts.debut || PROFILE_DATA_PENDING;
    facts.finishers = facts.finishers && facts.finishers.length
      ? facts.finishers
      : [PROFILE_DATA_PENDING];
    facts.theme = facts.theme || PROFILE_DATA_PENDING;

    const chapters = (curated.historia || []).map((chapter) => ({
      title: chapter.title,
      period: chapter.period || "",
      paragraphs: (chapter.paragraphs || []).filter(Boolean)
    }));
    if (chapters.length && wrestler.story) {
      chapters.push({ title: "Momento atual", period: "2026", paragraphs: [wrestler.story] });
    } else if (!chapters.length) {
      chapters.push({
        title: "Registro atual do elenco",
        period: data.updatedAt || "Data não informada",
        paragraphs: [
          wrestler.story || `${wrestler.name} consta no cadastro do projeto como integrante do ${brandShort(wrestler.brand)}, na divisão ${wrestler.division || "não informada"}${wrestler.title ? ` e com o título indicado como ${wrestler.title}` : ""}.`,
          "O cadastro disponível não contém uma cronologia biográfica verificável. Este registro descreve apenas os dados atuais do site e não deve ser interpretado como resumo completo da carreira."
        ]
      });
    }

    const rivalries = (curated.rivalidades || []).map((item) => ({
      who: item.who,
      period: item.period || "",
      status: item.status || "",
      paragraphs: (item.paragraphs || []).filter(Boolean),
      when: item.when || ""
    }));

    (data.feuds || []).forEach((feud) => {
      const inA = (feud.sideA || []).includes(name);
      const inB = (feud.sideB || []).includes(name);
      if (!inA && !inB) return;

      const opponents = (inA ? feud.sideB : feud.sideA) || [];
      const who = opponents.join(" e ");
      if (!who) return;
      const firstOpponent = who.split(" e ")[0].toLowerCase();
      if (rivalries.some((item) => item.who.toLowerCase().includes(firstOpponent))) return;

      rivalries.push({
        who: who,
        period: "",
        status: feud.intensity || "Rivalidade",
        paragraphs: [feud.origin || feud.summary, feud.current, feud.nextChapter].filter(Boolean),
        when: ""
      });
    });
    if (!rivalries.length) {
      rivalries.push({
        who: "Histórico a verificar",
        period: "Não documentado no cadastro atual",
        status: "Validação pendente",
        paragraphs: [
          "O arquivo do projeto não relaciona uma rivalidade individual para este lutador.",
          "Isso não significa que ele nunca tenha tido rivalidades; o histórico precisa ser conferido em fontes oficiais antes de ser incluído."
        ],
        when: ""
      });
    }

    const alliances = (curated.aliancas || []).map((item) => ({
      who: item.who,
      period: item.period || "",
      kind: item.kind || "Aliança",
      paragraphs: (item.paragraphs || []).filter(Boolean)
    }));

    lutGroupsOf(name).forEach((membership) => {
      if (alliances.some((item) => item.who.toLowerCase() === membership.name.toLowerCase())) return;
      if (membership.type === "group") {
        alliances.push({
          who: membership.name,
          period: "",
          kind: "Facção",
          paragraphs: [membership.source.description || ""].filter(Boolean)
        });
      } else {
        alliances.push({
          who: membership.name,
          period: "",
          kind: "Dupla",
          paragraphs: [membership.source.notes || ""].filter(Boolean)
        });
      }
    });
    if (!alliances.length) {
      alliances.push({
        who: "Alianças a verificar",
        period: "Não documentado no cadastro atual",
        kind: "Validação pendente",
        paragraphs: [
          "O roster, as duplas e os grupos cadastrados no projeto não apontam uma aliança para este lutador.",
          "A ausência no cadastro não confirma que nunca tenha integrado uma dupla ou grupo; a trajetória precisa ser verificada em fontes oficiais."
        ]
      });
    }

    const reigns = (curated.titulos || []).map((item) => ({
      title: item.title,
      from: item.from || "",
      to: item.to || "",
      event: item.event || "",
      note: item.note || ""
    }));

    (data.champions || []).forEach((champ) => {
      if (!(champ.holders || []).includes(name)) return;
      if (reigns.some((reign) => reign.title === champ.title)) return;
      reigns.push({
        title: champ.title,
        from: champ.wonDatePt || champ.wonDate || "",
        to: "atual",
        event: champ.wonEvent || "",
        note: `${daysSince(champ.wonDate)} dias de reinado`
      });
    });

    if (!reigns.length && wrestler.title) {
      reigns.push({ title: wrestler.title, from: "", to: "atual", event: "", note: "" });
    }
    if (!reigns.length) {
      reigns.push({
        title: "Conquistas a verificar",
        from: "Não documentado",
        to: "",
        event: "",
        note: "O projeto não contém uma lista histórica de títulos. Isso não confirma que o lutador nunca tenha conquistado um cinturão."
      });
    }

    const timeline = (curated.timeline || []).map((item) => ({
      date: item.date || "",
      what: item.what || "",
      event: item.event || ""
    }));

    (data.champions || []).forEach((champ) => {
      if (!(champ.holders || []).includes(name)) return;
      const what = `Conquista o ${champ.title}`;
      if (timeline.some((item) => item.what === what)) return;
      timeline.push({ date: champ.wonDatePt || "", what: what, event: champ.wonEvent || "" });
    });
    if (!timeline.length) {
      timeline.push({
        date: data.updatedAt || "",
        what: `Consta no roster do projeto como integrante do ${brandShort(wrestler.brand)}.`,
        event: "Registro atual do elenco"
      });
    }

    const upcoming = [];
    (data.upcomingMatches || []).forEach((match) => {
      const inA = (match.sideA || []).includes(name);
      const inB = (match.sideB || []).includes(name);
      if (!inA && !inB) return;
      upcoming.push({
        showKey: match.show,
        show: match.showName,
        date: match.date,
        stip: match.stipulation,
        a: match.labelA,
        b: match.labelB,
        note: match.summary || ""
      });
    });

    const results = [];
    const pushResults = (source) => {
      (source || []).forEach((match) => {
        const won = (match.winners || []).includes(name);
        const lost = (match.losers || []).includes(name);
        if (!won && !lost) return;
        results.push({
          showKey: match.show,
          show: match.showName,
          date: match.date,
          stip: match.stipulation,
          won: won,
          label: won ? match.winnerLabel : match.loserLabel,
          note: match.summary || ""
        });
      });
    };
    pushResults(data.weeklyMatches);
    pushResults(data.matchHistory);
    (wiki && wiki.lutas || [])
      .filter((match) => match.revisaoPendente && !/nenhum(a)? (combate|luta)|sem resultado local/i.test(match.adversario || ""))
      .forEach((match) => {
        results.push({
          showKey: "wiki",
          show: match.evento || "Luta histórica",
          date: match.data || "[A CONFERIR]",
          stip: "Registro histórico",
          won: null,
          label: `${match.adversario || "Adversário [A CONFERIR]"} — ${match.resultado || "resultado [A CONFERIR]"}`,
          note: "[A CONFERIR]"
        });
      });

    (data.ples || []).forEach((ple) => {
      if (ple.status !== "past") return;
      (ple.matches || []).forEach((match) => {
        if (results.some((item) => item.date === ple.date && item.stip === match.stipulation)) return;
        if (upcoming.some((item) => item.date === ple.date && item.stip === match.stipulation)) return;
        const participants = (match.participants || []).slice();
        const sides = String(match.match || "").split(/vs\.?/i).map((part) => part.trim());
        const involved = participants.includes(name)
          || sides.some((side) => side && (side === name || side.indexOf(name) !== -1));
        if (!involved) return;
        results.push({
          showKey: "ple",
          show: ple.name,
          date: ple.date,
          stip: match.stipulation,
          won: null,
          label: match.match,
          note: match.result || ""
        });
      });
    });

    return {
      name: wrestler.name,
      brand: wrestler.brand,
      division: wrestler.division,
      title: wrestler.title || "",
      facts: facts,
      chapters: chapters,
      rivalries: rivalries,
      alliances: alliances,
      reigns: reigns,
      timeline: timeline,
      upcoming: upcoming,
      results: results
    };
  }

  /* Section renderers (usados no painel e no perfil completo) */
  function lutHistoryHtml(profile) {
    if (!profile.chapters.length) {
      return `<p class="lut-empty-inline">História ainda não cadastrada para este lutador.</p>`;
    }
    return profile.chapters
      .map((chapter) => `
        <section class="lut-chapter">
          <div class="lut-chapter-head">
            <h5>${esc(chapter.title)}</h5>
            ${chapter.period ? `<span class="lut-period">${esc(chapter.period)}</span>` : ""}
          </div>
          ${chapter.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
        </section>`)
      .join("");
  }

  function lutRelThumb(who) {
    const rosterName = data.roster.some((wrestler) => wrestler.name === who) ? who : null;
    if (!rosterName || !data.wrestlerImages[rosterName]) {
      return `<span class="lut-rel-avatar" aria-hidden="true"></span>`;
    }
    return `<span class="lut-rel-avatar"><img src="${lutImage(rosterName)}" ${lutImageFallbackAttr(rosterName)} alt="" loading="lazy" referrerpolicy="no-referrer"></span>`;
  }

  function lutRivalriesHtml(profile) {
    if (!profile.rivalries.length) {
      return `<p class="lut-empty-inline">O cadastro atual não contém uma rivalidade individual validada para este lutador.</p>`;
    }
    return profile.rivalries
      .map((rivalry) => `
        <article class="lut-rel">
          <div class="lut-rel-head">
            ${lutRelThumb(rivalry.who)}
            <div class="lut-rel-who">
              <h5>${esc(rivalry.who)}</h5>
              ${rivalry.period ? `<span>${esc(rivalry.period)}</span>` : ""}
            </div>
            ${rivalry.status ? `<span class="badge badge-feud">${esc(rivalry.status)}</span>` : ""}
          </div>
          ${rivalry.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
          ${rivalry.when ? `<p class="lut-rel-when">${esc(rivalry.when)}</p>` : ""}
        </article>`)
      .join("");
  }

  function lutAlliancesHtml(profile) {
    if (!profile.alliances.length) {
      return `<p class="lut-empty-inline">O cadastro atual não contém uma aliança validada para este lutador.</p>`;
    }
    return profile.alliances
      .map((alliance) => `
        <article class="lut-rel">
          <div class="lut-rel-head">
            ${lutRelThumb(alliance.who)}
            <div class="lut-rel-who">
              <h5>${esc(alliance.who)}</h5>
              ${alliance.period ? `<span>${esc(alliance.period)}</span>` : ""}
            </div>
            <span class="badge badge-group">${esc(alliance.kind)}</span>
          </div>
          ${alliance.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
        </article>`)
      .join("");
  }

  function lutReignsHtml(profile) {
    if (!profile.reigns.length) {
      return `<p class="lut-empty-inline">A lista histórica de conquistas deste lutador ainda precisa ser verificada.</p>`;
    }
    return `<div class="lut-reigns">${profile.reigns
      .map((reign) => `
        <div class="lut-reign">
          <div class="lut-reign-title">
            <strong>${esc(reign.title)}</strong>
            ${reign.note ? `<span>${esc(reign.note)}</span>` : ""}
          </div>
          <div class="lut-reign-when">${esc(reign.from)}${reign.to ? ` — ${esc(reign.to)}` : ""}</div>
          ${reign.event ? `<div class="lut-reign-event">${esc(reign.event)}</div>` : ""}
        </div>`)
      .join("")}</div>`;
  }

  function lutTimelineHtml(profile, compact) {
    if (!profile.timeline.length) {
      return `<p class="lut-empty-inline">A cronologia da carreira ainda precisa ser verificada.</p>`;
    }
    return `<ol class="lut-timeline${compact ? " compact" : ""}">${profile.timeline
      .map((item) => `
        <li>
          <span class="lut-tl-dot" aria-hidden="true"></span>
          <div>
            ${item.date ? `<span class="lut-tl-date">${esc(item.date)}</span>` : ""}
            <p class="lut-tl-what">${esc(item.what)}</p>
            ${item.event ? `<p class="lut-tl-event">${esc(item.event)}</p>` : ""}
          </div>
        </li>`)
      .join("")}</ol>`;
  }

  function lutSheetHtml(profile) {
    const rows = [];
    const facts = profile.facts;
    const push = (label, value) => {
      if (value) rows.push({ label: label, value: value });
    };

    push("Nome real", facts.realName);
    push("Nome de ringue", facts.ringName);
    push("Origem", facts.hometown);
    push("Nascimento", facts.born);
    push("Altura", facts.height);
    push("Peso", facts.weight);
    push("Estilo", facts.style);
    push("Estreia no wrestling", facts.wrestlingDebut);
    push("Estreia na WWE", facts.wweDebut);
    push("Golpes decisivos", (facts.finishers || []).join(" • "));
    push("Música tema", facts.theme);
    push("Brand", brandShort(profile.brand));
    push("Divisão", profile.division);
    push("Título atual", profile.title);

    const groups = lutGroupsOf(profile.name).map((item) => item.name);
    push("Grupos e duplas", groups.join(" • "));

    if (!rows.length) {
      return `<p class="lut-empty-inline">Ficha técnica não cadastrada.</p>`;
    }

    return `<dl class="lut-sheet">${rows
      .map((row) => `<div class="lut-sheet-row"><dt>${esc(row.label)}</dt><dd>${esc(row.value)}</dd></div>`)
      .join("")}</dl>`;
  }

  function lutMatchesHtml(profile) {
    const blocks = [];

    if (profile.upcoming.length) {
      blocks.push(`<h5 class="lut-sub">Próximas lutas</h5>`);
      blocks.push(profile.upcoming
        .map((match) => `
          <div class="lut-match upcoming">
            <div class="lut-match-top">
              <span class="badge badge-future">Agendada</span>
              <span class="lut-match-date">${esc(match.date)}</span>
            </div>
            <p class="lut-match-stip">${esc(match.stip)}</p>
            <p class="lut-match-line">${esc(match.a)} <span class="lut-vs">vs.</span> ${esc(match.b)}</p>
            <p class="lut-match-show">${esc(match.show)}</p>
            ${match.note ? `<p class="lut-match-note">${esc(match.note)}</p>` : ""}
          </div>`)
        .join(""));
    }

    if (profile.results.length) {
      blocks.push(`<h5 class="lut-sub">Lutas registradas</h5>`);
      blocks.push(profile.results
        .map((match) => `
          <div class="lut-match">
            <div class="lut-match-top">
              ${match.won === true
                ? `<span class="badge badge-win">Vitória</span>`
                : match.won === false
                  ? `<span class="badge badge-raw">Derrota</span>`
                  : `<span class="badge badge-past">Resultado</span>`}
              <span class="lut-match-date">${esc(match.date)}</span>
            </div>
            <p class="lut-match-stip">${esc(match.stip)}</p>
            <p class="lut-match-line">${esc(match.label)}</p>
            <p class="lut-match-show">${esc(match.show)}</p>
            ${match.note ? `<p class="lut-match-note">${esc(match.note)}</p>` : ""}
          </div>`)
        .join(""));
    }

    if (!blocks.length) {
      return `<p class="lut-empty-inline">O conjunto de resultados do projeto não contém lutas vinculadas a este lutador; isso não significa que ele não tenha lutado.</p>`;
    }
    return blocks.join("");
  }

  function lutDetailTabHtml(profile, tab) {
    if (tab === "rivalidades") return lutRivalriesHtml(profile);
    if (tab === "aliancas") return lutAlliancesHtml(profile);
    if (tab === "titulos") return lutReignsHtml(profile);
    if (tab === "timeline") return lutTimelineHtml(profile, false);
    if (tab === "ficha") return lutSheetHtml(profile);
    if (tab === "lutas") return lutMatchesHtml(profile);
    return lutHistoryHtml(profile);
  }

  let lutLastSelection = null;

  function renderLutList(list) {
    const container = document.getElementById("lut-list");
    const countEl = document.getElementById("lut-rail-count");
    if (!container) return;

    if (countEl) {
      countEl.textContent = `${list.length} lutador${list.length === 1 ? "" : "es"}`;
    }

    if (!list.length) {
      container.innerHTML = `<li class="lut-list-empty">Nenhum lutador com esses filtros.</li>`;
      return;
    }

    container.innerHTML = list
      .map((wrestler) => {
        const selected = wrestler.name === state.lutSelected;
        return `
          <li>
            <button type="button" class="lut-row${selected ? " selected" : ""}" data-lut-select="${esc(wrestler.name)}" ${selected ? 'aria-current="true"' : ""}>
              <span class="lut-row-thumb"><img src="${lutImage(wrestler.name)}" ${lutImageFallbackAttr(wrestler.name)} alt="" loading="lazy" referrerpolicy="no-referrer"></span>
              <span class="lut-row-text">
                <span class="lut-row-name">${esc(wrestler.name)}</span>
                <span class="lut-row-meta">${brandShort(wrestler.brand)} • ${esc(wrestler.division)}</span>
                ${wrestler.title ? `<span class="lut-row-title">${esc(wrestler.title)}</span>` : ""}
              </span>
            </button>
          </li>`;
      })
      .join("");

    if (state.lutSelected !== lutLastSelection) {
      lutLastSelection = state.lutSelected;
      const selectedRow = container.querySelector(".lut-row.selected");
      if (selectedRow && container.scrollHeight > container.clientHeight) {
        const centred = selectedRow.offsetTop - container.clientHeight / 2 + selectedRow.offsetHeight / 2;
        container.scrollTop = Math.max(0, centred);
      }
    }
  }

  function renderLutDetail() {
    const container = document.getElementById("lut-detail");
    if (!container) return;

    if (!state.lutSelected) {
      container.innerHTML = `
        <div class="empty-state lut-detail-empty">
          <p>Nenhum lutador encontrado com esses filtros.</p>
          <button type="button" class="btn-outline" data-lut-clear>Limpar filtros</button>
        </div>`;
      return;
    }

    const profile = buildProfile(state.lutSelected);

    container.innerHTML = `
      <div class="lut-id">
        <span class="lut-id-photo"><img src="${lutImage(profile.name)}" ${lutImageFallbackAttr(profile.name)} alt="${esc(profile.name)}" loading="lazy" referrerpolicy="no-referrer"></span>
        <div class="lut-id-text">
          <h3>${esc(profile.name)}</h3>
          <div class="lut-id-badges">
            <span class="${brandBadgeClass(profile.brand)}">${brandShort(profile.brand)}</span>
            <span class="badge badge-past">${esc(profile.division)}</span>
            ${profile.title ? `<span class="badge badge-champ">${esc(profile.title)}</span>` : ""}
          </div>
        </div>
        <button type="button" class="btn-outline lut-open-profile" data-lut-profile="${esc(profile.name)}">Perfil completo</button>
      </div>

      <div class="lut-dtabs" role="tablist" aria-label="Seções do lutador">
        ${LUT_DETAIL_TABS
          .map((tab) => `<button type="button" role="tab" class="lut-dtab${state.lutDetailTab === tab.id ? " active" : ""}" data-lut-tab="${tab.id}" aria-selected="${state.lutDetailTab === tab.id}">${tab.label}</button>`)
          .join("")}
      </div>

      <div class="lut-dbody" role="tabpanel" aria-label="${esc(state.lutDetailTab)}">
        ${lutDetailTabHtml(profile, state.lutDetailTab)}
      </div>`;
  }

  function renderLutCards(list) {
    const container = document.getElementById("lut-cards");
    const countEl = document.getElementById("lut-index-count");
    if (!container) return;

    if (countEl) {
      countEl.textContent = `${list.length} lutador${list.length === 1 ? "" : "es"}`;
    }

    if (!list.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <p>Nenhum lutador encontrado com esses filtros.</p>
          <button type="button" class="btn-outline" data-lut-clear>Limpar filtros</button>
        </div>`;
      return;
    }

    container.innerHTML = list
      .map((wrestler) => {
        const groups = lutGroupsOf(wrestler.name);
        const groupNames = groups.map((item) => item.name).join(" e ");
        return `
          <button type="button" class="lut-card" data-lut-profile="${esc(wrestler.name)}">
            <span class="lut-card-photo"><img src="${lutImage(wrestler.name)}" ${lutImageFallbackAttr(wrestler.name)} alt="" loading="lazy" referrerpolicy="no-referrer"></span>
            <span class="lut-card-name">${esc(wrestler.name)}</span>
            <span class="lut-card-badges">
              <span class="${brandBadgeClass(wrestler.brand)}">${brandShort(wrestler.brand)}</span>
              <span class="lut-card-division">${esc(wrestler.division)}</span>
            </span>
            ${wrestler.title ? `<span class="lut-card-title">${esc(wrestler.title)}</span>` : ""}
            ${groupNames ? `<span class="lut-card-group">${esc(groupNames)}</span>` : ""}
            <span class="lut-card-foot">Ver perfil <span aria-hidden="true">→</span></span>
          </button>`;
      })
      .join("");
  }

  function renderLutProfile() {
    const container = document.getElementById("lut-profile");
    if (!container || !state.lutSelected) return;

    const profile = buildProfile(state.lutSelected);
    const reign = lutCurrentReign(profile.name);
    const nextMatch = profile.upcoming[0];

    const heroFacts = [];
    if (reign) {
      heroFacts.push(`
        <div class="lut-hero-fact">
          <span>Reinado</span>
          <strong>${daysSince(reign.wonDate)} dias</strong>
          <em>desde ${esc(reign.wonDatePt || reign.wonDate)}</em>
        </div>`);
    }
    if (nextMatch) {
      heroFacts.push(`
        <div class="lut-hero-fact">
          <span>Próxima luta</span>
          <strong>${esc(nextMatch.date.split("•")[0].trim())}</strong>
          <em>${esc(nextMatch.show)}</em>
        </div>`);
    }

    const chaptersNav = profile.chapters
      .map((chapter) => `<button type="button" data-lut-jump="lut-ch-${esc(chapter.title).replace(/[^A-Za-z0-9]+/g, "-")}">${esc(chapter.title)}</button>`)
      .join("");
    const backLink = document.body.dataset.page === "lutador"
      ? '<a class="lut-back-inline" href="lutadores.html">← Voltar aos lutadores</a>'
      : '<button type="button" class="lut-back-inline" data-lut-back>← Voltar aos resultados</button>';

    container.innerHTML = `
      ${backLink}

      <div class="lut-hero">
        <img class="lut-hero-img" src="${lutImage(profile.name)}" ${lutImageFallbackAttr(profile.name)} alt="${esc(profile.name)}" loading="lazy" referrerpolicy="no-referrer">
        <div class="lut-hero-scrim" aria-hidden="true"></div>
        <div class="lut-hero-inner">
          <div class="lut-hero-identity">
            <h3 id="lut-profile-title" tabindex="-1">${esc(profile.name)}</h3>
            <div class="lut-hero-badges">
              <span class="${brandBadgeClass(profile.brand)}">${brandShort(profile.brand)}</span>
              <span class="badge badge-past">${esc(profile.division)}</span>
              ${profile.title ? `<span class="badge badge-champ">${esc(profile.title)}</span>` : ""}
            </div>
          </div>
          ${heroFacts.length ? `<div class="lut-hero-facts">${heroFacts.join("")}</div>` : ""}
        </div>
      </div>

      <nav class="lut-snav" aria-label="Seções do perfil">
        <button type="button" class="active" data-lut-jump="lut-sec-historia">História</button>
        <button type="button" data-lut-jump="lut-sec-rivalidades">Rivalidades</button>
        <button type="button" data-lut-jump="lut-sec-aliancas">Alianças</button>
        <button type="button" data-lut-jump="lut-sec-titulos">Títulos</button>
        <button type="button" data-lut-jump="lut-sec-timeline">Linha do tempo</button>
        <button type="button" data-lut-jump="lut-sec-ficha">Ficha técnica</button>
        <button type="button" data-lut-jump="lut-sec-lutas">Lutas</button>
      </nav>

      <div class="lut-layout">
        <nav class="lut-chapters" aria-label="Capítulos da história">
          <p class="lut-chapters-title">Capítulos</p>
          ${chaptersNav}
        </nav>

        <article class="lut-article">
          <h4 id="lut-sec-historia">História</h4>
          ${profile.chapters
            .map((chapter) => `<div id="lut-ch-${esc(chapter.title).replace(/[^A-Za-z0-9]+/g, "-")}"></div>`)
            .join("")}
          ${lutHistoryHtml(profile)}

          <h4 id="lut-sec-rivalidades">Rivalidades</h4>
          ${lutRivalriesHtml(profile)}

          <h4 id="lut-sec-aliancas">Alianças</h4>
          ${lutAlliancesHtml(profile)}

          <h4 id="lut-sec-titulos">Títulos</h4>
          ${lutReignsHtml(profile)}
        </article>

        <div class="lut-side">
          <section class="lut-side-block">
            <h4 id="lut-sec-timeline">Linha do tempo</h4>
            ${lutTimelineHtml(profile, true)}
          </section>

          <section class="lut-side-block">
            <h4 id="lut-sec-ficha">Ficha técnica</h4>
            ${lutSheetHtml(profile)}
          </section>

          <section class="lut-side-block">
            <h4 id="lut-sec-lutas">Lutas</h4>
            ${lutMatchesHtml(profile)}
          </section>
        </div>
      </div>`;
  }

  function renderLutadores() {
    if (!document.getElementById("lut-hub")) return;

    const profileRoute = document.body.dataset.page === "lutador";
    const list = lutFiltered();
    const total = data.roster.length;
    const rawCount = data.roster.filter((wrestler) => wrestler.brand === "raw").length;
    const sdCount = data.roster.filter((wrestler) => wrestler.brand === "smackdown").length;
    const champCount = data.roster.filter((wrestler) => wrestler.title).length;

    const champCountEl = document.getElementById("lut-champ-count");
    if (champCountEl) champCountEl.textContent = champCount;

    if (state.lutView !== "indice" && state.lutView !== "perfil") {
      state.lutView = "painel";
    }

    if (state.lutView !== "perfil") {
      const stillListed = state.lutSelected && list.some((wrestler) => wrestler.name === state.lutSelected);
      if (!stillListed) {
        const untouched = !state.lutSearch.trim()
          && state.lutBrand === "all"
          && state.lutDivision === "all"
          && !state.lutChampOnly
          && state.lutGroup === "all";
        const topTitle = (data.champions || []).find((champ) => champ.title === "Undisputed WWE Championship");
        const featured = untouched && topTitle
          ? list.find((wrestler) => (topTitle.holders || []).includes(wrestler.name))
          : null;
        state.lutSelected = featured ? featured.name : (list.length ? list[0].name : null);
      }
    }

    const heading = document.getElementById("lut-heading");
    const countEl = document.getElementById("lut-count");

    if (state.lutView === "perfil" && state.lutSelected) {
      const wrestler = lutFighter(state.lutSelected);
      if (heading) heading.textContent = wrestler.name;
      if (countEl) {
        countEl.textContent = `${brandShort(wrestler.brand)} • ${wrestler.division}${wrestler.title ? " • " + wrestler.title : ""}`;
      }
    } else {
      if (heading) heading.textContent = "Lutadores";
      if (countEl) {
        countEl.textContent = hasActiveLutFilters()
          ? `${list.length} de ${total} lutadores`
          : `${total} lutadores • ${rawCount} no Raw • ${sdCount} no SmackDown`;
      }
      const clearBtn = document.getElementById("lut-clear-filters");
      if (clearBtn) clearBtn.hidden = !hasActiveLutFilters();
      syncLutFiltersToUrl();
    }

    const hub = document.getElementById("lut-hub");
    const index = document.getElementById("lut-index");
    const profileEl = document.getElementById("lut-profile");
    const controls = document.getElementById("lut-controls");
    const back = document.getElementById("lut-back");

    if (profileRoute) {
      const detail = document.getElementById("lut-detail");
      const viewTabs = document.getElementById("lut-view-tabs");
      if (profileEl && hub && profileEl.parentElement !== hub) hub.appendChild(profileEl);
      if (hub) {
        hub.classList.remove("hidden");
        hub.classList.add("profile-route");
      }
      if (detail) detail.classList.add("hidden");
      if (index) index.classList.add("hidden");
      if (profileEl) profileEl.classList.remove("hidden");
      if (controls) controls.hidden = false;
      if (back) back.hidden = true;
      if (viewTabs) viewTabs.hidden = true;
      renderLutList(list);
      if (state.lutSelected) {
        renderLutProfile();
      } else {
        if (heading) heading.textContent = "Perfil não encontrado";
        if (countEl) countEl.textContent = "";
        if (profileEl) {
          profileEl.innerHTML = '<p class="empty-state">Não encontramos esse lutador. <a href="lutadores.html">Voltar ao elenco</a>.</p>';
        }
      }
      return;
    }

    if (hub) hub.classList.toggle("hidden", state.lutView !== "painel");
    if (index) index.classList.toggle("hidden", state.lutView !== "indice");
    if (profileEl) profileEl.classList.toggle("hidden", state.lutView !== "perfil");
    if (controls) controls.hidden = state.lutView === "perfil";
    if (back) back.hidden = state.lutView !== "perfil";

    const viewTabs = document.getElementById("lut-view-tabs");
    if (viewTabs) {
      const effective = state.lutView === "perfil" ? "painel" : state.lutView;
      viewTabs.querySelectorAll(".tab-btn").forEach((btn) => {
        const active = btn.dataset.value === effective;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    if (state.lutView === "painel") {
      renderLutList(list);
      renderLutDetail();
    } else if (state.lutView === "indice") {
      renderLutCards(list);
    } else {
      renderLutProfile();
    }
  }

  function openLutProfile(name) {
    window.location.href = `lutador.html?id=${encodeURIComponent(wrestlerSlug(name))}`;
  }

  function closeLutProfile() {
    state.lutView = state.lutReturnView || "painel";
    renderLutadores();
  }

  function clearLutFilters() {
    state.lutSearch = "";
    state.lutBrand = "all";
    state.lutDivision = "all";
    state.lutChampOnly = false;
    state.lutGroup = "all";

    const search = document.getElementById("lut-search");
    if (search) search.value = "";
    const groupSelect = document.getElementById("lut-group-select");
    if (groupSelect) groupSelect.value = "all";
    const champToggle = document.getElementById("lut-champ-toggle");
    if (champToggle) {
      champToggle.classList.remove("on");
      champToggle.setAttribute("aria-pressed", "false");
    }
    ["lut-brand-tabs", "lut-div-tabs"].forEach((id) => {
      const group = document.getElementById(id);
      if (!group) return;
      group.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.value === "all");
      });
    });

    renderLutadores();
  }

  function initLutadores() {
    const groupSelect = document.getElementById("lut-group-select");
    if (groupSelect) {
      lutGroupOptions().forEach((name) => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        groupSelect.appendChild(option);
      });
      groupSelect.addEventListener("change", (event) => {
        state.lutGroup = event.target.value;
        renderLutadores();
      });
    }

    const search = document.getElementById("lut-search");
    let searchTimer = null;
    if (search) {
      search.addEventListener("input", (event) => {
        const value = event.target.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          state.lutSearch = value;
          renderLutadores();
        }, 140);
      });
    }

    setupTabs("lut-brand-tabs", (value) => {
      state.lutBrand = value;
      renderLutadores();
    });

    setupTabs("lut-div-tabs", (value) => {
      state.lutDivision = value;
      renderLutadores();
    });

    const viewTabs = document.getElementById("lut-view-tabs");
    if (viewTabs) {
      viewTabs.addEventListener("click", (event) => {
        const btn = event.target.closest(".tab-btn");
        if (!btn) return;
        state.lutView = btn.dataset.value;
        renderLutadores();
      });
    }

    const champToggle = document.getElementById("lut-champ-toggle");
    if (champToggle) {
      champToggle.addEventListener("click", () => {
        state.lutChampOnly = !state.lutChampOnly;
        champToggle.classList.toggle("on", state.lutChampOnly);
        champToggle.setAttribute("aria-pressed", String(state.lutChampOnly));
        renderLutadores();
      });
    }

    const list = document.getElementById("lut-list");
    if (list) {
      list.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-lut-select]");
        if (!btn) return;
        state.lutSelected = btn.dataset.lutSelect;
        state.lutDetailTab = "historia";
        syncWrestlerLocation(state.lutSelected);
        renderLutadores();
      });
    }

    const detail = document.getElementById("lut-detail");
    if (detail) {
      detail.addEventListener("click", (event) => {
        const tab = event.target.closest("[data-lut-tab]");
        if (tab) {
          state.lutDetailTab = tab.dataset.lutTab;
          renderLutDetail();
          return;
        }
        const open = event.target.closest("[data-lut-profile]");
        if (open) {
          openLutProfile(open.dataset.lutProfile);
          return;
        }
        if (event.target.closest("[data-lut-clear]")) {
          clearLutFilters();
        }
      });
    }

    const cards = document.getElementById("lut-cards");
    if (cards) {
      cards.addEventListener("click", (event) => {
        const open = event.target.closest("[data-lut-profile]");
        if (open) {
          openLutProfile(open.dataset.lutProfile);
          return;
        }
        if (event.target.closest("[data-lut-clear]")) {
          clearLutFilters();
        }
      });
    }

    const back = document.getElementById("lut-back");
    if (back) back.addEventListener("click", closeLutProfile);

    const profile = document.getElementById("lut-profile");
    if (profile) {
      profile.addEventListener("click", (event) => {
        if (event.target.closest("[data-lut-back]")) {
          closeLutProfile();
          return;
        }
        const jump = event.target.closest("[data-lut-jump]");
        if (jump) {
          const target = document.getElementById(jump.dataset.lutJump);
          if (target) {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
            profile.querySelectorAll("[data-lut-jump]").forEach((btn) => {
              btn.classList.toggle("active", btn === jump);
            });
          }
        }

      });
    }

    const clearBtn = document.getElementById("lut-clear-filters");
    if (clearBtn) {
      clearBtn.addEventListener("click", clearLutFilters);
    }

    restoreLutFiltersFromUrl();
  }
  Object.assign(app, { esc, initLutadores, renderLutadores });
})(window.WWEApp);
