import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (relativePath) => fs.readFile(path.join(root, relativePath), "utf8");

async function loadData() {
  const windowObj = { WWEApp: {}, location: { search: "" }, history: { replaceState() {} } };
  const context = { window: windowObj, URL, URLSearchParams, console };
  for (const file of ["src/js/data/moves-data.js", "src/js/data/media-gifs.js", "src/js/data/guide-data.js"]) {
    vm.runInNewContext(await read(file), context, { filename: file });
  }
  return windowObj.WWEApp;
}

test("MEDIA_GIFS cobre os 17 tipos de golpe e as 21 cenas do guia", async () => {
  const app = await loadData();
  assert.ok(app.MEDIA_GIFS, "media-gifs.js deve expor MEDIA_GIFS");

  const animTypes = [...app.MOVE_ANIM_TYPES].sort();
  const moveGifKeys = Object.keys(app.MEDIA_GIFS.moves).sort();
  assert.deepEqual(moveGifKeys, animTypes, "cada animType precisa de uma chave em MEDIA_GIFS.moves");

  const guideIds = Array.from(app.guideData.matchTypes, (item) => item.id).sort();
  const guideGifKeys = Object.keys(app.MEDIA_GIFS.guide).sort();
  assert.deepEqual(guideGifKeys, guideIds, "cada tipo de combate precisa de uma chave em MEDIA_GIFS.guide");

  const allValues = [
    ...Object.values(app.MEDIA_GIFS.moves),
    ...Object.values(app.MEDIA_GIFS.movesByName),
    ...Object.values(app.MEDIA_GIFS.guide)
  ];
  for (const value of allValues) {
    assert.equal(typeof value, "string", "URLs de GIF devem ser strings");
    if (!value) continue;
    assert.match(value, /^(https?:\/\/|[A-Za-z0-9._-]+\/)/i, `URL de GIF inválida: ${value}`);
    assert.equal(/[\u0000-\u001f\u007f]/.test(value), false, "URL de GIF com caractere de controle");
  }
});

test("URLs de GIF aceitam http(s) e caminho local, mas rejeitam esquemas perigosos", async () => {
  const windowObj = { WWEApp: {}, location: { search: "" }, history: { replaceState() {} } };
  const context = {
    window: windowObj,
    document: { body: { dataset: {} }, createElement: () => ({}), querySelector: () => null },
    URL, URLSearchParams, console
  };
  vm.runInNewContext(await read("src/js/core/app-core.js"), context, { filename: "app-core.js" });
  const app = windowObj.WWEApp;

  assert.equal(app.safeAssetUrl("https://cdn.example.test/golpe.gif", "fallback"), "https://cdn.example.test/golpe.gif");
  assert.equal(app.safeAssetUrl("src/img/gifs/spear.gif", "fallback"), "src/img/gifs/spear.gif");
  assert.equal(app.safeAssetUrl("javascript:alert(1)", "fallback"), "fallback");
  assert.equal(app.safeAssetUrl("data:image/gif;base64,R0lGODlh", "fallback"), "fallback");
  assert.equal(app.safeAssetUrl("//evil.example/golpe.gif", "fallback"), "fallback");
  assert.equal(app.safeAssetUrl("../segredo.gif", "fallback"), "fallback");
  assert.equal(app.safeAssetUrl("", "fallback"), "fallback");
});

test("cards de golpes usam GIF com fallback e não mantêm canvas/controles 3D", async () => {
  const js = await read("src/js/pages/app-wrestlers.js");

  for (const needed of [
    "moveGifInfo",
    "MEDIA_GIFS",
    "data-move-player",
    "move-gif",
    "data-fallback-src",
    "GIF real do golpe",
    "safeAssetUrl"
  ]) {
    assert.ok(js.includes(needed), `app-wrestlers.js: falta ${needed}`);
  }

  for (const obsolete of [
    "move-canvas",
    "move-3d-tag",
    "move-scrub",
    "move-hud",
    "move-progress",
    "move-btn",
    "Animação 3D",
    "mountMoveStages",
    "mountMoves"
  ]) {
    assert.equal(js.includes(obsolete), false, `app-wrestlers.js ainda contém ${obsolete}`);
  }
});
