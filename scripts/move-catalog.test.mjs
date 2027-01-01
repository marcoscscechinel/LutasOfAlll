import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (relativePath) => fs.readFile(path.join(root, relativePath), "utf8");

const STORAGE_KEYS = ["window", "document", "URL", "URLSearchParams", "console", "setTimeout", "clearTimeout"];

function baseSandbox(overrides = {}) {
  const windowObj = {
    location: { search: "", href: "http://localhost/index.html" },
    history: { replaceState() {} }
  };
  const sandbox = {
    window: windowObj,
    document: {
      body: { dataset: { page: "all" } },
      createElement: () => ({}),
      querySelector: () => null,
      getElementById: () => null,
      addEventListener() {}
    },
    URL,
    URLSearchParams,
    console,
    setTimeout,
    clearTimeout,
    ...overrides
  };
  windowObj.window = windowObj;
  return { windowObj, sandbox };
}

async function runFiles(sandbox, files) {
  for (const file of files) {
    vm.runInNewContext(await read(file), sandbox, { filename: file });
  }
  return sandbox.window.WWEApp;
}

async function loadCatalogApp() {
  const { sandbox } = baseSandbox();
  return runFiles(sandbox, [
    "src/js/core/app-core.js",
    "src/js/data/moves-data.js",
    "src/js/data/media-gifs.js"
  ]);
}

test("catálogo local tem os 17 golpes com categoria, mecânica, estado e referência", async () => {
  const app = await loadCatalogApp();
  const catalog = app.MOVE_CATALOG;

  assert.ok(catalog, "media-gifs.js deve expor MOVE_CATALOG");
  assert.ok(Array.isArray(catalog.order), "catálogo precisa de order");
  assert.equal(catalog.order.length, 17, "catálogo deve cobrir os 17 animTypes");
  // Comparação realm-safe: arrays criados dentro do vm têm outro prototype.
  assert.equal(
    JSON.stringify(catalog.order),
    JSON.stringify([...app.MOVE_ANIM_TYPES]),
    "ordem do catálogo deve bater com MOVE_ANIM_TYPES"
  );

  for (const id of catalog.order) {
    const entry = catalog.entries[id];
    assert.ok(entry, `entrada ausente para ${id}`);
    assert.ok(entry.name && entry.name.trim(), `${id}: nome obrigatório`);
    assert.ok(entry.category && entry.category.trim(), `${id}: categoria obrigatória`);
    assert.ok(entry.mechanics && entry.mechanics.length > 20, `${id}: mecânica descritiva obrigatória`);
    assert.ok(["gif", "preview"].includes(entry.animationState), `${id}: estado inválido`);
    assert.match(entry.wiki, /^https:\/\/[a-z.]*wikipedia\.org\/wiki\//i, `${id}: wiki deve ser da Wikipédia`);

    const info = app.getMoveMediaInfo(id, entry.name);
    assert.ok(info && info.src, `${id}: getMoveMediaInfo precisa retornar mídia`);

    if (entry.animationState === "gif") {
      assert.ok(entry.gif, `${id}: estado gif precisa de metadados`);
      assert.match(entry.gif.src, /^src\/img\/gifs\/[\w.-]+\.gif$/i, `${id}: src local inválido`);
      assert.ok(entry.gif.author, `${id}: autor do GIF obrigatório`);
      assert.ok(entry.gif.license, `${id}: licença do GIF obrigatória`);
      assert.match(entry.gif.source, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, `${id}: fonte Commons obrigatória`);
      assert.equal(info.hasGif, true);
      assert.equal(info.kind, "gif");

      const abs = path.join(root, entry.gif.src);
      const stat = await fs.stat(abs);
      assert.ok(stat.isFile() && stat.size > 1000, `${id}: arquivo GIF local ausente ou vazio`);
    } else {
      assert.equal(entry.gif, null, `${id}: preview não deve ter GIF`);
      assert.equal(info.hasGif, false);
      assert.equal(info.kind, "preview");
      assert.match(info.src, /^data:image\/svg\+xml/, `${id}: preview deve ser SVG data URI`);
      assert.match(info.src, /animate/i, `${id}: preview SVG deve ser animado (SMIL)`);
    }
  }
});

test("getMoveMediaInfo respeita override por nome e faz fallback seguro", async () => {
  const app = await loadCatalogApp();

  const byName = app.MEDIA_GIFS.movesByName;
  byName.Spear = "https://cdn.example.test/custom-spear.gif";
  try {
    const info = app.getMoveMediaInfo("spear", "Spear");
    assert.equal(info.src, "https://cdn.example.test/custom-spear.gif");
  } finally {
    delete byName.Spear;
  }

  const evil = app.getMoveMediaInfo("spear", "");
  assert.ok(!/javascript:/i.test(evil.src), "src não pode conter javascript:");

  // Tipos sem GIF confirmado usam o preview SVG animado.
  for (const previewType of ["choke", "punch", "stomp", "submission"]) {
    const preview = app.getMoveMediaInfo(previewType, "");
    assert.match(preview.src, /^data:image\/svg\+xml/, `${previewType} deve usar preview SVG`);
  }

  // AnimType desconhecido cai no tipo padrão (slam) e nunca fica sem mídia.
  const unknown = app.getMoveMediaInfo("tipo-inexistente", "");
  assert.ok(unknown.src, "animType desconhecido deve cair no fallback");
  assert.ok(!/javascript:/i.test(unknown.src), "fallback não pode ser javascript:");
});

test("hub inicial tem a seção #hub-moves no template e no index gerado", async () => {
  const template = await read("_site-templates/pages/index.html");
  const generated = await read("index.html");

  for (const html of [template, generated]) {
    assert.ok(html.includes('id="hub-moves"'), "falta section#hub-moves");
    assert.ok(html.includes('id="hub-moves-grid"'), "falta #hub-moves-grid");
    assert.ok(html.includes("Catálogo de golpes"), "falta título do catálogo");
    assert.ok(html.includes("Wikimedia Commons"), "falta nota de atribuição");
  }

  // A cópia antiga de 3D no atalho do guia foi corrigida.
  assert.equal(template.includes("tipos de combate em 3D"), false);
  assert.equal(generated.includes("tipos de combate em 3D"), false);
});

test("renderMoveCatalog monta 17 cards com mídia, crédito e links", async () => {
  const grid = { innerHTML: "", dataset: {} };
  const { sandbox } = baseSandbox({
    document: {
      body: { dataset: { page: "all" } },
      createElement: () => ({}),
      querySelector: () => null,
      getElementById: (id) => (id === "hub-moves-grid" ? grid : null),
      addEventListener() {}
    }
  });

  const app = await runFiles(sandbox, [
    "src/js/core/app-core.js",
    "src/js/pages/wrestlers-filters.js",
    "src/js/data/media-gifs.js",
    "src/js/pages/app-wrestlers.js"
  ]);

  assert.equal(typeof app.renderMoveCatalog, "function", "renderMoveCatalog não exportado");
  app.renderMoveCatalog();

  const html = grid.innerHTML;
  assert.equal(grid.dataset.catalogCount, "17");
  assert.equal((html.match(/class="hub-move-card"/g) || []).length, 17, "deve renderizar 17 cards");
  assert.ok(!html.includes("undefined"), "HTML não pode conter undefined");
  assert.ok(!html.includes("NaN"), "HTML não pode conter NaN");

  for (const name of ["Spear", "DDT", "Suplex", "Powerbomb", "Submission", "Choke", "Stomp", "Punch"]) {
    assert.ok(html.includes(`>${name}<`), `card com nome ${name} ausente`);
  }

  assert.ok(html.includes('data-move-state="gif"'));
  assert.ok(html.includes('data-move-state="preview"'));
  assert.ok(html.includes("src/img/gifs/spear.gif"), "card de GIF deve usar arquivo local");
  assert.ok(html.includes("data:image/svg+xml"), "cards preview devem usar SVG animado");
  assert.ok(html.includes("commons.wikimedia.org/wiki/File:"), "cards GIF devem atribuir fonte");
  assert.ok(html.includes("en.wikipedia.org/wiki/"), "cards devem linkar referência");
  assert.ok(html.includes('target="_blank" rel="noopener noreferrer"'), "links externos precisam de noopener");

  // O renderer é seguro quando o container não existe (outras páginas).
  const emptySandbox = baseSandbox().sandbox;
  const app2 = await runFiles(emptySandbox, [
    "src/js/core/app-core.js",
    "src/js/pages/wrestlers-filters.js",
    "src/js/data/media-gifs.js",
    "src/js/pages/app-wrestlers.js"
  ]);
  assert.doesNotThrow(() => app2.renderMoveCatalog());
});

test("cards de lutador usam o catálogo e exibem legenda de atribuição/preview", async () => {
  const wrestlers = await read("src/js/pages/app-wrestlers.js");
  const appJs = await read("src/js/core/app.js");
  const css = await read("src/css/pages/editorial.css");

  assert.ok(wrestlers.includes("app.getMoveMediaInfo(anim, name)"), "moveGifInfo deve delegar ao catálogo");
  assert.ok(wrestlers.includes("move-media-caption"), "card precisa de legenda de mídia");
  assert.ok(wrestlers.includes("moveCreditHtml"), "legenda de crédito deve ser reutilizável");
  assert.ok(wrestlers.includes("GIF real do golpe"), "texto de alt de GIF preservado");
  assert.ok(wrestlers.includes("Preview animado do golpe"), "alt de preview adicionado");
  assert.ok(appJs.includes("app.renderMoveCatalog()"), "app.js deve chamar o renderer do hub");

  for (const selector of [
    ".hub-moves-grid",
    ".hub-move-card",
    ".hub-move-visual",
    ".hub-move-state",
    ".hub-move-category",
    ".hub-move-mechanics",
    ".move-media-caption"
  ]) {
    assert.ok(css.includes(selector), `editorial.css falta ${selector}`);
  }
});
