import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DATA_PATH = path.resolve("data.json");
const DATA_JS_PATH = path.resolve("data.js");
const USER_AGENT = "PainelDeTudoBot/1.0 (GitHub Actions)";
const REQUEST_TIMEOUT_MS = 15_000;
let resultFetchDiagnostics = 0;

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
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

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const text = await res.text();
  if (url.startsWith("https://news.google.com/rss/articles/") && resultFetchDiagnostics < 2) {
    resultFetchDiagnostics++;
    const blocks = (text.match(/<(?:li|p|tr|h[1-6])\b/gi) || []).length;
    const resultTerms = (text.match(/\b(?:def\.?|defeated|defeats|beat|beats|pinned|pins|submitted|submits)\b/gi) || []).length;
    const externalLinks = [...text.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)]
      .map((match) => decodeHtml(match[1]))
      .filter((link) => {
        const host = new URL(link).hostname;
        return !/(^|\.)google(?:usercontent|apis|analytics|syndication)?\./i.test(host) &&
          !/(^|\.)gstatic\.com$/i.test(host) &&
          !/(^|\.)doubleclick\.net$/i.test(host);
      })
      .slice(0, 10);
    console.log(`Result link diagnostics: ${res.status} ${res.url}; ${text.length} bytes, ${blocks} result blocks, ${resultTerms} result terms; external links: ${externalLinks.join(" | ")}`);
  }
  return text;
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

    const winnerLabel = resultMatch[1].trim();
    const loserLabel = resultMatch[3].trim();
    const winners = knownNames.filter((n) => winnerLabel.toLowerCase().includes(n.toLowerCase()));
    const losers = knownNames.filter((n) => loserLabel.toLowerCase().includes(n.toLowerCase()));
    const key = `${winnerLabel.toLowerCase()}|${loserLabel.toLowerCase()}`;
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
      summary: text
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
    "https://www.cagesideseats.com/rss/index.xml",
    "https://www.postwrestling.com/feed/",
    "https://news.google.com/rss/search?q=WWE+Raw+results+when%3A7d&hl=en-US&gl=US&ceid=US:en",
    "https://news.google.com/rss/search?q=WWE+SmackDown+results+when%3A7d&hl=en-US&gl=US&ceid=US:en"
  ];

  let foundRaw = null;
  let foundSmackDown = null;
  let successfulFeeds = 0;
  let resultArticlesSeen = 0;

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

        const showName = show === "raw" ? "Monday Night Raw" : "Friday Night SmackDown";
        const dateLabel = item.pubDate
          ? new Date(item.pubDate).toLocaleDateString("pt-BR")
          : show === "raw" ? "Último Raw" : "Último SmackDown";
        let parsed = extractMatchesFromHtml(item.content, show, showName, dateLabel, knownNames);

        if (parsed.length === 0 && item.link) {
          try {
            const article = await fetcher(item.link);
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
    console.warn("No Raw or SmackDown result articles found in the available feeds.");
  }

  if (!foundRaw && !foundSmackDown) {
    if (resultArticlesSeen > 0) {
      throw new Error("Result articles were found, but no match outcomes could be extracted; keeping existing data.");
    }
    return false;
  }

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

async function syncFallbackData(data) {
  let source = await fs.readFile(DATA_JS_PATH, "utf8");
  const arrays = [
    ["WEEKLY_MATCHES", data.weeklyMatches],
    ["MATCH_HISTORY", data.matchHistory || []],
    ["UPCOMING_MATCHES", data.upcomingMatches],
    ["PLES", data.ples]
  ];
  for (const [name, value] of arrays) {
    source = replaceArrayConstant(source, name, value);
  }
  await fs.writeFile(DATA_JS_PATH, `${source.trimEnd()}\n`, "utf8");
}

async function main() {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  const data = JSON.parse(raw);

  const imgUpdated = await fillMissingImages(data);
  const matchesUpdated = await fetchLatestWeeklyMatches(data);
  const eventsUpdated = updatePastEvents(data);

  if (imgUpdated || matchesUpdated || eventsUpdated) {
    data.updatedAt = new Date().toISOString().slice(0, 10);
    await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
    await syncFallbackData(data);
    console.log("data.json updated successfully.");
  } else {
    console.log("No changes detected; data.json kept intact.");
  }
}

export {
  dateIsoFromPortugueseLabel,
  extractMatchesFromHtml,
  fetchJson,
  fetchLatestWeeklyMatches,
  isResultsTitle,
  replaceArrayConstant,
  updatePastEvents
};

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((err) => {
    console.error("Updater failed:", err);
    process.exit(1);
  });
}
