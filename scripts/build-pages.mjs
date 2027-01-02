import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { atomicWriteText, readJsonFile } from "./lib/atomic-json.mjs";
import { renderFallbackData } from "./lib/fallback-data.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const templateRoot = path.join(root, "_site-templates");
const normalizeEol = (text) => text.replace(/\r\n/g, "\n");
const shell = normalizeEol(fs.readFileSync(path.join(templateRoot, "shell.html"), "utf8"));
const checkOnly = process.argv.includes("--check");
const pages = [
  { file: "index.html", page: "all", title: "Tudo — Painel de Tudo WWE", nav: "all" },
  { file: "noticias.html", page: "noticias", title: "Notícias — Painel de Tudo WWE", nav: "noticias" },
  { file: "campeoes.html", page: "campeoes", title: "Campeões — Painel de Tudo WWE", nav: "campeoes" },
  { file: "ples.html", page: "ples", title: "PLEs — Painel de Tudo WWE", nav: "ples" },
  { file: "ple.html", page: "ple", title: "Evento PLE — Painel de Tudo WWE", nav: "ples" },
  { file: "lutas.html", page: "lutas", title: "Lutas — Painel de Tudo WWE", nav: "lutas" },
  { file: "lutadores.html", page: "lutadores", title: "Lutadores — Painel de Tudo WWE", nav: "lutadores" },
  { file: "duplas.html", page: "duplas", title: "Duplas — Painel de Tudo WWE", nav: "duplas" },
  { file: "grupos.html", page: "grupos", title: "Grupos — Painel de Tudo WWE", nav: "grupos" },
  { file: "rivalidades.html", page: "rivalidades", title: "Rivalidades — Painel de Tudo WWE", nav: "rivalidades" },
  { file: "guia.html", page: "guia", title: "Guia da WWE — Painel de Tudo WWE", nav: "guia" },
  { file: "lutador.html", page: "lutador", title: "Perfil do lutador — Painel de Tudo WWE", nav: "lutadores" }
];
const navigation = [
  ["all", "Tudo", "index.html"],
  ["noticias", "Notícias", "noticias.html"],
  ["campeoes", "Campeões", "campeoes.html"],
  ["ples", "PLEs", "ples.html"],
  ["lutas", "Lutas", "lutas.html"],
  ["lutadores", "Lutadores", "lutadores.html"],
  ["guia", "Guia", "guia.html"]
].map(([page, label, href]) => `        <a class="main-tab" data-page="${page}" href="${href}">${label}</a>`).join("\n")
  + `\n        <details class="more-nav"><summary>Mais</summary><div class="more-nav-menu">
          <a class="main-tab" data-page="duplas" href="duplas.html">Duplas</a>
          <a class="main-tab" data-page="grupos" href="grupos.html">Grupos</a>
          <a class="main-tab" data-page="rivalidades" href="rivalidades.html">Rivalidades</a>
        </div></details>`;
const changed = [];

for (const page of pages) {
  const contentPath = path.join(templateRoot, "pages", page.file);
  const content = normalizeEol(fs.readFileSync(contentPath, "utf8")).trim();
  const replacements = {
    "{{title}}": page.title,
    "{{page}}": page.page,
    "{{navigation}}": navigation,
    "{{content}}": content
      .split("\n")
      .map((line) => line ? `    ${line}` : "")
      .join("\n")
  };
  let html = shell;

  for (const [placeholder, value] of Object.entries(replacements)) {
    html = html.replaceAll(placeholder, value);
  }
  if (/{{[a-z]+}}/i.test(html)) {
    throw new Error(`Template placeholder remains in ${page.file}`);
  }

  const outputPath = path.join(root, page.file);
  const current = fs.existsSync(outputPath) ? normalizeEol(fs.readFileSync(outputPath, "utf8")) : "";
  if (current === html) continue;

  if (checkOnly) {
    changed.push(page.file);
  } else {
    await atomicWriteText(outputPath, html);
  }
}

const data = await readJsonFile(path.join(root, "data", "data.json"));
const fallbackPath = path.join(root, "src", "js", "data", "data.js");
const fallbackText = renderFallbackData(data);
const currentFallback = fs.existsSync(fallbackPath) ? normalizeEol(fs.readFileSync(fallbackPath, "utf8")) : "";
if (currentFallback !== normalizeEol(fallbackText)) {
  if (checkOnly) {
    changed.push("src/js/data/data.js");
  } else {
    await atomicWriteText(fallbackPath, fallbackText);
  }
}

const newsData = await readJsonFile(path.join(root, "data", "news.json"));
const newsFallbackPath = path.join(root, "src", "js", "data", "news-fallback.js");
const newsFallbackText = `/* Gerado automaticamente por scripts/build-pages.mjs a partir de data/news.json */\nwindow.NEWS_FALLBACK = ${JSON.stringify(newsData, null, 2)};\n`;
const currentNewsFallback = fs.existsSync(newsFallbackPath) ? normalizeEol(fs.readFileSync(newsFallbackPath, "utf8")) : "";
if (currentNewsFallback !== normalizeEol(newsFallbackText)) {
  if (checkOnly) {
    changed.push("src/js/data/news-fallback.js");
  } else {
    await atomicWriteText(newsFallbackPath, newsFallbackText);
  }
}

if (checkOnly && changed.length) {
  console.error(`Generated files are out of date: ${changed.join(", ")}`);
  process.exitCode = 1;
} else if (checkOnly) {
  console.log(`All ${pages.length} generated pages and src/js/data/data.js are current.`);
} else {
  console.log(`Generated ${pages.length} static pages and src/js/data/data.js.`);
}
