import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const ANIM_TYPES = [
  "spear", "cutter", "stomp", "kick", "punch", "strike", "aerial", "moonsault",
  "splash", "senton", "slam", "powerbomb", "driver", "ddt", "suplex", "submission", "choke"
];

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

async function loadMoveStage() {
  const app = {};
  const frames = [];
  let nextFrameId = 1;
  const windowObj = {
    WWEApp: app,
    devicePixelRatio: 1,
    requestAnimationFrame(cb) {
      const id = nextFrameId++;
      frames.push({ id, cb });
      return id;
    },
    cancelAnimationFrame(id) {
      const index = frames.findIndex((frame) => frame.id === id);
      if (index >= 0) frames.splice(index, 1);
    },
    addEventListener() {}
  };
  const code = await fs.readFile(path.join(root, "src", "js", "3d", "move-stage-3d.js"), "utf8");
  vm.runInNewContext(code, { window: windowObj, console }, { filename: "move-stage-3d.js" });

  function advanceFrame(timestamp) {
    const frame = frames.shift();
    if (!frame) return false;
    frame.cb(timestamp);
    return true;
  }

  return { app, frames, advanceFrame };
}

function makeEventTarget() {
  const listeners = new Map();
  return {
    listeners,
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatch(type, event = {}) {
      const payload = { preventDefault() {}, target: this, ...event };
      for (const fn of (listeners.get(type) || []).slice()) fn(payload);
    }
  };
}

function makeElement(extra = {}) {
  return Object.assign(makeEventTarget(), {
    textContent: "",
    value: "",
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = String(value);
    },
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this.attributes, name) ? this.attributes[name] : null;
    }
  }, extra);
}

function makePlayer(options = {}) {
  const { ctx, calls } = makeContext();
  const canvas = makeElement({
    width: 0,
    height: 0,
    clientWidth: 640,
    clientHeight: 360,
    calls,
    getContext(kind) {
      assert.equal(kind, "2d");
      return ctx;
    },
    getBoundingClientRect() {
      return { width: 640, height: 360, left: 0, top: 0 };
    },
    setPointerCapture() {}
  });
  const controls = {
    "[data-move-play]": makeElement(),
    "[data-move-reset]": makeElement(),
    '[data-move-step="back"]': makeElement(),
    "[data-move-speed]": makeElement(),
    ".move-scrub": makeElement(),
    "[data-move-phase]": makeElement(),
    "[data-move-time]": makeElement()
  };
  const el = makeEventTarget();
  el.dataset = {
    moveAnim: options.anim || "cutter",
    moveName: options.name || "Cross Rhodes",
    moveKind: options.kind || "Finisher"
  };
  el.isConnected = true;
  el.querySelector = (selector) => (selector === "canvas" ? canvas : controls[selector] || null);
  el.querySelectorAll = () => [];
  el.matches = (selector) => selector === "[data-move-player]";
  el.canvas = canvas;
  el.controls = controls;
  return el;
}

function makeRoot(players) {
  return {
    querySelectorAll(selector) {
      return selector === "[data-move-player]" ? players : [];
    }
  };
}

function collectNumbers(value, out = []) {
  if (typeof value === "number") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectNumbers(item, out));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectNumbers(item, out));
  return out;
}

test("projeção em perspectiva mantém o alvo no centro e respeita eixos e oclusão", async () => {
  const { app } = await loadMoveStage();
  const { cameraBasis, projectPoint, projectWithBasis } = app.moveStage3D;
  const cam = { azimuth: 0, elevation: 0.34, distance: 6.8, target: { x: 0, y: 0.95, z: 0 }, fov: 42 };

  const center = projectPoint({ x: 0, y: 0.95, z: 0 }, cam, 800, 450);
  assert.ok(center, "o alvo da câmera deve ser projetado");
  assert.ok(Math.abs(center.x - 400) < 1e-6, `x do centro: ${center.x}`);
  assert.ok(Math.abs(center.y - 225) < 1e-6, `y do centro: ${center.y}`);
  assert.ok(center.z > 0 && center.scale > 0);

  const right = projectPoint({ x: 1, y: 0.95, z: 0 }, cam, 800, 450);
  assert.ok(right.x > center.x, "ponto à direita deve projetar à direita");
  assert.ok(Math.abs(right.y - center.y) < 1e-6);

  const up = projectPoint({ x: 0, y: 1.95, z: 0 }, cam, 800, 450);
  assert.ok(up.y < center.y, "ponto acima deve projetar acima (y menor)");

  const closer = projectPoint({ x: 0, y: 0.95, z: 2 }, cam, 800, 450);
  assert.ok(closer.scale > center.scale, "ponto mais perto da câmera deve ter escala maior");

  assert.equal(projectPoint({ x: 0, y: 0.95, z: 10 }, cam, 800, 450), null, "ponto atrás da câmera não deve ser projetado");

  const basis = cameraBasis(cam);
  const withBasis = projectWithBasis({ x: 1, y: 0.95, z: 0 }, basis, 800, 450);
  assert.ok(Math.abs(withBasis.x - right.x) < 1e-9);
  assert.ok(Math.abs(withBasis.y - right.y) < 1e-9);
});

test("todas as 17 coreografias amostram poses finitas e desenham sem erros", async () => {
  const { app } = await loadMoveStage();
  const { resolveAnimType, getChoreography, sampleMove, renderScene } = app.moveStage3D;
  const progressPoints = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1];

  assert.equal(ANIM_TYPES.length, 17);
  for (const type of ANIM_TYPES) {
    assert.equal(resolveAnimType(type), type, `resolveAnimType(${type})`);
    const chor = getChoreography(type);
    assert.ok(chor.duration >= 1.5 && chor.duration <= 6, `${type}: duração fora do esperado (${chor.duration})`);
    assert.ok(chor.keys.length >= 2, `${type}: precisa de pelo menos 2 poses`);
    assert.ok(Math.abs(chor.keys[0].t) < 1e-9, `${type}: primeira pose deve começar em t=0`);
    assert.ok(Math.abs(chor.keys[chor.keys.length - 1].t - 1) < 1e-9, `${type}: última pose deve terminar em t=1`);
    for (let i = 1; i < chor.keys.length; i += 1) {
      assert.ok(chor.keys[i].t >= chor.keys[i - 1].t, `${type}: poses fora de ordem`);
      assert.ok(chor.keys[i].phase && chor.keys[i].phase.length > 3, `${type}: fase sem descrição`);
    }

    const { ctx, calls } = makeContext();
    for (const p of progressPoints) {
      const sample = sampleMove(type, p);
      assert.equal(sample.type, type);
      assert.ok(sample.phase && sample.phase.length > 3, `${type}@${p}: fase vazia`);
      const numbers = collectNumbers({ att: sample.att, def: sample.def });
      assert.ok(numbers.length > 20, `${type}@${p}: pose incompleta`);
      assert.ok(numbers.every(Number.isFinite), `${type}@${p}: pose contém valores não finitos`);
      const impactElapsed = chor.impactAt != null ? (p - chor.impactAt) * chor.duration : -1;
      if (chor.impactAt != null && p >= chor.impactAt && impactElapsed <= 0.55) {
        assert.ok(sample.impact, `${type}@${p}: impacto deveria estar ativo`);
        assert.ok(Number.isFinite(sample.impact.progress) && sample.impact.progress >= 0 && sample.impact.progress <= 1);
      } else {
        assert.equal(sample.impact, null, `${type}@${p}: não deveria haver impacto fora da janela`);
      }
    }

    const before = calls.length;
    for (const p of progressPoints) {
      const sample = renderScene(ctx, 640, 360, type, p, { userYaw: 0.3, userPitch: 0.1 });
      assert.equal(sample.type, type);
    }
    assert.ok(calls.length - before > 500, `${type}: renderização deveria desenhar muitos elementos`);
    const drawnNames = new Set(calls.slice(before).map((call) => call.name));
    for (const needed of ["fill", "stroke", "fillText", "beginPath", "arc", "createRadialGradient"]) {
      assert.ok(drawnNames.has(needed), `${type}: renderização não usou ${needed}`);
    }
  }

  assert.equal(resolveAnimType("moonsault"), "moonsault");
  assert.equal(resolveAnimType("aerial"), "aerial");
  assert.equal(resolveAnimType("tipo-desconhecido"), "slam");
  assert.equal(resolveAnimType(""), "slam");
});

test("player 3D monta, reproduz, pausa, volta, busca, acelera, gira a câmera e reinicia", async () => {
  const { app, frames, advanceFrame } = await loadMoveStage();
  const player = makePlayer({ anim: "cutter", name: "Cross Rhodes" });

  assert.equal(app.mountMoveStages(makeRoot([player])), 1);
  const inst = player._moveStage;
  assert.ok(inst, "instância deve ser anexada ao elemento");
  assert.equal(inst.type, "cutter");
  assert.equal(inst.duration, 2.8);
  assert.equal(player.dataset.moveState, "paused");
  assert.equal(player.dataset.moveProgress, "0.000");
  assert.equal(player.controls["[data-move-play]"].textContent, "▶ Play");
  assert.equal(player.controls["[data-move-play]"].getAttribute("aria-pressed"), "false");
  assert.match(player.canvas.getAttribute("aria-label"), /Cross Rhodes/);
  assert.equal(player.canvas.width, 640);
  assert.equal(player.canvas.height, 360);
  assert.ok(player.canvas.calls.length > 100, "primeiro desenho deve renderizar a cena");
  assert.equal(inst.controls.scrub.value, "0");

  // Play
  const play = player.controls["[data-move-play]"];
  const back = player.controls['[data-move-step="back"]'];
  const reset = player.controls["[data-move-reset]"];
  const speed = player.controls["[data-move-speed]"];
  const scrub = player.controls[".move-scrub"];

  play.dispatch("click");
  assert.equal(inst.playing, true);
  assert.equal(player.dataset.moveState, "playing");
  assert.equal(play.textContent, "⏸ Pausar");
  assert.equal(play.getAttribute("aria-pressed"), "true");
  assert.ok(frames.length >= 1, "play deve solicitar um frame");

  // Avança dois frames: o primeiro fixa o relógio (dt 0), o segundo soma 50 ms (dt limitado a 0.05 s).
  assert.equal(advanceFrame(1000), true);
  const afterFirst = inst.t;
  assert.equal(advanceFrame(1100), true);
  const expected = 0.05 / inst.duration;
  assert.ok(Math.abs((inst.t - afterFirst) - expected) < 1e-6, `avanço inesperado: ${inst.t - afterFirst}`);
  assert.ok(frames.length >= 1, "enquanto reproduz, deve continuar agendando frames");

  // Pausa
  play.dispatch("click");
  assert.equal(inst.playing, false);
  assert.equal(player.dataset.moveState, "paused");
  assert.equal(play.textContent, "▶ Play");
  assert.equal(play.getAttribute("aria-pressed"), "false");
  const pausedAt = inst.t;
  advanceFrame(1200);
  assert.equal(inst.t, pausedAt, "pausado não pode avançar o tempo");

  // Voltar um trecho
  back.dispatch("click");
  assert.ok(Math.abs(inst.t - Math.max(0, pausedAt - 0.1)) < 1e-9);
  assert.equal(inst.playing, false);

  // Barra do tempo (scrub)
  scrub.value = "750";
  scrub.dispatch("input", { target: scrub });
  assert.ok(Math.abs(inst.t - 0.75) < 1e-9);
  assert.equal(player.dataset.moveProgress, "0.750");
  const phaseAt75 = player.controls["[data-move-phase]"].textContent;
  assert.ok(phaseAt75.length > 3);
  assert.match(player.controls["[data-move-time]"].textContent, /^2,1s \/ 2,8s$/);

  // Velocidade: 1x -> 1,5x -> 0,5x -> 1x
  assert.equal(speed.textContent, "1x");
  speed.dispatch("click");
  assert.equal(inst.speed, 1.5);
  assert.equal(speed.textContent, "1,5x");
  speed.dispatch("click");
  assert.equal(inst.speed, 0.5);
  assert.equal(speed.textContent, "0,5x");
  speed.dispatch("click");
  assert.equal(inst.speed, 1);
  assert.equal(speed.textContent, "1x");

  // Arrastar para girar a câmera
  player.canvas.dispatch("pointerdown", { clientX: 100, clientY: 100, pointerId: 1 });
  player.canvas.dispatch("pointermove", { clientX: 170, clientY: 110 });
  assert.ok(Math.abs(inst.state.userYaw - 0.63) < 1e-9, `yaw: ${inst.state.userYaw}`);
  assert.ok(Math.abs(inst.state.userPitch - 0.06) < 1e-9, `pitch: ${inst.state.userPitch}`);
  player.canvas.dispatch("pointerup", {});
  player.canvas.dispatch("pointermove", { clientX: 400, clientY: 400 });
  assert.ok(Math.abs(inst.state.userYaw - 0.63) < 1e-9, "sem botão pressionado a câmera não deve girar");
  player.canvas.dispatch("dblclick", {});
  assert.equal(inst.state.userYaw, 0);
  assert.equal(inst.state.userPitch, 0);

  // Teclado no canvas
  scrub.value = "500";
  scrub.dispatch("input", { target: scrub });
  player.canvas.dispatch("keydown", { key: "ArrowRight" });
  assert.ok(Math.abs(inst.t - 0.55) < 1e-9);
  player.canvas.dispatch("keydown", { key: "ArrowLeft" });
  assert.ok(Math.abs(inst.t - 0.5) < 1e-9);
  player.canvas.dispatch("keydown", { key: "Home" });
  assert.equal(inst.t, 0);

  // Reiniciar
  scrub.value = "600";
  scrub.dispatch("input", { target: scrub });
  reset.dispatch("click");
  assert.equal(inst.t, 0);
  assert.equal(inst.playing, false);
  assert.equal(inst.state.userYaw, 0);
  assert.equal(inst.state.userPitch, 0);
  assert.equal(player.dataset.moveState, "paused");
  assert.equal(player.dataset.moveProgress, "0.000");
  assert.equal(play.textContent, "▶ Play");
  assert.equal(scrub.value, "0");

  // Fim da animação e repetição
  scrub.value = "980";
  scrub.dispatch("input", { target: scrub });
  play.dispatch("click");
  assert.equal(inst.playing, true);
  let timestamp = 2000;
  for (let i = 0; i < 8 && inst.playing; i += 1) {
    assert.equal(advanceFrame(timestamp), true);
    timestamp += 60;
  }
  assert.equal(inst.t, 1);
  assert.equal(inst.playing, false);
  assert.equal(player.dataset.moveState, "ended");
  assert.equal(player.dataset.moveProgress, "1.000");
  assert.equal(play.textContent, "↻ Repetir");

  // Repetir do fim recomeça do zero
  play.dispatch("click");
  assert.equal(inst.t, 0);
  assert.equal(inst.playing, true);
  assert.equal(player.dataset.moveState, "playing");
  play.dispatch("click");
  assert.equal(inst.playing, false);
});

test("remontagem atualiza o tipo sem duplicar instâncias e limpa elementos desconectados", async () => {
  const { app } = await loadMoveStage();
  const player = makePlayer({ anim: "slam", name: "Powerbomb" });
  const other = makePlayer({ anim: "spear", name: "Spear", kind: "Signature" });

  const root = makeRoot([player, other]);
  assert.equal(app.mountMoveStages(root), 2);
  assert.equal(app.getMoveStageInstances().size, 2);
  const firstInstance = player._moveStage;
  assert.equal(firstInstance.type, "slam");

  // Remontar atualiza o dataset sem criar outra instância.
  player.dataset.moveAnim = "powerbomb";
  player.dataset.moveName = "Powerbomb Modificado";
  assert.equal(app.mountMoveStages(root), 2);
  assert.equal(app.getMoveStageInstances().size, 2);
  assert.equal(player._moveStage, firstInstance, "não deve recriar a instância");
  assert.equal(firstInstance.type, "powerbomb");
  assert.match(player.canvas.getAttribute("aria-label"), /Powerbomb Modificado/);

  // O próprio elemento pode ser passado como raiz.
  const single = makePlayer({ anim: "kick", name: "Claymore Kick" });
  assert.equal(app.mountMoveStages(single), 1);
  assert.equal(single._moveStage.type, "kick");
  assert.equal(app.getMoveStageInstances().size, 3);

  // Elemento removido do DOM é descartado na próxima montagem.
  player.isConnected = false;
  assert.equal(app.mountMoveStages(makeRoot([other])), 1);
  assert.equal(app.getMoveStageInstances().size, 2);
  assert.equal(player._moveStage, undefined, "instância antiga deve ser liberada");
  assert.equal(app.getMoveStageInstances().has(player), false);

  // destroyMoveStages limpa tudo e cancela o loop.
  app.destroyMoveStages();
  assert.equal(app.getMoveStageInstances().size, 0);
  assert.equal(other._moveStage, undefined);
  assert.equal(single._moveStage, undefined);
});
