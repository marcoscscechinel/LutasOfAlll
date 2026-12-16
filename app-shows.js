((app) => {
  const { createAvatarStack, data, daysSince, getBrandBadge, openModal, state } = app;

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
  }

  /* Champions */
  function renderChampions() {
    const tbody = document.getElementById("champions-tbody");
    if (!tbody) return;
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
    if (!grid) return;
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
    if (!upList || !wkList) return;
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
  Object.assign(app, { renderChampions, renderMatches, renderPles, renderStats });
})(window.WWEApp);
