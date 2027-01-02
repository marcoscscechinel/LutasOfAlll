((app) => {
  /* ============================================================
     Notícias em PT-BR
     - Traduz manchetes e resumos em inglês para português.
     - Mantém nomes próprios, promotoras, eventos e nomes de
       lutadores no original.
     - Notícias que já estão em português passam intactas.
     ============================================================ */

  const TITLE_PT = {
    "wwe raw 12/28/2026: 3 things we hated & 3 things we loved":
      "WWE RAW 12/28/2026: 3 coisas que odiamos e 3 coisas que amamos",
    "jacob fatu returns; new champs crowned: wwe raw review 12/28/26":
      "Jacob Fatu retorna e novos campeões são coroados: análise do WWE Raw de 28/12/2026",
    "wwe raw (28/12/2026): six-man tag team match":
      "WWE Raw (28/12/2026): luta de trios",
    "jacob fatu returns after month-long absence, rejoins war against 946 on wwe raw":
      "Jacob Fatu retorna após um mês de ausência e reentra na guerra contra o 946 no WWE Raw",
    "big cass reflects on 2018 wwe release, says vince mcmahon left door open for return":
      "Big Cass relembra demissão da WWE em 2018 e diz que Vince McMahon deixou a porta aberta para um retorno",
    "946 defeat je'von evans & penta, capture world tag titles on last wwe raw of 2026":
      "946 derrota Je'Von Evans e Penta e conquista os títulos mundiais de duplas no último WWE Raw de 2026",
    "post news: chelsea green's injuries, aaa debut & dream queendom preview":
      "POST NEWS: lesões de Chelsea Green, estreia na AAA e prévia do Dream Queendom",
    "michelle mccool comments on potential wwe royal rumble return":
      "Michelle McCool comenta possível retorno ao WWE Royal Rumble",
    "wwe raw 12/28/2026 results w/live updates: new tag champs crowned, jacob fatu returns":
      "Resultados do WWE Raw de 28/12/2026 com atualizações ao vivo: novos campeões de duplas são coroados e Jacob Fatu retorna",
    "wwe's the rock says he is leaving the door open for a return to the ring":
      "The Rock, da WWE, diz que deixa a porta aberta para voltar aos ringues",
    "latest update on bayley's wwe contract negotiations":
      "Última atualização sobre as negociações de contrato de Bayley com a WWE",
    "nba coach j.b. bickerstaff distracted by wwe's omos during pre-game press conference":
      "Técnico da NBA J.B. Bickerstaff se distrai com Omos, da WWE, durante coletiva antes do jogo",
    "former wwe star matt riddle clarifies mlw status":
      "Ex-estrela da WWE Matt Riddle esclarece sua situação no MLW",
    "wwe smackdown viewership & ratings report: 12/18/2026":
      "Relatório de audiência e ibope do WWE SmackDown de 18/12/2026",
    "stephanie mcmahon recalls wwe women's title reign, losing to lita":
      "Stephanie McMahon relembra reinado como campeã feminina da WWE e derrota para Lita"
  };

  const SUMMARY_PT = {
    "on the last monday night of the year, here are three things we hated and three things we loved about the 12/28/26 episode of \"wwe raw!\"":
      "Na última segunda-feira do ano, confira três coisas que odiamos e três coisas que amamos no episódio de 28/12/2026 do \"WWE Raw\"!",
    "john pollock and wai ting review the final wwe raw of 2026 as cruz montana & carmelo hayes win the world tag team titles from penta & je'von evans, jacob fatu returns and attacks seth rollins,…":
      "John Pollock e Wai Ting analisam o último WWE Raw de 2026, com Cruz Montana e Carmelo Hayes conquistando os títulos mundiais de duplas sobre Penta e Je'Von Evans, Jacob Fatu retornando e atacando Seth Rollins,…",
    "jacob fatu returned to fight alongside his cousins against 946 to close \"wwe raw.\"":
      "Jacob Fatu voltou para lutar ao lado dos primos contra o 946 no encerramento do \"WWE Raw\".",
    "big cass remembers his release from wwe, and how former chairman vince mcmahon kept the door open for him.":
      "Big Cass relembra sua demissão da WWE e como o ex-presidente Vince McMahon manteve a porta aberta para ele.",
    "carmelo hayes and cruz montana dethroned je'von evans and penta to become world tag team champions during \"wwe raw.\"":
      "Carmelo Hayes e Cruz Montana destronaram Je'Von Evans e Penta para se tornarem campeões mundiais de duplas durante o \"WWE Raw\".",
    "john pollock recaps the news for monday, december 28, including a full list of chelsea green's injuries, a new character in aaa, and a preview of dream queendom. available for double double &…":
      "John Pollock recapitula as notícias de segunda-feira, 28 de dezembro, incluindo a lista completa de lesões de Chelsea Green, um novo personagem na AAA e uma prévia do Dream Queendom. Disponível para Double Double &…",
    "michelle mccool comments on a potential wwe royal rumble return, admitting she doesn't know where the ple will take place, but would be up for competing":
      "Michelle McCool comenta sobre um possível retorno ao WWE Royal Rumble e admite que não sabe onde o PLE será realizado, mas que estaria disposta a competir.",
    "matches for the final \"wwe raw\" of 2026 include bayley vs. roxanne perez & 946's carmelo hayes & cruz montana challenging for the tag titles.":
      "As lutas do último \"WWE Raw\" de 2026 incluem Bayley contra Roxanne Perez e Carmelo Hayes e Cruz Montana, do 946, desafiando pelos títulos de duplas.",
    "dwayne \"the rock\" johnson has shared his current thoughts on the possibility of stepping back inside a wwe ring as a wrestler.":
      "Dwayne \"The Rock\" Johnson compartilhou o que pensa atualmente sobre a possibilidade de voltar a um ringue da WWE como lutador.",
    "another update on bayley's wwe contract negotiations reveals the two sides are still talking, but no deal has been reached as of this past weekend":
      "Uma nova atualização sobre as negociações de contrato de Bayley com a WWE revela que as duas partes ainda conversam, mas nenhum acordo foi fechado até o último fim de semana.",
    "detroit pistons head coach j.b. bickerstaff was in shock and awe after seeing wwe star omos at a recent pre-game press conference.":
      "O técnico do Detroit Pistons, J.B. Bickerstaff, ficou em choque e maravilhado ao ver a estrela da WWE Omos em uma recente coletiva antes do jogo.",
    "ex-wwe star matt riddle has revealed that he isn't permanently signed with mlw, despite enjoying his time with the promotion.":
      "O ex-astro da WWE Matt Riddle revelou que não tem contrato definitivo com a MLW, apesar de estar gostando do tempo na promotora.",
    "the december 18 edition of wwe smackdown saw a dip in both average viewership and key demographic ratings.":
      "A edição de 18 de dezembro do WWE SmackDown registrou queda tanto na audiência média quanto nos índices do público-alvo principal.",
    "stephanie mcmahon reminisces on her reign as wwe women's champion, which began with a victory over jacqueline in march 2000.":
      "Stephanie McMahon relembra seu reinado como campeã feminina da WWE, que começou com uma vitória sobre Jacqueline em março de 2000."
  };

  const PHRASE_RULES = [
    [/\bwwe's\b/gi, "da WWE"],
    [/\bex-wwe star\b/gi, "ex-estrela da WWE"],
    [/\bformer wwe star\b/gi, "ex-estrela da WWE"],
    [/\bformer wwe\b/gi, "ex-WWE"],
    [/\bwwe star\b/gi, "estrela da WWE"],
    [/\bwwe raw\b/gi, "WWE Raw"],
    [/\bwwe smackdown\b/gi, "WWE SmackDown"],
    [/\breturn to the ring\b/gi, "retorno aos ringues"],
    [/\bleaving the door open\b/gi, "deixando a porta aberta"],
    [/\bleft door open\b/gi, "deixou a porta aberta"],
    [/\bpre-game press conference\b/gi, "coletiva antes do jogo"],
    [/\bhead coach\b/gi, "técnico principal"],
    [/\bcontract negotiations\b/gi, "negociações de contrato"],
    [/\blive updates\b/gi, "atualizações ao vivo"],
    [/\bthings we hated\b/gi, "coisas que odiamos"],
    [/\bthings we loved\b/gi, "coisas que amamos"],
    [/\bnew champions crowned\b/gi, "novos campeões coroados"],
    [/\bnew champions?\b/gi, (m) => (m.toLowerCase().endsWith("s") ? "novos campeões" : "novo campeão")],
    [/\bchampions crowned\b/gi, "campeões coroados"],
    [/\bsix-man tag team match\b/gi, "luta de trios"],
    [/\btag team match\b/gi, "luta de duplas"],
    [/\bworld tag titles\b/gi, "títulos mundiais de duplas"],
    [/\btag team titles\b/gi, "títulos de duplas"],
    [/\btag titles\b/gi, "títulos de duplas"],
    [/\bwomen's title\b/gi, "título feminino"],
    [/\btitle changes?\b/gi, "mudança de título"],
    [/\btitle reign\b/gi, "reinado pelo título"],
    [/\bwin over\b/gi, "vitória sobre"],
    [/\blosing to\b/gi, "derrota para"],
    [/\bsays he is\b/gi, "diz que está"],
    [/\bsays she is\b/gi, "diz que está"],
    [/\bsays\b/gi, "diz que"],
    [/\bupdate on\b/gi, "atualização sobre"],
    [/\bcomments on\b/gi, "comenta sobre"],
    [/\breflects on\b/gi, "relembra"],
    [/\brecalls\b/gi, "relembra"],
    [/\blast night\b/gi, "ontem à noite"],
    [/\bnext week\b/gi, "próxima semana"],
    [/\blast week\b/gi, "semana passada"],
    [/\bthis week\b/gi, "esta semana"],
    [/\breturns\b/gi, "retorna"],
    [/\breturn\b/gi, "retorno"],
    [/\bdefeat(s|ed)?\b/gi, "derrota"],
    [/\bcapture(d|s)?\b/gi, "conquista"],
    [/\bwin(s|ning)?\b/gi, "vence"],
    [/\bwon\b/gi, "venceu"],
    [/\bbeats?\b/gi, "vence"],
    [/\battacks?\b/gi, "ataca"],
    [/\bannounces\b/gi, "anuncia"],
    [/\bannounced\b/gi, "anunciou"],
    [/\bsigns\b/gi, "assina"],
    [/\bsigned\b/gi, "assinou"],
    [/\bsigning\b/gi, "contratação"],
    [/\breleased\b/gi, "dispensado"],
    [/\brelease\b/gi, "demissão"],
    [/\breportedly\b/gi, "supostamente"],
    [/\bexpected\b/gi, "esperado"],
    [/\btonight\b/gi, "hoje à noite"],
    [/\binjuries\b/gi, "lesões"],
    [/\binjury\b/gi, "lesão"],
    [/\bdebut\b/gi, "estreia"],
    [/\breveals?\b/gi, "revela"],
    [/\bclarifies\b/gi, "esclarece"],
    [/\bstatus\b/gi, "situação"],
    [/\bpotential\b/gi, "possível"],
    [/\bwrestlers\b/gi, "lutadores"],
    [/\bwrestler\b/gi, "lutador"],
    [/\bmatches\b/gi, "lutas"],
    [/\bmatch\b/gi, "luta"],
    [/\bchampionships?\b/gi, "campeonato"],
    [/\bchampions\b/gi, "campeões"],
    [/\bchampion\b/gi, "campeão"],
    [/\bresults\b/gi, "resultados"],
    [/\breview\b/gi, "análise"],
    [/\breport\b/gi, "relatório"],
    [/\bviewership\b/gi, "audiência"],
    [/\bratings\b/gi, "índices de audiência"],
    [/\bpreview\b/gi, "prévia"],
    [/\bnews\b/gi, "notícias"],
    [/\bduring\b/gi, "durante"],
    [/\bagainst\b/gi, "contra"],
    [/\bafter\b/gi, "após"],
    [/\bbefore\b/gi, "antes de"],
    [/\bfor\b/gi, "para"],
    [/\bwith\b/gi, "com"],
    [/\bfrom\b/gi, "de"],
    [/\binto\b/gi, "em"],
    [/\babout\b/gi, "sobre"],
    [/\bwhen\b/gi, "quando"],
    [/\bwhere\b/gi, "onde"],
    [/\bwhat\b/gi, "o que"],
    [/\bwho\b/gi, "que"],
    [/\band\b/gi, "e"],
    [/\bthe\b/gi, ""],
    [/\bhis\b/gi, "seu"],
    [/\bher\b/gi, "sua"],
    [/\bthey\b/gi, "eles"],
    [/\btheir\b/gi, "seus"],
    [/\bhe\b/gi, "ele"],
    [/\bshe\b/gi, "ela"],
    [/\bis\b/gi, "é"],
    [/\bare\b/gi, "são"],
    [/\bwas\b/gi, "foi"],
    [/\bwere\b/gi, "foram"],
    [/\bhas\b/gi, "tem"],
    [/\bhave\b/gi, "têm"],
    [/\bwill\b/gi, "vai"],
    [/\bwould\b/gi, "iria"],
    [/\bcould\b/gi, "poderia"],
    [/\bnot\b/gi, "não"],
    [/\bbut\b/gi, "mas"],
    [/\bout\b/gi, "fora"],
    [/\bnew\b/gi, "novo"],
    [/\bnext\b/gi, "próximo"],
    [/\blast\b/gi, "último"],
    [/\bmakes surprise appearance\b/gi, "faz aparição surpresa"],
    [/\bsurprise appearance\b/gi, "aparição surpresa"],
    [/\bconsidering\b/gi, "considera"],
    [/\bformer stars\b/gi, "ex-estrelas"],
    [/\bretirement tour\b/gi, "turnê de aposentadoria"],
    [/\bwrestling event\b/gi, "evento de wrestling"],
    [/\bwwe main event\b/gi, "WWE Main Event — episódio"],
    [/\bmain event\b/gi, "evento principal"],
    [/\bfirst\b/gi, "primeiro"],
    [/\bfinal\b/gi, "final"],
    [/\bbig\b/gi, "grande"],
    [/\blatest\b/gi, "última"],
    [/\bthis\b/gi, "este"],
    [/\bthat\b/gi, "que"],
    [/\bmore\b/gi, "mais"],
    [/\bback\b/gi, "de volta"],
    [/\bto\b/gi, "para"],
    [/\bof\b/gi, "de"],
    [/\bin\b/gi, "em"],
    [/\bon\b/gi, "em"],
    [/\bat\b/gi, "em"],
    [/\bby\b/gi, "por"]
  ];

  const ENGLISH_COMMON = new Set([
    "the", "and", "of", "to", "in", "on", "for", "with", "from", "at", "by", "is", "are", "was", "were",
    "a", "an", "this", "that", "after", "before", "over", "under", "new", "return", "returns", "wwe", "raw",
    "smackdown", "results", "review", "report", "update", "updates", "star", "stars", "former", "title",
    "titles", "champion", "champions", "champs", "match", "matches", "win", "wins", "won", "defeat", "defeats",
    "capture", "captures", "says", "said", "comments", "potential", "latest", "big", "last", "final", "first",
    "we", "hated", "loved", "things", "news", "could", "will", "would", "has", "have", "had", "not", "but",
    "his", "her", "he", "she", "they", "their", "out", "about", "into", "during", "when", "where", "what",
    "left", "open", "door", "back", "heel", "face", "wrestler", "wrestling", "championship", "event", "events"
  ]);

  const PORTUGUESE_COMMON = new Set([
    "a", "o", "as", "os", "um", "uma", "uns", "umas", "de", "da", "do", "das", "dos", "em", "no", "na", "nos",
    "nas", "por", "pelo", "pela", "pelos", "pelas", "para", "com", "sem", "sobre", "entre", "após", "contra",
    "que", "não", "sim", "é", "são", "foi", "será", "está", "estão", "tem", "têm", "há", "e", "ou", "mas",
    "seu", "sua", "seus", "suas", "ele", "ela", "eles", "elas", "este", "esta", "isso", "isto", "mais", "muito",
    "já", "ainda", "também", "quando", "onde", "como", "qual", "quais", "novo", "nova", "novos", "novas",
    "vence", "vencem", "venceu", "derrota", "derrotou", "conquista", "conquistam", "conquistou", "anuncia",
    "anunciou", "combate", "combates", "luta", "lutas", "título", "títulos", "campeão", "campeã", "campeões",
    "regressa", "regresso", "volta", "voltar", "continua", "revela", "revelou", "detalhes", "possível", "data",
    "semana", "coisas", "fez", "bem", "diz", "admite", "ficam", "fica", "ao", "aos", "à", "às", "pelo", "pela",
    "próximo", "próxima", "próximos", "próximas", "episódios", "episódio", "notícia", "notícias", "manchete"
  ]);

  function normalizeNewsKey(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’‘`´]/g, "'")
      .replace(/[“”]/g, "\"")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function hasPortugueseMarks(text) {
    return /[ãõáéíóúâêôçÃÕÁÉÍÓÚÂÊÔÇ]/.test(String(text || ""));
  }

  function isEnglishNewsText(text) {
    const value = String(text || "").trim();
    if (!value) return false;
    if (hasPortugueseMarks(value)) return false;
    const words = normalizeNewsKey(value).match(/[a-z]+/g) || [];
    if (!words.length) return false;
    let en = 0;
    let pt = 0;
    for (const word of words) {
      if (ENGLISH_COMMON.has(word)) en += 1;
      if (PORTUGUESE_COMMON.has(word)) pt += 1;
    }
    return en > pt;
  }

  function translateFallback(text) {
    const raw = String(text || "");
    let out = raw;
    for (const [pattern, replacement] of PHRASE_RULES) {
      out = out.replace(pattern, replacement);
    }
    out = out
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/\s{2,}/g, " ")
      .replace(/^\s+|\s+$/g, "");
    if (out && /^[A-Z]/.test(raw) && /^[a-zà-ÿ]/.test(out)) {
      out = out.charAt(0).toUpperCase() + out.slice(1);
    }
    return out;
  }

  function translateNewsTitle(title) {
    const raw = String(title || "");
    const key = normalizeNewsKey(raw);
    if (Object.prototype.hasOwnProperty.call(TITLE_PT, key)) return TITLE_PT[key];
    return isEnglishNewsText(raw) ? translateFallback(raw) : raw;
  }

  function translateNewsSummary(summary) {
    const raw = String(summary || "");
    if (!raw.trim()) return "";
    const key = normalizeNewsKey(raw);
    if (Object.prototype.hasOwnProperty.call(SUMMARY_PT, key)) return SUMMARY_PT[key];
    return isEnglishNewsText(raw) ? translateFallback(raw) : raw;
  }

  function translateNewsToPt(text) {
    const raw = String(text || "");
    if (!raw.trim()) return "";
    const key = normalizeNewsKey(raw);
    if (Object.prototype.hasOwnProperty.call(TITLE_PT, key)) return TITLE_PT[key];
    if (Object.prototype.hasOwnProperty.call(SUMMARY_PT, key)) return SUMMARY_PT[key];
    return isEnglishNewsText(raw) ? translateFallback(raw) : raw;
  }

  function translateNewsItem(item) {
    const source = item || {};
    const originalTitle = String(source.title || "");
    const originalSummary = String(source.summary || "");
    const title = translateNewsTitle(originalTitle);
    const summary = translateNewsSummary(originalSummary);
    return {
      title,
      summary,
      originalTitle,
      originalSummary,
      translatedTitle: title !== originalTitle,
      translatedSummary: summary !== originalSummary,
      translated: title !== originalTitle || summary !== originalSummary
    };
  }

  Object.assign(app, {
    isEnglishNewsText,
    normalizeNewsKey,
    translateNewsItem,
    translateNewsSummary,
    translateNewsTitle,
    translateNewsToPt
  });
})(window.WWEApp);
