((app) => {
  const { brandShort, data, daysSince, lutGroupsOf } = app;

  const LUT_FACTS = typeof WRESTLER_FACTS !== "undefined" ? WRESTLER_FACTS : {};
  const LUT_PROFILES = typeof WRESTLER_PROFILES !== "undefined" ? WRESTLER_PROFILES : {};
  const PROFILE_DATA_PENDING = "Não consta no cadastro atual; verificar em fonte oficial.";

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
        const alreadyListed = results.some((item) =>
          item.date === ple.date && item.stip === match.stipulation && item.label === match.match
        );
        if (alreadyListed) return;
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

    const wins = results.filter((item) => item.won === true).length;
    const losses = results.filter((item) => item.won === false).length;

    const moves = typeof app.getWrestlerMoves === "function"
      ? app.getWrestlerMoves(wrestler.name, facts.finishers)
      : { finishers: [], signatures: [] };
    if (moves.finishers && moves.finishers.length) {
      facts.finishers = moves.finishers.map((move) => move.name);
    }

    return {
      name: wrestler.name,
      brand: wrestler.brand,
      division: wrestler.division,
      title: wrestler.title || "",
      facts,
      moves,
      chapters,
      rivalries,
      alliances,
      reigns,
      timeline,
      upcoming,
      results,
      record: { wins, losses, total: wins + losses }
    };
  }

  Object.assign(app, { buildProfile, lutCurrentReign, lutFighter });
})(window.WWEApp);
