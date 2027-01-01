import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Script } from "node:vm";
import { atomicWriteJson, atomicWriteText, readJsonFile } from "./lib/atomic-json.mjs";
import { FALLBACK_CONSTANTS, renderFallbackData } from "./lib/fallback-data.mjs";
import { assertValidData, validateData } from "./validate-data.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = path.join(ROOT, "data", "data.json");
const DATA_JS_PATH = path.join(ROOT, "src", "js", "data", "data.js");
const SCHEMA_PATH = path.join(ROOT, "data", "data.schema.json");
const USER_AGENT = "PainelDeTudoBot/1.0 (GitHub Actions)";
const REQUEST_TIMEOUT_MS = 15_000;

const HTML_ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ndash: "–", mdash: "—", hellip: "…", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”"
};

function decodeHtmlOnce(str) {
  return str
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => {
      const point = parseInt(code, 16);
      return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : "";
    })
    .replace(/&#(\d+);/g, (_, code) => {
      const point = Number(code);
      return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : "";
    })
    .replace(/&([a-z]+);/gi, (match, name) => HTML_ENTITIES[name.toLowerCase()] ?? match);
}

function decodeHtml(str) {
  let text = String(str || "");
  for (let pass = 0; pass < 2; pass++) text = decodeHtmlOnce(text);
  return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`Invalid JSON from ${url}: ${error.message}`, { cause: error });
  }
}

async function fetchText(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { "User-Agent": USER_AGENT, ...options.headers },
    signal: options.signal || AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

async function resolveGoogleNewsUrl(googleUrl, fetcher = fetchText) {
  const parsedUrl = new URL(googleUrl);
  if (parsedUrl.hostname !== "news.google.com") return googleUrl;

  const articleId = parsedUrl.pathname.split("/").filter(Boolean).at(-1);
  if (!articleId) return null;

  let signature;
  let timestamp;
  for (const pathname of [`/articles/${articleId}`, `/rss/articles/${articleId}`]) {
    try {
      const page = await fetcher(`https://news.google.com${pathname}`);
      signature = (page.match(/data-n-a-sg="([^"]+)"/) || [])[1];
      timestamp = (page.match(/data-n-a-ts="([^"]+)"/) || [])[1];
      if (signature && timestamp) break;
    } catch (err) {
      console.warn(`Google News article page unavailable (${pathname}):`, err.message);
    }
  }
  if (!signature || !timestamp || !Number.isFinite(Number(timestamp))) return null;

  const request = [
    "garturlreq",
    [
      ["X", "X", ["X", "X"], null, null, 1, 1, "US:en", null, 1, null, null, null, null, null, 0, 1],
      "X", "X", 1, [1, 1, 1], 1, 1, null, 0, 0, null, 0
    ],
    articleId,
    Number(timestamp),
    signature
  ];
  const body = "f.req=" + encodeURIComponent(JSON.stringify([
    [["Fbv4je", JSON.stringify(request), null, "generic"]]
  ]));
  const response = await fetcher("https://news.google.com/_/DotsSplashUi/data/batchexecute", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8", Referer: "https://news.google.com/" },
    body
  });

  for (const line of response.split("\n")) {
    const start = line.indexOf('[["wrb.fr"');
    if (start < 0) continue;
    try {
      const entries = JSON.parse(line.slice(start));
      for (const entry of entries) {
        if (entry[0] !== "wrb.fr" || typeof entry[2] !== "string") continue;
        const payload = JSON.parse(entry[2]);
        if (payload[0] === "garturlres" && /^https?:\/\//i.test(payload[1])) return payload[1];
      }
    } catch {
      continue;
    }
  }
  return null;
}

async function fillMissingImages(data) {
  const names = new Set();
  data.roster.forEach((w) => names.add(w.name));
  data.champions.forEach((c) => c.holders.forEach((h) => names.add(h)));
  data.weeklyMatches.forEach((m) => {
    m.winners.forEach((w) => names.add(w));
    m.losers.forEach((l) => names.add(l));
  });

  const missing = [...names].filter((name) => !data.wrestlerImages[name]);
  if (missing.length === 0) return false;

  let updated = false;
  for (let i = 0; i < missing.length; i += 20) {
    const batch = missing.slice(i, i + 20);
    const titles = batch.map((n) => encodeURIComponent(n)).join("|");
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${titles}&prop=pageimages&pithumbsize=600&redirects=1&format=json`;
    try {
      const json = await fetchJson(url);
      const pages = Object.values(json?.query?.pages || {});
      for (const page of pages) {
        if (page.title && page.thumbnail?.source) {
          const cleanUrl = page.thumbnail.source.split("?")[0];
          if (!data.wrestlerImages[page.title]) {
            data.wrestlerImages[page.title] = cleanUrl;
            updated = true;
          }
        }
      }
    } catch (err) {
      console.warn("Wikipedia image lookup warning:", err.message);
    }
  }
  return updated;
}

function translateMatchSummaryPt(text) {
  return String(text || "")
    .replace(/\bdefeated\b/gi, "venceu")
    .replace(/\bdef\.\b/gi, "venceu")
    .replace(/\bto win the\b/gi, "para conquistar o")
    .replace(/\bto retain the\b/gi, "para manter o")
    .replace(/\bto become #1 contender for the\b/gi, "para se tornar desafiante nº 1 ao")
    .replace(/\bin a non-title match\b/gi, "em luta sem título em jogo")
    .replace(/\bvia DQ\b/gi, "por desqualificação (DQ)")
    .replace(/\bvia disqualification\b/gi, "por desqualificação (DQ)")
    .replace(/\bvia pinfall\b/gi, "por pinfall")
    .replace(/\bvia submission\b/gi, "por submissão")
    .replace(/\bvia count-out\b/gi, "por contagem (count-out)")
    .replace(/\band\b/g, "e");
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/gi) || [];
  for (const raw of itemMatches) {
    const title = decodeHtml((raw.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "");
    const pubDate = decodeHtml((raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || "");
    const linkTag = (raw.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || "";
    const link = decodeHtml(linkTag || (raw.match(/<link\b[^>]*href=["']([^"']+)["']/i) || [])[1] || "");
    const content =
      (raw.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/i) || [])[1] ||
      (raw.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] ||
      "";
    items.push({ title, pubDate, link, content });
  }
  return items;
}

function findKnownNames(label, knownNames) {
  return knownNames.filter((name) => {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}(?:$|[^\\p{L}\\p{N}])`, "iu").test(label);
  });
}

function findParticipants(label, knownNames) {
  const found = findKnownNames(label, knownNames);
  if (found.length !== 1 || !/[&,]|\band\b/i.test(label)) return found;

  const fragments = label
    .split(/&|,|\band\b/i)
    .map((part) => part.replace(/[()[\]]/g, " ").trim())
    .filter(Boolean);
  for (const fragment of fragments) {
    if (findKnownNames(fragment, knownNames).length === 0) found.push(fragment);
  }
  return found;
}

function extractMatchesFromHtml(html, show, showName, dateLabel, knownNames) {
  const matches = [];
  const blocks = [...html.matchAll(/<(li|p|tr|h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)];
  const seen = new Set();
  for (const [, , content] of blocks) {
    const text = decodeHtml(content);
    const resultMatch = text.match(
      /^(.+?)\s+(def(?:eated)?\.?|defeats|beat|beats|pinned|pins|submitted|submits)\s+(.+?)(?:\s+(?:via|to|in|for|after)\s+|[.!?]|$)/i
    );
    if (!resultMatch) continue;

    const rawWinnerLabel = resultMatch[1].trim();
    const rawLoserLabel = resultMatch[3].trim().replace(/\s+#.*$/i, "").replace(/\s+pic(?:\.|$).*$/i, "");
    const otherShow = show === "smackdown" ? /\bRaw\b/i : /\bSmackDown\b/i;
    if (otherShow.test(text) || rawWinnerLabel.length > 80 || rawLoserLabel.length > 80) continue;

    const winners = findParticipants(rawWinnerLabel, knownNames);
    const losers = findParticipants(rawLoserLabel, knownNames);
    const winnerLabel = rawWinnerLabel;
    const loserLabel = rawLoserLabel;
    const winnerKey = winners.length ? winners.join("&").toLowerCase() : winnerLabel.toLowerCase();
    const loserKey = losers.length ? losers.join("&").toLowerCase() : loserLabel.toLowerCase();
    const key = `${winnerKey}|${loserKey}`;
    if (seen.has(key)) continue;
    seen.add(key);

    matches.push({
      show,
      showName,
      date: dateLabel,
      stipulation: text.toLowerCase().includes("championship") ? "Luta pelo Título" : "Luta da Semana",
      winners: winners.length ? winners : [winnerLabel.split(/[,&]/)[0].trim()],
      losers: losers.length ? losers : [loserLabel.split(/[,&]/)[0].trim()],
      winnerLabel,
      loserLabel,
      summary: translateMatchSummaryPt(text)
    });
  }
  return matches.slice(0, 8);
}

function archiveMatches(data, oldMatches) {
  if (!Array.isArray(data.matchHistory)) data.matchHistory = [];
  const seen = new Set(
    data.matchHistory.map((m) => `${m.show}|${m.date}|${m.winnerLabel}|${m.loserLabel}`)
  );
  for (const m of oldMatches) {
    const key = `${m.show}|${m.date}|${m.winnerLabel}|${m.loserLabel}`;
    if (!seen.has(key)) {
      data.matchHistory.unshift(m);
      seen.add(key);
    }
  }
}

function isResultsTitle(title, show) {
  const showName = show === "smackdown" ? "SmackDown" : "Raw";
  return new RegExp(`\\bWWE\\s+${showName}\\b.*\\bresults\\b`, "i").test(title);
}

async function fetchLatestWeeklyMatches(data, fetcher = fetchText) {
  const knownNames = data.roster.map((r) => r.name);
  const feeds = [
    "https://www.wrestlinginc.com/feed/",
    "https://www.fightful.com/wrestling/rss.xml",
    "https://news.google.com/rss/search?q=WWE+Raw+results+when%3A7d&hl=en-US&gl=US&ceid=US:en",
    "https://news.google.com/rss/search?q=WWE+SmackDown+results+when%3A7d&hl=en-US&gl=US&ceid=US:en"
  ];

  let foundRaw = null;
  let foundSmackDown = null;
  let successfulFeeds = 0;
  let resultArticlesSeen = 0;
  const resultShowsSeen = new Set();
  const googleResolutionAttempts = { raw: 0, smackdown: 0 };

  for (const feedUrl of feeds) {
    try {
      const xml = await fetcher(feedUrl);
      successfulFeeds++;
      const items = parseRssItems(xml);

      for (const item of items) {
        const show = isResultsTitle(item.title, "raw")
          ? "raw"
          : isResultsTitle(item.title, "smackdown")
            ? "smackdown"
            : null;
        if (!show || (show === "raw" && foundRaw) || (show === "smackdown" && foundSmackDown)) continue;
        resultArticlesSeen++;
        resultShowsSeen.add(show);

        const showName = show === "raw" ? "Monday Night Raw" : "Friday Night SmackDown";
        const dateLabel = item.pubDate
          ? new Date(item.pubDate).toLocaleDateString("pt-BR")
          : show === "raw" ? "Último Raw" : "Último SmackDown";
        let parsed = extractMatchesFromHtml(item.content, show, showName, dateLabel, knownNames);

        if (parsed.length === 0 && item.link) {
          try {
            let articleUrl = item.link;
            if (new URL(item.link).hostname === "news.google.com") {
              if (googleResolutionAttempts[show] >= 4) continue;
              googleResolutionAttempts[show]++;
              articleUrl = await resolveGoogleNewsUrl(item.link, fetcher);
              if (!articleUrl) {
                console.warn(`Could not resolve Google News article URL: ${item.link}`);
                continue;
              }
            }
            const article = await fetcher(articleUrl);
            parsed = extractMatchesFromHtml(article, show, showName, dateLabel, knownNames);
          } catch (err) {
            console.warn(`Results article fetch skipped (${item.link}):`, err.message);
          }
        }

        if (parsed.length > 0 && show === "raw") foundRaw = parsed;
        if (parsed.length > 0 && show === "smackdown") foundSmackDown = parsed;
        if (parsed.length > 0) {
          console.log(`Parsed ${parsed.length} ${showName} results from "${item.title}".`);
        } else {
          console.warn(`No match results extracted from "${item.title}" (${item.link || feedUrl}).`);
        }
      }
    } catch (err) {
      console.warn(`Feed fetch skipped (${feedUrl}):`, err.message);
    }
  }

  if (successfulFeeds === 0) {
    throw new Error("All weekly match-result feeds are unavailable; keeping the existing data.");
  }
  if (resultArticlesSeen === 0) {
    throw new Error("No current Raw or SmackDown result articles found; keeping the existing data.");
  }

  const unresolvedShows = [...resultShowsSeen].filter((show) =>
    show === "raw" ? !foundRaw : !foundSmackDown
  );
  if (unresolvedShows.length > 0) {
    const showNames = unresolvedShows.map((show) => show === "raw" ? "Raw" : "SmackDown").join(" and ");
    throw new Error(`Result articles were found for ${showNames}, but no match outcomes could be extracted; keeping existing data.`);
  }
  if (!foundRaw && !foundSmackDown) return false;

  const existingRaw = data.weeklyMatches.filter((m) => m.show === "raw");
  const existingSd = data.weeklyMatches.filter((m) => m.show === "smackdown");

  if (foundRaw && foundRaw[0]?.date !== existingRaw[0]?.date) {
    archiveMatches(data, existingRaw);
  }
  if (foundSmackDown && foundSmackDown[0]?.date !== existingSd[0]?.date) {
    archiveMatches(data, existingSd);
  }

  data.weeklyMatches = [...(foundRaw || existingRaw), ...(foundSmackDown || existingSd)];
  return true;
}

function dateIsoFromPortugueseLabel(label) {
  const match = String(label || "").match(/\b(\d{1,2})\s+de\s+([a-zçãõ]+)\s+de\s+(\d{4})\b/i);
  if (!match) return null;

  const months = {
    janeiro: "01", fevereiro: "02", março: "03", abril: "04", maio: "05", junho: "06",
    julho: "07", agosto: "08", setembro: "09", outubro: "10", novembro: "11", dezembro: "12"
  };
  const month = months[match[2].toLocaleLowerCase("pt-BR")];
  if (!month) return null;

  const day = match[1].padStart(2, "0");
  const iso = `${match[3]}-${month}-${day}`;
  const parsed = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== iso ? null : iso;
}

function updatePastEvents(data, todayIso = new Date().toISOString().slice(0, 10)) {
  let changed = false;

  if (Array.isArray(data.ples)) {
    for (const ple of data.ples) {
      if (ple.status === "upcoming" && ple.dateIso && ple.dateIso < todayIso) {
        ple.status = "past";
        changed = true;
      }
      if (ple.status === "past" && /pr[oó]ximo/i.test(ple.description || "")) {
        ple.description = `Evento realizado em ${ple.date}; resultados detalhados não informados.`;
        changed = true;
      }
      if (ple.status === "past" && Array.isArray(ple.matches)) {
        for (const match of ple.matches) {
          if (/^Em breve\b/i.test(match.result || "")) {
            match.result = "Resultado não informado";
            changed = true;
          }
        }
      }
    }
  }

  if (Array.isArray(data.upcomingMatches)) {
    for (const match of data.upcomingMatches) {
      if (!match.dateIso) {
        const dateIso = dateIsoFromPortugueseLabel(match.date);
        if (dateIso) {
          match.dateIso = dateIso;
          changed = true;
        }
      }
    }
    const remaining = data.upcomingMatches.filter((m) => !m.dateIso || m.dateIso >= todayIso);
    if (remaining.length !== data.upcomingMatches.length) {
      data.upcomingMatches = remaining;
      changed = true;
    }
  }

  return changed;
}

function replaceArrayConstant(source, name, value) {
  const declaration = new RegExp(`const\\s+${name}\\s*=\\s*\\[`, "m");
  const match = declaration.exec(source);
  if (!match) throw new Error(`Could not find ${name} in data.js`);

  const start = source.indexOf("[", match.index);
  let depth = 0;
  let quote = null;
  let escaped = false;
  let end = -1;

  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }

    if (char === '"' || char === "'" || char === "`") quote = char;
    else if (char === "[") depth++;
    else if (char === "]" && --depth === 0) {
      end = i;
      break;
    }
  }

  if (end < 0) throw new Error(`Could not find the end of ${name} in data.js`);
  return `${source.slice(0, start)}${JSON.stringify(value, null, 2)}${source.slice(end + 1)}`;
}

function validateFallbackText(fallbackText) {
  for (const name of FALLBACK_CONSTANTS) {
    if (!new RegExp(`^const\\s+${name}\\b`, "m").test(fallbackText)) {
      throw new Error(`Generated fallback is missing ${name}; no files were written.`);
    }
  }
  new Script(fallbackText, { filename: DATA_JS_PATH });
}

async function main() {
  const schema = await readJsonFile(SCHEMA_PATH);
  const data = await readJsonFile(DATA_PATH);
  await assertValidData(data, schema);

  const imgUpdated = await fillMissingImages(data);
  const matchesUpdated = await fetchLatestWeeklyMatches(data);
  const eventsUpdated = updatePastEvents(data);

  if (imgUpdated || matchesUpdated || eventsUpdated) {
    data.updatedAt = new Date().toISOString().slice(0, 10);
    await assertValidData(data, schema);
    const fallbackText = renderFallbackData(data);
    validateFallbackText(fallbackText);
    await atomicWriteJson(DATA_PATH, data, (candidate) => {
      const errors = validateData(candidate, schema);
      if (errors.length) throw new Error(errors.join("\n"));
    });
    await atomicWriteText(DATA_JS_PATH, fallbackText);
    console.log("data.json updated successfully.");
  } else {
    console.log("No changes detected; data.json kept intact.");
  }
}

export {
  dateIsoFromPortugueseLabel,
  decodeHtml,
  extractMatchesFromHtml,
  fetchJson,
  fetchLatestWeeklyMatches,
  isResultsTitle,
  replaceArrayConstant,
  resolveGoogleNewsUrl,
  updatePastEvents,
  validateFallbackText
};

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((err) => {
    console.error("Updater failed:", err);
    process.exit(1);
  });
}
