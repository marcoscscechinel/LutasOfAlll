import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));

async function loadNewsPt() {
  const code = await fs.readFile(path.join(root, "src", "js", "data", "news-pt.js"), "utf8");
  const app = {};
  vm.runInNewContext(code, { window: { WWEApp: app } }, { filename: "news-pt.js" });
  return app;
}

test("toda notícia em inglês de data/news.json é exibida em PT-BR", async () => {
  const app = await loadNewsPt();
  const news = JSON.parse(await fs.readFile(path.join(root, "data", "news.json"), "utf8"));

  assert.ok(news.items.length > 0, "news.json deve conter notícias");
  let translatedCount = 0;

  for (const item of news.items) {
    const result = app.translateNewsItem(item);
    assert.equal(result.originalTitle, item.title);
    assert.equal(result.originalSummary, item.summary || "");

    if (app.isEnglishNewsText(item.title)) {
      assert.notEqual(result.title, item.title, `manchete sem tradução: ${item.title}`);
      assert.equal(app.isEnglishNewsText(result.title), false, `manchete ainda em inglês: ${result.title}`);
      assert.equal(result.translatedTitle, true);
    }
    if (app.isEnglishNewsText(item.summary)) {
      assert.notEqual(result.summary, item.summary, `resumo sem tradução: ${item.summary}`);
      assert.equal(app.isEnglishNewsText(result.summary), false, `resumo ainda em inglês: ${result.summary}`);
      assert.equal(result.translatedSummary, true);
    }
    assert.equal(app.isEnglishNewsText(result.title), false, `manchete final em inglês: ${result.title}`);
    if (result.summary) {
      assert.equal(app.isEnglishNewsText(result.summary), false, `resumo final em inglês: ${result.summary}`);
    }
    if (result.translated) translatedCount += 1;
  }

  assert.ok(translatedCount >= 15, `esperava ao menos 15 notícias traduzidas, veio ${translatedCount}`);
});

test("notícias que já estão em português passam intactas", async () => {
  const app = await loadNewsPt();
  const item = {
    title: "Novos combates anunciados para o próximo SmackDown",
    summary: "A WWE confirmou duas novas lutas para a edição da próxima sexta-feira."
  };
  const result = app.translateNewsItem(item);

  assert.equal(result.title, item.title);
  assert.equal(result.summary, item.summary);
  assert.equal(result.translated, false);
  assert.equal(result.translatedTitle, false);
  assert.equal(result.translatedSummary, false);
});

test("traduz a manchete de luta de trios e variações futuras", async () => {
  const app = await loadNewsPt();

  assert.equal(
    app.translateNewsTitle("WWE Raw (28/12/2026): Six-Man Tag Team Match"),
    "WWE Raw (28/12/2026): luta de trios"
  );

  const future = app.translateNewsTitle("WWE Raw (04/01/2027): Six-Man Tag Team Match");
  assert.match(future, /luta de trios/);
  assert.doesNotMatch(future, /six-man|tag team match/i);
  assert.equal(app.isEnglishNewsText(future), false);
});

test("regras de fallback traduzem vocabulário comum de notícias de wrestling", async () => {
  const app = await loadNewsPt();
  const cases = [
    {
      input: "WWE SmackDown results: new champions crowned and title changes",
      expected: [/resultados/i, /novos campeões coroados/i, /mudança de título/i],
      forbidden: /\b(results|new champions|crowned|title changes)\b/i
    },
    {
      input: "WWE Raw results: Jacob Fatu returns and attacks Seth Rollins",
      expected: [/resultados/i, /Jacob Fatu retorna/i, /ataca Seth Rollins/i],
      forbidden: /\b(returns|attacks)\b/i
    },
    {
      input: "Former WWE star announces debut at Royal Rumble",
      expected: [/Ex-estrela da WWE/i, /anuncia/i, /estreia/i],
      forbidden: /\b(Former|star|announces|debut)\b/i
    },
    {
      input: "WWE announces new championship match for next week",
      expected: [/anuncia/i, /campeonato/i, /luta/i, /próxima semana/i],
      forbidden: /\b(announces|championship|match|next week)\b/i
    },
    {
      input: "WWE star says he is leaving the door open for return to the ring",
      expected: [/diz que está/i, /deixando a porta aberta/i, /retorno aos ringues/i],
      forbidden: /\b(says|leaving|door open|return to the ring)\b/i
    },
    {
      input: "Big Cass reflects on 2018 WWE release, says Vince McMahon left door open for return",
      expected: [/relembra/i, /demissão/i, /deixou a porta aberta/i],
      forbidden: /\b(reflects|release|left door open)\b/i
    }
  ];

  for (const { input, expected, forbidden } of cases) {
    const output = app.translateNewsTitle(input);
    for (const pattern of expected) {
      assert.match(output, pattern, `saída inesperada para "${input}": ${output}`);
    }
    assert.doesNotMatch(output, forbidden, `sobrou inglês em "${input}": ${output}`);
  }
});

test("traduções de fallback não corrompem palavras portuguesas com acento", async () => {
  const app = await loadNewsPt();
  const output = app.translateNewsTitle("WWE SmackDown results: new champions crowned and title changes");

  assert.match(output, /mudança de título/);
  assert.doesNotMatch(output, /mudançum|mudançum/i);
});

test("detecta inglês, normaliza chaves e usa o mapa de resumos", async () => {
  const app = await loadNewsPt();

  assert.equal(app.isEnglishNewsText("WWE Raw results: new champions crowned"), true);
  assert.equal(app.isEnglishNewsText("Novos combates anunciados para o próximo SmackDown"), false);
  assert.equal(app.isEnglishNewsText(""), false);
  assert.equal(app.isEnglishNewsText("WWE Raw (28/12/2026): luta de trios"), false);

  assert.equal(
    app.normalizeNewsKey("  WWE RAW 12/28/2026: 3 Things We Hated & 3 Things We Loved  "),
    "wwe raw 12/28/2026: 3 things we hated & 3 things we loved"
  );
  assert.equal(app.normalizeNewsKey("WWE’s The Rock"), "wwe's the rock");
  assert.equal(app.normalizeNewsKey("“WWE Raw!”"), "\"wwe raw!\"");

  // A busca exata ignora caixa, acentos e espaços extras.
  assert.equal(
    app.translateNewsTitle("  WWE RAW 12/28/2026: 3 THINGS WE HATED & 3 THINGS WE LOVED "),
    "WWE RAW 12/28/2026: 3 coisas que odiamos e 3 coisas que amamos"
  );

  const summary =
    "on the last monday night of the year, here are three things we hated and three things we loved about the 12/28/26 episode of \"wwe raw!\"";
  assert.equal(
    app.translateNewsSummary(summary),
    "Na última segunda-feira do ano, confira três coisas que odiamos e três coisas que amamos no episódio de 28/12/2026 do \"WWE Raw\"!"
  );
  assert.equal(app.translateNewsToPt(summary), app.translateNewsSummary(summary));
  assert.equal(app.translateNewsSummary(""), "");
  assert.equal(app.translateNewsSummary("   "), "");
  assert.equal(app.translateNewsItem({ title: "WWE Raw (28/12/2026): Six-Man Tag Team Match" }).summary, "");
});
