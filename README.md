# WWE Central

Painel estático da WWE com campeões, elenco do Raw e SmackDown, notícias, lutas, PLEs, duplas, grupos e rivalidades. Cada área principal tem uma página própria; os dados são compartilhados entre as páginas e continuam sendo atualizados pelo GitHub Actions.

## Páginas

- `index.html`: visão geral.
- `noticias.html`, `campeoes.html`, `ples.html`, `lutas.html`, `lutadores.html`, `duplas.html`, `grupos.html` e `rivalidades.html`: páginas das áreas do painel.
- `lutador.html?id=<slug>`: perfil completo, por exemplo `lutador.html?id=sami-zayn`. A busca do elenco permanece disponível no perfil.

Os perfis curados legados ficam em `profiles.js`; dossiês no formato `roster[].wiki` ficam em `data.json` e são renderizados nas mesmas sete áreas do perfil. Campos ainda sem confirmação de fonte são identificados como `[A CONFERIR]`/`revisaoPendente`, em vez de tratados como fatos.

## Organização do frontend

- `_site-templates/shell.html` guarda o cabeçalho, navegação, rodapé e dependências compartilhados; `_site-templates/pages/` guarda só o conteúdo de cada página. Gere os HTML estáticos com `node .github/scripts/build-pages.mjs`; use `--check` para detectar páginas desatualizadas.
- `app-core.js` inicializa dados, estado compartilhado, avatares e modal dentro de `window.WWEApp`.
- `app-shows.js`, `app-wrestlers.js`, `app-collections.js` e `app-news.js` agrupam os renderizadores por área.
- `app.js` conecta filtros e eventos da página. Cada arquivo encapsula suas funções e expõe somente a API necessária em `WWEApp`.
- Cada página carrega `data.js`, `profiles.js`, `app-core.js`, `app-shows.js`, `app-wrestlers.js`, `app-collections.js`, `app-news.js` e, por fim, `app.js`.
- `styles.css` é o ponto de entrada dos estilos divididos em `styles/`; `styles/editorial.css` contém os ajustes visuais finais, tipografia local e regras responsivas.
- Para testar localmente com o carregamento de `data.json` e `news.json`, sirva a pasta por HTTP: `python3 -m http.server 8000`.

## Validação dos dados

`data.schema.json` define a estrutura do cadastro. `node .github/scripts/validate-data.mjs` valida os sete campos da wiki por lutador, formatos de data/URL e marca eventos futuros sem data exata com `revisaoPendente`. O workflow executa essa validação e também confere se os HTML gerados estão sincronizados.

Para registrar procedência sem preencher fatos não verificados, adicione em `roster[].wiki.fontes` itens com `nome`, `url`, `consultadoEm` (data ISO) e, opcionalmente, `secao`. Registre apenas fontes realmente consultadas.

## Como publicar no GitHub Pages (com atualização automática)

1. Crie um repositório no GitHub e envie os arquivos desta pasta (o `.gitignore` já protege arquivos pessoais, chaves, `.env`, configurações de editor e arquivos temporários do sistema).
2. No GitHub, acesse **Settings → Pages**:
   - Em **Source**, escolha **Deploy from a branch**.
   - Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
3. Em **Settings → Actions → General → Workflow permissions**, marque **Read and write permissions** para permitir que o robô atualize `data.json`, `data.js` e `news.json`.
4. O workflow [update-wwe.yml](.github/workflows/update-wwe.yml) roda automaticamente **toda terça-feira (pós-Raw) e sábado (pós-SmackDown)** às 07:00 (horário de Brasília), ou manualmente na aba **Actions → Atualizar dados WWE semanalmente → Run workflow**.

## Atualização semanal: como funciona

```mermaid
flowchart LR
  A[GitHub Actions<br/>ter 10h e sáb 10h UTC] --> B[update-wwe.mjs]
  A --> C[update-news.mjs]
  B --> D[data.json<br/>lutas, PLEs, fotos]
  C --> E[news.json<br/>manchetes da semana]
  D --> F[commit no repositório]
  E --> F
  F --> G[GitHub Pages]
```

São dois coletores independentes. Se um falhar, o outro continua e o commit leva só o que mudou.

| Script | O que atualiza | Fonte |
| --- | --- | --- |
| `.github/scripts/update-wwe.mjs` | `data.json` e os dados de fallback correspondentes em `data.js`: resultados de Raw/SmackDown, arquivo de lutas antigas, datas ISO e transição de PLEs | RSS de Wrestling Inc./Fightful e Google Notícias; imagens via API da Wikipédia |
| `.github/scripts/update-news.mjs` | `news.json`: até 30 manchetes da semana, classificadas em Resultados / Eventos / Títulos / Notícias | Feeds listados em [.github/news-sources.json](.github/news-sources.json) |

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

Precisa de Node 20 ou superior (usa `fetch` nativo):

```bash
node .github/scripts/update-wwe.mjs
node .github/scripts/update-news.mjs
```

O resultado aparece na aba **Notícias** do site: resumo da última Raw e do último SmackDown, próximo PLE, manchetes com fonte e data, e a agenda de lutas. A parte de resumo e agenda é calculada direto do `data.json`, então a aba continua útil mesmo antes da primeira coleta.

## Opções de atualização (comparativo)

| Abordagem | Custo | Precisa de chave | O que cobre | Quando vale |
| --- | --- | --- | --- | --- |
| **RSS + Google Notícias** (implementado) | zero | não | manchetes, resultados, eventos | padrão atual: sem manutenção e sem custo |
| **API da Wikipédia/Wikidata** | zero | não | trocas de título, plantel, datas de reinado | complementar; é o caminho para automatizar a tabela de campeões |
| **API paga de notícias** (NewsAPI, Bing News, GNews) | pago por volume | sim (secret no GitHub) | manchetes com metadados mais limpos (sem redirect do Google) | se precisar de busca mais precisa ou histórico |
| **Resumo com IA** (OpenAI/Anthropic + secret) | por token | sim | transformar os RSS em 3–5 parágrafos em português | se quiser um texto corrido do "resumo da semana" em vez de manchetes |
| **Curadoria manual** | tempo humano | não | o que você escolher | para conteúdo editorial em que a precisão importa mais que a frequência |

Se um coletor falhar, o outro ainda roda e os arquivos que foram atualizados são publicados. A execução fica marcada como falha ao final para deixar o erro visível nos logs. Se todos os feeds de notícias estiverem indisponíveis (ou não houver manchetes válidas), `news.json` existente é preservado.

### Limites conhecidos da coleta automática

- Os links do Google Notícias são redirecionamentos (`news.google.com/rss/articles/...`), não a URL final do veículo. Para guardar a URL limpa seria necessário seguir cada redirect ou trocar por uma API paga.
- Classificação por palavra-chave: uma matéria com "champion" no título cai em **Títulos** mesmo sendo opinião. Falsos positivos são esperados.
- O feed do Wrestling Inc. mistura AEW e WWE; o `excludeTitlePattern` corta o que dá para detectar pelo título.
- Títulos em inglês aparecem ao lado dos em português porque duas das três fontes são em inglês.
- `data.json` só é regravado quando algo muda; `news.json` é reescrito a cada execução (a janela é móvel).
