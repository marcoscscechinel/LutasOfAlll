import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const JS_ORDER = ["core/app-core.js", "data/media-gifs.js", "data/guide-data.js", "pages/app-guide.js"];

function makeWindow(extra = {}) {
  return {
    WWEApp: {},
    location: { search: "", href: "https://example.test/LutasOfAlll/guia.html" },
    history: { replaceState() {} },
    matchMedia: () => ({ matches: false }),
    addEventListener() {},
    ...extra
  };
}

async function loadGuideRuntime() {
  const windowObj = makeWindow({
    document: { body: { dataset: {} }, addEventListener() {}, querySelector() { return null; }, getElementById() { return null; } }
  });
  for (const file of JS_ORDER) {
    const code = await fs.readFile(path.join(root, "src", "js", file), "utf8");
    vm.runInNewContext(code, { window: windowObj, URL, URLSearchParams, console }, { filename: file });
  }
  return { app: windowObj.WWEApp, windowObj };
}

test("guide-data mantém ids, categorias, termos e cenas consistentes em PT-BR", async () => {
  const { app } = await loadGuideRuntime();
  const data = app.guideData;
  const gifKeys = new Set(Object.keys(app.MEDIA_GIFS.guide));

  const matchCats = new Set(data.matchCategories.map((cat) => cat.id));
  const glossaryCats = new Set(data.glossaryCategories.map((cat) => cat.id));
  assert.equal(matchCats.size, data.matchCategories.length);
  assert.equal(glossaryCats.size, data.glossaryCategories.length);
  assert.ok(data.matchCategories.length >= 4);
  assert.ok(data.glossaryCategories.length >= 5);

  const matchIds = new Set();
  const sceneIds = new Set();
  for (const item of data.matchTypes) {
    assert.ok(item.id && !matchIds.has(item.id), `id duplicado: ${item.id}`);
    matchIds.add(item.id);
    assert.ok(matchCats.has(item.category), `${item.id}: categoria inválida`);
    assert.ok(typeof item.scene === "string" && item.scene.trim().length > 0, `${item.id}: cena ausente`);
    assert.equal(sceneIds.has(item.scene), false, `${item.id}: cena ${item.scene} repetida`);
    sceneIds.add(item.scene);
    assert.ok(gifKeys.has(item.id), `${item.id}: falta chave em MEDIA_GIFS.guide`);
    assert.equal(typeof app.MEDIA_GIFS.guide[item.id], "string", `${item.id}: GIF deve ser string`);
    assert.equal(typeof item.name, "string", `${item.id}: campo name`);
    assert.ok(item.name.trim().length >= 4, `${item.id}: nome curto demais`);
    for (const field of ["tagline", "summary", "howToWin", "trivia"]) {
      assert.equal(typeof item[field], "string", `${item.id}: campo ${field}`);
      assert.ok(item[field].trim().length >= 12, `${item.id}: campo ${field} curto demais`);
    }
    assert.ok(Array.isArray(item.rules) && item.rules.length >= 3, `${item.id}: regras insuficientes`);
    item.rules.forEach((rule) => assert.ok(typeof rule === "string" && rule.trim().length >= 8, `${item.id}: regra vazia`));
    assert.ok(Array.isArray(item.terms) && item.terms.length >= 3, `${item.id}: termos ligados insuficientes`);
    for (const term of item.terms) {
      assert.ok(data.findGlossaryTerm(term), `${item.id}: termo "${term}" não existe no glossário`);
    }
    const serialized = JSON.stringify(item);
    assert.equal(/\uFFFD|[\u4e00-\u9fff]/.test(serialized), false, `${item.id}: texto corrompido`);
  }
  assert.equal(data.matchTypes.length, 21, "catálogo deve cobrir os 21 tipos de combate");
  assert.equal(gifKeys.size, data.matchTypes.length, "MEDIA_GIFS.guide deve ter exatamente as 21 cenas");
  assert.ok([...matchIds].every((id) => gifKeys.has(id)), "toda cena deve ter chave de GIF correspondente");

  const terms = new Set();
  for (const item of data.glossary) {
    const key = item.term.toLowerCase();
    assert.ok(item.term && !terms.has(key), `termo duplicado: ${item.term}`);
    terms.add(key);
    assert.ok(glossaryCats.has(item.category), `${item.term}: categoria inválida`);
    assert.ok(typeof item.definition === "string" && item.definition.trim().length >= 20, `${item.term}: definição curta`);
    if (item.example != null) assert.ok(typeof item.example === "string" && item.example.trim().length >= 10, `${item.term}: exemplo curto`);
    assert.equal(/\uFFFD|[\u4e00-\u9fff]/.test(JSON.stringify(item)), false, `${item.term}: texto corrompido`);
  }
  assert.ok(data.glossary.length >= 45, "glossário deve ter pelo menos 45 termos");
  assert.equal(data.findGlossaryTerm("heel").term, "Heel");
  assert.equal(data.findGlossaryTerm("Face").term, "Babyface");
  assert.equal(data.findMatchType("ladder").name, "Ladder Match");
  assert.equal(data.findMatchType("inexistente").id, "singles");
});

/* ---------------- DOM falso para o controlador do guia ---------------- */

function makeEventTarget(extra = {}) {
  const listeners = new Map();
  return Object.assign({
    listeners,
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = listeners.get(type) || [];
      const index = list.indexOf(fn);
      if (index >= 0) list.splice(index, 1);
    },
    dispatch(type, event = {}) {
      const payload = { preventDefault() {}, target: this, ...event };
      for (const fn of (listeners.get(type) || []).slice()) fn(payload);
    }
  }, extra);
}

function makeElement(extra = {}) {
  let html = "";
  const el = makeEventTarget(Object.assign({
    attributes: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    hidden: false,
    textContent: "",
    value: "",
    src: "",
    alt: "",
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this.attributes, name) ? this.attributes[name] : null;
    },
    removeAttribute(name) { delete this.attributes[name]; },
    focus() {},
    scrollIntoView() { this.scrolledIntoView = true; }
  }, extra));
  Object.defineProperty(el, "innerHTML", {
    get() { return html; },
    set(value) { html = String(value); }
  });
  el.querySelectorAll = () => [];
  return el;
}

function makeGuideDom(options = {}) {
  const gif = makeElement({ dataset: {} });
  const controls = {
    "[data-guide-gif]": gif,
    "img.guide-gif": gif,
    "[data-guide-title]": makeElement(),
    "[data-guide-aka]": makeElement({ hidden: true }),
    '[data-guide-step="prev"]': makeElement(),
    '[data-guide-step="next"]': makeElement(),
    "[data-guide-error]": makeElement({ hidden: true })
  };
  const stage = makeElement();
  stage.dataset = { guideScene: "singles" };
  stage.isConnected = true;
  stage.querySelector = (selector) => controls[selector] || null;

  const ids = {
    "guide-detail": makeElement(),
    "guide-matches": makeElement(),
    "guide-match-count": makeElement(),
    "guide-cat-tabs": makeElement(),
    "guide-glossary-tabs": makeElement(),
    "guide-glossary-list": makeElement(),
    "guide-glossary-count": makeElement(),
    "guide-glossary-search": makeElement(),
    "guide-glossary": makeElement()
  };
  const document = {
    activeElement: null,
    querySelector(selector) { return selector === "[data-guide-stage]" ? stage : null; },
    getElementById(id) { return ids[id] || null; },
    addEventListener() {},
    removeEventListener() {}
  };

  return {
    stage, gif, controls, ids, document,
    location: { search: options.search || "", href: options.href || "https://example.test/LutasOfAlll/guia.html" }
  };
}

async function loadGuidePlayer(domOptions = {}) {
  const dom = makeGuideDom(domOptions);
  const historyCalls = [];
  const windowObj = makeWindow({
    document: dom.document,
    location: dom.location,
    history: { replaceState(_state, _title, url) { historyCalls.push(String(url)); } },
    URL,
    URLSearchParams
  });
  for (const file of JS_ORDER) {
    const code = await fs.readFile(path.join(root, "src", "js", file), "utf8");
    vm.runInNewContext(code, { window: windowObj, URL, URLSearchParams, console }, { filename: file });
  }
  return { app: windowObj.WWEApp, windowObj, dom, historyCalls };
}

function fakeTarget(attr, value) {
  return { closest: () => ({ getAttribute: (name) => (name === attr ? value : null) }) };
}

test("guia monta palco em GIF, busca na URL, navega, filtra e pesquisa o glossário", async () => {
  const { app, dom, historyCalls } = await loadGuidePlayer({ search: "?tipo=ladder" });
  const { stage, gif, controls, ids } = dom;

  const inst = app.initGuide();
  assert.ok(inst, "initGuide deve montar o controlador");
  assert.equal(app.guideController, inst);
  assert.equal(app.initGuide(), inst, "chamar initGuide de novo reaproveita a instância");
  const state = inst.state;

  // Deep link ?tipo=ladder sem URL de GIF configurada: fallback SVG + aviso informativo
  assert.equal(state.matchId, "ladder");
  assert.equal(controls["[data-guide-title]"].textContent, "Ladder Match");
  assert.match(gif.alt, /Ladder Match/);
  assert.equal(stage.dataset.guideScene, "ladder");
  assert.match(gif.src, /^data:image\/svg\+xml/);
  assert.ok(gif.dataset.fallbackSrc.startsWith("data:image/svg+xml"));
  assert.equal(stage.dataset.guideGif, "fallback");
  assert.equal(controls["[data-guide-error]"].hidden, false);
  assert.match(controls["[data-guide-error]"].textContent, /GIF real/);
  assert.match(ids["guide-detail"].innerHTML, /Ladder Match/);
  assert.match(ids["guide-detail"].innerHTML, /Como vencer/);
  assert.match(ids["guide-detail"].innerHTML, /data-guide-term="High Spot"/);
  assert.equal(ids["guide-match-count"].textContent, "21 tipos de combate");
  assert.equal((ids["guide-matches"].innerHTML.match(/data-guide-match=/g) || []).length, 21);
  assert.match(ids["guide-matches"].innerHTML, /data-guide-match="ladder" aria-pressed="true"/);
  assert.equal((ids["guide-cat-tabs"].innerHTML.match(/data-guide-cat=/g) || []).length, 5);
  assert.equal((ids["guide-glossary-tabs"].innerHTML.match(/data-guide-glossary-cat=/g) || []).length, 7);
  assert.equal(ids["guide-glossary-count"].textContent, "50 termos");
  assert.equal((ids["guide-glossary-list"].innerHTML.match(/data-guide-term-card=/g) || []).length, 50);

  // Próximo / anterior
  const titles = app.guideData.matchTypes.map((item) => item.name);
  const ladderIndex = app.guideData.matchTypes.findIndex((item) => item.id === "ladder");
  controls['[data-guide-step="next"]'].dispatch("click");
  assert.equal(state.matchId, app.guideData.matchTypes[ladderIndex + 1].id);
  assert.equal(controls["[data-guide-title]"].textContent, titles[ladderIndex + 1]);
  assert.equal(stage.dataset.guideScene, app.guideData.matchTypes[ladderIndex + 1].id);
  controls['[data-guide-step="prev"]'].dispatch("click");
  assert.equal(state.matchId, "ladder");
  assert.equal(controls["[data-guide-title]"].textContent, "Ladder Match");
  assert.ok(historyCalls.length >= 1, "seleção deve sincronizar a URL");
  assert.match(historyCalls[historyCalls.length - 1], /tipo=ladder/);

  // Filtro por categoria
  ids["guide-cat-tabs"].dispatch("click", { target: fakeTarget("data-guide-cat", "extremas") });
  assert.equal(state.category, "extremas");
  const extremas = app.guideData.matchTypes.filter((item) => item.category === "extremas");
  assert.equal(state.matchId, extremas[0].id, "se o selecionado não está na categoria, escolhe o primeiro");
  assert.equal((ids["guide-matches"].innerHTML.match(/data-guide-match=/g) || []).length, extremas.length);
  assert.equal(ids["guide-match-count"].textContent, `${extremas.length} de 21 tipos`);
  assert.match(ids["guide-cat-tabs"].innerHTML, /data-guide-cat="extremas" aria-pressed="true"/);

  ids["guide-cat-tabs"].dispatch("click", { target: fakeTarget("data-guide-cat", "all") });
  assert.equal(state.category, "all");
  assert.equal(ids["guide-match-count"].textContent, "21 tipos de combate");

  // Clique em card do catálogo
  ids["guide-matches"].dispatch("click", { target: fakeTarget("data-guide-match", "royal-rumble") });
  assert.equal(state.matchId, "royal-rumble");
  assert.equal(stage.dataset.guideScene, "royal-rumble");
  assert.equal(controls["[data-guide-title]"].textContent, "Royal Rumble");
  assert.match(historyCalls[historyCalls.length - 1], /tipo=royal-rumble/);

  // Termo ligado -> busca no glossário
  ids["guide-detail"].dispatch("click", { target: fakeTarget("data-guide-term", "Pinfall") });
  assert.equal(ids["guide-glossary-search"].value, "Pinfall");
  assert.equal(state.query, "Pinfall");
  assert.equal(ids["guide-glossary-count"].textContent, "1 de 50 termos");
  assert.match(ids["guide-glossary-list"].innerHTML, /data-guide-term-card="Pinfall"/);
  assert.equal(ids["guide-glossary-list"].innerHTML.includes('data-guide-term-card="Heel"'), false);
  assert.equal(ids["guide-glossary"].scrolledIntoView, true);

  // Busca no glossário sem acento e sem resultados
  const search = ids["guide-glossary-search"];
  search.value = "kayfabe";
  search.dispatch("input", { target: search });
  assert.match(ids["guide-glossary-list"].innerHTML, /data-guide-term-card="Kayfabe"/);
  assert.match(ids["guide-glossary-list"].innerHTML, /guide-term highlighted/);
  search.value = "termo-que-nao-existe";
  search.dispatch("input", { target: search });
  assert.match(ids["guide-glossary-list"].innerHTML, /Não encontrei nenhum termo/);
  search.value = "";
  search.dispatch("input", { target: search });
  assert.equal(ids["guide-glossary-count"].textContent, "50 termos");

  // Filtro por categoria do glossário
  ids["guide-glossary-tabs"].dispatch("click", { target: fakeTarget("data-guide-glossary-cat", "regras") });
  assert.equal(state.glossaryCategory, "regras");
  const regrasCount = app.guideData.glossary.filter((item) => item.category === "regras").length;
  assert.equal(ids["guide-glossary-count"].textContent, `${regrasCount} de 50 termos`);
  assert.match(ids["guide-glossary-list"].innerHTML, /data-guide-term-card="Pinfall"/);
  assert.equal(ids["guide-glossary-list"].innerHTML.includes('data-guide-term-card="Babyface"'), false);
  ids["guide-glossary-tabs"].dispatch("click", { target: fakeTarget("data-guide-glossary-cat", "all") });
  assert.equal(ids["guide-glossary-count"].textContent, "50 termos");

  // Destruir limpa listeners
  app.destroyGuide();
  assert.equal(app.guideController, null);
  assert.equal(ids["guide-cat-tabs"].listeners.get("click").length, 0);
});

test("guia usa URL de GIF sanitizada, cai no fallback em URL inválida e avisa em erro de imagem", async () => {
  const { app, dom } = await loadGuidePlayer({ search: "?tipo=ladder" });
  app.MEDIA_GIFS.guide.ladder = "https://cdn.example.test/ladder.gif";
  app.MEDIA_GIFS.guide["royal-rumble"] = "javascript:alert(1)";

  const inst = app.initGuide();
  const { gif, controls, stage } = dom;
  assert.equal(gif.src, "https://cdn.example.test/ladder.gif");
  assert.equal(stage.dataset.guideGif, "url");
  assert.equal(controls["[data-guide-error]"].hidden, true);

  inst.selectMatch("royal-rumble");
  assert.match(gif.src, /^data:image\/svg\+xml/);
  assert.equal(stage.dataset.guideGif, "fallback");
  assert.equal(controls["[data-guide-error]"].hidden, false);

  app.MEDIA_GIFS.guide["royal-rumble"] = "https://cdn.example.test/rumble.gif";
  inst.selectMatch("royal-rumble");
  assert.equal(gif.src, "https://cdn.example.test/rumble.gif");
  assert.equal(controls["[data-guide-error]"].hidden, true);
  gif.dispatch("error");
  assert.equal(controls["[data-guide-error]"].hidden, false);
  assert.equal(controls["[data-guide-error]"].dataset.kind, "error");
  app.destroyGuide();
});

test("guia cai no primeiro tipo quando a URL é inválida", async () => {
  const { app, dom } = await loadGuidePlayer({ search: "?tipo=nao-existe" });
  const inst = app.initGuide();
  assert.equal(inst.state.matchId, app.guideData.matchTypes[0].id);
  assert.equal(dom.controls["[data-guide-title]"].textContent, app.guideData.matchTypes[0].name);
  app.destroyGuide();
});

test("guia sem palco na página não quebra a inicialização", async () => {
  const windowObj = makeWindow({
    document: {
      querySelector() { return null; },
      getElementById() { return null; },
      addEventListener() {}
    }
  });
  for (const file of JS_ORDER) {
    const code = await fs.readFile(path.join(root, "src", "js", file), "utf8");
    vm.runInNewContext(code, { window: windowObj, URL, URLSearchParams, console }, { filename: file });
  }
  assert.equal(windowObj.WWEApp.initGuide(), null);
  assert.doesNotThrow(() => windowObj.WWEApp.destroyGuide());
});
