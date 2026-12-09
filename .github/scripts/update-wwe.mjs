import fs from "node:fs/promises";
import path from "node:path";

const DATA_PATH = path.resolve("data.json");
const USER_AGENT = "PainelDeTudoBot/1.0 (GitHub Actions)";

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
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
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
    const content =
      (raw.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/i) || [])[1] ||
      (raw.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] ||
      "";
    items.push({ title, pubDate, content });
  }
  return items;
}

function extractMatchesFromHtml(html, show, showName, dateLabel, knownNames) {
  const matches = [];
  const listItems = html.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
  for (const li of listItems) {
    const text = decodeHtml(li);
    const defMatch = text.match(/^(.+?)\s+def\.?\s+(.+?)(?:\s+via\s+|\s+to\s+|\.|$)/i);
    if (!defMatch) continue;

    const winnerLabel = defMatch[1].trim();
    const loserLabel = defMatch[2].trim();
    const winners = knownNames.filter((n) => winnerLabel.toLowerCase().includes(n.toLowerCase()));
    const losers = knownNames.filter((n) => loserLabel.toLowerCase().includes(n.toLowerCase()));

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

async function fetchLatestWeeklyMatches(data) {
  const knownNames = data.roster.map((r) => r.name);
  const feeds = [
    "https://www.wrestlinginc.com/feed/",
    "https://www.fightful.com/wrestling/rss.xml"
  ];

  let foundRaw = null;
  let foundSmackDown = null;

  for (const feedUrl of feeds) {
    try {
      const xml = await fetchText(feedUrl);
      const items = parseRssItems(xml);

      for (const item of items) {
        const t = item.title.toLowerCase();
        if (!foundRaw && t.includes("wwe raw results")) {
          const parsed = extractMatchesFromHtml(
            item.content,
            "raw",
            "Monday Night Raw",
            item.pubDate ? new Date(item.pubDate).toLocaleDateString("pt-BR") : "Último Raw",
            knownNames
          );
          if (parsed.length > 0) foundRaw = parsed;
        }
        if (!foundSmackDown && t.includes("wwe smackdown results")) {
          const parsed = extractMatchesFromHtml(
            item.content,
            "smackdown",
            "Friday Night SmackDown",
            item.pubDate ? new Date(item.pubDate).toLocaleDateString("pt-BR") : "Último SmackDown",
            knownNames
          );
          if (parsed.length > 0) foundSmackDown = parsed;
        }
      }
    } catch (err) {
      console.warn(`Feed fetch skipped (${feedUrl}):`, err.message);
    }
  }

  if (!foundRaw && !foundSmackDown) {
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

function updatePastEvents(data) {
  const todayIso = new Date().toISOString().slice(0, 10);
  let changed = false;

  if (Array.isArray(data.ples)) {
    for (const ple of data.ples) {
      if (ple.status === "upcoming" && ple.dateIso && ple.dateIso < todayIso) {
        ple.status = "past";
        changed = true;
      }
    }
  }

  if (Array.isArray(data.upcomingMatches)) {
    const remaining = data.upcomingMatches.filter((m) => !m.dateIso || m.dateIso >= todayIso);
    if (remaining.length !== data.upcomingMatches.length) {
      data.upcomingMatches = remaining;
      changed = true;
    }
  }

  return changed;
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
    console.log("data.json updated successfully.");
  } else {
    console.log("No changes detected; data.json kept intact.");
  }
}

main().catch((err) => {
  console.error("Updater failed:", err);
  process.exit(1);
});
