(function () {
  const REFERENCE_DATE = new Date();

  let data = {
    updatedAt: "2026-12-09",
    wrestlerImages: WRESTLER_IMAGES,
    champions: CHAMPIONS,
    roster: ROSTER,
    weeklyMatches: WEEKLY_MATCHES,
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
    img.src = data.wrestlerImages[name] || createFallbackSvg(name);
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

    modal.classList.add("open");
  }

  function closeModal() {
    document.getElementById("detail-modal").classList.remove("open");
  }

  /* Stats */
  function renderStats() {
    document.getElementById("stat-champions").textContent = data.champions.length;
    document.getElementById("stat-ples").textContent = data.ples.length;
    document.getElementById("stat-upcoming").textContent = data.upcomingMatches.length;
    document.getElementById("stat-raw").textContent = data.roster.filter((w) => w.brand === "raw").length;
    document.getElementById("stat-sd").textContent = data.roster.filter((w) => w.brand === "smackdown").length;
    document.getElementById("stat-tags").textContent = data.tagTeams.length;
    document.getElementById("stat-groups").textContent = data.groups.length;
  }

  /* Champions */
  function renderChampions() {
    const tbody = document.getElementById("champions-tbody");
    tbody.innerHTML = "";

    const filtered = data.champions.filter((c) => state.champBrand === "all" || c.brand === state.champBrand);

    filtered.forEach((champ) => {
      const tr = document.createElement("tr");

      const tdHolder = document.createElement("td");
      const cell = document.createElement("div");
      cell.className = "champ-cell";
      cell.appendChild(createAvatarStack(champ.holders, "lg"));

      const info = document.createElement("div");
      const nameEl = document.createElement("div");
      nameEl.className = "champ-name";
      nameEl.textContent = champ.teamName
        ? `${champ.teamName} (${champ.holders.join(" & ")})`
        : champ.holders.join(" & ");
      info.appendChild(nameEl);

      const subBrand = document.createElement("div");
      subBrand.className = "champ-sub";
      subBrand.appendChild(getBrandBadge(champ.brand));
      info.appendChild(subBrand);
      cell.appendChild(info);
      tdHolder.appendChild(cell);

      const tdTitle = document.createElement("td");
      const titleEl = document.createElement("div");
      titleEl.className = "champ-title-name";
      titleEl.textContent = champ.title;
      const eventEl = document.createElement("div");
      eventEl.className = "champ-sub";
      eventEl.textContent = `Evento: ${champ.wonEvent}`;
      tdTitle.appendChild(titleEl);
      tdTitle.appendChild(eventEl);

      const tdDate = document.createElement("td");
      const dateEl = document.createElement("div");
      dateEl.className = "champ-name";
      dateEl.textContent = champ.wonDatePt;
      const daysEl = document.createElement("div");
      daysEl.className = "champ-sub";
      daysEl.textContent = `${daysSince(champ.wonDate)} dias de reinado`;
      tdDate.appendChild(dateEl);
      tdDate.appendChild(daysEl);

      const tdAction = document.createElement("td");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-outline";
      btn.textContent = "Ver história";
      btn.addEventListener("click", () => {
        openModal({
          names: champ.holders,
          title: champ.title,
          subtitle: `${champ.holders.join(" & ")} • Conquistado em ${champ.wonDatePt}`,
          sections: [
            { label: "Como foi conquistado", text: champ.howWon || "Conquista registrada no elenco principal da WWE." },
            { label: "História do Título", text: champ.titleHistory || "Cinturão oficial da WWE." }
          ]
        });
      });
      tdAction.appendChild(btn);

      tr.appendChild(tdHolder);
      tr.appendChild(tdTitle);
      tr.appendChild(tdDate);
      tr.appendChild(tdAction);
      tbody.appendChild(tr);
    });
  }

  /* PLEs */
  function renderPles() {
    const grid = document.getElementById("ple-grid");
    grid.innerHTML = "";

    const filtered = data.ples.filter((p) => state.pleStatus === "all" || p.status === state.pleStatus);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">Nenhum PLE encontrado.</div>`;
      return;
    }

    filtered.forEach((ple) => {
      const card = document.createElement("article");
      card.className = `ple-card ${ple.status}`;

      const head = document.createElement("div");
      head.className = "ple-card-head";

      const top = document.createElement("div");
      top.className = "ple-card-head-top";
      const badge = document.createElement("span");
      badge.className = ple.status === "upcoming" ? "badge badge-future" : "badge badge-past";
      badge.textContent = ple.status === "upcoming" ? "Próximo PLE" : "Realizado";
      top.appendChild(badge);

      const dateSpan = document.createElement("span");
      dateSpan.className = "ple-meta";
      dateSpan.textContent = ple.date;
      top.appendChild(dateSpan);

      const title = document.createElement("h3");
      title.textContent = ple.name;

      const loc = document.createElement("div");
      loc.className = "ple-meta";
      loc.textContent = ple.location;

      head.appendChild(top);
      head.appendChild(title);
      head.appendChild(loc);
      card.appendChild(head);

      const desc = document.createElement("p");
      desc.className = "ple-desc";
      desc.textContent = ple.description;
      card.appendChild(desc);

      const matchesWrap = document.createElement("div");
      matchesWrap.className = "ple-matches";

      if (!ple.matches || ple.matches.length === 0) {
        const note = document.createElement("div");
        note.className = "ple-match-res";
        note.textContent = "Card de lutas ainda será anunciado pela WWE.";
        matchesWrap.appendChild(note);
      } else {
        ple.matches.forEach((m) => {
          const item = document.createElement("div");
          item.className = "ple-match-item";
          if (m.participants && m.participants.length) {
            item.appendChild(createAvatarStack(m.participants.slice(0, 3), "sm"));
          }
          const info = document.createElement("div");
          info.className = "ple-match-info";
          info.innerHTML = `
            <div class="ple-match-stip">${m.stipulation}</div>
            <div class="ple-match-title">${m.match}</div>
            <div class="ple-match-res">${m.result}</div>
          `;
          item.appendChild(info);
          matchesWrap.appendChild(item);
        });
      }

      card.appendChild(matchesWrap);
      grid.appendChild(card);
    });
  }

  /* Upcoming & Weekly Matches */
  function renderMatches() {
    const upList = document.getElementById("upcoming-matches-list");
    const wkList = document.getElementById("weekly-matches-list");
    const histList = document.getElementById("history-matches-list");
    upList.innerHTML = "";
    wkList.innerHTML = "";
    if (histList) histList.innerHTML = "";

    const upFiltered = data.upcomingMatches.filter((m) => state.matchShow === "all" || m.show === state.matchShow);
    const wkFiltered = data.weeklyMatches.filter((m) => state.matchShow === "all" || m.show === state.matchShow);

    if (upFiltered.length === 0) {
      upList.innerHTML = `<div class="empty-state">Nenhuma luta futura encontrada para esse filtro.</div>`;
    } else {
      upFiltered.forEach((match) => {
        const card = document.createElement("article");
        card.className = "match-card upcoming";

        const top = document.createElement("div");
        top.className = "match-top";
        top.appendChild(getBrandBadge(match.show));
        const dateEl = document.createElement("span");
        dateEl.className = "match-date";
        dateEl.textContent = match.date;
        top.appendChild(dateEl);
        card.appendChild(top);

        const stip = document.createElement("div");
        stip.className = "match-stipulation";
        stip.textContent = match.stipulation;
        card.appendChild(stip);

        const sideA = document.createElement("div");
        sideA.className = "match-side";
        sideA.appendChild(createAvatarStack(match.sideA, "sm"));
        const nameA = document.createElement("div");
        nameA.className = "match-side-names";
        nameA.textContent = match.labelA;
        sideA.appendChild(nameA);

        const vs = document.createElement("div");
        vs.className = "vs-row";
        vs.textContent = "VS";

        const sideB = document.createElement("div");
        sideB.className = "match-side";
        sideB.appendChild(createAvatarStack(match.sideB, "sm"));
        const nameB = document.createElement("div");
        nameB.className = "match-side-names";
        nameB.textContent = match.labelB;
        sideB.appendChild(nameB);

        card.appendChild(sideA);
        card.appendChild(vs);
        card.appendChild(sideB);

        const summary = document.createElement("p");
        summary.className = "match-note";
        summary.textContent = match.summary;
        card.appendChild(summary);

        upList.appendChild(card);
      });
    }

    if (wkFiltered.length === 0) {
      wkList.innerHTML = `<div class="empty-state">Nenhum resultado semanal para esse filtro.</div>`;
    } else {
      wkFiltered.forEach((match) => {
        const card = document.createElement("article");
        card.className = "match-card completed";

        const top = document.createElement("div");
        top.className = "match-top";
        top.appendChild(getBrandBadge(match.show));
        const dateEl = document.createElement("span");
        dateEl.className = "match-date";
        dateEl.textContent = match.date;
        top.appendChild(dateEl);
        card.appendChild(top);

        const stip = document.createElement("div");
        stip.className = "match-stipulation";
        stip.textContent = match.stipulation;
        card.appendChild(stip);

        const winSide = document.createElement("div");
        winSide.className = "match-side winner";
        winSide.appendChild(createAvatarStack(match.winners, "sm"));
        const winNames = document.createElement("div");
        winNames.className = "match-side-names";
        winNames.textContent = match.winnerLabel;
        winSide.appendChild(winNames);
        const winBadge = document.createElement("span");
        winBadge.className = "badge badge-win";
        winBadge.textContent = "Vencedor";
        winSide.appendChild(winBadge);

        const loseSide = document.createElement("div");
        loseSide.className = "match-side";
        loseSide.appendChild(createAvatarStack(match.losers, "sm"));
        const loseNames = document.createElement("div");
        loseNames.className = "match-side-names";
        loseNames.textContent = match.loserLabel;
        loseSide.appendChild(loseNames);

        card.appendChild(winSide);
        card.appendChild(loseSide);

        const summary = document.createElement("p");
        summary.className = "match-note";
        summary.textContent = match.summary;
        card.appendChild(summary);

        wkList.appendChild(card);
      });
    }

    if (histList) {
      const histFiltered = data.matchHistory.filter((m) => state.matchShow === "all" || m.show === state.matchShow);
      if (histFiltered.length === 0) {
        histList.innerHTML = `<div class="empty-state">Nenhuma luta arquivada para esse filtro ainda.</div>`;
      } else {
        histFiltered.forEach((match) => {
          const card = document.createElement("article");
          card.className = "match-card completed";

          const top = document.createElement("div");
          top.className = "match-top";
          top.appendChild(getBrandBadge(match.show));
          const dateEl = document.createElement("span");
          dateEl.className = "match-date";
          dateEl.textContent = match.date;
          top.appendChild(dateEl);
          card.appendChild(top);

          const stip = document.createElement("div");
          stip.className = "match-stipulation";
          stip.textContent = match.stipulation;
          card.appendChild(stip);

          const winSide = document.createElement("div");
          winSide.className = "match-side winner";
          winSide.appendChild(createAvatarStack(match.winners, "sm"));
          const winNames = document.createElement("div");
          winNames.className = "match-side-names";
          winNames.textContent = match.winnerLabel;
          winSide.appendChild(winNames);
          const winBadge = document.createElement("span");
          winBadge.className = "badge badge-win";
          winBadge.textContent = "Vencedor";
          winSide.appendChild(winBadge);

          const loseSide = document.createElement("div");
          loseSide.className = "match-side";
          loseSide.appendChild(createAvatarStack(match.losers, "sm"));
          const loseNames = document.createElement("div");
          loseNames.className = "match-side-names";
          loseNames.textContent = match.loserLabel;
          loseSide.appendChild(loseNames);

          card.appendChild(winSide);
          card.appendChild(loseSide);

          const summary = document.createElement("p");
          summary.className = "match-note";
          summary.textContent = match.summary;
          card.appendChild(summary);

          histList.appendChild(card);
        });
      }
    }
  }

  /* ============================================================
     Lutadores
     ============================================================ */

  const LUT_FACTS = typeof WRESTLER_FACTS !== "undefined" ? WRESTLER_FACTS : {};
  const LUT_PROFILES = typeof WRESTLER_PROFILES !== "undefined" ? WRESTLER_PROFILES : {};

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

  function lutSearchText(wrestler) {
    const facts = LUT_FACTS[wrestler.name] || {};
    const parts = [
      wrestler.name,
      facts.realName,
      wrestler.division,
      brandShort(wrestler.brand),
      wrestler.title
    ].concat(lutGroupsOf(wrestler.name).map((item) => item.name));
    return parts.filter(Boolean).join(" ").toLowerCase();
  }

  function lutFiltered() {
    const query = state.lutSearch.trim().toLowerCase();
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
    const facts = Object.assign({}, LUT_FACTS[name] || {});
    const curated = LUT_PROFILES[name] || {};

    const chapters = (curated.historia || []).map((chapter) => ({
      title: chapter.title,
      period: chapter.period || "",
      paragraphs: (chapter.paragraphs || []).filter(Boolean)
    }));
    if (wrestler.story) {
      chapters.push({ title: "Momento atual", period: "2026", paragraphs: [wrestler.story] });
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
    return `<span class="lut-rel-avatar"><img src="${lutImage(rosterName)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>`;
  }

  function lutRivalriesHtml(profile) {
    if (!profile.rivalries.length) {
      return `<p class="lut-empty-inline">Nenhuma rivalidade registrada para este lutador.</p>`;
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
      return `<p class="lut-empty-inline">Nenhuma aliança registrada para este lutador.</p>`;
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
      return `<p class="lut-empty-inline">Nenhum título registrado para este lutador.</p>`;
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
      return `<p class="lut-empty-inline">Linha do tempo não cadastrada.</p>`;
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
    push("Origem", facts.hometown);
    push("Nascimento", facts.born);
    push("Altura", facts.height);
    push("Peso", facts.weight);
    push("Estilo", facts.style);
    push("Estreia na WWE", facts.debut);
    push("Golpes decisivos", (facts.finishers || []).join(" • "));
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
      return `<p class="lut-empty-inline">Nenhuma luta registrada para este lutador.</p>`;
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
              <span class="lut-row-thumb"><img src="${lutImage(wrestler.name)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>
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
        <span class="lut-id-photo"><img src="${lutImage(profile.name)}" alt="${esc(profile.name)}" loading="lazy" referrerpolicy="no-referrer"></span>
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
            <span class="lut-card-photo"><img src="${lutImage(wrestler.name)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>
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

    container.innerHTML = `
      <button type="button" class="lut-back-inline" data-lut-back>← Voltar aos resultados</button>

      <div class="lut-hero">
        <img class="lut-hero-img" src="${lutImage(profile.name)}" alt="${esc(profile.name)}" loading="lazy" referrerpolicy="no-referrer">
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
        const searching = state.lutSearch.trim();
        countEl.textContent = searching
          ? `${list.length} de ${total} lutadores`
          : `${total} lutadores • ${rawCount} no Raw • ${sdCount} no SmackDown`;
      }
    }

    const hub = document.getElementById("lut-hub");
    const index = document.getElementById("lut-index");
    const profileEl = document.getElementById("lut-profile");
    const controls = document.getElementById("lut-controls");
    const back = document.getElementById("lut-back");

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
    state.lutReturnView = state.lutView === "indice" ? "indice" : "painel";
    state.lutSelected = name;
    state.lutDetailTab = "historia";
    state.lutView = "perfil";
    renderLutadores();

    const section = document.getElementById("lutadores");
    if (section) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    const title = document.getElementById("lut-profile-title");
    if (title) {
      window.requestAnimationFrame(() => title.focus({ preventScroll: true }));
    }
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
  }

  /* Tag Teams */
  function renderTagTeams() {
    const grid = document.getElementById("tags-grid");
    grid.innerHTML = "";
    const filtered = data.tagTeams.filter((t) => state.tagBrand === "all" || t.brand === state.tagBrand);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Nenhuma dupla encontrada.</div>`;
      return;
    }

    filtered.forEach((team) => {
      const card = document.createElement("article");
      card.className = "entity-card tag-card";

      const head = document.createElement("div");
      head.className = "entity-head";
      head.appendChild(getBrandBadge(team.brand));
      if (team.title) {
        const badge = document.createElement("span");
        badge.className = "badge badge-champ";
        badge.textContent = `★ ${team.title}`;
        head.appendChild(badge);
      }
      card.appendChild(head);

      const title = document.createElement("h3");
      title.className = "entity-title";
      title.textContent = team.name;
      card.appendChild(title);

      const membersRow = document.createElement("div");
      membersRow.className = "entity-members-row";
      membersRow.appendChild(createAvatarStack(team.members, "sm"));
      const namesEl = document.createElement("div");
      namesEl.className = "entity-members-names";
      namesEl.textContent = team.members.join(" & ");
      membersRow.appendChild(namesEl);
      card.appendChild(membersRow);

      const notes = document.createElement("p");
      notes.className = "match-note";
      notes.textContent = team.notes;
      card.appendChild(notes);

      grid.appendChild(card);
    });
  }

  /* Groups / Factions */
  function renderGroups() {
    const grid = document.getElementById("groups-grid");
    grid.innerHTML = "";
    const filtered = data.groups.filter((g) => state.groupBrand === "all" || g.brand === state.groupBrand);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Nenhum grupo encontrado.</div>`;
      return;
    }

    filtered.forEach((group) => {
      const card = document.createElement("article");
      card.className = "entity-card group-card";

      const head = document.createElement("div");
      head.className = "entity-head";
      head.appendChild(getBrandBadge(group.brand));
      const leaderBadge = document.createElement("span");
      leaderBadge.className = "badge badge-group";
      leaderBadge.textContent = `Líder: ${group.leader}`;
      head.appendChild(leaderBadge);
      card.appendChild(head);

      const title = document.createElement("h3");
      title.className = "entity-title";
      title.textContent = group.name;
      card.appendChild(title);

      const membersRow = document.createElement("div");
      membersRow.className = "entity-members-row";
      membersRow.appendChild(createAvatarStack(group.members, "sm"));
      const namesEl = document.createElement("div");
      namesEl.className = "entity-members-names";
      namesEl.textContent = group.extraMembers
        ? `${group.members.join(", ")}, ${group.extraMembers}`
        : group.members.join(", ");
      membersRow.appendChild(namesEl);
      card.appendChild(membersRow);

      const desc = document.createElement("p");
      desc.className = "match-note";
      desc.textContent = group.description;
      card.appendChild(desc);

      grid.appendChild(card);
    });
  }

  /* Feuds */
  function renderFeuds() {
    const grid = document.getElementById("feuds-grid");
    grid.innerHTML = "";

    data.feuds.forEach((feud) => {
      const card = document.createElement("article");
      card.className = "feud-card";

      const head = document.createElement("div");
      head.className = "feud-head";
      head.appendChild(getBrandBadge(feud.brand));

      const tag = document.createElement("span");
      tag.className = "badge badge-feud";
      tag.textContent = feud.intensity;
      head.appendChild(tag);
      card.appendChild(head);

      const title = document.createElement("h3");
      title.className = "feud-title";
      title.textContent = feud.title;
      card.appendChild(title);

      const strip = document.createElement("div");
      strip.className = "feud-vs-strip";
      strip.appendChild(createAvatarStack(feud.sideA, "sm"));
      const vs = document.createElement("span");
      vs.className = "feud-vs-badge";
      vs.textContent = "VS";
      strip.appendChild(vs);
      strip.appendChild(createAvatarStack(feud.sideB, "sm"));
      card.appendChild(strip);

      const chapters = document.createElement("div");
      chapters.className = "feud-chapters";
      chapters.innerHTML = `
        <div class="feud-chapter"><strong>Como começou:</strong> ${feud.origin || feud.summary}</div>
        ${feud.current ? `<div class="feud-chapter"><strong>Momento atual:</strong> ${feud.current}</div>` : ""}
        ${feud.nextChapter ? `<div class="feud-chapter"><strong>Próximo capítulo:</strong> ${feud.nextChapter}</div>` : ""}
      `;
      card.appendChild(chapters);

      grid.appendChild(card);
    });
  }

  /* ============================================================
     Notícias
     ============================================================ */

  const NEWS_CATEGORY_LABELS = {
    resultados: "Resultados",
    eventos: "Eventos",
    titulos: "Títulos",
    noticias: "Notícia"
  };

  function formatNewsDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  function shortShowDate(label) {
    return String(label || "").split("•")[0].trim();
  }

  function weekCardForShow(showKey, showName, brandClass) {
    const matches = (data.weeklyMatches || []).filter((match) => match.show === showKey);
    if (!matches.length) return "";

    const dateLabel = matches[0].date;
    const sameDay = matches.filter((match) => match.date === dateLabel);
    const rows = sameDay
      .slice(0, 3)
      .map((match) => `<li><span class="news-winner">${esc(match.winnerLabel)}</span> <span class="news-beat">venceu</span> <span class="news-loser">${esc(match.loserLabel)}</span></li>`)
      .join("");

    return `
      <article class="news-week-card">
        <div class="news-week-head">
          <span class="${brandClass}">${esc(showName)}</span>
          <span class="news-date">${esc(shortShowDate(dateLabel))}</span>
        </div>
        <h3 class="news-week-title">${esc(sameDay[0] ? sameDay[0].showName : showName)}</h3>
        <ul class="news-results">${rows}</ul>
        <p class="news-week-foot">${sameDay.length} luta${sameDay.length === 1 ? "" : "s"} registrada${sameDay.length === 1 ? "" : "s"}</p>
      </article>`;
  }

  function weekCardForNextPle() {
    const todayIso = REFERENCE_DATE.toISOString().slice(0, 10);
    const nextPle = (data.ples || [])
      .filter((ple) => ple.status === "upcoming")
      .filter((ple) => !ple.dateIso || ple.dateIso >= todayIso)
      .slice()
      .sort((a, b) => String(a.dateIso || "9999-12-31").localeCompare(String(b.dateIso || "9999-12-31")))[0];
    if (!nextPle) return "";

    const announced = (nextPle.matches || []).slice(0, 3)
      .map((match) => `<li><span class="news-stip">${esc(match.stipulation)}</span><span class="news-match">${esc(match.match)}</span></li>`)
      .join("");

    return `
      <article class="news-week-card ple">
        <div class="news-week-head">
          <span class="badge badge-future">Próximo PLE</span>
          <span class="news-date">${esc(nextPle.date)}</span>
        </div>
        <h3 class="news-week-title">${esc(nextPle.name)}</h3>
        <p class="news-week-loc">${esc(nextPle.location)}</p>
        ${announced ? `<ul class="news-results">${announced}</ul>` : ""}
        <p class="news-week-foot">${(nextPle.matches || []).length} luta${(nextPle.matches || []).length === 1 ? "" : "s"} anunciada${(nextPle.matches || []).length === 1 ? "" : "s"}</p>
      </article>`;
  }

  function renderNewsList() {
    const container = document.getElementById("news-list");
    if (!container) return;

    const items = (store.news.items || []).filter(
      (item) => state.newsFilter === "all" || item.category === state.newsFilter
    );

    if (!items.length) {
      container.innerHTML = `<div class="empty-state">Nenhuma manchete coletada para este filtro.</div>`;
      return;
    }

    container.innerHTML = items
      .map((item) => {
        const label = NEWS_CATEGORY_LABELS[item.category] || "Notícia";
        const date = formatNewsDate(item.publishedAt);
        return `
          <a class="news-item" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
            <span class="news-cat cat-${esc(item.category)}">${esc(label)}</span>
            <h4 class="news-item-title">${esc(item.title)}</h4>
            ${item.summary ? `<p class="news-item-summary">${esc(item.summary)}</p>` : ""}
            <span class="news-item-meta">${esc(item.source || "")}${date ? ` • ${date}` : ""}</span>
          </a>`;
      })
      .join("");
  }

  function renderNewsAgenda() {
    const container = document.getElementById("news-agenda");
    if (!container) return;

    const todayIso = REFERENCE_DATE.toISOString().slice(0, 10);
    const upcoming = (data.upcomingMatches || [])
      .filter((match) => !match.dateIso || match.dateIso >= todayIso)
      .slice()
      .sort((a, b) => String(a.dateIso || "9999-12-31").localeCompare(String(b.dateIso || "9999-12-31")))
      .slice(0, 6);

    if (!upcoming.length) {
      container.innerHTML = `<div class="empty-state">Nenhuma luta anunciada para os próximos dias.</div>`;
      return;
    }

    container.innerHTML = upcoming
      .map((match) => `
        <article class="news-agenda-item">
          <div class="news-agenda-date">${esc(shortShowDate(match.date))}</div>
          <div class="news-agenda-body">
            <span class="news-stip">${esc(match.stipulation)}</span>
            <p class="news-agenda-match">${esc(match.labelA)} <span class="news-vs">vs.</span> ${esc(match.labelB)}</p>
            <p class="news-agenda-show">${esc(match.showName)}</p>
          </div>
        </article>`)
      .join("");
  }

  function renderNews() {
    const weekEl = document.getElementById("news-week");
    if (!weekEl) return;

    weekEl.innerHTML = [
      weekCardForShow("raw", "Monday Night Raw", "badge badge-raw"),
      weekCardForShow("smackdown", "Friday Night SmackDown", "badge badge-sd"),
      weekCardForNextPle()
    ].filter(Boolean).join("");

    const metaEl = document.getElementById("news-meta");
    if (metaEl) {
      const total = (store.news.items || []).length;
      const generated = formatNewsDate(store.news.generatedAt);
      if (total && generated) {
        const active = (store.news.sources || []).filter((source) => source.status === "ok").length;
        metaEl.textContent = `${total} manchetes • ${active} fontes • atualizado em ${generated}`;
      } else {
        metaEl.textContent = "Resumo da semana e agenda de lutas";
      }
    }

    renderNewsList();
    renderNewsAgenda();
  }

  async function loadNews() {
    if (!window.location.protocol.startsWith("http")) return;
    try {
      const res = await fetch(`./news.json?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && Array.isArray(json.items)) {
        store.news = {
          generatedAt: json.generatedAt || null,
          items: json.items,
          sources: Array.isArray(json.sources) ? json.sources : [],
          counts: json.counts || { total: json.items.length }
        };
      }
    } catch (_) {
      // Sem manchetes: a aba continua com o resumo da semana e a agenda.
    }
  }

  /* Single-page view switcher */
  function applyView() {
    document.querySelectorAll(".section[data-section]").forEach((sec) => {
      const show = state.view === "all" || sec.dataset.section === state.view;
      sec.classList.toggle("hidden", !show);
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
    renderAll();
    applyView();

    document.getElementById("main-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".main-tab");
      if (!btn) return;
      document.querySelectorAll(".main-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.view = btn.dataset.view;
      applyView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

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

    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("detail-modal").addEventListener("click", (e) => {
      if (e.target.id === "detail-modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    await loadLiveJson();
    await loadNews();
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
