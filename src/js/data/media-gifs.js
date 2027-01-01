((app) => {
  /* ============================================================
     GIFs reais de golpes e situações do guia.
     - Cole URLs diretas de arquivos .gif (https://.../algo.gif).
     - moves: usado por animType quando não há override por nome.
     - movesByName: override opcional por nome exato do golpe.
     - guide: usado pelo id do tipo de combate (matchTypes[].id).
     - URL vazia, inválida ou quebrada cai no SVG de fallback.
     ============================================================ */

  app.MEDIA_GIFS = {
    moves: {
      spear: "",
      choke: "",
      punch: "",
      splash: "",
      driver: "",
      cutter: "",
      strike: "",
      ddt: "",
      senton: "",
      stomp: "",
      slam: "",
      kick: "",
      aerial: "",
      suplex: "",
      powerbomb: "",
      moonsault: "",
      submission: ""
    },
    movesByName: {
      // Exemplo: "Spear": "https://.../spear.gif",
    },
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
})(window.WWEApp);
