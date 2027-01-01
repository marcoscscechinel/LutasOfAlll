((app) => {
  /* ============================================================
     Guia da WWE: glossário de termos e tipos de combate.
     Dados estáticos em PT-BR. Nomes próprios da WWE (golpes,
     estipulações e siglas consagradas) permanecem em inglês.
     ============================================================ */

  const glossaryCategories = [
    { id: "personagens", label: "Personagens" },
    { id: "historia", label: "História e narrativa" },
    { id: "ringue", label: "Ringue e técnica" },
    { id: "regras", label: "Regras e combate" },
    { id: "carreira", label: "Títulos e carreira" },
    { id: "bastidores", label: "Bastidores e fãs" }
  ];

  const glossary = [
    {
      term: "Babyface",
      aka: "Face",
      category: "personagens",
      definition: "É o herói da história, quem o público costuma apoiar. O nome nasceu no teatro americano do século 19, quando atores negros eram obrigados a usar maquiagem clara, e foi adotado pelo wrestling na década de 1920.",
      example: "Cody Rhodes voltando ao ringue para enfrentar Roman Reigns na WrestleMania 39 é um recorte clássico de babyface."
    },
    {
      term: "Heel",
      aka: "Vilão",
      category: "personagens",
      definition: "O antagonista. Ser heel não exige ser valentão o tempo todo: o que define o papel é fazer o público querer que ele perca. Heels costumam controlar o ritmo da luta para irritar a plateia.",
      example: "Gunther construiu a imagem de heel ao desprezar o elenco do SmackDown e chamar o ringue de sagrado."
    },
    {
      term: "Tweener",
      category: "personagens",
      definition: "O personagem que fica entre face e heel, sem alinhamento fixo. Costuma agir por conta própria e ser aplaudido em uma cidade e vaiado em outra.",
      example: "Roman Reigns liderou a Bloodline como tweener em 2022: batia de frente com Brock Lesnar e recebia reação mista em quase toda arena."
    },
    {
      term: "Monster Heel",
      aka: "Vilão monstro",
      category: "personagens",
      definition: "Heel cuja ameaça vem da força física e da destruição, não de discursos. Raramente fala muito; o corpo e o domínio no ringue fazem o trabalho.",
      example: "Brock Lesnar e Kane nos primeiros anos são exemplos de monster heels que quase não precisavam de promo."
    },
    {
      term: "Underdog",
      aka: "Azarão",
      category: "personagens",
      definition: "O lutador menor, mais franzino ou menos badalado que precisa superar alguém maior. A torcida cresce quando ele apanha e insiste.",
      example: "Rey Mysterio contra Brock Lesnar em Survivor Series 2019 foi vendido justamente como duelo de azarão contra gigante."
    },
    {
      term: "Manager",
      aka: "Valet",
      category: "personagens",
      definition: "A pessoa que acompanha o lutador até o ringue e cuida da parte falada, das trapaças ou da imagem. Valet é o mesmo papel com foco maior em presença e entrega visual.",
      example: "Paul Heyman é o manager mais reconhecido da era atual e já representou Brock Lesnar, CM Punk e Roman Reigns."
    },
    {
      term: "Tag Team",
      category: "personagens",
      definition: "Dupla de lutadores que compete junto, com regras próprias de troca por toque de mão. As duplas têm títulos dedicados no Raw, no SmackDown e no NXT.",
      example: "The Usos, The New Day e Kevin Owens & Sami Zayn são duplas que marcaram época recente na WWE."
    },
    {
      term: "Stable",
      aka: "Faction",
      category: "personagens",
      definition: "Grupo organizado de lutadores que age junto, com liderança e objetivo comum. Um stable pode proteger um título, atacar rivais em bando ou simplesmente dominar uma marca.",
      example: "A Bloodline, com Roman Reigns, The Usos e depois Solo Sikoa, foi o stable central da WWE entre 2020 e 2024."
    },
    {
      term: "Enforcer",
      category: "personagens",
      definition: "O músculo do grupo. Fica ao lado do líder para intimidar, quebrar regras e resolver o trabalho sujo dentro ou fora do ringue.",
      example: "Solo Sikoa cumpriu esse papel na Bloodline antes de assumir a liderança."
    },
    {
      term: "Authority Figure",
      aka: "General Manager",
      category: "personagens",
      definition: "O personagem com poder de decidir lutas, aplicar multas e suspender atletas. Costuma ser o alvo preferido de quem discorda das regras da casa.",
      example: "Adam Pearce passou a ser o rosto das decisões de bastidores na WWE a partir de 2020."
    },
    {
      term: "Kayfabe",
      category: "historia",
      definition: "O acordo de tratar a ficção como se fosse real. Vale para lutadores, narradores e até para o público: dentro do universo da WWE, os personagens não sabem que estão seguindo um roteiro.",
      example: "Quando um comentarista diz que um lutador está lesionado, mesmo sendo parte da história, ele está mantendo o kayfabe."
    },
    {
      term: "Work",
      aka: "Workshoot",
      category: "historia",
      definition: "Tudo o que é combinado ou roteirizado para parecer espontâneo. Uma briga de vestiário encenada, uma lesão inventada ou um discurso decorado são works.",
      example: "A traição de Seth Rollins contra Roman Reigns em 2014 foi um work planejado semanas antes."
    },
    {
      term: "Shoot",
      category: "historia",
      definition: "É o oposto do work: algo autêntico, fora do roteiro. Pode ser um discurso com opinião real ou um golpe que acerta de verdade por acidente.",
      example: "CM Punk citando nomes reais em uma promo de 2011 ficou conhecido como o Pipe Bomb por soar como um shoot."
    },
    {
      term: "Gimmick",
      aka: "Persona",
      category: "historia",
      definition: "A persona do lutador: nome, jeito de falar, roupa, entrada e história de fundo. É a embalagem que transforma uma pessoa em personagem.",
      example: "The Undertaker é uma gimmick de morto-vivo que atravessou mais de três décadas, do faroeste sombrio ao líder do Ministry of Darkness."
    },
    {
      term: "Promo",
      category: "historia",
      definition: "Discurso ou conversa no microfone usada para vender uma rivalidade ou uma luta. Pode acontecer no ringue, nos bastidores ou em um segmento gravado.",
      example: "O episódio de SmackDown de 2002 em que The Rock e Hollywood Rock se despediram com uma promo de despedida é um marco do gênero."
    },
    {
      term: "Angle",
      aka: "Segment",
      category: "historia",
      definition: "Um trecho roteirizado que avança uma história. Um angle pode ser uma traição, uma invasão, uma assinatura de contrato ou uma revelação.",
      example: "O angle do caminhão-cegonha em 2003 colocou The Undertaker e Kane em uma das rivalidades mais lembradas da época."
    },
    {
      term: "Feud",
      aka: "Storyline",
      category: "historia",
      definition: "Rivalidade contínua entre dois ou mais lutadores, alimentada por promos, ataques e lutas ao longo de semanas ou meses. Storyline é o nome mais amplo para a trama que segura o programa.",
      example: "A rivalidade entre CM Punk e Drew McIntyre em 2024 durou meses e teve direito a pulseira com contas de rosário e luta dentro de uma Hell in a Cell."
    },
    {
      term: "Run-in",
      category: "historia",
      definition: "Entrada repentina de alguém que não estava anunciado na luta. Costuma servir para provocar uma desqualificação ou proteger um personagem derrotado.",
      example: "É comum um heel perder por DQ porque um parceiro de stable invadiu o ringue para atacar o adversário."
    },
    {
      term: "Turn",
      aka: "Face turn / Heel turn",
      category: "historia",
      definition: "A virada de um personagem de herói para vilão, ou vice-versa. Um heel turn bem construído costuma envolver traição ou uma decisão que contraria quem o apoiava.",
      example: "O heel turn de John Cena em Elimination Chamber 2025, com direito a aliar-se a The Rock e bater em Cody Rhodes, é um dos mais comentados dos últimos anos."
    },
    {
      term: "Dusty Finish",
      category: "historia",
      definition: "Final em que o herói parece vencer, mas a decisão é anulada por um detalhe de regra, como um pé na corda ou um segundo árbitro. O nome homenageia Dusty Rhodes, que popularizou o recurso nos anos 1980.",
      example: "O verdadeiro Dusty Finish faz o público comemorar antes de mostrar que a luta continua."
    },
    {
      term: "Screwjob",
      category: "historia",
      definition: "Final em que alguém combina nos bastidores para roubar o resultado de um lutador. O caso mais famoso é o Montreal Screwjob, em Survivor Series 1997, quando Bret Hart perdeu o título para Shawn Michaels sem saber.",
      example: "Até hoje o sino tocou antes de Bret Hart desistir por causa da combinação entre Shawn Michaels, Vince McMahon e Earl Hebner."
    },
    {
      term: "Blow-off",
      category: "historia",
      definition: "A luta ou o momento que encerra uma rivalidade. Costuma ser o encontro mais duro entre os dois lados, às vezes com uma estipulação especial.",
      example: "Hell in a Cell entre CM Punk e Drew McIntyre em 2024 funcionou como blow-off de uma rivalidade de quase um ano."
    },
    {
      term: "Push",
      category: "historia",
      definition: "O impulso que o booking dá a um lutador para fazê-lo subir de posição: vitórias seguidas, destaque em promos e oportunidades por títulos.",
      example: "A vitória de Jey Uso sobre Roman Reigns na luta de abertura da WrestleMania 41 deu início a um push como astro solo."
    },
    {
      term: "Booking",
      category: "historia",
      definition: "O trabalho de planejar o que acontece nos programas: quem vence, contra quem, quando e por quê. Quem assina as decisões é o booker.",
      example: "Reclamar do booking de um campeão é passatempo antigo de qualquer fã de wrestling."
    },
    {
      term: "Over",
      category: "historia",
      definition: "Diz-se que um lutador ou uma história é over quando o público reage com força, positiva ou negativamente. Um vilão over recebe vaias intensas; um herói over faz a arena cantar junto.",
      example: "A música 'Kingdom' de Cody Rhodes virou um fenômeno porque o público entrava junto com a entrada."
    },
    {
      term: "Heat",
      aka: "Cheap heat",
      category: "bastidores",
      definition: "Heat é a reação negativa da plateia contra alguém. Cheap heat é conseguir essa reação de forma fácil, como ofender a cidade ou a torcida local.",
      example: "Chamar a cidade anfitriã de 'cidade de fracassados' é o truque mais antigo de cheap heat."
    },
    {
      term: "Pop",
      category: "bastidores",
      definition: "A reação positiva e barulhenta do público, geralmente quando um lutador entra ou aplica um golpe. Um pop forte pode virar o momento mais marcante de uma noite.",
      example: "O retorno de CM Punk no Survivor Series 2023 em Chicago arrancou um dos pops mais altos da década."
    },
    {
      term: "Mark",
      aka: "Smark",
      category: "bastidores",
      definition: "Mark é o fã que acredita que tudo é real. Smark (smart mark) é o fã que conhece os bastidores e acompanha notícias, mas continua curtindo o espetáculo.",
      example: "Discutir rating e contrato de lutador em fórum é comportamento típico de smark."
    },
    {
      term: "Sell",
      category: "ringue",
      definition: "Vender o golpe é fazer o público acreditar que ele doeu: cambalear, segurar a parte atingida, cair do jeito certo. Um sell convincente dá peso à luta.",
      example: "Bret Hart ficou famoso por vender com precisão uma trave de perna e transformar isso na história central da luta."
    },
    {
      term: "No-sell",
      category: "ringue",
      definition: "Não reagir a um golpe para mostrar invencibilidade ou desprezo pelo adversário. Usado com parcimônia, constrói um monstro; usado demais, apaga o peso dos golpes.",
      example: "The Undertaker se levantando depois de um Tombstone ou de uma cadeirada é um no-sell clássico."
    },
    {
      term: "Bump",
      category: "ringue",
      definition: "A queda que o lutador leva para dar vida ao golpe, geralmente amortecida nas costas ou nos ombros. Bumps bem executados espalham o som pela arena.",
      example: "O superkick de Shawn Michaels só funciona porque o adversário vende com um bump seco e imediato."
    },
    {
      term: "Spot",
      category: "ringue",
      definition: "Manobra específica e ensaiada, muitas vezes de alto risco. Também pode designar o ponto combinado da luta para um golpe ou intervenção.",
      example: "Um moonsault do topo do corner é um spot aéreo clássico."
    },
    {
      term: "High Spot",
      category: "ringue",
      definition: "O momento mais espetacular da luta, normalmente uma manobra aérea ou uma queda de grande altura.",
      example: "Rey Mysterio e Eddie Guerrero trocando high spots no topo da escada marcaram a WrestleMania 21."
    },
    {
      term: "Botch",
      category: "ringue",
      definition: "Erro na execução de um golpe ou de um movimento. Pode ser uma queda torta, um golpe que não conecta ou uma contagem fora de hora.",
      example: "Um backflip que termina de costas para o adversário é chamado de botch pelo público."
    },
    {
      term: "Workrate",
      category: "ringue",
      definition: "O ritmo, a variedade e a intensidade técnica de uma luta. Quando os fãs dizem que um show teve alto workrate, querem dizer que as lutas foram movimentadas e bem executadas.",
      example: "Lutas entre Will Ospreay e Gunther costumam ser elogiadas justamente pelo workrate."
    },
    {
      term: "Ring Psychology",
      aka: "Psicologia de ringue",
      category: "ringue",
      definition: "A lógica interna da luta: atacar a perna do adversário e depois travar a perna de novo, construir a virada no momento certo, fazer cada golpe parecer consequência do anterior.",
      example: "O clássico de Bret Hart contra Steve Austin na WrestleMania 13 funciona porque Austin sangra, resiste e a torcida muda de lado durante a luta."
    },
    {
      term: "Main Event",
      category: "ringue",
      definition: "A luta principal de um evento, que fecha o card. Também é usado para o lutador que ocupa essa posição de destaque.",
      example: "A luta entre Cody Rhodes e Roman Reigns fechou a WrestleMania 39 e foi o main event da noite."
    },
    {
      term: "Mid-card",
      category: "ringue",
      definition: "A parte intermediária do card, entre a luta de abertura e o main event. É onde costumam nascer os títulos secundários e as rivalidades que ainda vão crescer.",
      example: "Os títulos Intercontinental e dos Estados Unidos são os campeonatos mais associados ao mid-card."
    },
    {
      term: "False Finish",
      aka: "Near fall",
      category: "ringue",
      definition: "Um quase-final que faz o público acreditar que a luta acabou, geralmente com uma contagem que para no dois ou com uma desistência que não acontece. É a ferramenta número um para criar tensão.",
      example: "Quando o árbitro conta dois e o lutador coloca o pé na corda, a plateia inteira solta o ar."
    },
    {
      term: "Pinfall",
      category: "regras",
      definition: "A contagem de três que decide a maioria das lutas: cobrir os ombros do adversário e manter as duas escápulas no chão enquanto o árbitro conta até três.",
      example: "Se o adversário levantar o ombro antes do três, a luta continua."
    },
    {
      term: "Submission",
      category: "regras",
      definition: "Finalização em que o lutador obriga o adversário a bater no chão ou dizer que desiste. Travas de perna, braço e pescoço são as mais comuns.",
      example: "O Calf Crusher de AJ Styles e o Sharpshooter de Bret Hart são submissions conhecidos."
    },
    {
      term: "Count-out",
      category: "regras",
      definition: "Quando um lutador fica fora do ringue além da contagem do árbitro. Em regras normais são dez, e quem não volta a tempo perde por count-out.",
      example: "Ficar caído na beira do ringue depois de levar um golpe pode custar a luta por count-out."
    },
    {
      term: "Disqualification",
      aka: "DQ",
      category: "regras",
      definition: "Desqualificação. Ocorre quando alguém usa um golpe proibido, como cadeira, ou quando um parceiro de stable invade o ringue e agride o adversário.",
      example: "Se um lutador acerta o rival com um cinturão na frente do árbitro, a luta termina por DQ."
    },
    {
      term: "No Contest",
      aka: "Sem resultado",
      category: "regras",
      definition: "A luta é encerrada sem vencedor porque algo externo impede a continuidade, como uma invasão geral ou uma lesão grave que não veio de golpe ilegal.",
      example: "Diferente da DQ, o no contest não pune nenhum dos lados."
    },
    {
      term: "Stipulation",
      category: "regras",
      definition: "Condição especial que muda as regras da luta: uma estipulação pode proibir desqualificação, colocar um título em jogo ou definir uma jaula como cenário.",
      example: "Uma luta com estipulação de 'cadeiras proibidas' teria a DQ aplicada automaticamente para quem usasse uma."
    },
    {
      term: "Reign",
      aka: "Reinado",
      category: "carreira",
      definition: "O período em que um lutador ou uma dupla segura um cinturão. Reinados longos costumam ser usados para construir um campeão dominante.",
      example: "Roman Reigns teve um reinado de mais de 1.300 dias como Undisputed WWE Universal Champion."
    },
    {
      term: "Vacant",
      aka: "Vago",
      category: "carreira",
      definition: "Título sem dono. Isso acontece quando o campeão se lesiona, é suspenso ou deixa a empresa. Nesses casos a WWE costuma marcar uma luta ou torneio pelo cinturão vago.",
      example: "Um cinturão declarado vacant costuma ser disputado em um torneio ou em uma luta marcada às pressas."
    },
    {
      term: "Cash-in",
      category: "carreira",
      definition: "O ato de usar a maleta do Money in the Bank para desafiar o campeão na hora que quiser. O desafiante pode aparecer de surpresa depois de uma luta dura do campeão.",
      example: "O cash-in de CM Punk sobre Edge em 2008, após Edge sair destruído de uma Hell in a Cell, é um dos mais lembrados."
    },
    {
      term: "Grand Slam",
      aka: "Triple Crown",
      category: "carreira",
      definition: "Conquistas que reúnem os principais títulos da WWE. Grand Slam é o conjunto de campeonatos mundiais, secundários e de duplas; Triple Crown combina os títulos mundiais, o Intercontinental e o de duplas.",
      example: "A lista de Grand Slam Champions inclui nomes como Shawn Michaels, Triple H, The Rock e Roman Reigns."
    },
    {
      term: "Brand",
      category: "carreira",
      definition: "As marcas que dividem o elenco da WWE, hoje Raw e SmackDown, com o NXT como território de desenvolvimento. Cada marca tem seus próprios títulos e histórias.",
      example: "O WWE Draft existe justamente para redistribuir lutadores entre as marcas."
    }
  ];

  /* Tipos de combate: cada item tem um id usado também como chave do GIF em media-gifs.js. */
  const matchCategories = [
    { id: "formato", label: "Formatos" },
    { id: "especiais", label: "Regras especiais" },
    { id: "titulos", label: "Títulos e disputas" },
    { id: "extremas", label: "Estipulações extremas" }
  ];

  const matchTypes = [
    {
      id: "singles",
      name: "Singles Match",
      category: "formato",
      scene: "singles",
      tagline: "Um contra um, o formato que sustenta tudo.",
      summary: "A luta mais tradicional da WWE: dois lutadores, um árbitro e um ringue. Quase toda rivalidade nasce de um singles e quase todo grande momento termina nele.",
      rules: [
        "Vence quem fizer o pinfall com os dois ombros no chão ou obrigar o rival a desistir.",
        "Golpes com cadeira, cinturão ou qualquer objeto externo podem causar desqualificação.",
        "Se um lutador ficar fora do ringue por dez segundos, é count-out.",
        "O árbitro tem autoridade para encerrar a luta se um lutador não tiver condições de continuar."
      ],
      howToWin: "Pegar o adversário exausto com o golpe final e cobrir bem os ombros, ou travar uma finalização até a desistência.",
      trivia: "Foi no formato singles que nasceram os grandes main events da WrestleMania, de Hogan contra Andre a Cody contra Roman.",
      terms: ["Pinfall", "Submission", "Count-out", "Disqualification", "Main Event"]
    },
    {
      id: "tag-team",
      name: "Tag Team Match",
      category: "formato",
      scene: "tag",
      tagline: "Duas equipes, um único par de pernas liberado por vez.",
      summary: "A dupla só pode lutar com um integrante por vez. O parceiro espera na beira do ringue, com um braço esticado, esperando o toque para entrar.",
      rules: [
        "O lutador em ação precisa tocar a mão do parceiro para fazer o tag.",
        "Quem não está em ação deve ficar fora do ringue, segurando a tag rope quando a regra é aplicada.",
        "O árbitro costuma dar cinco segundos para o parceiro sair depois do tag.",
        "Os dois integrantes podem ser vencedores: basta um deles fazer o pinfall ou a finalização."
      ],
      howToWin: "Isolar um adversário no canto, impedir o tag dele e aplicar o golpe final antes que o parceiro consiga entrar.",
      trivia: "A regra do tag rope existe para impedir que o parceiro entre no ringue e ataque pelas costas.",
      terms: ["Tag Team", "Pinfall", "Turn", "Feud"]
    },
    {
      id: "triple-threat",
      name: "Triple Threat Match",
      category: "formato",
      scene: "triple-threat",
      tagline: "Três lutadores, nenhum pode confiar no outro.",
      summary: "Todos estão liberados ao mesmo tempo. Não existe tag, desqualificação por invasão e as regras normais de contar fora do ringue são relaxadas.",
      rules: [
        "Não há desqualificação por intervenção: todos os três podem lutar livremente.",
        "Quem fizer o pinfall ou a finalização em qualquer um dos outros dois vence.",
        "Não é preciso derrubar os dois: basta cobrir um.",
        "As regras de count-out costumam ser suspensas ou aplicadas com folga."
      ],
      howToWin: "Aproveitar a briga entre os rivais, quebrar o pinfall no momento certo e roubar a cobertura.",
      trivia: "O primeiro Triple Threat televisionado da WWE aconteceu em 1995, no episódio de Raw em que Triple H estreou com o nome de Hunter Hearst Helmsley.",
      terms: ["Pinfall", "Submission", "Feud", "Booking"]
    },
    {
      id: "fatal-4-way",
      name: "Fatal 4-Way",
      category: "formato",
      scene: "fatal-four-way",
      tagline: "Quatro lutadores e nenhuma combinação certa.",
      summary: "Versão de quatro participantes do formato multi-lutador. O ringue fica lotado e qualquer um pode decidir a luta em um segundo de distração.",
      rules: [
        "Os quatro lutadores ficam liberados simultaneamente.",
        "Vence quem fizer o pinfall ou a submission em qualquer adversário.",
        "Sem desqualificação por invasão, já que todos são participantes legítimos.",
        "O árbitro precisa se desdobrar para contar coberturas e checar desistências."
      ],
      howToWin: "Deixar os outros três se destruírem e aparecer na hora exata para cobrir o sobrevivente mais cansado.",
      trivia: "No Payback 2014, o WWE World Heavyweight Championship foi disputado em um Fatal 4-Way entre John Cena, Randy Orton, Kane e Roman Reigns.",
      terms: ["Pinfall", "Submission", "Main Event", "Push"]
    },
    {
      id: "six-man-tag",
      name: "Six-Man Tag Team",
      aka: "Trios Match",
      category: "formato",
      scene: "six-man-tag",
      tagline: "Três contra três, com dois parceiros esperando na quina.",
      summary: "Cada equipe tem três lutadores, mas só um de cada lado fica no ringue por vez. O caos aumenta com quatro pessoas ansiosas para entrar.",
      rules: [
        "O tag funciona como em uma dupla comum, com toque de mão.",
        "Dois parceiros ficam fora do ringue esperando a vez.",
        "O árbitro controla o ritmo e tenta impedir invasões.",
        "Basta um integrante de qualquer equipe decidir a luta para o time inteiro vencer."
      ],
      howToWin: "Isolar um adversário na quina e usar tags frequentes para manter o ritmo, até o golpe final.",
      trivia: "Trios são a base de stables como The Shield, The New Day e The Judgment Day em noites de Raw e SmackDown.",
      terms: ["Tag Team", "Stable", "Pinfall", "Run-in"]
    },
    {
      id: "mixed-tag",
      name: "Mixed Tag Team Match",
      category: "formato",
      scene: "mixed-tag",
      tagline: "Um homem e uma mulher por equipe, com regra de contato.",
      summary: "Duplas mistas em que homens e mulheres dividem o mesmo time. A regra central é que homem luta contra homem e mulher luta contra mulher.",
      rules: [
        "Só podem ficar no ringue um homem e uma mulher ao mesmo tempo.",
        "O tag troca os dois integrantes: entra a mulher quando sai o homem, ou o contrário.",
        "Um lutador não pode atacar o adversário do sexo oposto, sob pena de desqualificação ou intervenção do árbitro.",
        "Vence a equipe que fizer o pinfall ou a finalização em qualquer um dos dois adversários."
      ],
      howToWin: "Encontrar o momento em que o integrante mais fraco da dupla adversária está em ação e finalizar antes do tag.",
      trivia: "A regra de 'homem contra homem, mulher contra mulher' é a marca registrada do formato desde os anos 1980.",
      terms: ["Tag Team", "Disqualification", "Pinfall", "Tweener"]
    },
    {
      id: "two-out-of-three-falls",
      name: "Two-out-of-Three Falls",
      category: "formato",
      scene: "two-out-of-three-falls",
      tagline: "Dois rounds vencidos, não um.",
      summary: "A luta só termina quando alguém vence duas quedas. Depois do primeiro ponto, o placar zera a contagem e os dois voltam a se enfrentar do zero.",
      rules: [
        "Cada queda vale um ponto, seja por pinfall, submission, count-out ou DQ.",
        "A luta acaba quando um lado soma dois pontos.",
        "Depois da primeira queda, há uma pausa curta e a luta recomeça.",
        "Estratégia importa: gastar energia na primeira queda pode custar as duas seguintes."
      ],
      howToWin: "Administrar o gás: garantir uma queda cedo e guardar o golpe decisivo para fechar a segunda.",
      trivia: "A estipulação é comum em rivalidades longas: quem vence duas quedas leva a série inteira e costuma encerrar a discussão.",
      terms: ["Pinfall", "Submission", "Disqualification", "False Finish"]
    },
    {
      id: "submission",
      name: "Submission Match",
      category: "especiais",
      scene: "submission",
      tagline: "Sem contar até três: só sai quem bater ou apagar.",
      summary: "O pinfall não resolve. A vitória só vem quando um lutador obriga o outro a desistir batendo no chão ou dizendo que desiste.",
      rules: [
        "Coberturas de três não valem como vitória.",
        "O árbitro pergunta ao lutador preso se ele desiste.",
        "Se o lutador desmaiar na trava, o árbitro pode encerrar a luta.",
        "Algumas versões, como o Submission Match da WrestleMania 13, não têm DQ nem count-out."
      ],
      howToWin: "Trabalhar uma parte do corpo do adversário durante toda a luta e encaixar a finalização nessa mesma região.",
      trivia: "O Submission Match entre Bret Hart e Steve Austin na WrestleMania 13 terminou com Austin sangrando e desmaiando no Sharpshooter, sem bater.",
      terms: ["Submission", "Ring Psychology", "Sell", "Blow-off"]
    },
    {
      id: "last-man-standing",
      name: "Last Man Standing",
      category: "especiais",
      scene: "last-man-standing",
      tagline: "O árbitro conta até dez e o que fica de pé leva.",
      summary: "Sem pinfall e sem submission. Depois de derrubar o adversário, o árbitro começa a contar até dez; se o rival não se levantar, a luta acaba.",
      rules: [
        "O árbitro faz a contagem de dez em pé, ao lado do lutador caído.",
        "Pinfall e submission não valem como vitória.",
        "Sem desqualificação e sem count-out: a luta pode ir para a plateia e usar qualquer objeto.",
        "O vencedor é quem estiver de pé quando o outro completar a contagem."
      ],
      howToWin: "Derrubar o adversário com algo que realmente o mantenha no chão por dez segundos, como uma mesa ou uma cadeira.",
      trivia: "A contagem de dez dá tempo de sobra para o público contar junto, o que faz da estipulação uma das mais teatrais da WWE.",
      terms: ["No-sell", "Bump", "Stipulation", "Kayfabe"]
    },
    {
      id: "falls-count-anywhere",
      name: "Falls Count Anywhere",
      category: "especiais",
      scene: "falls-count-anywhere",
      tagline: "A luta não termina no ringue: vale cobertura em qualquer lugar.",
      summary: "O pinfall ou a submission valem onde a luta estiver: na rampa, na plateia, nos bastidores. O árbitro vai atrás para contar.",
      rules: [
        "Coberturas e finalizações contam em qualquer lugar da arena.",
        "Não há count-out, porque ficar fora do ringue é permitido.",
        "Geralmente não há desqualificação: cadeiras, mesas e corrimãos entram no cardápio.",
        "O árbitro acompanha a ação e conta onde ela acontecer."
      ],
      howToWin: "Levar o adversário para um lugar onde ele não consiga se defender e cobrir com calma.",
      trivia: "A estipulação é um dos poucos formatos em que a luta pode terminar na rampa, na plateia ou até nos bastidores.",
      terms: ["Pinfall", "Count-out", "Stipulation", "Spot"]
    },
    {
      id: "iron-man",
      name: "Iron Man Match",
      category: "especiais",
      scene: "iron-man",
      tagline: "Uma hora de relógio e mais quedas vale mais.",
      summary: "Os dois lutadores têm um tempo fixo, normalmente 30 ou 60 minutos, para somar o maior número de quedas. Quem tiver mais quando o cronômetro zerar vence.",
      rules: [
        "Cada pinfall, submission, count-out ou DQ vale uma queda.",
        "O relógio não para, mesmo quando os lutadores estão fora do ringue.",
        "Empate no tempo regulamentar costuma levar a prorrogação ou a morte súbita.",
        "As regras exatas variam de evento para evento."
      ],
      howToWin: "Correr atrás do prejuízo cedo e administrar o relógio: uma queda pode valer mais que qualquer golpe.",
      trivia: "Bret Hart e Shawn Michaels abriram a WrestleMania 12 com um Iron Man Match de 60 minutos. Shawn venceu na prorrogação, com o famoso Sharpshooter invertido no fim.",
      terms: ["Pinfall", "Submission", "False Finish", "Main Event"]
    },
    {
      id: "battle-royal",
      name: "Battle Royal",
      category: "especiais",
      scene: "battle-royal",
      tagline: "Muitos lutadores, uma corda e nenhum amigo.",
      summary: "Luta com vários participantes em que o objetivo é jogar os outros por cima das cordas. O último que permanecer no ringue vence.",
      rules: [
        "A eliminação só vale quando o lutador é jogado por cima da corda mais alta e toca os dois pés fora do ringue.",
        "Não há pinfall nem submission.",
        "Uma vez eliminado, o lutador não pode voltar.",
        "O último participante no ringue vence."
      ],
      howToWin: "Ficar longe da confusão nas primeiras eliminações e empurrar o último rival quando ele estiver cansado.",
      trivia: "A Battle Royal que abre a WrestleMania, conhecida como Andre the Giant Memorial Battle Royal, existe desde 2014.",
      terms: ["Bump", "High Spot", "Spot", "Pop"]
    },
    {
      id: "royal-rumble",
      name: "Royal Rumble",
      category: "especiais",
      scene: "royal-rumble",
      tagline: "Dois entram, e em intervalos regulares mais um aparece.",
      summary: "A luta anual de janeiro coloca 30 participantes em uma única eliminação por vez. O vencedor garante uma chance pelo título mundial na WrestleMania.",
      rules: [
        "Os dois primeiros começam no ringue; os demais entram em intervalos regulares.",
        "A eliminação acontece ao ser jogado por cima das cordas com os dois pés tocando o chão.",
        "Quem é eliminado não retorna.",
        "O último que sobrar vence e escolhe qual título mundial vai desafiar na WrestleMania."
      ],
      howToWin: "Sobreviver ao maior tempo possível, evitar a beira do ringue e aproveitar o número de entrada a seu favor.",
      trivia: "Em 2001, Kane entrou na sexta posição, eliminou 11 lutadores e terminou como vice-campeão daquela edição.",
      terms: ["Pop", "Spot", "Push", "Main Event"]
    },
    {
      id: "ladder",
      name: "Ladder Match",
      category: "titulos",
      scene: "ladder",
      tagline: "O título está acima do ringue, e a escada é o caminho.",
      summary: "Em vez de pinfall, o objetivo é subir em uma escada e alcançar um objeto suspenso sobre o ringue: um cinturão, uma maleta ou um contrato.",
      rules: [
        "Não existe pinfall nem submission.",
        "Vence quem retirar o objeto pendurado no alto.",
        "Cadeiras e escadas costumam ser permitidas; a DQ fica de fora.",
        "A escada pode ser usada como arma e como plataforma."
      ],
      howToWin: "Derrubar ou prender os adversários longe da escada e ser o primeiro a alcançar o objeto com as duas mãos.",
      trivia: "A Ladder Match entre Shawn Michaels e Razor Ramon na WrestleMania 10, em 1994, virou referência do formato e ajudou a popularizar a estipulação na WWE.",
      terms: ["High Spot", "Spot", "Bump", "Feud"]
    },
    {
      id: "money-in-the-bank",
      name: "Money in the Bank",
      category: "titulos",
      scene: "money-in-the-bank",
      tagline: "Uma maleta que vale uma chance pelo título quando você quiser.",
      summary: "Luta de escada com vários participantes em que o prêmio é uma maleta com contrato para desafiar um campeão mundial a qualquer momento, inclusive no mesmo evento.",
      rules: [
        "Vários lutadores e escadas espalhadas ao redor e dentro do ringue.",
        "Vence quem retirar a maleta pendurada sobre o ringue.",
        "O vencedor tem um ano para usar o contrato.",
        "O cash-in pode acontecer após uma luta do campeão, em qualquer evento ou episódio."
      ],
      howToWin: "Controlar a escada no momento final e agarrar a maleta antes que alguém derrube a escada.",
      trivia: "No Money in the Bank de 2011, CM Punk venceu John Cena pelo WWE Championship na mesma noite em que Alberto Del Rio garantiu a maleta do Raw.",
      terms: ["Cash-in", "Reign", "High Spot", "Heel"]
    },
    {
      id: "tlc",
      name: "TLC Match",
      aka: "Tables, Ladders & Chairs",
      category: "extremas",
      scene: "tlc",
      tagline: "Mesas, escadas e cadeiras espalhadas pelo ringue.",
      summary: "Combinação de três estipulações em uma só: mesas podem ser usadas, escadas são liberadas e cadeiras valem como arma. O objetivo costuma ser alcançar um objeto no alto.",
      rules: [
        "Sem desqualificação e sem count-out.",
        "Mesas, escadas e cadeiras são permitidas dentro e fora do ringue.",
        "O objetivo normalmente é retirar um cinturão ou objeto suspenso, mas há versões com pinfall.",
        "Tudo o que está no cenário pode ser usado como arma."
      ],
      howToWin: "Usar a escada como plataforma e as mesas como armadilha para tirar os adversários do caminho.",
      trivia: "A primeira TLC Match televisionada aconteceu no SummerSlam 2000, entre Edge & Christian, The Hardy Boyz e The Dudley Boyz.",
      terms: ["Stipulation", "Bump", "High Spot", "Spot"]
    },
    {
      id: "tables",
      name: "Tables Match",
      category: "extremas",
      scene: "tables",
      tagline: "Coloque o rival para atravessar uma mesa.",
      summary: "Luta em que o objetivo é jogar o adversário contra uma mesa de forma que ela se quebre. Coberturas e finalizações não valem.",
      rules: [
        "Vence quem quebrar uma mesa com o adversário.",
        "A quebra precisa ser consequência de um golpe ou queda, não de um empurrão acidental.",
        "Pinfall e submission não valem.",
        "As regras de DQ dependem do card: muitas vezes não há desqualificação."
      ],
      howToWin: "Posicionar uma mesa perto da quina e jogar o adversário da corda mais alta, ou usar uma escada para um impacto maior.",
      trivia: "A primeira Tables Match televisionada da WWE foi entre The Dudley Boyz e The Hardy Boyz, em 2000, e ajudou a popularizar a estipulação.",
      terms: ["Bump", "Spot", "Stipulation", "Tag Team"]
    },
    {
      id: "steel-cage",
      name: "Steel Cage Match",
      category: "extremas",
      scene: "steel-cage",
      tagline: "Cercado por barras de aço: saia ou cubra o rival.",
      summary: "Uma jaula de aço rodeia o ringue. O objetivo pode ser escapar por cima ou pela porta, ou simplesmente vencer por pinfall ou submission dentro da jaula.",
      rules: [
        "Não há desqualificação nem count-out dentro da jaula.",
        "Escape é permitido por cima da jaula ou pela porta, quando ela está destrancada.",
        "A jaula é feita de barras ou de grades de metal, e as quinas não têm corda.",
        "Algumas versões valem apenas por fuga, outras também por pinfall."
      ],
      howToWin: "Usar as cordas e a estrutura para escalar a jaula, ou impedir a fuga do rival e vencer por pinfall.",
      trivia: "A jaula clássica da WWE é feita de barras de aço com espaçamento largo, o que permite agarrar o rival e usar a própria estrutura como apoio para escalar.",
      terms: ["Stipulation", "Pinfall", "Submission", "Blow-off"]
    },
    {
      id: "hell-in-a-cell",
      name: "Hell in a Cell",
      category: "extremas",
      scene: "hell-in-a-cell",
      tagline: "Uma cela de aço cobre o ringue inteiro, e ninguém entra para ajudar.",
      summary: "Estrutura gigante de aço que envolve o ringue e a beira dele, com teto fechado. A luta só termina por pinfall ou submission, e o portão não abre para ninguém.",
      rules: [
        "Sem desqualificação e sem count-out.",
        "O objetivo é vencer por pinfall ou submission dentro da cela.",
        "Ninguém de fora pode entrar e ninguém de dentro pode sair até o fim.",
        "A cela é coberta por grades, então o combate também acontece nas paredes e no teto."
      ],
      howToWin: "Usar a estrutura como arma e isolar o adversário longe de qualquer fuga, até a finalização decisiva.",
      trivia: "A primeira Hell in a Cell aconteceu em Badd Blood de 1997, entre The Undertaker e Shawn Michaels, com a estreia de Kane.",
      terms: ["Blow-off", "Feud", "Bump", "Stipulation"]
    },
    {
      id: "elimination-chamber",
      name: "Elimination Chamber",
      category: "extremas",
      scene: "elimination-chamber",
      tagline: "Seis lutadores, cinco pods e uma câmara de aço.",
      summary: "Câmara circular de aço ao redor do ringue com duas cadeiras, laterais de metal e pods de vidro. Dois lutadores começam; os outros quatro entram em intervalos.",
      rules: [
        "Dois lutadores começam a luta; os outros quatro ficam trancados em pods.",
        "A cada cinco minutos, um pod é liberado.",
        "Eliminação só por pinfall ou submission, dentro do ringue.",
        "O último que sobrar vence e, em muitas edições, leva uma chance por título."
      ],
      howToWin: "Chegar inteiro aos momentos finais e aproveitar o desgaste de quem entrou primeiro.",
      trivia: "A primeira Elimination Chamber aconteceu no Survivor Series 2002 e terminou com Shawn Michaels vencendo após eliminar Triple H no fim.",
      terms: ["Pinfall", "Submission", "False Finish", "Reign"]
    },
    {
      id: "street-fight",
      name: "Street Fight",
      aka: "No Disqualification",
      category: "extremas",
      scene: "street-fight",
      tagline: "Sem árbitro para segurar: valem cadeiras, canos e tudo mais.",
      summary: "A luta sem regras clássica da WWE. Não há desqualificação, não há count-out e os lutadores usam o que encontram pelo caminho: cadeiras, bastões de kendo, latas de lixo.",
      rules: [
        "Sem desqualificação: qualquer objeto é permitido.",
        "Sem count-out: a luta pode ir para fora do ringue.",
        "Vence por pinfall ou submission.",
        "A única coisa que o árbitro faz é contar e checar desistências."
      ],
      howToWin: "Abusar do ambiente e encurtar a luta antes que o adversário se acostume com o ritmo.",
      trivia: "Bastões de kendo, latas de lixo e cadeiras de aço são tão ligados ao Street Fight que viraram parte da identidade visual do combate.",
      terms: ["Disqualification", "Count-out", "Stipulation", "Sell"]
    }
  ];

  app.guideData = {
    glossaryCategories,
    glossary,
    matchCategories,
    matchTypes,
    findMatchType(id) {
      return matchTypes.find((item) => item.id === id) || matchTypes[0];
    },
    findGlossaryTerm(name) {
      const key = String(name || "").toLowerCase();
      return glossary.find((item) =>
        item.term.toLowerCase() === key || (item.aka && item.aka.toLowerCase() === key)
      ) || null;
    }
  };
})(window.WWEApp);
