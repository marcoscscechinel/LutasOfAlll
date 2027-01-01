((app) => {
  /* ============================================================
     Catálogo local de golpes + mídia livre verificada.
     - Fonte das licenças: Wikimedia Commons (categoria
       "Stick figure animations of professional wrestling moves")
       e artigos da Wikipédia em inglês. Licenças conferidas em
       2027-01-01, arquivo por arquivo, antes do download.
     - animationState: "gif" (GIF livre local, com crédito) ou
       "preview" (sem mídia livre confirmada; preview SVG local).
     - media: URLs locais/override em MEDIA_GIFS; guia segue vazio
       e usa o cartão de fallback até receber URLs confiáveis.
     ============================================================ */

  const VERIFIED_AT = "2027-01-01";
  const COMMONS_CATEGORY =
    "https://commons.wikimedia.org/wiki/Category:Stick_figure_animations_of_professional_wrestling_moves";

  const gif = (file, title, author, license) => ({
    src: `src/img/gifs/${file}`,
    file: `File:${title}`,
    author,
    license,
    source: `https://commons.wikimedia.org/wiki/File:${title.replace(/ /g, "_")}`
  });

  const ENTRY = (name, category, mechanics, animationState, media, wiki) => ({
    name,
    category,
    mechanics,
    animationState,
    gif: media || null,
    wiki
  });

  const entries = {
    spear: ENTRY(
      "Spear",
      "Impacto",
      "Investida em alta velocidade com o ombro no abdômen do oponente, geralmente precedida por um grito de guerra ou corrida contra as cordas.",
      "gif",
      gif("spear.gif", "Spear.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Spear_(professional_wrestling)"
    ),
    cutter: ENTRY(
      "Cutter",
      "Queda",
      "Prende a cabeça do oponente em queda livre e cai sentado ou de costas, puxando o rosto dele contra o ombro ou a lona.",
      "gif",
      gif("cutter.gif", "Cutter.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Cutter_(professional_wrestling)"
    ),
    stomp: ENTRY(
      "Stomp",
      "Impacto",
      "Pisada ou joelhada aplicada de cima para baixo sobre o adversário caído, comum em golpes aéreos como o Coup de Grâce.",
      "preview",
      null,
      "https://en.wikipedia.org/wiki/Professional_wrestling_strikes"
    ),
    kick: ENTRY(
      "Kick",
      "Strike",
      "Golpe com a perna ou o pé, em pé, em corrida ou voando, como chutes giratórios, big boots e dropkicks.",
      "gif",
      gif("dropkick.gif", "Dropkick.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Dropkick"
    ),
    punch: ENTRY(
      "Punch",
      "Strike",
      "Golpe com o punho ou o antebraço, normalmente em corrida ou salto, para atingir o queixo ou o rosto do oponente.",
      "preview",
      null,
      "https://en.wikipedia.org/wiki/Professional_wrestling_strikes"
    ),
    strike: ENTRY(
      "Strike",
      "Strike",
      "Golpe de impacto com braço, perna ou corpo, como stunner, lariat, cabeçada ou joelhada.",
      "gif",
      gif("stunner.gif", "Stunner.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Professional_wrestling_strikes"
    ),
    aerial: ENTRY(
      "Aerial",
      "Aéreo",
      "Movimento acrobático iniciado nas cordas, no apron ou em um salto, como hurricanrana, crossbody e ataques voadores.",
      "gif",
      gif("hurracarana.gif", "Hurracarana.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Professional_wrestling_aerial_techniques"
    ),
    moonsault: ENTRY(
      "Moonsault",
      "Aéreo",
      "Salto mortal para trás a partir das cordas ou do topo do ringue, caindo de frente sobre o oponente caído.",
      "gif",
      gif("moonsault.gif", "Moonsault.gif", "Carlix3625", "CC BY-SA 3.0 / GFDL"),
      "https://en.wikipedia.org/wiki/Moonsault"
    ),
    splash: ENTRY(
      "Splash",
      "Aéreo",
      "Salto em que o lutador cai com o corpo inteiro sobre o adversário caído para tentar a cobertura.",
      "gif",
      gif("splash.gif", "Splash.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Professional_wrestling_aerial_techniques"
    ),
    senton: ENTRY(
      "Senton",
      "Aéreo",
      "Salto em que o lutador cai de costas ou de nádegas sobre o oponente caído, sem girar completamente como no moonsault.",
      "gif",
      gif("senton.gif", "Senton.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Professional_wrestling_aerial_techniques"
    ),
    slam: ENTRY(
      "Slam",
      "Queda",
      "Ergue o oponente e o derruba de costas ou de lado contra a lona com impacto, como powerslam, body slam e chokeslam.",
      "gif",
      gif("powerslam.gif", "Powerslam (animated stick figures).gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Professional_wrestling_throws"
    ),
    powerbomb: ENTRY(
      "Powerbomb",
      "Queda",
      "Ergue o oponente pelos quadris, deixa a cabeça dele entre as pernas e o arremessa de costas contra a lona.",
      "gif",
      gif("powerbomb.gif", "Powerbomb.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Powerbomb"
    ),
    driver: ENTRY(
      "Driver",
      "Queda",
      "Levanta o adversário e o projeta de cabeça ou de costas contra a lona, como piledriver, Canadian Destroyer e Death Valley Driver.",
      "gif",
      gif("piledriver.gif", "Piledriver.gif", "Troma (Wikipédia em francês)", "Domínio público"),
      "https://en.wikipedia.org/wiki/Piledriver_(professional_wrestling)"
    ),
    ddt: ENTRY(
      "DDT",
      "Queda",
      "Prende a cabeça do oponente sob o braço e cai de costas, batendo o rosto dele contra a lona.",
      "gif",
      gif("ddt.gif", "DDT.gif", "Troma (Wikipédia em francês)", "Domínio público"),
      "https://en.wikipedia.org/wiki/DDT_(professional_wrestling)"
    ),
    suplex: ENTRY(
      "Suplex",
      "Queda",
      "Ergue o oponente e o projeta para trás com uma ponte ou giro, mantendo o controle da cabeça ou do tronco.",
      "gif",
      gif("suplex.gif", "Suplex.gif", "Carlix3625", "GFDL / CC BY-SA (todas as versões)"),
      "https://en.wikipedia.org/wiki/Suplex"
    ),
    submission: ENTRY(
      "Submission",
      "Finalização",
      "Trava articular ou estrangulamento que força o oponente a desistir ou bater na lona, como ankle lock, sharpshooter e triângulo.",
      "preview",
      null,
      "https://en.wikipedia.org/wiki/Professional_wrestling_holds"
    ),
    choke: ENTRY(
      "Choke",
      "Finalização",
      "Estrangulamento ou trava no pescoço com o oponente de pé ou sentado, forçando a desistência ou a perda de ar.",
      "preview",
      null,
      "https://en.wikipedia.org/wiki/Professional_wrestling_holds"
    )
  };

  const order = Object.keys(entries);

  const mediaMoves = {};
  order.forEach((id) => {
    mediaMoves[id] = entries[id].gif ? entries[id].gif.src : "";
  });

  app.MOVE_CATALOG = {
    verifiedAt: VERIFIED_AT,
    categorySource: COMMONS_CATEGORY,
    order,
    entries
  };

  app.MEDIA_GIFS = {
    moves: mediaMoves,
    movesByName: {},
    guide: {
      "singles": "",
      "tag-team": "",
      "triple-threat": "",
      "fatal-4-way": "",
      "six-man-tag": "",
      "mixed-tag": "",
      "two-out-of-three-falls": "",
      "submission": "",
      "last-man-standing": "",
      "falls-count-anywhere": "",
      "iron-man": "",
      "battle-royal": "",
      "royal-rumble": "",
      "ladder": "",
      "money-in-the-bank": "",
      "tlc": "",
      "tables": "",
      "steel-cage": "",
      "hell-in-a-cell": "",
      "elimination-chamber": "",
      "street-fight": ""
    }
  };

  /* Resolve a mídia de um card de golpe: override válido > GIF livre local > preview SVG. */
  app.getMoveMediaInfo = function (animType, moveName = "") {
    const id = Object.prototype.hasOwnProperty.call(entries, animType) ? animType : "slam";
    const entry = entries[id];
    const gifs = app.MEDIA_GIFS || {};
    const byName = moveName && gifs.movesByName
      && Object.prototype.hasOwnProperty.call(gifs.movesByName, moveName)
      ? gifs.movesByName[moveName]
      : "";
    const configured = byName || (gifs.moves && gifs.moves[id]) || "";
    const safeUrl = (raw) => {
      if (typeof app.safeAssetUrl === "function") return app.safeAssetUrl(raw, "");
      const value = String(raw || "").trim();
      return /^(https?:\/\/|[A-Za-z0-9._-]+\/)/i.test(value) ? value : "";
    };
    let src = safeUrl(configured);
    if (!src && entry.gif) src = safeUrl(entry.gif.src);
    const fallback = typeof app.createMovePreviewSvg === "function"
      ? app.createMovePreviewSvg(id, entry.name)
      : "";
    const hasGif = Boolean(src);
    const credit = hasGif && entry.gif && src === safeUrl(entry.gif.src) ? entry.gif : null;
    return {
      animType: id,
      entry,
      src: hasGif ? src : fallback,
      fallback,
      hasGif,
      kind: hasGif ? "gif" : "preview",
      credit
    };
  };
})(window.WWEApp);
