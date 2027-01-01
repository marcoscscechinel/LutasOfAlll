# WWE Central

Painel estático da WWE com campeões, elenco do Raw e SmackDown, notícias, lutas, PLEs, duplas, grupos, rivalidades e um guia ilustrado em 3D. Cada área principal tem uma página própria; os dados são compartilhados entre as páginas e continuam sendo atualizados pelo GitHub Actions.

## Páginas

- `index.html`: visão geral.
- `noticias.html`, `campeoes.html`, `ples.html`, `lutas.html`, `lutadores.html`, `duplas.html`, `grupos.html`, `rivalidades.html` e `guia.html`: páginas das áreas do painel. O guia reúne glossário pesquisável e 21 tipos de combate com cenas 3D interativas (`guia.html?tipo=ladder` abre uma cena específica).
- `lutador.html?id=<slug>`: perfil completo, por exemplo `lutador.html?id=sami-zayn`. A busca do elenco permanece disponível no perfil.

Os perfis curados legados ficam em `src/js/data/profiles.js`; dossiês no formato `roster[].wiki` ficam em `data/data.json` e são renderizados nas mesmas sete áreas do perfil. Campos ainda sem confirmação de fonte são identificados como `[A CONFERIR]`/`revisaoPendente`, em vez de tratados como fatos.

## Pastas do projeto

- `src/js/`: dados de fallback e scripts do site separados por área.
- `src/css/`: estilos base, componentes, páginas e tema editorial; `main.css` importa tudo.
- `data/`: `data.json`, `news.json` e o esquema que valida os dados.
- `scripts/`: coletores, testes, gerador de páginas, validador e escrita segura dos arquivos.
- `.github/workflows/`: publicação do Pages e atualização agendada.
- `_site-templates/`: estrutura e conteúdo de origem das páginas; os HTML finais ficam na raiz para manter as rotas simples.

O shell comum fica em `_site-templates/shell.html`; `_site-templates/pages/` guarda apenas o conteúdo exclusivo de cada página. Gere os HTML estáticos com `node scripts/build-pages.mjs`; use `--check` para encontrar páginas desatualizadas.

Os scripts são clássicos e carregados em ordem pelo shell. `src/js/core/app-core.js` inicializa dados, estado compartilhado e utilitários; `app-shows.js`, `app-wrestlers.js`, `app-collections.js` e `app-news.js` renderizam suas áreas; `move-stage-3d.js`, `guide-data.js`, `guide-scenes-3d.js` e `app-guide.js` cuidam do player de golpes e do guia 3D; `app.js` conecta filtros e eventos pela API `window.WWEApp`.

Para testar localmente, abra um terminal na pasta do projeto e rode `python3 -m http.server 8000`; depois acesse `http://localhost:8000`.

**Para pedir uma mudança pequena:** diga o caminho exato, por exemplo “altere só `src/css/pages/editorial.css` para ajustar o título da página inicial” ou “corrija a coleta em `scripts/update-news.mjs`”. Assim não é necessário revisar o projeto inteiro.

## Validação dos dados

`data/data.schema.json` define a estrutura do cadastro. `node scripts/validate-data.mjs` valida o JSON, os sete campos da wiki por lutador, formatos de data/URL e eventos sem data exata. O workflow executa essa validação antes de publicar os arquivos e também confere se os HTML gerados estão sincronizados.

Para registrar procedência sem preencher fatos não verificados, adicione em `roster[].wiki.fontes` itens com `nome`, `url`, `consultadoEm` (data ISO) e, opcionalmente, `secao`. Registre apenas fontes realmente consultadas.

## Como publicar no GitHub Pages (com atualização automática)

1. Crie um repositório no GitHub e envie os arquivos desta pasta (o `.gitignore` já protege arquivos pessoais, chaves, `.env`, configurações de editor e arquivos temporários do sistema).
2. No GitHub, acesse **Settings → Pages**:
   - Para usar o deploy automatizado sem o aviso antigo, em **Build and deployment → Source**, escolha **GitHub Actions**.
   - O workflow [publish-pages.yml](.github/workflows/publish-pages.yml) gera o site com Jekyll e publica o artefato a cada push em `main`. Enquanto a origem continuar como branch, esse workflow pula o deploy e o Pages legado permanece ativo.
3. Em **Settings → Actions → General → Workflow permissions**, marque **Read and write permissions** para permitir que o robô atualize `data/data.json`, `src/js/data/data.js` e `data/news.json`.
4. O workflow [update-wwe.yml](.github/workflows/update-wwe.yml) roda automaticamente **toda terça-feira (pós-Raw) e sábado (pós-SmackDown)** às 07:00 (horário de Brasília), ou manualmente na aba **Actions → Atualizar dados WWE semanalmente → Run workflow**. O workflow [publish-pages.yml](.github/workflows/publish-pages.yml) também pode ser iniciado manualmente pela aba **Actions**.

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
| `scripts/update-wwe.mjs` | `data/data.json` e dados de fallback em `src/js/data/data.js`: resultados de Raw/SmackDown, arquivo de lutas antigas, datas ISO e transição de PLEs | RSS de Wrestling Inc./Fightful e Google Notícias; imagens via API da Wikipédia |
| `scripts/update-news.mjs` | `data/news.json`: até 30 manchetes da semana, classificadas em Resultados / Eventos / Títulos / Notícias | Feeds listados em [.github/news-sources.json](.github/news-sources.json) |

O coletor de resultados resolve links do Google Notícias para a página original e mantém os dados existentes se não encontrar resultados atuais ou não conseguir extrair placares; nesses casos, o workflow sinaliza falha em vez de reportar uma atualização concluída.

### Fontes de notícias

As fontes ficam em [.github/news-sources.json](.github/news-sources.json) — dá para adicionar, remover ou desligar (`"enabled": false`) sem mexer em código:

| Fonte | Status verificado em 14/12/2026 |
| --- | --- |
| Google Notícias (busca `WWE when:7d`, pt-BR) | funciona |
| Wrestling Inc. (`wrestlinginc.com/feed/`) | funciona |
| POST Wrestling (`postwrestling.com/feed/`) | funciona |
| Fightful, CageSideSeats, WWE.com, 411Mania, Reddit, F4W | não respondem (connection reset, 404, 403 ou redirect) |

Para mudar o recorte, edite a URL do Google Notícias. Exemplos de busca:

- Só eventos: `q=(WrestleMania OR "Royal Rumble" OR "Crown Jewel") when:8d`
- Um lutador: `q="Roman Reigns" when:14d`
- Só trocas de título: `q=WWE "novo campeão" when:7d`

Ajustes possíveis no mesmo arquivo:

- `windowDays`: janela em dias (padrão 8, cobre a semana com folga).
- `maxItems`: quantas manchetes guardar (padrão 30).
- `excludeTitlePattern`: regex aplicada ao título para descartar o que não é WWE. Hoje descarta AEW, NJPW, Stardom, CMLL e Impact.

### Rodar manualmente

Precisa de Node.js 24 (a versão usada no Actions):

```bash
node scripts/update-wwe.mjs
node scripts/update-news.mjs
```

O resultado aparece na aba **Notícias** do site: resumo da última Raw e do último SmackDown, próximo PLE, manchetes com fonte e data, e a agenda de lutas. A parte de resumo e agenda é calculada direto de `data/data.json`, então a aba continua útil mesmo antes da primeira coleta.

## Opções de atualização (comparativo)

| Abordagem | Custo | Precisa de chave | O que cobre | Quando vale |
| --- | --- | --- | --- | --- |
| **RSS + Google Notícias** (implementado) | zero | não | manchetes, resultados, eventos | padrão atual: sem manutenção e sem custo |
| **API da Wikipédia/Wikidata** | zero | não | trocas de título, plantel, datas de reinado | complementar; é o caminho para automatizar a tabela de campeões |
| **API paga de notícias** (NewsAPI, Bing News, GNews) | pago por volume | sim (secret no GitHub) | manchetes com metadados mais limpos (sem redirect do Google) | se precisar de busca mais precisa ou histórico |
| **Resumo com IA** (OpenAI/Anthropic + secret) | por token | sim | transformar os RSS em 3–5 parágrafos em português | se quiser um texto corrido do "resumo da semana" em vez de manchetes |
| **Curadoria manual** | tempo humano | não | o que você escolher | para conteúdo editorial em que a precisão importa mais que a frequência |

Cada JSON é validado antes de ser gravado por substituição atômica; arquivo parcial, inválido ou com BOM não toma o lugar dos dados atuais. Se um coletor falhar, o outro ainda roda, os dados bons existentes são mantidos e a execução informa a falha no log. O push automático usa `git pull --rebase` e nunca força a atualização de `main`. Se todos os feeds estiverem indisponíveis (ou não houver manchetes válidas), `data/news.json` é preservado.

### Limites conhecidos da coleta automática

- Os links do Google Notícias são redirecionamentos (`news.google.com/rss/articles/...`), não a URL final do veículo. Para guardar a URL limpa seria necessário seguir cada redirect ou trocar por uma API paga.
- Classificação por palavra-chave: uma matéria com "champion" no título cai em **Títulos** mesmo sendo opinião. Falsos positivos são esperados.
- O feed do Wrestling Inc. mistura AEW e WWE; o `excludeTitlePattern` corta o que dá para detectar pelo título.
- Títulos em inglês aparecem ao lado dos em português porque duas das três fontes são em inglês.
- `data/data.json` só é regravado quando algo muda; `data/news.json` é reescrito quando há manchetes válidas (a janela é móvel).
