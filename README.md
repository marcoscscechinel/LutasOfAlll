# WWE Central

Painel estático em português da WWE com campeões, elenco do Raw e SmackDown, notícias traduzidas para PT-BR, lutas, PLEs, duplas, grupos, rivalidades, catálogo de golpes e guia ilustrado com GIFs locais livres. Cada área principal tem uma página própria; os dados são compartilhados entre as páginas e atualizados automaticamente pelo GitHub Actions.

- **Repositório:** [marcoscscechinel/LutasOfAlll](https://github.com/marcoscscechinel/LutasOfAlll)
- **Site estático:** gerado a partir de `_site-templates/` para a raiz do repositório (com `.nojekyll` para servir assets sem interferência do Jekyll).

---

## Status atual do site (verificado em 01/01/2027)

| Verificação | Resultado |
| --- | --- |
| Build das páginas (`npm run check`) | **OK** — 12 páginas geradas e `src/js/data/data.js` sincronizados |
| Validação de dados (`npm run validate`) | **OK** — `data/data.json` válido (85 perfis com 7 seções e datas verificadas) |
| Testes automatizados (`npm test`) | **OK** — 59/59 testes passando (`0` falhas) |
| Última atualização de `data/data.json` | `2027-01-02` |
| Ambiente testado localmente | Node.js `v26.15.0` (Actions usa Node.js 24) |

### Volume atual de dados e mídia

| Item | Quantidade |
| --- | --- |
| Elenco (`roster`) | 85 lutadores (com 7 seções de wiki por perfil) |
| Imagens de lutadores (`wrestlerImages`) | 93 entradas |
| Campeões (`champions`) | 11 |
| PLEs (`ples`) | 6 |
| Duplas (`tagTeams`) | 12 |
| Grupos (`groups`) | 7 |
| Rivalidades (`feuds`) | 5 |
| Lutas semanais (`weeklyMatches`) | 9 |
| Histórico de lutas (`matchHistory`) | 26 |
| Manchetes (`data/news.json`) | 30 |
| Tipos de golpe no catálogo (`MEDIA_GIFS`) | 17 golpes |
| Cenas no guia de combates (`guide-data.js`) | 21 cenas |
| GIFs locais (`src/img/gifs/`) | 13 arquivos + `CREDITS.md` |
| Artes SVG de eventos (`src/img/events/`) | 8 arquivos |

---

## O que foi feito (resumo da evolução do projeto)

- **Migração do guia de 3D/canvas para GIFs locais livres:** removidos os antigos scripts/estilos 2D/3D (`move-stage-3d.js`, `guide-scenes-3d.js`). O palco do guia e os cards de golpe agora usam `src/js/data/media-gifs.js` e os GIFs locais em `src/img/gifs/` (com créditos em `src/img/gifs/CREDITS.md`), sanitização de URL, fallback seguro e proporção natural.
- **Catálogo de golpes no hub inicial:** adicionada a seção `#hub-moves` no `index.html` com 17 tipos de golpe, categoria, mecânica, estado, referência, crédito e links.
- **Tradução e normalização de notícias em PT-BR:** criado `src/js/data/news-pt.js` (carregado antes de `app-news.js`) para exibir notícias em inglês vindas dos feeds em português, sem corromper acentos nem textos já em PT-BR.
- **Páginas de detalhe e temas por evento:** adicionada a página `ple.html?id=<slug>`, sincronização de título/tema e visual temático por evento/PLE (`src/css/components/event-themes.css`, `src/js/theme/event-theme-data.js`, `src/js/theme/event-theme.js` e artes em `src/img/events/*.svg`).
- **Modularização do JavaScript e CSS:** separação do hub (`src/js/hub/`), filtros/perfil de lutadores (`src/js/pages/wrestlers-*.js`), fallback de notícias (`src/js/data/news-fallback.js`) e refinamento responsivo compartilhado (`src/css/components/responsive-polish.css`).
- **Publicação estática segura:** adicionado `.nojekyll` na raiz e mantida a escrita atômica de JSON com validação de schema e proteção contra BOM/UTF-8 inválido.
- **Cobertura de testes automatizados:** 11 arquivos `scripts/*.test.mjs` cobrindo escrita atômica, fallback de dados, guia, GIFs, catálogo de golpes, dados de movimentos, tradução de notícias, temas de PLE, integração do site, coletor de notícias e coletor semanal WWE.

---

## Páginas geradas (12 HTML)

Todas as páginas são geradas por `node scripts/build-pages.mjs` a partir de `_site-templates/shell.html` e `_site-templates/pages/`:

- `index.html`: hub inicial com visão geral, destaques e catálogo de golpes (`#hub-moves`).
- `noticias.html`: resumo da última Raw/SmackDown, próximo PLE e manchetes traduzidas para PT-BR.
- `campeoes.html`: campeões e títulos atuais.
- `ples.html`: lista de Premium Live Events (próximos e realizados).
- `ple.html?id=<slug>`: página de detalhe de um PLE com tema visual próprio.
- `lutas.html`: resultados semanais e histórico de lutas.
- `lutadores.html`: elenco com filtros por show/categoria.
- `lutador.html?id=<slug>`: perfil completo (ex.: `lutador.html?id=sami-zayn`), dossiê em 7 áreas e golpes com GIF/preview.
- `duplas.html`: duplas cadastradas.
- `grupos.html`: grupos/factions.
- `rivalidades.html`: rivalidades em andamento.
- `guia.html`: glossário pesquisável e 21 tipos de combate em GIF (`guia.html?tipo=ladder` abre uma cena específica).

Os perfis curados legados ficam em `src/js/data/profiles.js`; os dossiês no formato `roster[].wiki` ficam em `data/data.json` e são renderizados nas mesmas sete áreas do perfil. Campos ainda sem confirmação de fonte são identificados como `[A CONFERIR]`/`revisaoPendente`, em vez de tratados como fatos.

---

## Estrutura de pastas

- `_site-templates/`: `shell.html` comum e conteúdo individual em `_site-templates/pages/`.
- `data/`: `data.json`, `news.json` e `data.schema.json`.
- `scripts/`:
  - `build-pages.mjs`: gera as 12 páginas HTML e verifica sincronia (`--check`).
  - `validate-data.mjs`: valida `data/data.json` contra schema, 7 campos da wiki, datas ISO e URLs.
  - `update-wwe.mjs` e `update-news.mjs`: coletores independentes para o GitHub Actions.
  - `lib/`: utilitários compartilhados (`atomic-json.mjs`, `fallback-data.mjs`).
  - `*.test.mjs`: suíte de 11 arquivos de testes (`59` testes no total).
- `src/css/`: `main.css` (entrada), `base/` (`tokens.css`, `layout.css`), `components/` (`components.css`, `event-themes.css`, `responsive-polish.css`) e `pages/` (`editorial.css`, `guide.css`, `news.css`, `roster.css`).
- `src/img/`:
  - `events/`: 8 SVGs de eventos/shows.
  - `gifs/`: 13 GIFs livres de golpes + `CREDITS.md`.
- `src/js/`:
  - `core/`: `app-core.js` e `app.js` (conecta filtros e eventos em `window.WWEApp`).
  - `data/`: `data.js`, `guide-data.js`, `media-gifs.js`, `moves-data.js`, `news-fallback.js`, `news-pt.js`, `profiles.js`.
  - `hub/`: `hub-filters.js`, `hub-search.js`.
  - `pages/`: `app-collections.js`, `app-guide.js`, `app-news.js`, `app-shows.js`, `app-wrestlers.js`, `wrestlers-filters.js`, `wrestlers-profile.js`.
  - `theme/`: `event-theme-data.js`, `event-theme.js`.
- `.github/`: `news-sources.json` e workflows `publish-pages.yml` / `update-wwe.yml`.

Os scripts são clássicos e carregados em ordem pelo shell (`news-pt.js` antes de `app-news.js`; `media-gifs.js` depois de `moves-data.js` e antes de `app-wrestlers.js` / `app-guide.js`).

---

## Comandos do projeto

```bash
npm run build     # gera as 12 páginas HTML a partir de _site-templates/
npm run check     # verifica se os HTML gerados e data.js estão sincronizados
npm run validate  # valida data/data.json (schema, 7 seções, datas e URLs)
npm test          # executa os 59 testes automatizados (node --test)
```

Para testar o site localmente:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

**Para pedir uma mudança pequena:** diga o caminho exato, por exemplo “altere só `src/css/pages/editorial.css` para ajustar o título da página inicial” ou “corrija a coleta em `scripts/update-news.mjs`”. Assim não é necessário revisar o projeto inteiro.

---

## Validação dos dados

`data/data.schema.json` define a estrutura do cadastro. `node scripts/validate-data.mjs` valida o JSON, os sete campos da wiki por lutador, formatos de data/URL e eventos sem data exata. O workflow executa essa validação antes de publicar os arquivos e também confere se os HTML gerados estão sincronizados.

Para registrar procedência sem preencher fatos não verificados, adicione em `roster[].wiki.fontes` itens com `nome`, `url`, `consultadoEm` (data ISO) e, opcionalmente, `secao`. Registre apenas fontes realmente consultadas.

---

## Como publicar no GitHub Pages (com atualização automática)

1. Envie os arquivos desta pasta para o repositório no GitHub (o `.gitignore` já protege arquivos pessoais, chaves, `.env`, configurações de editor e arquivos temporários do sistema).
2. No GitHub, acesse **Settings → Pages**:
   - Para usar o deploy automatizado, em **Build and deployment → Source**, escolha **GitHub Actions**.
   - O workflow [publish-pages.yml](.github/workflows/publish-pages.yml) publica o artefato a cada push em `main` (e também pode ser disparado manualmente pela aba **Actions**). Enquanto a origem continuar como branch, esse workflow pula o deploy e o Pages legado permanece ativo.
3. Em **Settings → Actions → General → Workflow permissions**, marque **Read and write permissions** para permitir que o robô atualize `data/data.json`, `src/js/data/data.js` e `data/news.json`.
4. O workflow [update-wwe.yml](.github/workflows/update-wwe.yml) roda automaticamente **toda terça-feira (pós-Raw) e sábado (pós-SmackDown)** às 07:00 (horário de Brasília), ou manualmente na aba **Actions → Atualizar dados WWE semanalmente → Run workflow**.

---

## Atualização semanal: como funciona

```mermaid
flowchart LR
  A[GitHub Actions<br/>ter 10h e sáb 10h UTC] --> B[update-wwe.mjs]
  A --> C[update-news.mjs]
  B --> D[data/data.json<br/>lutas, PLEs, fotos]
  C --> E[data/news.json<br/>manchetes da semana]
  D --> F[commit no repositório]
  E --> F
  F --> G[GitHub Pages]
```

São dois coletores independentes. Se um falhar, o outro continua e o commit leva só o que mudou.

| Script | O que atualiza | Fonte |
| --- | --- | --- |
| `scripts/update-wwe.mjs` | `data/data.json` e fallback em `src/js/data/data.js`: resultados de Raw/SmackDown, arquivo de lutas antigas, datas ISO e transição de PLEs | RSS de Wrestling Inc./Fightful e Google Notícias; imagens via API da Wikipédia |
| `scripts/update-news.mjs` | `data/news.json`: até 30 manchetes da semana, classificadas em Resultados / Eventos / Títulos / Notícias | Feeds listados em [.github/news-sources.json](.github/news-sources.json) |

Cada JSON é validado antes de ser gravado por substituição atômica; arquivo parcial, inválido ou com BOM não substitui os dados atuais. O push automático usa `git pull --rebase` e nunca força a atualização de `main`. Se todos os feeds estiverem indisponíveis (ou não houver manchetes válidas), `data/news.json` é preservado.

### Fontes de notícias

As fontes ficam em [.github/news-sources.json](.github/news-sources.json) — dá para adicionar, remover ou desligar (`"enabled": false`) sem mexer em código:

| Fonte | Status verificado em 14/12/2026 |
| --- | --- |
| Google Notícias (busca `WWE when:7d`, pt-BR) | funciona |
| Wrestling Inc. (`wrestlinginc.com/feed/`) | funciona |
| POST Wrestling (`postwrestling.com/feed/`) | funciona |
| Fightful, CageSideSeats, WWE.com, 411Mania, Reddit, F4W | não respondem (connection reset, 404, 403 ou redirect) |

Ajustes possíveis no mesmo arquivo:

- `windowDays`: janela em dias (padrão `8`, cobre a semana com folga).
- `maxItems`: quantas manchetes guardar (padrão `30`).
- `excludeTitlePattern`: regex aplicada ao título para descartar o que não é WWE (hoje descarta AEW, NJPW, Stardom, CMLL e Impact).

### Rodar os coletores manualmente

```bash
node scripts/update-wwe.mjs
node scripts/update-news.mjs
```

---

## Opções de atualização (comparativo)

| Abordagem | Custo | Precisa de chave | O que cobre | Quando vale |
| --- | --- | --- | --- | --- |
| **RSS + Google Notícias** (implementado) | zero | não | manchetes, resultados, eventos | padrão atual: sem manutenção e sem custo |
| **API da Wikipédia/Wikidata** | zero | não | trocas de título, plantel, datas de reinado | complementar; caminho para automatizar campeões |
| **API paga de notícias** (NewsAPI, Bing News, GNews) | pago por volume | sim (secret no GitHub) | manchetes com metadados mais limpos (sem redirect do Google) | se precisar de busca mais precisa ou histórico |
| **Resumo com IA** (OpenAI/Anthropic + secret) | por token | sim | transformar os RSS em 3–5 parágrafos em português | se quiser resumo corrido em vez de manchetes |
| **Curadoria manual** | tempo humano | não | o que você escolher | conteúdo editorial que exige precisão máxima |

### Limites conhecidos da coleta automática

- Os links do Google Notícias são redirecionamentos (`news.google.com/rss/articles/...`), não a URL final do veículo.
- Classificação por palavra-chave pode gerar falsos positivos (ex.: uma opinião com "champion" cai em **Títulos**).
- O feed do Wrestling Inc. mistura AEW e WWE; o `excludeTitlePattern` filtra pelo título.
- Algumas manchetes vêm originalmente em inglês, sendo tratadas em tempo de exibição por `src/js/data/news-pt.js`.
- `data/data.json` só é regravado quando algo muda; `data/news.json` é reescrito quando há manchetes válidas (janela móvel).
