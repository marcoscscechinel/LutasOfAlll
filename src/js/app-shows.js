((app) => {
  const {
    appendWrestlerLinks,
    createAvatarStack,
    createEventBannerSvg,
    data,
    daysSince,
    getBrandBadge,
    openModal,
    pleFromLocation,
    pleSlug,
    safeExternalUrl,
    state,
    store
  } = app;

  /* Stats */
  function renderStats() {
    const values = {
      "stat-champions": data.champions.length,
      "stat-ples": data.ples.length,
      "stat-upcoming": data.upcomingMatches.length,
      "stat-raw": data.roster.filter((w) => w.brand === "raw").length,
      "stat-sd": data.roster.filter((w) => w.brand === "smackdown").length,
      "stat-tags": data.tagTeams.length,
      "stat-groups": data.groups.length
    };
    Object.entries(values).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    });
    const upHint = document.getElementById("stat-upcoming-hint");
    if (upHint) {
      upHint.textContent = data.upcomingMatches.length === 0
        ? "Nenhuma anunciada"
        : `${data.upcomingMatches.length} confirmada${data.upcomingMatches.length === 1 ? "" : "s"}`;
    }
  }

  /* Champions */
  function renderChampions() {
    const tbody = document.getElementById("champions-tbody");
    if (!tbody) return;
    tbody.innerHTML = "";

    const filtered = data.champions.filter((c) => state.champBrand === "all" || c.brand === state.champBrand);

    filtered.forEach((champ) => {
      const tr = document.createElement("tr");
      tr.dataset.brandTheme = champ.brand || "interbrand";
      if (champ.holders && champ.holders[0] && typeof app.wrestlerAccentColor === "function") {
        tr.style.setProperty("--char-accent", app.wrestlerAccentColor(champ.holders[0]));
      }

      const tdHolder = document.createElement("td");
      const cell = document.createElement("div");
      cell.className = "champ-cell";
      cell.appendChild(createAvatarStack(champ.holders, "lg"));

      const info = document.createElement("div");
      const nameEl = document.createElement("div");
      nameEl.className = "champ-name";
      if (champ.teamName) {
        nameEl.appendChild(document.createTextNode(`${champ.teamName} (`));
        appendWrestlerLinks(nameEl, champ.holders, "");
        nameEl.appendChild(document.createTextNode(")"));
      } else {
        appendWrestlerLinks(nameEl, champ.holders, "");
      }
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
        const titleLower = champ.title.toLowerCase();
        const relatedMatches = [...(data.weeklyMatches || []), ...(data.matchHistory || [])]
          .filter((m) => String(m.stipulation || "").toLowerCase().includes(titleLower))
          .slice(0, 4)
          .map((m) => `${m.date}: ${m.winnerLabel} venceu ${m.loserLabel}`);
        const sections = [];
        if (champ.howWon) sections.push({ label: "Conquista", text: champ.howWon });
        if (champ.titleHistory) sections.push({ label: "História do Título", text: champ.titleHistory });
        if (relatedMatches.length) sections.push({ label: "Combates recentes pelo título no arquivo", text: relatedMatches.join(" • ") });
        if (!sections.length) sections.push({ label: "Registro", text: `Reinado iniciado em ${champ.wonDatePt} (${champ.wonEvent}).` });
        openModal({
          names: champ.holders,
          title: champ.title,
          subtitle: `${champ.holders.join(" & ")} • Conquistado em ${champ.wonDatePt}`,
          sections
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

  function pleYearOf(ple) {
    if (ple.year) return String(ple.year);
    const match = String(ple.dateIso || ple.date || "").match(/\b(20\d{2})\b/);
    return match ? match[1] : "";
  }

  function pleBannerSrc(ple) {
    const src = safeExternalUrl(ple.image);
    return src === "noticias.html"
      ? createEventBannerSvg(ple.name, `${ple.date}${ple.location ? ` • ${ple.location}` : ""}`, "ple")
      : src;
  }

  /* PLEs */
  function renderPles() {
    const grid = document.getElementById("ple-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const yearSelect = document.getElementById("ple-year-select");
    if (yearSelect && yearSelect.options.length <= 1) {
      const years = Array.from(new Set((data.ples || []).map(pleYearOf).filter(Boolean)))
        .sort((a, b) => b.localeCompare(a));
      years.forEach((year) => {
        const opt = document.createElement("option");
        opt.value = year;
        opt.textContent = year;
        yearSelect.appendChild(opt);
      });
      yearSelect.value = state.pleYear;
    }

    const query = String(state.pleSearch || "").trim().toLowerCase();
    const filtered = data.ples.filter((p) => {
      if (state.pleStatus !== "all" && p.status !== state.pleStatus) return false;
      if (state.pleYear !== "all" && pleYearOf(p) !== state.pleYear) return false;
      if (query) {
        const haystack = [
          p.name,
          p.location,
          p.description,
          ...(p.matches || []).flatMap((m) => [m.stipulation, m.match, ...(m.participants || [])])
        ].filter(Boolean).join(" ").toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    }).slice().sort((a, b) => {
      if (a.status !== b.status) return a.status === "upcoming" ? -1 : 1;
      const isoA = String(a.dateIso || (a.status === "upcoming" ? "9999-12-31" : "0000-01-01"));
      const isoB = String(b.dateIso || (b.status === "upcoming" ? "9999-12-31" : "0000-01-01"));
      return a.status === "upcoming" ? isoA.localeCompare(isoB) : isoB.localeCompare(isoA);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">Nenhum PLE encontrado para esses filtros.</div>`;
      return;
    }

    filtered.forEach((ple) => {
      const card = document.createElement("article");
      card.className = `ple-card ${ple.status}`;
      if (ple.theme) card.dataset.pleTheme = ple.theme;

      const bannerLink = document.createElement("a");
      bannerLink.className = "ple-banner-link";
      bannerLink.href = `ple.html?id=${encodeURIComponent(pleSlug(ple))}`;
      const banner = document.createElement("img");
      banner.className = "ple-banner-img";
      banner.src = pleBannerSrc(ple);
      banner.dataset.fallbackSrc = createEventBannerSvg(ple.name, ple.date, "ple");
      banner.alt = ple.name;
      banner.loading = "lazy";
      bannerLink.appendChild(banner);
      card.appendChild(bannerLink);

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
      dateSpan.textContent = ple.timeBrt && ple.status === "upcoming"
        ? `${ple.date} • ${ple.timeBrt}`
        : ple.date;
      top.appendChild(dateSpan);

      const title = document.createElement("h3");
      const titleLink = document.createElement("a");
      titleLink.className = "inline-profile-link";
      titleLink.href = `ple.html?id=${encodeURIComponent(pleSlug(ple))}`;
      titleLink.textContent = ple.name;
      title.appendChild(titleLink);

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
        note.textContent = ple.status === "past"
          ? "Resultados ainda não disponíveis no arquivo."
          : "Card ainda não anunciado pela WWE.";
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
          const stipEl = document.createElement("div");
          stipEl.className = "ple-match-stip";
          stipEl.textContent = m.stipulation || "";
          const titleEl = document.createElement("div");
          titleEl.className = "ple-match-title";
          titleEl.textContent = m.match || "";
          const resEl = document.createElement("div");
          resEl.className = "ple-match-res";
          resEl.textContent = m.result || "";
          info.appendChild(stipEl);
          info.appendChild(titleEl);
          info.appendChild(resEl);
          item.appendChild(info);
          matchesWrap.appendChild(item);
        });
      }

      card.appendChild(matchesWrap);
      const pleFoot = document.createElement("div");
      pleFoot.className = "ple-card-foot";
      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn-outline";
      detailBtn.textContent = "Ver detalhes do evento";
      detailBtn.addEventListener("click", () => {
        const pleKey = ple.name.toLowerCase().replace(/\s+\d{4}$/, "");
        const relatedNews = (store.news?.items || [])
          .filter((item) => item.title && item.title.toLowerCase().includes(pleKey))
          .slice(0, 3)
          .map((item) => `${item.title} (${item.source})`);
        const cardLines = (ple.matches || []).map((m) =>
          `${m.stipulation}: ${m.match}${m.result ? ` — ${m.result}` : ""}`
        );
        const sections = [
          { label: "Data e local", text: `${ple.date}${ple.location ? ` • ${ple.location}` : ""}` }
        ];
        if (ple.description) sections.push({ label: "Resumo", text: ple.description });
        sections.push({
          label: "Card",
          text: cardLines.length
            ? cardLines.join(" | ")
            : (ple.status === "past" ? "Resultados ainda não disponíveis no arquivo." : "Card ainda não anunciado pela WWE.")
        });
        if (relatedNews.length) sections.push({ label: "Notícias associadas", text: relatedNews.join(" • ") });
        openModal({
          names: (ple.matches || []).flatMap((m) => m.participants || []).slice(0, 4),
          title: ple.name,
          subtitle: ple.status === "upcoming" ? "Próximo PLE" : "PLE realizado",
          sections
        });
      });
      pleFoot.appendChild(detailBtn);
      const pleLink = document.createElement("a");
      pleLink.className = "inline-profile-link";
      pleLink.href = `ple.html?id=${encodeURIComponent(pleSlug(ple))}`;
      pleLink.textContent = "Abrir página do evento →";
      pleFoot.appendChild(pleLink);
      card.appendChild(pleFoot);
      grid.appendChild(card);
    });
  }

  function renderPleDetail() {
    const container = document.getElementById("ple-detail-body");
    if (!container) return;

    const ple = pleFromLocation();
    if (!ple) {
      container.innerHTML = "";
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Evento não encontrado. ";
      const back = document.createElement("a");
      back.className = "inline-profile-link";
      back.href = "ples.html";
      back.textContent = "Voltar ao calendário de PLEs";
      empty.appendChild(back);
      container.appendChild(empty);
      return;
    }

    container.innerHTML = "";

    const backWrap = document.createElement("p");
    backWrap.className = "profile-route-note";
    const backBtn = document.createElement("a");
    backBtn.className = "btn-outline";
    backBtn.href = "ples.html";
    backBtn.textContent = "← Voltar aos PLEs";
    backWrap.appendChild(backBtn);
    container.appendChild(backWrap);

    const hero = document.createElement("div");
    hero.className = "ple-hero";
    if (ple.theme) hero.dataset.pleTheme = ple.theme;
    const img = document.createElement("img");
    img.className = "ple-hero-img";
    img.src = pleBannerSrc(ple);
    img.dataset.fallbackSrc = createEventBannerSvg(ple.name, ple.date, "ple");
    img.alt = ple.name;
    hero.appendChild(img);

    const heroInfo = document.createElement("div");
    heroInfo.className = "ple-hero-info";
    const badgeRow = document.createElement("div");
    badgeRow.className = "ple-hero-badges";
    const statusBadge = document.createElement("span");
    statusBadge.className = ple.status === "upcoming" ? "badge badge-ple-theme" : "badge badge-past";
    statusBadge.textContent = ple.status === "upcoming" ? "Próximo PLE" : "PLE realizado";
    badgeRow.appendChild(statusBadge);
    if (ple.status === "upcoming" && ple.dateIso) {
      const todayIso = new Date().toISOString().slice(0, 10);
      const diff = Math.round((Date.parse(`${ple.dateIso}T00:00:00Z`) - Date.parse(`${todayIso}T00:00:00Z`)) / (1000 * 60 * 60 * 24));
      if (!Number.isNaN(diff) && diff >= 0) {
        const cdBadge = document.createElement("span");
        cdBadge.className = "badge badge-champ";
        cdBadge.textContent = diff === 0 ? "É hoje" : diff === 1 ? "Falta 1 dia" : `Faltam ${diff} dias`;
        badgeRow.appendChild(cdBadge);
      }
    }
    heroInfo.appendChild(badgeRow);

    const h2 = document.createElement("h2");
    h2.textContent = ple.name;
    heroInfo.appendChild(h2);

    const meta = document.createElement("p");
    meta.className = "ple-hero-meta";
    meta.textContent = [ple.date, ple.timeBrt, ple.location].filter(Boolean).join(" • ");
    heroInfo.appendChild(meta);

    if (ple.description) {
      const desc = document.createElement("p");
      desc.className = "ple-hero-desc";
      desc.textContent = ple.description;
      heroInfo.appendChild(desc);
    }
    hero.appendChild(heroInfo);
    container.appendChild(hero);

    const cardHeading = document.createElement("h3");
    cardHeading.className = "subblock-title";
    cardHeading.textContent = ple.status === "upcoming" ? "Card anunciado" : "Card e resultados";
    container.appendChild(cardHeading);

    const matchesList = document.createElement("div");
    matchesList.className = "ple-detail-matches";
    if (!ple.matches || !ple.matches.length) {
      const note = document.createElement("div");
      note.className = "empty-state";
      note.textContent = ple.status === "past"
        ? "Resultados ainda não disponíveis no arquivo."
        : "Card ainda não anunciado pela WWE.";
      matchesList.appendChild(note);
    } else {
      ple.matches.forEach((m, index) => {
        const row = document.createElement("article");
        const isTitle = Boolean(m.titleChange) || /championship|cintur|t[ií]tulo/i.test(m.stipulation || "");
        row.className = `ple-detail-match${isTitle ? " title-bout" : ""}`;

        const order = document.createElement("span");
        order.className = "ple-match-order";
        order.textContent = `#${index + 1}`;
        row.appendChild(order);

        if (m.participants && m.participants.length) {
          row.appendChild(createAvatarStack(m.participants.slice(0, 4), "sm"));
        }

        const body = document.createElement("div");
        body.className = "ple-detail-match-body";
        const stip = document.createElement("div");
        stip.className = "ple-match-stip";
        stip.textContent = m.stipulation || "Combate";
        body.appendChild(stip);

        const matchTitle = document.createElement("div");
        matchTitle.className = "ple-match-title";
        matchTitle.textContent = m.match || "";
        body.appendChild(matchTitle);

        if (m.participants && m.participants.length) {
          const links = document.createElement("div");
          links.className = "ple-match-participants";
          appendWrestlerLinks(links, m.participants, "");
          body.appendChild(links);
        }

        const res = document.createElement("div");
        res.className = "ple-match-res";
        res.textContent = m.result || (ple.status === "upcoming" ? "Luta anunciada" : "Resultado não informado");
        body.appendChild(res);

        row.appendChild(body);
        matchesList.appendChild(row);
      });
    }
    container.appendChild(matchesList);

    const pleKey = ple.name.toLowerCase().replace(/\s+\d{4}$/, "");
    const related = (store.news?.items || []).filter((item) => item.title && item.title.toLowerCase().includes(pleKey)).slice(0, 4);
    if (related.length) {
      const newsHeading = document.createElement("h3");
      newsHeading.className = "subblock-title";
      newsHeading.style.marginTop = "24px";
      newsHeading.textContent = "Notícias associadas";
      container.appendChild(newsHeading);

      const newsGrid = document.createElement("div");
      newsGrid.className = "news-list";
      related.forEach((item) => {
        const a = document.createElement("a");
        a.className = "news-item";
        a.href = safeExternalUrl(item.url);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        const h4 = document.createElement("h4");
        h4.className = "news-item-title";
        h4.textContent = item.title;
        const metaEl = document.createElement("span");
        metaEl.className = "news-item-meta";
        metaEl.textContent = `${item.source || "Fonte"} • Ler original ↗`;
        a.appendChild(h4);
        a.appendChild(metaEl);
        newsGrid.appendChild(a);
      });
      container.appendChild(newsGrid);
    }
  }

  function createCompletedMatchCard(match) {
    const card = document.createElement("article");
    card.className = "match-card completed";

    const top = document.createElement("div");
    top.className = "match-top";
    top.appendChild(getBrandBadge(match.show));
    const statusBadge = document.createElement("span");
    statusBadge.className = "badge badge-past";
    statusBadge.textContent = "Realizada";
    top.appendChild(statusBadge);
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
    appendWrestlerLinks(winNames, match.winners, match.winnerLabel);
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
    appendWrestlerLinks(loseNames, match.losers, match.loserLabel);
    loseSide.appendChild(loseNames);

    card.appendChild(winSide);
    card.appendChild(loseSide);

    if (match.summary) {
      const summary = document.createElement("p");
      summary.className = "match-note";
      summary.textContent = match.summary;
      card.appendChild(summary);
    }

    return card;
  }

  /* Upcoming & Weekly Matches */
  function renderMatches() {
    const upList = document.getElementById("upcoming-matches-list");
    const wkList = document.getElementById("weekly-matches-list");
    const histList = document.getElementById("history-matches-list");
    if (!upList || !wkList) return;
    upList.innerHTML = "";
    wkList.innerHTML = "";
    if (histList) histList.innerHTML = "";

    const upFiltered = data.upcomingMatches.filter((m) => state.matchShow === "all" || m.show === state.matchShow);
    const wkFiltered = data.weeklyMatches.filter((m) => state.matchShow === "all" || m.show === state.matchShow);

    if (upFiltered.length === 0) {
      upList.innerHTML = `<div class="empty-state compact">Nenhuma luta futura anunciada no momento.</div>`;
    } else {
      upFiltered.forEach((match) => {
        const card = document.createElement("article");
        card.className = "match-card upcoming";

        const top = document.createElement("div");
        top.className = "match-top";
        top.appendChild(getBrandBadge(match.show));
        const statusBadge = document.createElement("span");
        statusBadge.className = "badge badge-future";
        statusBadge.textContent = "Anunciada";
        top.appendChild(statusBadge);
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
        appendWrestlerLinks(nameA, match.sideA, match.labelA);
        sideA.appendChild(nameA);

        const vs = document.createElement("div");
        vs.className = "vs-row";
        vs.textContent = "VS";

        const sideB = document.createElement("div");
        sideB.className = "match-side";
        sideB.appendChild(createAvatarStack(match.sideB, "sm"));
        const nameB = document.createElement("div");
        nameB.className = "match-side-names";
        appendWrestlerLinks(nameB, match.sideB, match.labelB);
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
      wkList.innerHTML = `<div class="empty-state compact">Nenhum resultado semanal para esse filtro.</div>`;
    } else {
      const grouped = new Map();
      wkFiltered.forEach((match) => {
        const key = `${match.show}__${match.date}`;
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key).push(match);
      });

      grouped.forEach((matches) => {
        const first = matches[0];
        const groupWrap = document.createElement("section");
        groupWrap.className = `show-episode-group theme-${first.show}`;

        const header = document.createElement("div");
        header.className = "show-episode-head";
        const coverSrc = (data.showImages && data.showImages[first.show])
          || createEventBannerSvg(first.showName || first.show, first.date, first.show);
        const cover = document.createElement("img");
        cover.className = "show-episode-cover";
        cover.src = coverSrc;
        cover.alt = first.showName || first.show;
        cover.loading = "lazy";
        header.appendChild(cover);

        const meta = document.createElement("div");
        meta.className = "show-episode-meta";
        const topRow = document.createElement("div");
        topRow.className = "show-episode-top";
        topRow.appendChild(getBrandBadge(first.show));
        const dateSpan = document.createElement("span");
        dateSpan.className = "match-date";
        dateSpan.textContent = first.date;
        topRow.appendChild(dateSpan);
        meta.appendChild(topRow);

        const titleEl = document.createElement("h4");
        titleEl.textContent = first.showName || (first.show === "raw" ? "Monday Night Raw" : "Friday Night SmackDown");
        meta.appendChild(titleEl);

        const countEl = document.createElement("span");
        countEl.className = "show-episode-count";
        countEl.textContent = `${matches.length} luta${matches.length === 1 ? "" : "s"} registrada${matches.length === 1 ? "" : "s"}`;
        meta.appendChild(countEl);
        header.appendChild(meta);
        groupWrap.appendChild(header);

        const grid = document.createElement("div");
        grid.className = "matches-list";
        matches.forEach((match) => grid.appendChild(createCompletedMatchCard(match)));
        groupWrap.appendChild(grid);

        wkList.appendChild(groupWrap);
      });
    }

    if (histList) {
      const histFiltered = data.matchHistory.filter((m) => state.matchShow === "all" || m.show === state.matchShow);
      if (histFiltered.length === 0) {
        histList.innerHTML = `<div class="empty-state">Nenhuma luta arquivada para esse filtro ainda.</div>`;
      } else {
        histFiltered.forEach((match) => histList.appendChild(createCompletedMatchCard(match)));
      }
    }
  }
  Object.assign(app, { renderChampions, renderMatches, renderPleDetail, renderPles, renderStats });
})(window.WWEApp);
