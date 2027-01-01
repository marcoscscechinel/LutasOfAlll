import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const JS_ORDER = ["3d/move-stage-3d.js", "data/guide-data.js", "3d/guide-scenes-3d.js", "pages/app-guide.js"];

function makeContext() {
  const calls = [];
  const gradient = { addColorStop() {} };
  const target = { calls };
  const ctx = new Proxy(target, {
    get(obj, prop) {
      if (prop in obj) return obj[prop];
      if (typeof prop === "symbol") return undefined;
      if (prop === "createLinearGradient" || prop === "createRadialGradient") {
        return (...args) => {
          calls.push({ name: prop, args });
          return gradient;
        };
      }
      if (prop === "measureText") return () => ({ width: 10 });
      return (...args) => {
        calls.push({ name: prop, args });
      };
    },
    set(obj, prop, value) {
      obj[prop] = value;
      return true;
    }
  });
  return { ctx, calls };
}

async function loadGuideRuntime() {
  const app = {};
  const windowObj = {
    WWEApp: app,
    devicePixelRatio: 1,
    requestAnimationFrame() { return 1; },
    cancelAnimationFrame() {},
    addEventListener() {},
    matchMedia: () => ({ matches: false })
  };
  for (const file of JS_ORDER) {
    const code = await fs.readFile(path.join(root, "src", "js", file), "utf8");
    vm.runInNewContext(code, { window: windowObj, console }, { filename: file });
  }
  return { app, windowObj };
}

function collectNumbers(value, out = []) {
  if (typeof value === "number") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectNumbers(item, out));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectNumbers(item, out));
  return out;
}

test("guide-data mantém ids, categorias, termos e cenas consistentes em PT-BR", async () => {
  const { app } = await loadGuideRuntime();
  const data = app.guideData;
  const sceneIds = new Set(app.guideScenes3D.sceneIds());

  const matchCats = new Set(data.matchCategories.map((cat) => cat.id));
  const glossaryCats = new Set(data.glossaryCategories.map((cat) => cat.id));
  assert.equal(matchCats.size, data.matchCategories.length);
  assert.equal(glossaryCats.size, data.glossaryCategories.length);
  assert.ok(data.matchCategories.length >= 4);
  assert.ok(data.glossaryCategories.length >= 5);

  const matchIds = new Set();
  const sceneUse = new Map();
  for (const item of data.matchTypes) {
    assert.ok(item.id && !matchIds.has(item.id), `id duplicado: ${item.id}`);
    matchIds.add(item.id);
    assert.ok(matchCats.has(item.category), `${item.id}: categoria inválida`);
    assert.ok(sceneIds.has(item.scene), `${item.id}: cena ${item.scene} não existe`);
    sceneUse.set(item.scene, (sceneUse.get(item.scene) || 0) + 1);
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
  assert.deepEqual([...sceneUse.keys()].sort(), [...sceneIds].sort(), "cada cena deve ter um tipo de combate");
  assert.ok([...sceneUse.values()].every((count) => count === 1), "cenas devem ser exclusivas de um tipo de combate");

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

test("as 21 cenas 3D renderizam sem erros, com fases e geometria finita", async () => {
  const { app } = await loadGuideRuntime();
  const scenes = app.guideScenes3D;
  const ids = scenes.sceneIds();
  assert.equal(ids.length, 21);

  const progressPoints = [0, 0.15, 0.32, 0.5, 0.68, 0.84, 1];
  for (const id of ids) {
    const info = scenes.getGuideScene(id);
    assert.ok(info.duration >= 3 && info.duration <= 8, `${id}: duração fora do esperado`);
    assert.ok(info.phases.length >= 4, `${id}: precisa de pelo menos 4 fases`);
    assert.equal(info.phases[0].t, 0, `${id}: primeira fase deve começar em 0`);
    for (let i = 1; i < info.phases.length; i += 1) {
      assert.ok(info.phases[i].t > info.phases[i - 1].t, `${id}: fases fora de ordem`);
      assert.ok(info.phases[i].label.length > 8, `${id}: fase sem descrição`);
    }

    for (const p of progressPoints) {
      const { ctx, calls } = makeContext();
      const sample = scenes.renderGuideScene(ctx, 640, 360, id, p, { userYaw: 0.3, userPitch: 0.08 });
      assert.equal(sample.id, id);
      assert.equal(typeof sample.phase, "string");
      assert.ok(sample.phase.length > 5, `${id}@${p}: fase vazia`);
      assert.ok(calls.length > 500, `${id}@${p}: poucos comandos de desenho (${calls.length})`);
      const drawnNames = new Set(calls.map((call) => call.name));
      for (const needed of ["fill", "stroke", "beginPath", "createLinearGradient", "createRadialGradient"]) {
        assert.ok(drawnNames.has(needed), `${id}@${p}: renderização não usou ${needed}`);
      }
      for (const call of calls) {
        const numbers = collectNumbers(call.args);
        assert.ok(numbers.every(Number.isFinite), `${id}@${p}: coordenada não finita em ${call.name}`);
      }
    }
  }

  const { ctx } = makeContext();
  const fallback = scenes.renderGuideScene(ctx, 640, 360, "cena-inexistente", 0.4, {});
  assert.equal(fallback.id, "cena-inexistente");
  assert.equal(scenes.hasScene("cena-inexistente"), false);
  assert.equal(scenes.sampleGuideScene("ladder", 0.5).duration, scenes.getGuideScene("ladder").duration);
});

/* ---------------- DOM falso para o controlador do guia ---------------- */

function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    add(name) { set.add(name); },
    remove(name) { set.delete(name); },
    toggle(name, force) {
      const on = force === undefined ? !set.has(name) : Boolean(force);
      if (on) set.add(name); else set.delete(name);
      return on;
    },
    contains(name) { return set.has(name); }
  };
}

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
  const phaseButtons = [];
  const el = makeEventTarget(Object.assign({
    attributes: {},
    classList: makeClassList(),
    hidden: false,
    textContent: "",
    value: "",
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
    set(value) {
      html = String(value);
      phaseButtons.length = 0;
      const re = /data-guide-seek="(\d+)"/g;
      let match;
      while ((match = re.exec(html))) {
        phaseButtons.push({
          index: Number(match[1]),
          attrs: { "data-guide-seek": match[1] },
          classList: makeClassList(),
          getAttribute(name) { return this.attrs[name] ?? null; },
          setAttribute(name, val) { this.attrs[name] = String(val); },
          removeAttribute(name) { delete this.attrs[name]; }
        });
      }
    }
  });
  el.querySelectorAll = (selector) => (selector === "[data-guide-seek]" ? phaseButtons : []);
  return el;
}

function makeGuideDom(options = {}) {
  const { ctx, calls } = makeContext();
  const canvas = makeElement({
    width: 0,
    height: 0,
    clientWidth: 960,
    clientHeight: 540,
    calls,
    getContext(kind) {
      assert.equal(kind, "2d");
      return ctx;
    },
    getBoundingClientRect() { return { width: 960, height: 540, left: 0, top: 0 }; },
    setPointerCapture() {}
  });
  const controls = {
    "[data-guide-title]": makeElement(),
    "[data-guide-aka]": makeElement({ hidden: true }),
    "[data-guide-phase]": makeElement(),
    "[data-guide-time]": makeElement(),
    "[data-guide-scrub]": makeElement({ value: "0" }),
    "[data-guide-play]": makeElement(),
    "[data-guide-speed]": makeElement(),
    "[data-guide-reset]": makeElement(),
    '[data-guide-step="prev"]': makeElement(),
    '[data-guide-step="next"]': makeElement(),
    "[data-guide-phases]": makeElement(),
    "[data-guide-error]": makeElement({ hidden: true })
  };
  const stage = makeElement();
  stage.dataset = { guideScene: "singles" };
  stage.isConnected = true;
  stage.querySelector = (selector) => (selector === "canvas" ? canvas : controls[selector] || null);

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
    stage, canvas, controls, ids, document, calls,
    location: { search: options.search || "", href: options.href || "https://example.test/LutasOfAlll/guia.html" }
  };
}

async function loadGuidePlayer(domOptions = {}) {
  const dom = makeGuideDom(domOptions);
  const app = {};
  const frames = [];
  let nextFrameId = 1;
  const historyCalls = [];
  const windowObj = {
    WWEApp: app,
    devicePixelRatio: 1,
    document: dom.document,
    location: dom.location,
    history: {
      replaceState(_state, _title, url) { historyCalls.push(String(url)); }
    },
    URL,
    URLSearchParams,
    requestAnimationFrame(cb) {
      const id = nextFrameId++;
      frames.push({ id, cb });
      return id;
    },
    cancelAnimationFrame(id) {
      const index = frames.findIndex((frame) => frame.id === id);
      if (index >= 0) frames.splice(index, 1);
    },
    addEventListener() {},
    matchMedia: () => ({ matches: Boolean(domOptions.reducedMotion) })
  };
  for (const file of JS_ORDER) {
    const code = await fs.readFile(path.join(root, "src", "js", file), "utf8");
    vm.runInNewContext(code, { window: windowObj, URL, URLSearchParams, console }, { filename: file });
  }
  function advanceFrame(timestamp) {
    const frame = frames.shift();
    if (!frame) return false;
    frame.cb(timestamp);
    return true;
  }
  return { app, windowObj, dom, frames, historyCalls, advanceFrame };
}

function fakeTarget(attr, value) {
  return { closest: () => ({ getAttribute: (name) => (name === attr ? value : null) }) };
}

test("guia monta palco 3D, busca na URL, toca, pausa, navega, filtra e pesquisa o glossário", async () => {
  const { app, dom, frames, historyCalls, advanceFrame } = await loadGuidePlayer({ search: "?tipo=ladder" });
  const { stage, canvas, controls, ids } = dom;

  const inst = app.initGuide();
  assert.ok(inst, "initGuide deve montar o controlador");
  assert.equal(app.guideController, inst);
  assert.equal(app.initGuide(), inst, "chamar initGuide de novo reaproveita a instância");
  const state = inst.state;

  // Deep link ?tipo=ladder
  assert.equal(state.matchId, "ladder");
  assert.equal(state.sceneId, "ladder");
  assert.equal(controls["[data-guide-title]"].textContent, "Ladder Match");
  assert.match(canvas.getAttribute("aria-label"), /Ladder Match/);
  assert.equal(stage.dataset.guideScene, "ladder");
  assert.ok(canvas.calls.length > 300, "primeiro desenho deve renderizar a cena");
  assert.equal(canvas.width, 960);
  assert.equal(canvas.height, 540);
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
  assert.equal(controls["[data-guide-phases]"].querySelectorAll("[data-guide-seek]").length, 5);

  // Autoplay + avanço de frames
  assert.equal(state.playing, true, "cena deve iniciar reproduzindo");
  assert.equal(controls["[data-guide-play]"].textContent, "⏸ Pausar");
  assert.equal(controls["[data-guide-play]"].getAttribute("aria-pressed"), "true");
  assert.ok(frames.length >= 1);
  for (let i = 0; i < 10 && frames.length; i += 1) advanceFrame(1000 + i * 40);
  assert.equal(advanceFrame(5000), true);
  const tBefore = state.t;
  assert.equal(advanceFrame(5100), true);
  const expectedStep = 0.06 / state.duration;
  assert.ok(Math.abs((state.t - tBefore) - expectedStep) < 1e-6, `avanço inesperado: ${state.t - tBefore}`);
  assert.ok(frames.length >= 1, "reproduzindo deve continuar agendando frames");

  // Pausa
  controls["[data-guide-play]"].dispatch("click");
  assert.equal(state.playing, false);
  assert.equal(stage.dataset.guideState, "paused");
  assert.equal(controls["[data-guide-play]"].textContent, "▶ Play");
  assert.equal(controls["[data-guide-play]"].getAttribute("aria-pressed"), "false");
  while (frames.length) advanceFrame(6000);
  const pausedAt = state.t;
  assert.equal(advanceFrame(7000), false);
  assert.equal(state.t, pausedAt, "pausado não pode avançar");

  // Próximo / anterior
  const titles = app.guideData.matchTypes.map((item) => item.name);
  const ladderIndex = app.guideData.matchTypes.findIndex((item) => item.id === "ladder");
  controls['[data-guide-step="next"]'].dispatch("click");
  assert.equal(state.matchId, app.guideData.matchTypes[ladderIndex + 1].id);
  assert.equal(controls["[data-guide-title]"].textContent, titles[ladderIndex + 1]);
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
  assert.equal(state.sceneId, "royal-rumble");
  assert.equal(controls["[data-guide-title]"].textContent, "Royal Rumble");
  assert.match(historyCalls[historyCalls.length - 1], /tipo=royal-rumble/);
  const phases = app.guideScenes3D.getGuideScene("royal-rumble").phases;
  assert.equal(state.phases.length, phases.length);

  // Pausar para os testes de tempo (seleção volta a tocar)
  if (state.playing) controls["[data-guide-play]"].dispatch("click");
  while (frames.length) advanceFrame(8000);

  // Barra do tempo (scrub), tempo e fase
  const scrub = controls["[data-guide-scrub]"];
  scrub.value = "500";
  scrub.dispatch("input", { target: scrub });
  assert.ok(Math.abs(state.t - 0.5) < 1e-9);
  assert.equal(stage.dataset.guideProgress, "0.500");
  assert.ok(controls["[data-guide-phase]"].textContent.length > 5);
  assert.match(controls["[data-guide-time]"].textContent, /^\d+,\ds \/ \d+,\ds$/);
  assert.equal(state.phaseIndex >= 0, true);

  // Teclado no canvas
  canvas.dispatch("keydown", { key: "ArrowRight" });
  assert.ok(Math.abs(state.t - 0.55) < 1e-9);
  canvas.dispatch("keydown", { key: "ArrowLeft" });
  assert.ok(Math.abs(state.t - 0.5) < 1e-9);
  canvas.dispatch("keydown", { key: "Home" });
  assert.equal(state.t, 0);
  canvas.dispatch("keydown", { key: " " });
  assert.equal(state.playing, true);
  canvas.dispatch("keydown", { key: " " });
  assert.equal(state.playing, false);
  while (frames.length) advanceFrame(9000);

  // Velocidade: 1x -> 1,5x -> 0,5x -> 1x
  const speed = controls["[data-guide-speed]"];
  assert.equal(speed.textContent, "1x");
  speed.dispatch("click");
  assert.equal(state.speed, 1.5);
  assert.equal(speed.textContent, "1,5x");
  speed.dispatch("click");
  assert.equal(state.speed, 0.5);
  assert.equal(speed.textContent, "0,5x");
  speed.dispatch("click");
  assert.equal(state.speed, 1);
  assert.equal(speed.textContent, "1x");

  // Arrastar câmera
  canvas.dispatch("pointerdown", { clientX: 100, clientY: 100, pointerId: 1 });
  canvas.dispatch("pointermove", { clientX: 170, clientY: 110 });
  assert.ok(Math.abs(state.userYaw - 0.63) < 1e-9);
  assert.ok(Math.abs(state.userPitch - 0.06) < 1e-9);
  canvas.dispatch("pointerup", {});
  canvas.dispatch("pointermove", { clientX: 500, clientY: 500 });
  assert.ok(Math.abs(state.userYaw - 0.63) < 1e-9);
  canvas.dispatch("dblclick", {});
  assert.equal(state.userYaw, 0);
  assert.equal(state.userPitch, 0);

  // Clique em etapa da cena
  const targetPhase = phases[2];
  controls["[data-guide-phases]"].dispatch("click", { target: fakeTarget("data-guide-seek", "2") });
  assert.equal(state.playing, false);
  assert.ok(Math.abs(state.t - Math.min(0.999, targetPhase.t + 0.002)) < 1e-9);

  // Termo ligado -> busca no glossário
  ids["guide-detail"].dispatch("click", { target: fakeTarget("data-guide-term", "Pinfall") });
  assert.equal(ids["guide-glossary-search"].value, "Pinfall");
  assert.equal(state.query, "Pinfall");
  assert.equal(ids["guide-glossary-count"].textContent, "1 de 50 termos");
  assert.match(ids["guide-glossary-list"].innerHTML, /data-guide-term-card="Pinfall"/);
  assert.equal(ids["guide-glossary-list"].innerHTML.includes("data-guide-term-card=\"Heel\""), false);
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
  assert.equal(ids["guide-glossary-list"].innerHTML.includes("data-guide-term-card=\"Babyface\""), false);
  ids["guide-glossary-tabs"].dispatch("click", { target: fakeTarget("data-guide-glossary-cat", "all") });
  assert.equal(ids["guide-glossary-count"].textContent, "50 termos");

  // Reiniciar
  controls["[data-guide-reset]"].dispatch("click");
  assert.equal(state.t, 0);
  assert.equal(state.playing, false);
  assert.equal(state.userYaw, 0);
  assert.equal(state.userPitch, 0);
  assert.equal(stage.dataset.guideState, "paused");
  assert.equal(controls["[data-guide-scrub]"].value, "0");

  // Reprodução em loop: ao passar do fim, volta ao começo e continua tocando
  scrub.value = "980";
  scrub.dispatch("input", { target: scrub });
  controls["[data-guide-play]"].dispatch("click");
  assert.equal(state.playing, true);
  let timestamp = 12000;
  for (let i = 0; i < 12; i += 1) {
    advanceFrame(timestamp);
    timestamp += 60;
  }
  assert.equal(state.playing, true, "cena do guia deve repetir em loop");
  assert.ok(state.t >= 0 && state.t < 0.35, `loop não reiniciou a cena: t=${state.t}`);
  assert.ok(frames.length >= 1, "loop deve seguir agendando frames");

  // Destruir limpa listeners e cancela o loop
  app.destroyGuide();
  assert.equal(app.guideController, null);
  assert.equal(frames.length, 0, "destroy deve cancelar o frame pendente");
  assert.equal(ids["guide-cat-tabs"].listeners.get("click").length, 0);
});

test("guia respeita prefers-reduced-motion e cai no primeiro tipo quando a URL é inválida", async () => {
  const { app, dom, frames } = await loadGuidePlayer({ search: "?tipo=nao-existe", reducedMotion: true });
  const inst = app.initGuide();
  const { state } = inst;
  assert.equal(state.matchId, app.guideData.matchTypes[0].id);
  assert.equal(state.playing, false, "com movimento reduzido a cena não deve tocar sozinha");
  assert.equal(frames.length, 0);
  assert.equal(dom.controls["[data-guide-play]"].textContent, "▶ Play");
  assert.equal(dom.stage.dataset.guideState, "paused");

  dom.controls["[data-guide-play]"].dispatch("click");
  assert.equal(state.playing, true, "play manual continua funcionando");
  assert.ok(frames.length >= 1);
  app.destroyGuide();
});

test("guia sem palco na página não quebra a inicialização", async () => {
  const app = {};
  const windowObj = {
    WWEApp: app,
    devicePixelRatio: 1,
    document: {
      querySelector() { return null; },
      getElementById() { return null; },
      addEventListener() {}
    },
    addEventListener() {},
    requestAnimationFrame() { return 1; },
    cancelAnimationFrame() {},
    matchMedia: () => ({ matches: false })
  };
  for (const file of JS_ORDER) {
    const code = await fs.readFile(path.join(root, "src", "js", file), "utf8");
    vm.runInNewContext(code, { window: windowObj, console }, { filename: file });
  }
  assert.equal(app.initGuide(), null);
  assert.doesNotThrow(() => app.destroyGuide());
});
