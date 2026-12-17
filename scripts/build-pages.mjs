import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const templateRoot = path.join(root, "_site-templates");
const shell = fs.readFileSync(path.join(templateRoot, "shell.html"), "utf8");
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
  { file: "lutador.html", page: "lutador", title: "Perfil do lutador — Painel de Tudo WWE", nav: "lutadores" }
];
const navigation = [
  ["all", "Tudo", "index.html"],
  ["noticias", "Notícias", "noticias.html"],
  ["campeoes", "Campeões", "campeoes.html"],
  ["ples", "PLEs", "ples.html"],
  ["lutas", "Lutas", "lutas.html"],
  ["lutadores", "Lutadores", "lutadores.html"],
  ["duplas", "Duplas", "duplas.html"],
  ["grupos", "Grupos", "grupos.html"],
  ["rivalidades", "Rivalidades", "rivalidades.html"]
]
  .map(([page, label, href]) => `        <a class="main-tab" data-page="${page}" href="${href}">${label}</a>`)
  .join("\n");
const changed = [];

for (const page of pages) {
  const contentPath = path.join(templateRoot, "pages", page.file);
  const content = fs.readFileSync(contentPath, "utf8").trim();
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
  const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, "utf8") : "";
  if (current === html) continue;

  if (checkOnly) {
    changed.push(page.file);
  } else {
    fs.writeFileSync(outputPath, html, "utf8");
  }
}

if (checkOnly && changed.length) {
  console.error(`Generated pages are out of date: ${changed.join(", ")}`);
  process.exitCode = 1;
} else if (checkOnly) {
  console.log(`All ${pages.length} generated pages are current.`);
} else {
  console.log(`Generated ${pages.length} static pages.`);
}
