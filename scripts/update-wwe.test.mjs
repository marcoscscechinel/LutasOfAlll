import assert from "node:assert/strict";
import test from "node:test";
import {
  dateIsoFromPortugueseLabel,
  decodeHtml,
  extractMatchesFromHtml,
  fetchJson,
  fetchLatestWeeklyMatches,
  isResultsTitle,
  replaceArrayConstant,
  resolveGoogleNewsUrl,
  updatePastEvents
} from "./update-wwe.mjs";

test("fetchJson parses response text once and sets a timeout", async () => {
  const originalFetch = globalThis.fetch;
  let textReads = 0;
  let signal;
  globalThis.fetch = async (_url, options) => {
    signal = options.signal;
    return {
      ok: true,
      text: async () => {
        textReads++;
        return '{"ok":true}';
      }
    };
  };

  try {
    assert.deepEqual(await fetchJson("https://example.test/data"), { ok: true });
    assert.equal(textReads, 1);
    assert.ok(signal instanceof AbortSignal);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("fetchJson reports malformed JSON without rereading the response", async () => {
  const originalFetch = globalThis.fetch;
  let textReads = 0;
  globalThis.fetch = async () => ({
    ok: true,
    text: async () => {
      textReads++;
      return "{invalid";
    }
  });

  try {
    await assert.rejects(fetchJson("https://example.test/data"), /Invalid JSON/);
    assert.equal(textReads, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("weekly result detection accepts a date between show and results", () => {
  assert.equal(isResultsTitle("WWE Raw 12/14/26 Results W/ Live Updates", "raw"), true);
  assert.equal(isResultsTitle("WWE SmackDown 12/11/26 Results", "smackdown"), true);
  assert.equal(isResultsTitle("WWE Raw Preview 12/14/26", "raw"), false);
});

test("updater surfaces total feed outage and tolerates one available feed", async () => {
  const data = {
    roster: [],
    weeklyMatches: [],
    matchHistory: []
  };
  let attempts = 0;

  await assert.rejects(fetchLatestWeeklyMatches(data, async () => {
    attempts++;
    throw new Error("network unavailable");
  }), /All weekly match-result feeds are unavailable/);
  assert.equal(attempts, 4);

  await assert.rejects(
    fetchLatestWeeklyMatches(data, async () => "<rss><channel></channel></rss>"),
    /No current Raw or SmackDown result articles found/
  );
});

test("weekly updater fetches the result article when the RSS body only has a summary", async () => {
  const feed = `<rss><channel><item>
    <title>WWE Raw 12/14/26 Results W/ Live Updates</title>
    <link>https://example.test/raw-results</link>
    <pubDate>Mon, 14 Dec 2026 10:00:00 GMT</pubDate>
    <description>Live results from WWE Raw.</description>
  </item></channel></rss>`;
  const article = `<article><ul>
    <li>Sami Zayn def. Kevin Owens to retain the WWE Championship</li>
    <li>Bayley &amp; Stephanie Vaquer def. Raquel Rodriguez &amp; Roxanne Perez</li>
  </ul></article>`;
  const data = {
    roster: [{ name: "Sami Zayn" }, { name: "Kevin Owens" }, { name: "Bayley" }, { name: "Stephanie Vaquer" }],
    weeklyMatches: [],
    matchHistory: []
  };
  const fetched = [];

  const updated = await fetchLatestWeeklyMatches(data, async (url) => {
    fetched.push(url);
    if (url === "https://www.wrestlinginc.com/feed/") return feed;
    if (url === "https://www.fightful.com/wrestling/rss.xml") throw new Error("HTTP 404");
    if (url === "https://example.test/raw-results") return article;
    if (url.startsWith("https://news.google.com/rss/search?")) return "<rss><channel></channel></rss>";
    throw new Error(`Unexpected URL: ${url}`);
  });

  assert.equal(updated, true);
  assert.ok(fetched.includes("https://example.test/raw-results"));
  assert.equal(data.weeklyMatches.length, 2);
  assert.equal(data.weeklyMatches[0].winnerLabel, "Sami Zayn");
  assert.equal(data.weeklyMatches[0].loserLabel, "Kevin Owens");
});

test("result parser extracts outcomes from article paragraphs and tables", () => {
  const html = `<article>
    <p>Sami Zayn defeated Kevin Owens to retain the WWE Championship.</p>
    <table><tr><td>Bayley &amp; Stephanie Vaquer</td><td>def.</td><td>Raquel Rodriguez &amp; Roxanne Perez</td></tr></table>
  </article>`;
  const matches = extractMatchesFromHtml(html, "raw", "Monday Night Raw", "14/12/2026", [
    "Sami Zayn", "Kevin Owens", "Bayley", "Stephanie Vaquer", "Raquel Rodriguez", "Roxanne Perez"
  ]);

  assert.equal(matches.length, 2);
  assert.deepEqual(matches[0].winners, ["Sami Zayn"]);
  assert.deepEqual(matches[0].losers, ["Kevin Owens"]);
  assert.deepEqual(matches[1].winners, ["Bayley", "Stephanie Vaquer"]);
  assert.deepEqual(matches[1].losers, ["Raquel Rodriguez", "Roxanne Perez"]);
});

test("result parser ignores unrelated recaps and deduplicates social embeds", () => {
  const html = `<article>
    <p>4 Next Steps For Kevin Owens After His WWE Wrestlepalooza Loss Kevin Owens keeps beating the men in his way. He cannot beat Sami Zayn and the help Zayn brings with […] Sportsnaut</p>
    <p>WWE Raw Results December 14, 2026: Bayley defeated Stephanie Vaquer to become #1 contender.</p>
    <li>Paige def. Blake Monroe</li>
    <p>Paige defeats Blake Monroe #SmackDown pic.twitter.com/example</p>
  </article>`;
  const matches = extractMatchesFromHtml(html, "smackdown", "Friday Night SmackDown", "11/12/2026", [
    "Kevin Owens", "Sami Zayn", "Bayley", "Stephanie Vaquer", "Paige"
  ]);

  assert.equal(matches.length, 1);
  assert.equal(matches[0].winnerLabel, "Paige");
  assert.equal(matches[0].loserLabel, "Blake Monroe");
});

test("result parser retains unlisted teammates beside known roster members", () => {
  const html = "<li>Carmelo Hayes &amp; Cruz Montana def. Los Americanos</li>";
  const matches = extractMatchesFromHtml(html, "raw", "Monday Night Raw", "14/12/2026", [
    "Carmelo Hayes", "Los Americanos"
  ]);

  assert.deepEqual(matches[0].winners, ["Carmelo Hayes", "Cruz Montana"]);
});

test("HTML entity decoding handles numeric, hex and double-encoded punctuation", () => {
  assert.equal(
    decodeHtml("Cody&#8217;s &quot;title&quot; &#x2014; &amp;nbsp;ok"),
    'Cody’s "title" — ok'
  );
  assert.equal(decodeHtml("Sami Zayn&amp;#8217;s win &ndash; Raw"), "Sami Zayn’s win – Raw");
});

test("result parser decodes numeric entities in match labels", () => {
  const html = "<li>Bayley&#8217;s team def. Raquel Rodriguez &amp; Roxanne Perez</li>";
  const matches = extractMatchesFromHtml(html, "raw", "Monday Night Raw", "14/12/2026", [
    "Bayley", "Raquel Rodriguez", "Roxanne Perez"
  ]);

  assert.equal(matches.length, 1);
  assert.equal(matches[0].winnerLabel, "Bayley’s team");
  assert.match(matches[0].summary, /Bayley’s team/);
});

test("Google News RSS links resolve to the original publisher article", async () => {
  const articleUrl = "https://example.test/wwe-raw-results";
  const googleUrl = "https://news.google.com/rss/articles/test-article?oc=5";
  const calls = [];
  const resolved = await resolveGoogleNewsUrl(googleUrl, async (url, options = {}) => {
    calls.push({ url, options });
    if (url === "https://news.google.com/articles/test-article") {
      return '<div data-n-a-sg="signature" data-n-a-ts="12345"></div>';
    }
    if (url === "https://news.google.com/_/DotsSplashUi/data/batchexecute") {
      assert.equal(options.method, "POST");
      assert.match(options.body, /garturlreq/);
      return `)]}'\n${JSON.stringify([["wrb.fr", "Fbv4je", JSON.stringify(["garturlres", articleUrl, 1])]])}`;
    }
    throw new Error(`Unexpected URL: ${url}`);
  });

  assert.equal(resolved, articleUrl);
  assert.equal(calls.length, 2);
});

test("updater fails visibly when result articles cannot be parsed", async () => {
  const feed = `<rss><channel><item>
    <title>WWE Raw Results 12/14/26</title>
    <link>https://example.test/raw-results</link>
  </item></channel></rss>`;

  await assert.rejects(
    fetchLatestWeeklyMatches({ roster: [], weeklyMatches: [], matchHistory: [] }, async (url) => {
      if (url === "https://www.wrestlinginc.com/feed/") return feed;
      if (url === "https://example.test/raw-results") return "<article>No result details</article>";
      if (url.startsWith("https://news.google.com/rss/search?")) return "<rss><channel></channel></rss>";
      throw new Error("HTTP 404");
    }),
    /Result articles were found.*no match outcomes could be extracted/
  );
});

test("Portuguese match dates get ISO values and expired matches are removed", () => {
  assert.equal(dateIsoFromPortugueseLabel("11 de dezembro de 2026 • Perth"), "2026-12-11");
  assert.equal(dateIsoFromPortugueseLabel("31 de fevereiro de 2026"), null);

  const data = {
    ples: [{
      status: "upcoming",
      dateIso: "2026-12-12",
      date: "12 de dezembro de 2026",
      description: "Próximo PLE da WWE.",
      matches: [{ result: "Em breve (12/12/2026)" }]
    }],
    upcomingMatches: [
      { date: "11 de dezembro de 2026" },
      { date: "16 de dezembro de 2026" },
      { date: "Abril de 2027" }
    ]
  };

  assert.equal(updatePastEvents(data, "2026-12-15"), true);
  assert.equal(data.ples[0].status, "past");
  assert.equal(data.ples[0].description, "Evento realizado em 12 de dezembro de 2026; resultados detalhados não informados.");
  assert.equal(data.ples[0].matches[0].result, "Resultado não informado");
  assert.deepEqual(data.upcomingMatches, [
    { date: "16 de dezembro de 2026", dateIso: "2026-12-16" },
    { date: "Abril de 2027" }
  ]);
});

test("data.js array sync keeps the rest of the fallback file intact", () => {
  const source = "const UPCOMING_MATCHES = [{ old: true }];\nconst OTHER = true;\n";
  const result = replaceArrayConstant(source, "UPCOMING_MATCHES", [{ dateIso: "2026-12-16" }]);
  assert.match(result, /"dateIso": "2026-12-16"/);
  assert.match(result, /const OTHER = true;/);
});

test("fallback generator writes every constant with valid JavaScript", async () => {
  const { renderFallbackData, FALLBACK_CONSTANTS } = await import("./lib/fallback-data.mjs");
  const source = renderFallbackData({
    updatedAt: "2026-12-16",
    statusUpdates: [],
    wrestlerImages: {},
    showImages: {},
    champions: [],
    roster: [],
    weeklyMatches: [],
    matchHistory: [],
    upcomingMatches: [],
    ples: [],
    feuds: [],
    tagTeams: [],
    groups: []
  });
  for (const name of FALLBACK_CONSTANTS) {
    assert.match(source, new RegExp(`^const\\s+${name}\\b`, "m"));
  }
  assert.match(source, /const DATA_UPDATED_AT = "2026-12-16";/);
  assert.doesNotThrow(() => new Function(source));
});
