import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (relativePath) => fs.readFile(path.join(root, relativePath), "utf8");

async function loadCore() {
  const windowObj = {
    location: { search: "" },
    history: { replaceState() {} }
  };
  const context = {
    window: windowObj,
    document: { body: { dataset: {} }, createElement: () => ({}), querySelector: () => null },
    URL,
    URLSearchParams,
    console
  };
  vm.runInNewContext(await read("src/js/core/app-core.js"), context, { filename: "app-core.js" });
  return windowObj.WWEApp;
}

test("URLs de notícias e imagens são sanitizadas sem bloquear assets locais", async () => {
  const app = await loadCore();

  assert.equal(app.safeExternalUrl("javascript:alert(1)"), "noticias.html");
  assert.equal(app.safeExternalUrl("https://user:pass@example.com/news"), "noticias.html");
  assert.equal(app.safeExternalUrl("https://example.com/news"), "https://example.com/news");

  assert.equal(app.safeAssetUrl("src/img/events/wrestlemania-43.svg", "fallback"), "src/img/events/wrestlemania-43.svg");
  assert.equal(app.safeAssetUrl("https://cdn.example.com/banner.png", "fallback"), "https://cdn.example.com/banner.png");
  assert.equal(app.safeAssetUrl("javascript:alert(1)", "fallback"), "fallback");
  assert.equal(app.safeAssetUrl("data:text/html,<script>alert(1)</script>", "fallback"), "fallback");
  assert.equal(app.safeAssetUrl("//evil.example/banner.png", "fallback"), "fallback");
  assert.equal(app.safeAssetUrl("../secret.png", "fallback"), "fallback");
});

test("PLEs são ordenados de forma estável: próximos asc, realizados desc e desempate por nome", async () => {
  const app = await loadCore();
  const ples = [
    { id: "b", name: "Beta", status: "upcoming", dateIso: "2027-03-01" },
    { id: "a", name: "Alfa", status: "upcoming", dateIso: "2027-03-01" },
    { id: "c", name: "Gama", status: "upcoming", dateIso: "2027-02-01" },
    { id: "d", name: "Delta", status: "upcoming", date: "Abril de 2027" },
    { id: "e", name: "Épsilon", status: "past", dateIso: "2026-12-12" },
    { id: "f", name: "Fênix", status: "past", dateIso: "2026-11-01" }
  ];

  assert.deepEqual(
    app.sortPles(ples).map((ple) => ple.id),
    ["c", "a", "b", "d", "e", "f"]
  );
  assert.equal(app.nextPle(ples, "2027-01-01").id, "c");
  assert.equal(app.nextPle(ples, "2027-03-15").id, "d");
  assert.equal(app.nextPle(ples, "2027-05-01"), null);
});

test("páginas de lutador/PLE sincronizam título e tema por card usa dados locais", async () => {
  const appJs = await read("src/js/core/app.js");
  const themeJs = await read("src/js/theme/event-theme.js");
  const themesCss = await read("src/css/components/event-themes.css");
  const showsJs = await read("src/js/pages/app-shows.js");
  const newsJs = await read("src/js/pages/app-news.js");

  assert.ok(appJs.includes("setPageTitle(label)"), "título do documento deve ser sincronizado");
  assert.ok(appJs.includes('window.addEventListener("popstate"'), "navegação de histórico deve atualizar a página");
  assert.ok(!themeJs.includes('document.querySelector("[data-ple-theme]")'), "tema global não deve usar o primeiro card");
  assert.ok(themesCss.includes('[data-ple-theme="wrestlemania"]'), "cada PLE deve ter paleta local");
  assert.ok(showsJs.includes("comparePles"), "lista de PLEs deve usar o comparador compartilhado");
  assert.ok(!showsJs.includes('const src = safeExternalUrl(ple.image)'), "imagem local de PLE não deve ser tratada como link externo");
  assert.ok(newsJs.includes("safeAssetUrl"), "capa de notícias/PLE deve ser sanitizada");
  assert.ok(newsJs.includes("findNextPle"), "próximo PLE deve usar o mesmo critério de ordenação");
});
