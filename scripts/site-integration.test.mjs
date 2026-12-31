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
    const newsPt = html.indexOf('src="src/js/news-pt.js"');
    const appNews = html.indexOf('src="src/js/app-news.js"');
    const appCore = html.indexOf('src="src/js/app-core.js"');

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
    const movesData = html.indexOf('src="src/js/moves-data.js"');
    const stage = html.indexOf('src="src/js/move-stage-3d.js"');
    const profile = html.indexOf('src="src/js/wrestlers-profile.js"');
    const appWrestlers = html.indexOf('src="src/js/app-wrestlers.js"');

    assert.ok(movesData >= 0, `${file}: falta moves-data.js`);
    assert.ok(stage >= 0, `${file}: falta move-stage-3d.js`);
    assert.ok(profile >= 0, `${file}: falta wrestlers-profile.js`);
    assert.ok(appWrestlers >= 0, `${file}: falta app-wrestlers.js`);
    assert.ok(movesData < stage && stage < profile && profile < appWrestlers, `${file}: ordem de scripts de golpes inválida`);
  }
});

test("editorial.css substitui a animação 2D antiga pelos estilos do player 3D", async () => {
  const css = await read("src/css/editorial.css");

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
  const js = await read("src/js/app-wrestlers.js");

  assert.ok(js.includes("mountMoves(container)"), "renderizações devem chamar mountMoves(container)");
  assert.ok((js.match(/mountMoves\(container\)/g) || []).length >= 2, "detalhe e perfil devem montar os players");
  assert.equal(js.includes(".move-stage"), false, "handlers antigos de .move-stage devem ter sido removidos");
  assert.ok(js.includes("data-move-player"), "markup do player 3D deve existir");
  assert.ok(js.includes("data-move-step"), "controle de voltar deve existir no markup");
  assert.ok(js.includes("move-scrub"), "barra do tempo deve existir no markup");
  assert.ok(js.includes("move-3d-tag"), "selo 3D deve existir no markup");
});
