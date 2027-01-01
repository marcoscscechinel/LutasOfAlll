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

test("shell e páginas geradas carregam move-stage-3d.js depois de moves-data.js e antes de app-wrestlers.js", async () => {
  const sources = ["_site-templates/shell.html", "index.html", "noticias.html", "lutador.html", "lutadores.html"];

  for (const file of sources) {
    const html = await read(file);
    const movesData = html.indexOf('src="src/js/data/moves-data.js"');
    const stage = html.indexOf('src="src/js/3d/move-stage-3d.js"');
    const profile = html.indexOf('src="src/js/pages/wrestlers-profile.js"');
    const appWrestlers = html.indexOf('src="src/js/pages/app-wrestlers.js"');

    assert.ok(movesData >= 0, `${file}: falta moves-data.js`);
    assert.ok(stage >= 0, `${file}: falta move-stage-3d.js`);
    assert.ok(profile >= 0, `${file}: falta wrestlers-profile.js`);
    assert.ok(appWrestlers >= 0, `${file}: falta app-wrestlers.js`);
    assert.ok(movesData < stage && stage < profile && profile < appWrestlers, `${file}: ordem de scripts de golpes inválida`);
  }
});

test("editorial.css substitui a animação 2D antiga pelos estilos do player 3D", async () => {
  const css = await read("src/css/pages/editorial.css");

  for (const obsolete of [".move-stage", ".move-figure", ".move-ring-mat", ".move-attacker", ".move-defender", ".move-impact"]) {
    assert.equal(css.includes(obsolete), false, `CSS antigo ainda presente: ${obsolete}`);
  }

  for (const selector of [
    ".move-player",
    ".move-viewport",
    ".move-canvas",
    ".move-hud",
    ".move-phase",
    ".move-time",
    ".move-3d-tag",
    ".move-progress",
    ".move-scrub",
    ".move-controls",
    ".move-btn",
    ".move-speed",
    ".move-hint",
    ".moves-intro",
    ".moves-group"
  ]) {
    assert.ok(css.includes(selector), `falta o estilo ${selector}`);
  }

  assert.match(css, /\.move-viewport\s*\{[^}]*aspect-ratio:\s*16\s*\/\s*9/s, "viewport 3D deve manter proporção 16:9");
  assert.match(css, /\.move-canvas\s*\{[^}]*touch-action:\s*none/s, "canvas deve bloquear gestos padrão no toque");
});

test("app-wrestlers usa o player 3D e não mantém handlers delegados do palco 2D", async () => {
  const js = await read("src/js/pages/app-wrestlers.js");

  assert.ok(js.includes("mountMoves(container)"), "renderizações devem chamar mountMoves(container)");
  assert.ok((js.match(/mountMoves\(container\)/g) || []).length >= 2, "detalhe e perfil devem montar os players");
  assert.equal(js.includes(".move-stage"), false, "handlers antigos de .move-stage devem ter sido removidos");
  assert.ok(js.includes("data-move-player"), "markup do player 3D deve existir");
  assert.ok(js.includes("data-move-step"), "controle de voltar deve existir no markup");
  assert.ok(js.includes("move-scrub"), "barra do tempo deve existir no markup");
  assert.ok(js.includes("move-3d-tag"), "selo 3D deve existir no markup");
});

test("guia.html e o shell carregam os scripts do guia depois de move-stage-3d.js e antes de app.js", async () => {
  const sources = ["_site-templates/shell.html", "guia.html", "index.html", "noticias.html", "lutador.html"];

  for (const file of sources) {
    const html = await read(file);
    const stage = html.indexOf('src="src/js/3d/move-stage-3d.js"');
    const guideData = html.indexOf('src="src/js/data/guide-data.js"');
    const guideScenes = html.indexOf('src="src/js/3d/guide-scenes-3d.js"');
    const appGuide = html.indexOf('src="src/js/pages/app-guide.js"');
    const appJs = html.indexOf('src="src/js/core/app.js"');
    const appWrestlers = html.indexOf('src="src/js/pages/app-wrestlers.js"');

    assert.ok(stage >= 0, `${file}: falta move-stage-3d.js`);
    assert.ok(guideData >= 0, `${file}: falta guide-data.js`);
    assert.ok(guideScenes >= 0, `${file}: falta guide-scenes-3d.js`);
    assert.ok(appGuide >= 0, `${file}: falta app-guide.js`);
    assert.ok(appJs >= 0, `${file}: falta app.js`);
    assert.ok(appWrestlers >= 0, `${file}: falta app-wrestlers.js`);
    assert.ok(stage < guideData && guideData < guideScenes && guideScenes < appGuide && appGuide < appJs,
      `${file}: ordem dos scripts do guia inválida`);
    assert.ok(guideData < appWrestlers && guideScenes < appWrestlers && appGuide < appWrestlers,
      `${file}: guia deve carregar antes dos módulos de lutadores`);
  }
});

test("página do guia tem palco 3D, catálogo, glossário e navegação em todas as páginas", async () => {
  const guide = await read("guia.html");
  assert.match(guide, /<section[^>]+data-section="guia"/, "guia.html deve ter a seção data-section=guia");
  for (const marker of [
    "data-guide-stage",
    "data-guide-title",
    "data-guide-phase",
    "data-guide-time",
    "data-guide-scrub",
    "data-guide-play",
    "data-guide-speed",
    "data-guide-reset",
    'data-guide-step="prev"',
    'data-guide-step="next"',
    "data-guide-phases",
    'id="guide-detail"',
    'id="guide-matches"',
    'id="guide-cat-tabs"',
    'id="guide-glossary-search"',
    'id="guide-glossary-tabs"',
    'id="guide-glossary-list"',
    'src/css/main.css'
  ]) {
    assert.ok(guide.includes(marker), `guia.html: falta ${marker}`);
  }
  assert.match(guide, /<canvas[^>]+class="guide-canvas"[^>]+tabindex="0"/, "canvas do guia deve ser focável");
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

test("app.js integra o guia e guide.css define o palco 16:9 e os componentes", async () => {
  const js = await read("src/js/core/app.js");
  assert.ok(js.includes('guia: "Guia"'), "breadcrumb do guia deve estar mapeado");
  assert.ok(js.includes("initGuide"), "app.js deve inicializar o guia");

  const mainCss = await read("src/css/main.css");
  assert.ok(mainCss.includes('@import url("./pages/guide.css")'), "main.css deve importar guide.css");

  const css = await read("src/css/pages/guide.css");
  for (const selector of [
    ".guide-layout",
    ".guide-stage",
    ".guide-viewport",
    ".guide-canvas",
    ".guide-hud",
    ".guide-phase",
    ".guide-time",
    ".guide-progress",
    ".guide-scrub",
    ".guide-controls",
    ".guide-btn",
    ".guide-speed",
    ".guide-phases",
    ".guide-phase-chip",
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
  assert.match(css, /\.guide-viewport\s*\{[^}]*aspect-ratio:\s*16\s*\/\s*9/s, "palco do guia deve manter 16:9");
  assert.match(css, /\.guide-canvas\s*\{[^}]*touch-action:\s*none/s, "canvas do guia deve bloquear gestos padrão");
  assert.match(css, /\.guide-layout\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1\.62fr\)\s+minmax\(300px,\s*1fr\)/s);
  assert.ok(css.includes(".section-banner.theme-guide"), "tema visual do banner do guia");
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
});
