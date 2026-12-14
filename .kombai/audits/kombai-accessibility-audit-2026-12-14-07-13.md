# Auditoria de acessibilidade — aba Lutadores

- URL testada: `file:///d:/programa%202.0/index.html` com o perfil de Sami Zayn aberto
- Motor: axe-core 4.11.1
- Viewport: 1440 × 900
- Data: 14/12/2026

## Resultado

**0 violações** nas categorias auditadas (WCAG 2.0/2.1 A e AA + boas práticas de semântica).

### Correções aplicadas durante a auditoria

| Regra | Problema | Correção |
| --- | --- | --- |
| `heading-order` | `<h6>` "Capítulos" usado como rótulo de navegação (salto h3 → h6) | virou `<p class="lut-chapters-title">` |
| `heading-order` | `<h6>` com o nome do rival/aliado pulava de h4 para h6 | virou `<h5>` dentro de `.lut-rel-who` |
| `landmark-complementary-is-top-level` | `<aside class="lut-side">` aninhado dentro do `<main>` | virou `<div>` com `<section>` internas |
| região | lista lateral era `<aside>` dentro do `<main>` | virou `<div role="group" aria-label="Lista de lutadores">` |

### O que passa na auditoria

- Contraste de cor (AA), incluindo badges de brand e títulos em dourado
- Nome acessível em todos os botões (inclusive os cards do índice, que usam `<button>`)
- Alternativa textual nas imagens; miniaturas decorativas com `alt=""`
- Listas (`ul`/`li`) e listas de definição (`dl`/`dt`/`dd`) bem formadas
- `aria-pressed` nos toggles, `aria-selected` nas abas de seção, `aria-current` na linha selecionada
- Um único `main`, `banner` e `contentinfo`, todos no topo da hierarquia
- Zoom de texto habilitado (sem restrição no `meta viewport`)
