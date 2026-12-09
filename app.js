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

  const state = {
    view: "all",
    champBrand: "all",
    pleStatus: "all",
    rosterBrand: "all",
    rosterDivision: "all",
    rosterSearch: "",
    matchShow: "all",
    tagBrand: "all",
    groupBrand: "all"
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

  /* Roster */
  function renderRoster() {
    const grid = document.getElementById("roster-grid");
    const countEl = document.getElementById("roster-count");
    grid.innerHTML = "";

    const query = state.rosterSearch.trim().toLowerCase();
    const filtered = data.roster.filter((w) => {
      if (state.rosterBrand !== "all" && w.brand !== state.rosterBrand) return false;
      if (state.rosterDivision !== "all" && w.division !== state.rosterDivision) return false;
      if (query && !w.name.toLowerCase().includes(query)) return false;
      return true;
    });

    countEl.textContent = `${filtered.length} lutador${filtered.length === 1 ? "" : "es"} • clique em qualquer lutador para ver sua história`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Nenhum lutador encontrado com esses filtros.</div>`;
      return;
    }

    filtered.forEach((wrestler) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "roster-card";

      card.appendChild(createAvatarImg(wrestler.name));

      const info = document.createElement("div");
      info.className = "roster-info";

      const nameEl = document.createElement("div");
      nameEl.className = "roster-name";
      nameEl.textContent = wrestler.name;
      info.appendChild(nameEl);

      const meta = document.createElement("div");
      meta.className = "roster-meta";
      meta.appendChild(getBrandBadge(wrestler.brand));

      const divTag = document.createElement("span");
      divTag.className = "division-tag";
      divTag.textContent = wrestler.division;
      meta.appendChild(divTag);

      if (wrestler.title) {
        const champBadge = document.createElement("span");
        champBadge.className = "badge badge-champ";
        champBadge.textContent = "★ Campeão";
        meta.appendChild(champBadge);
      }

      info.appendChild(meta);
      card.appendChild(info);

      card.addEventListener("click", () => {
        const brandLabel = wrestler.brand === "raw" ? "Monday Night Raw" : "Friday Night SmackDown";
        openModal({
          names: [wrestler.name],
          title: wrestler.name,
          subtitle: `${brandLabel} • Divisão ${wrestler.division}${wrestler.title ? " • " + wrestler.title : ""}`,
          sections: [
            { label: "História & Momento Atual", text: wrestler.story || `Superstar ativo no elenco do ${brandLabel}.` }
          ]
        });
      });

      grid.appendChild(card);
    });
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
    renderChampions();
    renderPles();
    renderMatches();
    renderRoster();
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

    setupTabs("roster-brand-tabs", (val) => {
      state.rosterBrand = val;
      renderRoster();
    });

    setupTabs("roster-division-tabs", (val) => {
      state.rosterDivision = val;
      renderRoster();
    });

    setupTabs("tag-tabs", (val) => {
      state.tagBrand = val;
      renderTagTeams();
    });

    setupTabs("group-tabs", (val) => {
      state.groupBrand = val;
      renderGroups();
    });

    document.getElementById("roster-search").addEventListener("input", (e) => {
      state.rosterSearch = e.target.value;
      renderRoster();
    });

    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("detail-modal").addEventListener("click", (e) => {
      if (e.target.id === "detail-modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    await loadLiveJson();
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
