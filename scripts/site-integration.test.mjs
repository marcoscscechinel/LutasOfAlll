import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

async function read(relativePath) {
  return fs.readFile(path.join(root, relativePath), "utf8");
}

test("shell e páginas geradas carregam news-pt.js antes de app-news.js", async () => {
  const sources = ["_site-templates/shell.html", "index.html", "noticias.html", "lutador.html", "lutadores.html"];

  for (const file of sources) {
    const html = await read(file);
    const newsPt = html.indexOf('src="src/js/data/news-pt.js"');
    const appNews = html.indexOf('src="src/js/pages/app-news.js"');
    const appCore = html.indexOf('src="src/js/core/app-core.js"');

    assert.ok(appCore >= 0, `${file}: falta app-core.js`);
    assert.ok(newsPt >= 0, `${file}: falta news-pt.js`);
    assert.ok(appNews >= 0, `${file}: falta app-news.js`);
    assert.ok(appCore < newsPt && newsPt < appNews, `${file}: ordem de scripts de notícias inválida`);
  }
});

test("shell e páginas geradas carregam media-gifs.js depois de moves-data.js e antes de app-wrestlers.js, sem scripts 3D", async () => {
  const sources = [
    "_site-templates/shell.html",
    "index.html", "noticias.html", "campeoes.html", "ples.html", "ple.html", "lutas.html",
    "lutadores.html", "duplas.html", "grupos.html", "rivalidades.html", "guia.html", "lutador.html"
  ];

  for (const file of sources) {
    const html = await read(file);
    const movesData = html.indexOf('src="src/js/data/moves-data.js"');
    const mediaGifs = html.indexOf('src="src/js/data/media-gifs.js"');
    const profile = html.indexOf('src="src/js/pages/wrestlers-profile.js"');
    const appWrestlers = html.indexOf('src="src/js/pages/app-wrestlers.js"');

    assert.ok(movesData >= 0, `${file}: falta moves-data.js`);
    assert.ok(mediaGifs >= 0, `${file}: falta media-gifs.js`);
    assert.ok(profile >= 0, `${file}: falta wrestlers-profile.js`);
    assert.ok(appWrestlers >= 0, `${file}: falta app-wrestlers.js`);
    assert.ok(movesData < mediaGifs && mediaGifs < profile && profile < appWrestlers, `${file}: ordem de scripts de golpes inválida`);

    for (const obsolete of ["src/js/3d/", "move-stage-3d.js", "move-stage-three.js", "rapier-physics.js", "guide-scenes-3d.js", "guide-scenes-three.js"]) {
      assert.equal(html.includes(obsolete), false, `${file}: ainda referencia ${obsolete}`);
    }
  }
});

test("editorial.css define o player de GIF com proporção natural e remove estilos 2D/3D", async () => {
  const css = await read("src/css/pages/editorial.css");

  for (const obsolete of [
    ".move-stage", ".move-figure", ".move-ring-mat", ".move-attacker", ".move-defender", ".move-impact",
    ".move-canvas", ".move-hud", ".move-phase", ".move-time", ".move-3d-tag", ".move-progress",
    ".move-scrub", ".move-controls", ".move-btn", ".move-speed", ".move-hint"
  ]) {
    assert.equal(css.includes(obsolete), false, `CSS obsoleto ainda presente: ${obsolete}`);
  }

  for (const selector of [
    ".move-player",
    ".move-viewport",
    ".move-gif",
    ".moves-intro",
    ".moves-group",
    ".moves-grid",
    ".move-card"
  ]) {
    assert.ok(css.includes(selector), `falta o estilo ${selector}`);
  }

  assert.match(css, /\.move-gif\s*\{[^}]*width:\s*100%[^}]*height:\s*auto[^}]*object-fit:\s*contain/s, "GIF do golpe deve adaptar a altura à proporção natural");
  assert.match(css, /\.move-gif\s*\{[^}]*max-height:/s, "GIF do golpe precisa de altura máxima");
  assert.doesNotMatch(css, /\.move-viewport\s*\{[^}]*aspect-ratio/s, "viewport do golpe não deve mais ser 16:9 fixo");
});

test("guia.html e o shell carregam media-gifs, guide-data e app-guide antes de app.js, sem scripts 3D", async () => {
  const sources = ["_site-templates/shell.html", "guia.html", "index.html", "noticias.html", "lutador.html"];

  for (const file of sources) {
    const html = await read(file);
    const mediaGifs = html.indexOf('src="src/js/data/media-gifs.js"');
    const guideData = html.indexOf('src="src/js/data/guide-data.js"');
    const appGuide = html.indexOf('src="src/js/pages/app-guide.js"');
    const appJs = html.indexOf('src="src/js/core/app.js"');
    const appWrestlers = html.indexOf('src="src/js/pages/app-wrestlers.js"');

    assert.ok(mediaGifs >= 0, `${file}: falta media-gifs.js`);
    assert.ok(guideData >= 0, `${file}: falta guide-data.js`);
    assert.ok(appGuide >= 0, `${file}: falta app-guide.js`);
    assert.ok(appJs >= 0, `${file}: falta app.js`);
    assert.ok(appWrestlers >= 0, `${file}: falta app-wrestlers.js`);
    assert.ok(mediaGifs < guideData && guideData < appGuide && appGuide < appJs,
      `${file}: ordem dos scripts do guia inválida`);
    assert.ok(guideData < appWrestlers && appGuide < appWrestlers,
      `${file}: guia deve carregar antes dos módulos de lutadores`);
    assert.equal(html.includes("three@"), false, `${file}: ainda carrega three.js`);
    assert.equal(html.includes("rapier"), false, `${file}: ainda carrega rapier`);
  }
});

test("página do guia tem palco em GIF, catálogo, glossário e navegação em todas as páginas", async () => {
  const guide = await read("guia.html");
  assert.match(guide, /<section[^>]+data-section="guia"/, "guia.html deve ter a seção data-section=guia");
  for (const marker of [
    "data-guide-stage",
    "data-guide-title",
    "data-guide-aka",
    'data-guide-step="prev"',
    'data-guide-step="next"',
    "data-guide-error",
    'id="guide-detail"',
    'id="guide-matches"',
    'id="guide-match-count"',
    'id="guide-cat-tabs"',
    'id="guide-glossary-search"',
    'id="guide-glossary-tabs"',
    'id="guide-glossary-list"',
    'src/css/main.css'
  ]) {
    assert.ok(guide.includes(marker), `guia.html: falta ${marker}`);
  }
  assert.match(guide, /<img[^>]+class="guide-gif"[^>]+data-guide-gif/, "palco do guia deve usar img.guide-gif");
  for (const obsolete of ["<canvas", "guide-canvas", "data-guide-play", "data-guide-scrub", "data-guide-speed", "data-guide-reset", "data-guide-phase", "data-guide-phases", "guide-3d-tag", "Cena 3D"]) {
    assert.equal(guide.includes(obsolete), false, `guia.html: ainda contém ${obsolete}`);
  }
  assert.match(guide, /<title>Guia da WWE — Painel de Tudo WWE<\/title>/);

  const pages = [
    "index.html", "noticias.html", "campeoes.html", "ples.html", "ple.html", "lutas.html",
    "lutadores.html", "duplas.html", "grupos.html", "rivalidades.html", "guia.html", "lutador.html"
  ];
  for (const file of pages) {
    const html = await read(file);
    assert.ok(html.includes('class="main-tab" data-page="guia" href="guia.html"'), `${file}: link do Guia ausente na navegação`);
  }

  const home = await read("index.html");
  assert.ok(home.includes('class="overview-card theme-guide" href="guia.html"'), "home deve ter atalho para o Guia");
});

test("app-guide usa GIF sem canvas/3D e guide.css define palco com proporção natural", async () => {
  const js = await read("src/js/pages/app-guide.js");
  assert.ok(js.includes("data-guide-gif"), "app-guide deve buscar o palco de GIF");
  assert.ok(js.includes("MEDIA_GIFS"), "app-guide deve ler MEDIA_GIFS");
  assert.ok(js.includes("safeAssetUrl"), "app-guide deve sanitizar URLs de GIF");
  assert.ok(js.includes("initGuide"), "app-guide deve expor initGuide");
  for (const obsolete of ["renderGuideSceneThree", "renderGuideScene(", "requestAnimationFrame", "webglLost", "rapier", "wwe-three-ready", "guide-canvas"]) {
    assert.equal(js.includes(obsolete), false, `app-guide.js ainda contém ${obsolete}`);
  }

  const appJs = await read("src/js/core/app.js");
  assert.ok(appJs.includes('guia: "Guia"'), "breadcrumb do guia deve estar mapeado");
  assert.ok(appJs.includes("initGuide"), "app.js deve inicializar o guia");

  const mainCss = await read("src/css/main.css");
  assert.ok(mainCss.includes('@import url("./pages/guide.css")'), "main.css deve importar guide.css");

  const css = await read("src/css/pages/guide.css");
  for (const selector of [
    ".guide-layout",
    ".guide-stage",
    ".guide-stage-head",
    ".guide-viewport",
    ".guide-gif",
    ".guide-controls",
    ".guide-btn",
    ".guide-detail",
    ".guide-cat-badge",
    ".guide-fact",
    ".guide-term-chip",
    ".guide-matches",
    ".guide-match-card",
    ".guide-glossary-controls",
    ".guide-glossary-list",
    ".guide-term",
    "@media (max-width: 720px)"
  ]) {
    assert.ok(css.includes(selector), `guide.css: falta ${selector}`);
  }
  assert.match(css, /\.guide-gif\s*\{[^}]*width:\s*100%[^}]*height:\s*auto[^}]*object-fit:\s*contain/s, "GIF do guia deve adaptar a altura à proporção natural");
  assert.match(css, /\.guide-gif\s*\{[^}]*max-height:/s, "GIF do guia precisa de altura máxima");
  assert.match(css, /\.guide-layout\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1\.62fr\)\s+minmax\(300px,\s*1fr\)/s);
  assert.ok(css.includes(".section-banner.theme-guide"), "tema visual do banner do guia");
  for (const obsolete of [".guide-canvas", ".guide-hud", ".guide-scrub", ".guide-3d-tag", ".guide-phase-chip", ".guide-cam-hint"]) {
    assert.equal(css.includes(obsolete), false, `guide.css ainda contém ${obsolete}`);
  }
});

test("CSS compartilhado define tokens e protege grids, foco e controles em telas pequenas", async () => {
  const tokens = await read("src/css/base/tokens.css");
  const mainCss = await read("src/css/main.css");
  const responsive = await read("src/css/components/responsive-polish.css");

  for (const token of ["--content-max", "--page-gutter", "--space-4", "--focus-ring", "--display-font"]) {
    assert.ok(tokens.includes(token), `tokens.css: falta ${token}`);
  }
  assert.ok(mainCss.includes('@import url("./components/responsive-polish.css")'), "main.css deve carregar os ajustes compartilhados");
  assert.match(responsive, /\.news-week,[\s\S]*?minmax\(min\(100%,\s*19rem\),\s*1fr\)/);
  assert.match(responsive, /@media \(pointer:\s*coarse\)/, "alvos de toque devem ganhar mais área");
  assert.match(responsive, /textarea,\s*\[tabindex\]\):focus-visible/, "campos e controles focáveis precisam de foco visível");
  for (const obsolete of [".guide-phase-chip", ".guide-scrub", ".move-scrub", ".guide-speed"]) {
    assert.equal(responsive.includes(obsolete), false, `responsive-polish.css ainda contém ${obsolete}`);
  }
});
