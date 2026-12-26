/**
 * Coleta manchetes das fontes configuradas e grava data/news.json.
 *
 * Roda no GitHub Actions e local: `node scripts/update-news.mjs`.
 * Sem dependências externas, sem chave de API. Uma fonte fora do ar não derruba as outras.
 */

import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { atomicWriteJson, readJsonFile } from "./lib/atomic-json.mjs";
import { resolveGoogleNewsUrl } from "./update-wwe.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG_PATH = path.join(ROOT, ".github", "news-sources.json");
const OUTPUT_PATH = path.join(ROOT, "data", "news.json");
const USER_AGENT = "PainelDeTudoBot/1.1 (+coleta semanal de noticias)";
const FETCH_TIMEOUT_MS = 20000;

/* Categorias na ordem de prioridade: troca de título vence evento, que vence resultado. */
const CATEGORY_RULES = [
  {
    id: "titulos",
    re: /(t[ií]tulo|cintur[ãa]o|championship|champion\b|campe[ãa]o|campe[ãa]s|title (?:change|win|match|defen)|defesa de t[ií]tulo|nov[oa]s? campe)/i
  },
  {
    id: "eventos",
    re: /(wrestlemania|royal rumble|summerslam|crown jewel|survivor series|money in the bank|elimination chamber|wrestlepalooza|premium live|pay-per-view|\bppv\b|\bple\b|payback|clash at the castle|bad blood|evento)/i
  },
  {
    id: "resultados",
    re: /(resultados?\b|results?\b|recap|highlights|resumo|melhores momentos|venceu|derrotou|vit[óo]ria)/i
  }
];

function decodeNumericEntity(_, code, radix) {
  const point = parseInt(code, radix);
  return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : "";
}

function decodeOnce(str) {
  return String(str || "")
    .replace(/&#(\d+);/g, (match, code) => decodeNumericEntity(match, code, 10))
    .replace(/&#x([0-9a-f]+);/gi, (match, code) => decodeNumericEntity(match, code, 16))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&hellip;/g, "…");
}

/* Feeds do Google Notícias vêm com escape duplo (&amp;nbsp;), então decodifica em dois passes. */
function decodeEntities(str) {
  return decodeOnce(decodeOnce(str)).replace(/\u00a0/g, " ");
}

function cleanPublisher(name) {
  return String(name || "").trim().replace(/^www\./i, "");
}

function stripCdata(str) {
  return String(str || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
}

function toPlainText(str) {
  return decodeEntities(stripCdata(str))
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function pickTag(block, ...names) {
  for (const name of names) {
    const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
    if (match) return match[1];
  }
  return "";
}

function pickAtomLink(block) {
  const alternate = block.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i);
  if (alternate) return decodeEntities(alternate[1]);
  const plain = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  return plain ? decodeEntities(plain[1]) : "";
}

/* Google Notícias devolve "<title> - <publisher>" no campo do título. */
function titleWithoutPublisher(title, publisher) {
  if (!publisher) return title;
  const suffix = new RegExp(`\\s+[-–|]\\s+${publisher.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "i");
  return title.replace(suffix, "").trim();
}

function normalizeKey(title) {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 90);
}

function classify(title) {
  for (const rule of CATEGORY_RULES) {
    if (rule.re.test(title)) return rule.id;
  }
  return "noticias";
}

function validIsoDateTime(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) {
    return false;
  }
  const date = new Date(value);
  return !Number.isNaN(date.valueOf()) && date.toISOString() === value;
}

function summarize(html, title = "") {
  const text = toPlainText(html).replace(/\s+([.,;:!?])/g, "$1");
  if (!text) return "";
  const clean = text.replace(/^(foto|imagem|crédito|credit)[:\s].*/i, "").trim();
  if (!clean) return "";
  if (title && normalizeKey(clean).startsWith(normalizeKey(title)) && clean.length <= title.length + 32) {
    return "";
  }
  if (clean.length <= 200) return clean;
  const slice = clean.slice(0, 197);
  const lastSpace = slice.lastIndexOf(" ");
  const bounded = lastSpace > 120 ? slice.slice(0, lastSpace) : slice;
  return `${bounded.trimEnd()}…`;
}

function parseFeed(xml) {
  const blocks = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  return blocks.map((block) => {
    const rawTitle = toPlainText(pickTag(block, "title"));
    const publisher = toPlainText(pickTag(block, "source"));
    const link = pickAtomLink(block) || toPlainText(pickTag(block, "link", "guid"));
    const dateRaw = toPlainText(pickTag(block, "pubDate", "published", "updated", "dc:date"));
    const description =
      pickTag(block, "content:encoded", "description", "summary", "content") || "";

    return {
      title: titleWithoutPublisher(rawTitle, publisher),
      url: link,
      publisher: cleanPublisher(publisher),
      publishedAt: dateRaw ? new Date(dateRaw) : null,
      summary: summarize(description, titleWithoutPublisher(rawTitle, publisher))
    };
  });
}

export function validateNews(output) {
  const errors = [];
  if (!output || typeof output !== "object" || Array.isArray(output)) {
    throw new Error("Notícias geradas têm que ser um objeto JSON.");
  }
  if (!validIsoDateTime(output.generatedAt)) {
    errors.push("generatedAt ausente ou inválido");
  }
  if (!Array.isArray(output.sources)) {
    errors.push("sources precisa ser uma lista");
  } else {
    for (const [index, source] of output.sources.entries()) {
      if (!source || typeof source.name !== "string" || !source.name.trim()) {
        errors.push(`sources[${index}].name ausente`);
      }
      if (!["ok", "erro"].includes(source.status)) errors.push(`sources[${index}].status inválido`);
      if (!Number.isInteger(source.items) || source.items < 0) errors.push(`sources[${index}].items inválido`);
    }
  }
  if (!output.counts || output.counts.total !== output.items?.length) {
    errors.push("counts.total não corresponde ao total de manchetes");
  }
  if (!Array.isArray(output.items) || output.items.length === 0) {
    errors.push("items precisa conter pelo menos uma notícia");
  } else {
    for (const [index, item] of output.items.entries()) {
      if (!item || typeof item !== "object") {
        errors.push(`items[${index}] inválido`);
        continue;
      }
      if (typeof item.title !== "string" || !item.title.trim()) errors.push(`items[${index}].title ausente`);
      if (typeof item.source !== "string" || !item.source.trim()) errors.push(`items[${index}].source ausente`);
      if (!["resultados", "eventos", "titulos", "noticias"].includes(item.category)) {
        errors.push(`items[${index}].category inválida`);
      }
      try {
        const url = new URL(item.url);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
        if (url.username || url.password) throw new Error();
      } catch {
        errors.push(`items[${index}].url inválida`);
      }
      if (item.publishedAt !== null && !validIsoDateTime(item.publishedAt)) {
        errors.push(`items[${index}].publishedAt inválida`);
      }
    }
  }
  if (errors.length) throw new Error(`Notícias geradas inválidas:\n- ${errors.join("\n- ")}`);
}

async function fetchFeed(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/rss+xml, application/atom+xml, text/xml" },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function resolveGoogleArticleUrls(items) {
  const resolved = [];
  for (const item of items) {
    if (!item || typeof item.url !== "string" || !item.url.includes("news.google.com/rss/articles/")) {
      resolved.push(item);
      continue;
    }
    try {
      const url = await resolveGoogleNewsUrl(item.url);
      if (typeof url === "string" && /^https?:\/\//i.test(url)) {
        resolved.push({ ...item, url });
      } else {
        resolved.push(item);
      }
    } catch {
      resolved.push(item);
    }
  }
  return resolved;
}

async function collectNews(config, { now = new Date(), fetcher = fetchFeed, previousItems = [] } = {}) {
  const windowDays = Number(config.windowDays) || 8;
  const maxItems = Number(config.maxItems) || 30;
  const cutoff = now.getTime() - windowDays * 24 * 60 * 60 * 1000;
  const excludeRe = config.excludeTitlePattern ? new RegExp(config.excludeTitlePattern, "i") : null;

  const sourceStatus = [];
  const collected = [];
  const sources = (config.sources || []).filter((source) => source.enabled !== false);
  if (sources.length === 0) throw new Error("No enabled news sources are configured.");

  for (const source of sources) {
    try {
      const xml = await fetcher(source.url);
      const entries = parseFeed(xml);
      if (!/<(?:item|entry)\b/i.test(xml)) throw new Error("Feed response contains no RSS/Atom entries.");
      let kept = 0;

      for (const entry of entries) {
        if (!entry.title || !entry.url) continue;
        if (entry.title.length < 15) continue;
        if (excludeRe && excludeRe.test(entry.title)) continue;
        if (entry.publishedAt && !Number.isNaN(entry.publishedAt.getTime())) {
          if (entry.publishedAt.getTime() < cutoff) continue;
        }
        collected.push({
          title: entry.title,
          url: entry.url,
          source: entry.publisher || source.name,
          publishedAt: entry.publishedAt && !Number.isNaN(entry.publishedAt.getTime())
            ? entry.publishedAt.toISOString()
            : null,
          category: classify(`${entry.title} ${entry.summary}`),
          summary: entry.summary,
          feed: source.name
        });
        kept += 1;
      }

      sourceStatus.push({ name: source.name, status: "ok", items: kept });
      console.log(`[ok] ${source.name}: ${kept} itens`);
    } catch (error) {
      sourceStatus.push({ name: source.name, status: "erro", items: 0, error: error.message });
      console.warn(`[erro] ${source.name}: ${error.message}`);
    }
  }

  if (!sourceStatus.some((source) => source.status === "ok")) {
    throw new Error("All news feeds are unavailable; keeping the existing news.json.");
  }

  const hasFailedSource = sourceStatus.some((source) => source.status === "erro");
  if (hasFailedSource && Array.isArray(previousItems) && previousItems.length > 0) {
    const freshKeys = new Set(collected.map((item) => normalizeKey(item.title)).filter(Boolean));
    for (const prev of previousItems) {
      if (!prev || typeof prev.title !== "string" || !prev.url || !prev.source) continue;
      if (prev.publishedAt) {
        const ts = Date.parse(prev.publishedAt);
        if (!Number.isNaN(ts) && ts < cutoff) continue;
      }
      const key = normalizeKey(prev.title);
      if (!key || freshKeys.has(key)) continue;
      freshKeys.add(key);
      collected.push({
        title: prev.title,
        url: prev.url,
        source: prev.source,
        publishedAt: prev.publishedAt ?? null,
        category: ["resultados", "eventos", "titulos", "noticias"].includes(prev.category)
          ? prev.category
          : classify(`${prev.title} ${prev.summary || ""}`),
        summary: typeof prev.summary === "string" ? prev.summary : ""
      });
    }
  }

  const seen = new Set();
  const items = collected
    .filter((item) => {
      const key = normalizeKey(item.title);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => {
      const dateA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
      const dateB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
      return dateB - dateA;
    })
    .slice(0, maxItems)
    .map(({ feed, ...rest }) => rest);

  if (items.length === 0) {
    throw new Error("No recent news items were collected; keeping the existing news.json.");
  }

  const counts = items.reduce(
    (acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    },
    { total: items.length }
  );

  return {
    generatedAt: now.toISOString(),
    windowDays,
    counts,
    sources: sourceStatus,
    items
  };
}

async function updateNews({
  configPath = CONFIG_PATH,
  outputPath = OUTPUT_PATH,
  now = new Date(),
  fetcher = fetchFeed
} = {}) {
  const config = await readJsonFile(configPath);
  let previous = null;
  try {
    previous = await readJsonFile(outputPath);
  } catch {
    previous = null;
  }
  let previousItems = [];
  if (previous && Array.isArray(previous.items)) previousItems = previous.items;
  const output = await collectNews(config, { now, fetcher, previousItems });
  output.items = await resolveGoogleArticleUrls(output.items);
  validateNews(output);
  const nextText = `${JSON.stringify(output, null, 2)}\n`;

  if (previous && `${JSON.stringify(previous, null, 2)}\n` === nextText) {
    console.log("news.json sem alterações.");
    return;
  }

  await atomicWriteJson(outputPath, output, validateNews);
  console.log(`news.json atualizado com ${output.items.length} manchetes.`);
}

export { collectNews, parseFeed, updateNews };

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  updateNews().catch((error) => {
    console.error("Coleta de notícias falhou:", error);
    process.exit(1);
  });
}
