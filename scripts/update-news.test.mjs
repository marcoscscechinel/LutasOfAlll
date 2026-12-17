import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { collectNews, parseFeed, updateNews, validateNews } from "./update-news.mjs";

const now = new Date("2026-12-15T12:00:00Z");
const feedXml = `<rss><channel><item>
  <title><![CDATA[WWE Raw 12/14/26 Results - Wrestling Inc.]]></title>
  <link>https://example.test/raw-results</link>
  <pubDate>Mon, 14 Dec 2026 10:00:00 GMT</pubDate>
  <description>WWE Raw results and highlights.</description>
</item></channel></rss>`;

test("news collector includes recent results and tolerates a failed secondary source", async () => {
  const output = await collectNews({
    windowDays: 8,
    maxItems: 10,
    sources: [
      { name: "Unavailable", url: "offline" },
      { name: "Wrestling Inc.", url: "online" }
    ]
  }, {
    now,
    fetcher: async (url) => {
      if (url === "offline") throw new Error("network unavailable");
      return feedXml;
    }
  });

  assert.equal(output.items.length, 1);
  assert.equal(output.items[0].category, "resultados");
  assert.equal(output.items[0].publishedAt, "2026-12-14T10:00:00.000Z");
  assert.equal(output.sources[0].status, "erro");
  assert.equal(output.sources[1].status, "ok");
});

test("news updater preserves news.json when every feed is unavailable", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "news-updater-test-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const configPath = path.join(dir, "sources.json");
  const outputPath = path.join(dir, "news.json");
  const previous = '{"generatedAt":"previous","items":[{"title":"keep me"}]}\n';
  await fs.writeFile(configPath, JSON.stringify({
    windowDays: 8,
    maxItems: 10,
    sources: [{ name: "Unavailable", url: "offline" }]
  }));
  await fs.writeFile(outputPath, previous);

  await assert.rejects(
    updateNews({
      configPath,
      outputPath,
      now,
      fetcher: async () => { throw new Error("network unavailable"); }
    }),
    /All news feeds are unavailable/
  );
  assert.equal(await fs.readFile(outputPath, "utf8"), previous);
});

test("news updater does not replace existing news with an empty result", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "news-updater-test-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const configPath = path.join(dir, "sources.json");
  const outputPath = path.join(dir, "news.json");
  const previous = '{"generatedAt":"previous","items":[{"title":"keep me"}]}\n';
  await fs.writeFile(configPath, JSON.stringify({
    windowDays: 8,
    maxItems: 10,
    sources: [{ name: "Empty", url: "empty" }]
  }));
  await fs.writeFile(outputPath, previous);

  await assert.rejects(
    updateNews({
      configPath,
      outputPath,
      now,
      fetcher: async () => "<rss><channel><item><title>WWE</title></item></channel></rss>"
    }),
    /No recent news items/
  );
  assert.equal(await fs.readFile(outputPath, "utf8"), previous);
});

test("feed parser decodes astral numeric entities without breaking characters", () => {
  const [entry] = parseFeed(`<rss><channel><item>
    <title>WWE &#128293; results &amp; highlights - Wrestling Inc.</title>
    <link>https://example.test/raw-results</link>
    <source>Wrestling Inc.</source>
  </item></channel></rss>`);

  assert.equal(entry.title, "WWE 🔥 results & highlights");
});

test("news validation rejects URLs with embedded credentials", () => {
  const output = {
    generatedAt: "2026-12-15T12:00:00.000Z",
    windowDays: 8,
    counts: { total: 1, noticias: 1 },
    sources: [{ name: "Wrestling Inc.", status: "ok", items: 1 }],
    items: [{
      title: "WWE Raw results and highlights",
      url: "https://user:secret@example.test/raw-results",
      source: "Wrestling Inc.",
      publishedAt: "2026-12-14T10:00:00.000Z",
      category: "resultados",
      summary: "Resumo."
    }]
  };

  assert.throws(() => validateNews(output), /items\[0\]\.url inválida/);
});

test("news updater preserves existing JSON when generated entries fail validation", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "news-updater-test-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const configPath = path.join(dir, "sources.json");
  const outputPath = path.join(dir, "news.json");
  const previous = '{"generatedAt":"previous","items":[{"title":"keep me"}]}\n';
  await fs.writeFile(configPath, JSON.stringify({
    windowDays: 8,
    maxItems: 10,
    sources: [{ name: "Untrusted", url: "feed" }]
  }));
  await fs.writeFile(outputPath, previous);

  await assert.rejects(
    updateNews({
      configPath,
      outputPath,
      now,
      fetcher: async () => `<rss><channel><item>
        <title>WWE Raw results with an invalid link</title>
        <link>javascript:alert(1)</link>
      </item></channel></rss>`
    }),
    /items\[0\]\.url inválida/
  );
  assert.equal(await fs.readFile(outputPath, "utf8"), previous);
});

test("news updater preserves recent items from a failed source when another source succeeds", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "news-updater-test-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const configPath = path.join(dir, "sources.json");
  const outputPath = path.join(dir, "news.json");
  await fs.writeFile(configPath, JSON.stringify({
    windowDays: 8,
    maxItems: 10,
    sources: [
      { name: "POST Wrestling", url: "offline" },
      { name: "Wrestling Inc.", url: "online" }
    ]
  }));
  await fs.writeFile(outputPath, JSON.stringify({
    generatedAt: "2026-12-14T10:00:00.000Z",
    windowDays: 8,
    counts: { total: 1, noticias: 1 },
    sources: [],
    items: [
      {
        title: "WWE SmackDown preview and backstage notes",
        url: "https://example.test/post-smackdown",
        source: "POST Wrestling",
        publishedAt: "2026-12-14T09:00:00.000Z",
        category: "noticias",
        summary: "Preserved headline from failed source."
      }
    ]
  }));

  await updateNews({
    configPath,
    outputPath,
    now,
    fetcher: async (url) => {
      if (url === "offline") throw new Error("timeout");
      return feedXml;
    }
  });

  const saved = JSON.parse(await fs.readFile(outputPath, "utf8"));
  assert.equal(saved.items.length, 2);
  assert.ok(saved.items.some((item) => item.source === "POST Wrestling"));
  assert.ok(saved.items.some((item) => item.source === "Wrestling Inc."));
  assert.equal(saved.sources.find((s) => s.name === "POST Wrestling")?.status, "erro");
});
