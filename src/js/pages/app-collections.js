((app) => {
  const { appendWrestlerLinks, createAvatarStack, data, getBrandBadge, state } = app;

  /* Tag Teams */
  function renderTagTeams() {
    const grid = document.getElementById("tags-grid");
    if (!grid) return;
    grid.innerHTML = "";
    const filtered = data.tagTeams.filter((t) => state.tagBrand === "all" || t.brand === state.tagBrand);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Nenhuma dupla encontrada.</div>`;
      return;
    }

    filtered.forEach((team) => {
      const card = document.createElement("article");
      card.className = "entity-card tag-card";
      card.dataset.brandTheme = team.brand || "interbrand";
      if (team.members && team.members[0] && typeof app.wrestlerAccentColor === "function") {
        card.style.setProperty("--char-accent", app.wrestlerAccentColor(team.members[0]));
      }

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
      appendWrestlerLinks(namesEl, team.members, "");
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
    if (!grid) return;
    grid.innerHTML = "";
    const filtered = data.groups.filter((g) => state.groupBrand === "all" || g.brand === state.groupBrand);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Nenhum grupo encontrado.</div>`;
      return;
    }

    filtered.forEach((group) => {
      const card = document.createElement("article");
      card.className = "entity-card group-card";
      card.dataset.brandTheme = group.brand || "interbrand";
      if (group.leader && typeof app.wrestlerAccentColor === "function") {
        card.style.setProperty("--char-accent", app.wrestlerAccentColor(group.leader));
      }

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
      appendWrestlerLinks(namesEl, group.members, "");
      if (group.extraMembers) {
        namesEl.appendChild(document.createTextNode(`, ${group.extraMembers}`));
      }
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
    if (!grid) return;
    grid.innerHTML = "";

    data.feuds.forEach((feud) => {
      const card = document.createElement("article");
      card.className = "feud-card";
      card.dataset.brandTheme = feud.brand || "interbrand";
      if (feud.sideA && feud.sideA[0] && typeof app.wrestlerAccentColor === "function") {
        card.style.setProperty("--char-accent", app.wrestlerAccentColor(feud.sideA[0]));
      }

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

      const feudSides = document.createElement("div");
      feudSides.className = "entity-members-names";
      appendWrestlerLinks(feudSides, feud.sideA, "");
      feudSides.appendChild(document.createTextNode(" vs. "));
      appendWrestlerLinks(feudSides, feud.sideB, "");
      card.appendChild(feudSides);

      const chapters = document.createElement("div");
      chapters.className = "feud-chapters";
      const addChapter = (label, text, isCurrent = false) => {
        if (!text) return;
        const row = document.createElement("div");
        row.className = isCurrent ? "feud-chapter current" : "feud-chapter";
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        row.appendChild(strong);
        row.appendChild(document.createTextNode(text));
        chapters.appendChild(row);
      };
      addChapter("Como começou", feud.origin || feud.summary);
      addChapter("Momento atual", feud.current, true);
      addChapter("Próximo capítulo", feud.nextChapter);
      card.appendChild(chapters);

      grid.appendChild(card);
    });
  }

  Object.assign(app, { renderFeuds, renderGroups, renderTagTeams });
})(window.WWEApp);
