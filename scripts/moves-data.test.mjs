import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));

async function loadMovesData() {
  const code = await fs.readFile(path.join(root, "src", "js", "data", "moves-data.js"), "utf8");
  const app = {};
  vm.runInNewContext(code, { window: { WWEApp: app } }, { filename: "moves-data.js" });
  return app;
}

async function loadRoster() {
  const data = JSON.parse(await fs.readFile(path.join(root, "data", "data.json"), "utf8"));
  return data.roster.map((wrestler) => wrestler.name);
}

function splitAliases(alsoKnownAs) {
  return String(alsoKnownAs || "")
    .split(/\s*[;/]\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
}

test("cobre todos os lutadores do elenco com finishers, signatures e histórico em PT-BR", async () => {
  const app = await loadMovesData();
  const roster = await loadRoster();
  const validTypes = new Set(app.MOVE_ANIM_TYPES);

  assert.equal(roster.length, 85, "o elenco atual tem 85 lutadores");
  assert.deepEqual(
    [...app.listWrestlersWithMoves()].sort(),
    [...roster].sort(),
    "os dados de golpes devem ter exatamente os mesmos nomes do elenco"
  );
  assert.equal(app.MOVE_ANIM_TYPES.length, 17);

  for (const name of roster) {
    const entry = app.WRESTLER_MOVES[name];
    assert.ok(entry, `sem dados de golpes para ${name}`);
    assert.ok(entry.finishers.length >= 1, `${name} sem finisher`);
    assert.ok((entry.signatures || []).length >= 1, `${name} sem signature`);

    const finisherNames = entry.finishers.map((move) => move.name);
    const signatureNames = (entry.signatures || []).map((move) => move.name);
    assert.equal(new Set(finisherNames).size, finisherNames.length, `${name} tem finisher duplicado`);
    assert.equal(new Set(signatureNames).size, signatureNames.length, `${name} tem signature duplicada`);
    for (const repeated of finisherNames) {
      assert.ok(!signatureNames.includes(repeated), `${name} repete ${repeated} como finisher e signature`);
    }

    const allMoves = [...entry.finishers, ...(entry.signatures || [])];
    const siblingNames = new Set(allMoves.map((move) => move.name.toLowerCase()));

    for (const move of allMoves) {
      assert.ok(move.name && move.name.trim().length > 0, `${name} tem golpe sem nome`);
      assert.ok(validTypes.has(move.animType), `${name} / ${move.name}: animType inválido (${move.animType})`);
      assert.ok(move.history && move.history.length >= 25, `${name} / ${move.name}: histórico curto demais`);
      assert.match(
        move.history,
        /\b(de|do|da|dos|das|no|na|nos|nas|em|para|com|que|por|pelo|pela|ao|aos|um|uma|e|o|a)\b/i,
        `${name} / ${move.name}: histórico não parece estar em português`
      );
      // Nomes próprios em inglês são permitidos, mas frases inglesas soltas não.
      assert.doesNotMatch(
        move.history,
        /\b(with|from|after|before|into|while|when|this|that|which|uses|used|was|were|is|are)\b/i,
        `${name} / ${move.name}: histórico contém palavras em inglês`
      );
    }

    for (const finisher of entry.finishers) {
      assert.ok(finisher.alsoKnownAs && finisher.alsoKnownAs.trim().length > 0, `${name} / ${finisher.name}: sem alsoKnownAs`);
      assert.notEqual(
        finisher.alsoKnownAs.trim().toLowerCase(),
        finisher.name.trim().toLowerCase(),
        `${name} / ${finisher.name}: alsoKnownAs apenas repete o nome`
      );
      const aliases = splitAliases(finisher.alsoKnownAs);
      assert.ok(aliases.length >= 1, `${name} / ${finisher.name}: lista de nomes alternativos vazia`);
      for (const alias of aliases) {
        assert.ok(alias.length >= 3, `${name} / ${finisher.name}: alias curto demais (${alias})`);
        assert.notEqual(alias.toLowerCase(), finisher.name.toLowerCase(), `${name} / ${finisher.name}: alias redundante`);
        assert.ok(
          !siblingNames.has(alias.toLowerCase()),
          `${name} / ${finisher.name}: alias "${alias}" colide com outro golpe da mesma ficha`
        );
      }
    }
  }
});

test("getWrestlerMoves devolve cópias normalizadas e mantém o fallback", async () => {
  const app = await loadMovesData();

  const cody = app.getWrestlerMoves("Cody Rhodes");
  assert.ok(cody.finishers.some((move) => move.name === "Cross Rhodes" && /Rolling Cutter/.test(move.alsoKnownAs)));
  assert.ok(cody.signatures.length >= 1);
  assert.ok(cody.signatures.every((move) => app.MOVE_ANIM_TYPES.includes(move.animType)));

  // Mutar o resultado não pode contaminar os dados globais.
  cody.finishers[0].name = "Alterado";
  cody.finishers.push({ name: "Extra", alsoKnownAs: "", animType: "slam", history: "x" });
  const again = app.getWrestlerMoves("Cody Rhodes");
  assert.notEqual(again.finishers[0].name, "Alterado");
  assert.equal(again.finishers.some((move) => move.name === "Extra"), false);

  // Espaços extras no nome são tolerados.
  assert.ok(app.getWrestlerMoves("  Sami Zayn  ").finishers.some((move) => move.name === "Helluva Kick"));

  // Fallback: remove entradas "A CONFERIR" e infere o tipo de animação.
  const fallback = app.getWrestlerMoves("Lutador Desconhecido", [
    "Alpha Slam",
    "Ghost Move [A CONFERIR]",
    "Beta Spear",
    ""
  ]);
  assert.deepEqual(fallback.finishers.map((move) => move.name), ["Alpha Slam", "Beta Spear"]);
  assert.deepEqual(fallback.finishers.map((move) => move.animType), ["slam", "spear"]);
  assert.ok(fallback.finishers.every((move) => move.history.length > 0));
  assert.equal(fallback.signatures.length, 0);

  const empty = app.getWrestlerMoves("Ninguém", []);
  assert.equal(empty.finishers.length, 0);
  assert.equal(empty.signatures.length, 0);
  const missing = app.getWrestlerMoves();
  assert.equal(missing.finishers.length, 0);
  assert.equal(missing.signatures.length, 0);
});

test("inferAnimType classifica golpes conhecidos e cai em slam como padrão", async () => {
  const app = await loadMovesData();

  const cases = {
    Spear: "spear",
    RKO: "cutter",
    "Cross Rhodes": "cutter",
    "Claymore Kick": "kick",
    "Guillotine Choke": "submission",
    Powerbomb: "powerbomb",
    "Piledriver": "driver",
    "DDT": "ddt",
    "German Suplex": "suplex",
    "Moonsault": "moonsault",
    "Top Rope Splash": "splash",
    "Buckshot Lariat": "strike",
    "Random Unknown Move": "slam"
  };

  for (const [moveName, expected] of Object.entries(cases)) {
    assert.equal(app.inferAnimType(moveName), expected, `tipo inesperado para ${moveName}`);
  }

  assert.equal(app.inferAnimType(""), "slam");
  assert.equal(app.inferAnimType(null), "slam");
});
