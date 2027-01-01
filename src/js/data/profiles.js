/*
 * Dados da aba Lutadores.
 * WRESTLER_FACTS  -> ficha técnica (dados biográficos e de carreira).
 * WRESTLER_PROFILES -> história longa, rivalidades, alianças e reinados curados.
 * Tudo o que não estiver aqui é montado em tempo de execução a partir de
 * CHAMPIONS, FEUDS, GROUPS, TAG_TEAMS e das lutas registradas em app.js.
 */

const WRESTLER_FACTS = {
  "Sami Zayn": { realName: "Rami Sebei", hometown: "Laval, Quebec, Canadá", born: "12/07/1984", height: "1,85 m", weight: "100 kg", style: "Técnico", debut: "2013 (NXT)", finishers: ["Helluva Kick", "Blue Thunder Bomb"] },
  "Roman Reigns": { realName: "Leati Joseph Anoa'i", hometown: "Pensacola, Flórida, EUA", born: "25/05/1985", height: "1,91 m", weight: "120 kg", style: "Powerhouse", debut: "2012 (NXT)", finishers: ["Spear", "Superman Punch"] },
  "Cody Rhodes": { realName: "Cody Garrett Runnels", hometown: "Marietta, Geórgia, EUA", born: "30/06/1985", height: "1,88 m", weight: "111 kg", style: "Técnico", debut: "2006", finishers: ["Cross Rhodes", "Cody Cutter"] },
  "Seth Rollins": { realName: "Colby Lopez", hometown: "Buffalo, Iowa, EUA", born: "28/05/1986", height: "1,85 m", weight: "100 kg", style: "Técnico", debut: "2010 (FCW)", finishers: ["Curb Stomp", "Pedigree"] },
  "CM Punk": { realName: "Phillip Brooks", hometown: "Chicago, Illinois, EUA", born: "26/10/1978", height: "1,88 m", weight: "99 kg", style: "Técnico", debut: "2006 (ECW)", finishers: ["GTS", "Anaconda Vise"] },
  "Kevin Owens": { realName: "Kevin Steen", hometown: "Marieville, Quebec, Canadá", born: "07/05/1984", height: "1,83 m", weight: "121 kg", style: "Brawler", debut: "2014 (NXT)", finishers: ["Stunner", "Pop-up Powerbomb"] },
  "Rhea Ripley": { realName: "Demi Bennett", hometown: "Adelaide, Austrália", born: "11/10/1996", height: "1,70 m", weight: "77 kg", style: "Powerhouse", debut: "2017 (NXT UK)", finishers: ["Riptide", "Prism Trap"] },
  "Tiffany Stratton": { realName: "Jessica Woynilko", hometown: "Prior Lake, Minnesota, EUA", born: "01/05/1999", height: "1,70 m", weight: "65 kg", style: "Ginástica e alto voo", debut: "2021 (NXT)", finishers: ["Prettiest Moonsault Ever"] },
  "Liv Morgan": { realName: "Gionna Daddio", hometown: "Paramus, Nova Jersey, EUA", born: "08/06/1994", height: "1,62 m", weight: "54 kg", style: "Técnica", debut: "2014 (NXT)", finishers: ["ObLIVion"] },
  "Gunther": { realName: "Walter Hahn", hometown: "Viena, Áustria", born: "18/08/1987", height: "1,93 m", weight: "136 kg", style: "Brawler", debut: "2019 (NXT UK)", finishers: ["Powerbomb", "Sleeper"] },
  "Charlotte Flair": { realName: "Ashley Fliehr", hometown: "Charlotte, Carolina do Norte, EUA", born: "05/04/1986", height: "1,78 m", weight: "66 kg", style: "Técnica", debut: "2012 (NXT)", finishers: ["Figure Eight", "Natural Selection"] },
  "Bianca Belair": { realName: "Bianca Blair", hometown: "Knoxville, Tennessee, EUA", born: "09/04/1989", height: "1,70 m", weight: "75 kg", style: "Powerhouse", debut: "2016 (NXT)", finishers: ["KOD", "Kiss of Death"] },
  "Becky Lynch": { realName: "Rebecca Quin", hometown: "Limerick, Irlanda", born: "30/01/1987", height: "1,68 m", weight: "61 kg", style: "Técnica", debut: "2013 (NXT)", finishers: ["Dis-arm-her", "Manhandle Slam"] },
  "Bayley": { realName: "Pamela Martinez", hometown: "San Jose, Califórnia, EUA", born: "15/06/1989", height: "1,68 m", weight: "60 kg", style: "Técnica", debut: "2012 (NXT)", finishers: ["Rose Plant", "Bayley-to-Belly"] },
  "Iyo Sky": { realName: "Masami Odate", hometown: "Kamakura, Japão", born: "08/05/1991", height: "1,56 m", weight: "55 kg", style: "Alto voo", debut: "2018 (NXT)", finishers: ["Over the Moonsault"] },
  "Asuka": { realName: "Kanako Urai", hometown: "Osaka, Japão", born: "26/09/1981", height: "1,60 m", weight: "60 kg", style: "Striker", debut: "2015 (NXT)", finishers: ["Asuka Lock", "Buzzsaw Kick"] },
  "LA Knight": { realName: "Shaun Ricker", hometown: "Hagerstown, Maryland, EUA", born: "17/11/1982", height: "1,85 m", weight: "110 kg", style: "Brawler", debut: "2013 (NXT)", finishers: ["BFT"] },
  "Jey Uso": { realName: "Joshua Fatu", hometown: "San Francisco, Califórnia, EUA", born: "22/08/1985", height: "1,88 m", weight: "108 kg", style: "Alto voo", debut: "2010 (FCW)", finishers: ["Uso Splash", "Superkick"] },
  "Jimmy Uso": { realName: "Jonathan Fatu", hometown: "San Francisco, Califórnia, EUA", born: "22/08/1985", height: "1,88 m", weight: "114 kg", style: "Alto voo", debut: "2010 (FCW)", finishers: ["Uso Splash", "Superkick"] },
  "Dominik Mysterio": { realName: "Dominik Gutiérrez", hometown: "San Diego, Califórnia, EUA", born: "05/04/1997", height: "1,83 m", weight: "91 kg", style: "Alto voo", debut: "2020 (Raw)", finishers: ["Frog Splash", "619"] },
  "Rey Mysterio": { realName: "Óscar Gutiérrez", hometown: "Chula Vista, Califórnia, EUA", born: "11/12/1974", height: "1,68 m", weight: "79 kg", style: "Lucha libre", debut: "2002", finishers: ["619", "West Coast Pop"] },
  "Finn Bálor": { realName: "Fergal Devitt", hometown: "Bray, Irlanda", born: "25/07/1981", height: "1,80 m", weight: "86 kg", style: "Técnico", debut: "2014 (NXT)", finishers: ["Coup de Grâce", "1916"] },
  "Drew McIntyre": { realName: "Andrew Galloway", hometown: "Ayr, Escócia", born: "06/06/1985", height: "1,96 m", weight: "120 kg", style: "Powerhouse", debut: "2007", finishers: ["Claymore", "Future Shock"] },
  "Randy Orton": { realName: "Randal Orton", hometown: "Knoxville, Tennessee, EUA", born: "01/04/1980", height: "1,96 m", weight: "113 kg", style: "Técnico", debut: "2000 (OVW)", finishers: ["RKO", "Punt Kick"] },
  "AJ Lee": { realName: "April Mendez", hometown: "Union City, Nova Jersey, EUA", born: "19/03/1987", height: "1,57 m", weight: "52 kg", style: "Técnica", debut: "2009 (FCW)", finishers: ["Black Widow", "Shining Wizard"] },
  "Naomi": { realName: "Trinity McCray", hometown: "Jacksonville, Flórida, EUA", born: "30/11/1987", height: "1,65 m", weight: "57 kg", style: "Atlética", debut: "2010 (FCW)", finishers: ["Rear View", "Split-legged Moonsault"] },
  "Jade Cargill": { realName: "Jade Cargill", hometown: "Vero Beach, Flórida, EUA", born: "03/06/1992", height: "1,78 m", weight: "71 kg", style: "Powerhouse", debut: "2024 (SmackDown)", finishers: ["Jaded", "Pump Kick"] },
  "Nia Jax": { realName: "Savelina Fanene", hometown: "Sydney, Austrália", born: "29/05/1984", height: "1,83 m", weight: "124 kg", style: "Powerhouse", debut: "2014 (NXT)", finishers: ["Annihilator", "Samoan Drop"] },
  "Chelsea Green": { realName: "Chelsea Green", hometown: "Victoria, Colúmbia Britânica, Canadá", born: "04/04/1991", height: "1,70 m", weight: "57 kg", style: "Técnica", debut: "2018 (NXT)", finishers: ["Unprettier"] },
  "Alexa Bliss": { realName: "Alexis Kaufman", hometown: "Columbus, Ohio, EUA", born: "09/08/1991", height: "1,55 m", weight: "47 kg", style: "Técnica", debut: "2013 (NXT)", finishers: ["Twisted Bliss", "DDT"] },
  "Natalya": { realName: "Natalie Neidhart", hometown: "Calgary, Alberta, Canadá", born: "27/05/1982", height: "1,65 m", weight: "62 kg", style: "Técnica", debut: "2007", finishers: ["Sharpshooter", "Discus Clothesline"] },
  "The Miz": { realName: "Michael Mizanin", hometown: "Parma, Ohio, EUA", born: "08/10/1980", height: "1,88 m", weight: "100 kg", style: "Técnico", debut: "2006", finishers: ["Skull-Crushing Finale", "Figure Four"] },
  "Chad Gable": { realName: "Charles Betts", hometown: "St. Michael, Minnesota, EUA", born: "08/03/1986", height: "1,73 m", weight: "92 kg", style: "Luta agarrada", debut: "2015 (NXT)", finishers: ["Ankle Lock", "Chaos Theory"] },
  "Otis": { realName: "Nikola Bogojevic", hometown: "Superior, Wisconsin, EUA", born: "21/12/1991", height: "1,78 m", weight: "150 kg", style: "Powerhouse", debut: "2016 (NXT)", finishers: ["Caterpillar", "World's Strongest Slam"] },
  "Akira Tozawa": { realName: "Akira Tozawa", hometown: "Kobe, Japão", born: "03/07/1985", height: "1,70 m", weight: "77 kg", style: "Alto voo", debut: "2016 (NXT)", finishers: ["Top Rope Senton"] },
  "Damian Priest": { realName: "Luis Duran", hometown: "Nova York, EUA", born: "26/09/1982", height: "1,96 m", weight: "114 kg", style: "Powerhouse", debut: "2018 (NXT)", finishers: ["South of Heaven", "Razor's Edge"] },
  "Carmelo Hayes": { realName: "Christian Brigham", hometown: "Boston, Massachusetts, EUA", born: "07/08/1994", height: "1,78 m", weight: "91 kg", style: "Alto voo", debut: "2021 (NXT)", finishers: ["Nothing But Net", "Fade Away"] },
  "Tama Tonga": { realName: "Alipate Fifita", hometown: "Nuku'alofa, Tonga", born: "15/10/1982", height: "1,88 m", weight: "96 kg", style: "Brawler", debut: "2025 (SmackDown)", finishers: ["Gun Stun"] },
  "Penta": { realName: "Pentagón Jr.", hometown: "Ecatepec, México", born: "26/02/1985", height: "1,80 m", weight: "96 kg", style: "Lucha libre", debut: "2025 (Raw)", finishers: ["Fear Factor", "Penta Driver"] },
  "Logan Paul": { realName: "Logan Paul", hometown: "Westlake, Ohio, EUA", born: "01/04/1995", height: "1,88 m", weight: "93 kg", style: "Atlético", debut: "2021 (SmackDown)", finishers: ["Buckshot Lariat"] },
  "Shinsuke Nakamura": { realName: "Shinsuke Nakamura", hometown: "Kyoto, Japão", born: "24/02/1980", height: "1,88 m", weight: "104 kg", style: "Striker", debut: "2016 (NXT)", finishers: ["Kinshasa"] },
  "R-Truth": { realName: "Ronnie Killings", hometown: "Charlotte, Carolina do Norte, EUA", born: "19/01/1972", height: "1,88 m", weight: "100 kg", style: "Brawler", debut: "2008", finishers: ["Truth or Consequences", "Five-Knuckle Shuffle"] },
  "Bronson Reed": { realName: "Jermaine Haley", hometown: "Brisbane, Austrália", born: "1990", height: "1,88 m", weight: "150 kg", style: "Powerhouse", debut: "2019 (NXT)", finishers: ["Tsunami"] },
  "Michin": { realName: "Stephanie Lee", hometown: "Fontana, Califórnia, EUA", born: "1989", height: "1,68 m", weight: "59 kg", style: "Striker", debut: "2017 (NXT)", finishers: ["Eat Defeat"] },
  "Piper Niven": { realName: "Kimberly Benson", hometown: "Ayrshire, Escócia", born: "1990", height: "1,70 m", weight: "93 kg", style: "Powerhouse", debut: "2017 (NXT UK)", finishers: ["Piper Driver"] },
  "Raquel Rodriguez": { realName: "Victoria Gonzalez", hometown: "La Feria, Texas, EUA", born: "1991", height: "1,83 m", weight: "82 kg", style: "Powerhouse", debut: "2016 (NXT)", finishers: ["Tejana Bomb"] },
  "Lyra Valkyria": { realName: "Aoife Cusack", hometown: "Dublin, Irlanda", born: "1996", height: "1,68 m", weight: "59 kg", style: "Técnica", debut: "2020 (NXT UK)", finishers: ["Nightwing"] },
  "Roxanne Perez": { realName: "Carla Gonzalez", hometown: "Laredo, Texas, EUA", born: "2001", height: "1,55 m", weight: "52 kg", style: "Técnica", debut: "2022 (NXT)", finishers: ["Pop Rox"] },
  "Ethan Page": { realName: "Julian Micevski", hometown: "Stoney Creek, Ontário, Canadá", born: "20/09/1989", height: "1,88 m", weight: "99 kg", style: "Brawler", debut: "2021 (NXT)", finishers: ["Ego's Edge"] },
  "Trick Williams": { realName: "Trick Williams", hometown: "Charlotte, Carolina do Norte, EUA", height: "1,85 m", weight: "95 kg", style: "Atlético", debut: "2021 (NXT)", finishers: ["Trick Shot"] },
  "Jacy Jayne": { realName: "Taylor Grado", hometown: "Tampa, Flórida, EUA", height: "1,65 m", style: "Técnica", debut: "2021 (NXT)", finishers: ["Kiss the Ring"] },
  "Stephanie Vaquer": { realName: "Stephanie Vaquer", hometown: "Santiago, Chile", born: "1993", height: "1,65 m", weight: "60 kg", style: "Lucha libre", debut: "2025 (NXT)", finishers: ["Dragon Suplex"] },
  "Ivy Nile": { realName: "Emily Andzulis", hometown: "Knoxville, Tennessee, EUA", born: "1992", height: "1,55 m", weight: "57 kg", style: "Luta agarrada", debut: "2022 (NXT)", finishers: ["Diamond Chain"] },
  "Lola Vice": { realName: "Valerie Loureda", hometown: "Miami, Flórida, EUA", born: "1998", height: "1,65 m", weight: "57 kg", style: "Striker", debut: "2022 (NXT)", finishers: ["Bomba"] },
  "Solo Sikoa": { hometown: "San Francisco, Califórnia, EUA", height: "1,88 m", weight: "127 kg", style: "Powerhouse", debut: "2021 (NXT)", finishers: ["Samoan Spike", "Spinning Solo"] },
  "Sol Ruca": { hometown: "San Diego, Califórnia, EUA", height: "1,68 m", style: "Alto voo", debut: "2022 (NXT)", finishers: ["Sol Snatcher"] },
  "Jaida Parker": { hometown: "Houston, Texas, EUA", height: "1,63 m", style: "Powerhouse", debut: "2023 (NXT)", finishers: ["Hip to the Face"] }
};

const WRESTLER_PROFILES = {
  "Sami Zayn": {
    historia: [
      {
        title: "Início da carreira",
        period: "2002–2012",
        paragraphs: [
          "Rami Sebei nasceu em Laval, no Quebec, em 12 de julho de 1984, filho de um pai sírio e de uma mãe canadense. Começou a lutar em 2002 nos circuitos independentes do Canadá, mascarado, sob o nome de El Generico — personagem que se apresentava como um luchador vindo de Tijuana.",
          "Entre 2005 e 2012 passou pela Ring of Honor, pela Pro Wrestling Guerrilla e pela Chikara, onde acumulou títulos de duplas e a reputação de melhor técnico da cena independente americana. Foi nesse período que montou a base do estilo que levaria para a WWE: quedas, trocação de alto ritmo e uma resistência incomum a castigo.",
          "A máscara só caiu em 2013, quando assinou com a WWE. O personagem de El Generico ficou para trás, mas o repertório de golpes atravessou a transição inteiro."
        ]
      },
      {
        title: "NXT",
        period: "2013–2015",
        paragraphs: [
          "Estreou no NXT em 2013 com o nome Sami Zayn. Em 11 de dezembro de 2014, no NXT TakeOver: R Evolution, venceu Adrian Neville e conquistou o NXT Championship, o primeiro cinturão da carreira na WWE.",
          "A conquista durou minutos. Kevin Owens, amigo dele desde a chegada ao NXT, o atacou na saída do ringue. Os dois se enfrentaram em fevereiro de 2015, no NXT TakeOver: Rival, e Owens levou o título. A rivalidade entre eles atravessaria a década seguinte."
        ]
      },
      {
        title: "Estreia no elenco principal",
        period: "2015–2021",
        paragraphs: [
          "Subiu ao elenco principal em maio de 2015, ao aceitar o desafio aberto do United States Champion John Cena no Monday Night Raw. Perdeu a luta e ganhou o apelido que carrega até hoje: o lutador que a torcida escolhe antes do resultado.",
          "Nos anos seguintes alternou entre a divisão de duplas e o meio da tabela individual, em séries contra Cesaro, Chris Jericho e Johnny Knoxville — esta última levada ao WrestleMania 38. Um título individual no elenco principal, porém, seguiu fora de alcance até 2024."
        ]
      },
      {
        title: "A Bloodline",
        period: "2022–2023",
        paragraphs: [
          "Em 2022 aproximou-se de Roman Reigns e passou a andar com a Bloodline ao lado de Jey Uso, Jimmy Uso, Solo Sikoa e Paul Heyman. O grupo o chamava de Honorary Uce, e a lealdade dele era testada toda semana.",
          "A ruptura veio no Royal Rumble de 2023, quando se recusou a atacar Kevin Owens com uma cadeira e virou a cadeira contra Roman Reigns. Na WrestleMania 39, ele e Owens venceram The Usos no evento principal da primeira noite e conquistaram o Undisputed WWE Tag Team Championship."
        ]
      },
      {
        title: "Intercontinental",
        period: "2024–2025",
        paragraphs: [
          "Em 6 de abril de 2024, na WrestleMania XL, derrotou Gunther e encerrou o reinado de 666 dias do Intercontinental Championship — o mais longo da história do título. Era o primeiro cinturão individual dele no elenco principal, dez anos depois do NXT Championship.",
          "Perdeu o título em agosto de 2024, no SummerSlam, para Bron Breakker. A vitória sobre Gunther ficou como a luta que definiu a segunda metade da carreira: um técnico de circuito independente derrubando o campeão mais protegido da empresa."
        ]
      }
    ],
    rivalidades: [
      {
        who: "Kevin Owens",
        period: "Desde 2014",
        status: "Ativa",
        paragraphs: [
          "Os dois se conheceram no circuito independente e dividiram o vestiário do NXT em 2013. A amizade terminou em dezembro de 2014, quando Owens atacou Zayn minutos depois de ele conquistar o NXT Championship. Em fevereiro de 2015, Owens venceu a revanche e tomou o título.",
          "Em 2023 se reconciliaram: Owens ficou ao lado de Zayn durante o rompimento com a Bloodline, e a dupla venceu The Usos na WrestleMania 39. Em 2026 a relação voltou ao ponto de partida — os dois disputam o Undisputed WWE Championship no Wrestlepalooza: Perth."
        ],
        when: "12/12/2026 · Wrestlepalooza: Perth"
      },
      {
        who: "Roman Reigns e a Bloodline",
        period: "2022–2023",
        status: "Encerrada",
        paragraphs: [
          "Entrou na Bloodline em 2022 como aliado de Reigns e chegou a ser apresentado como Honorary Uce. A posição dependia de obediência, e a primeira recusa aconteceu no Royal Rumble de 2023, quando se negou a atacar Kevin Owens com uma cadeira.",
          "O desfecho veio na WrestleMania 39, com Zayn e Owens derrotando The Usos e levando os títulos de duplas. A Bloodline respondeu nas semanas seguintes, mas o grupo não recuperou os cinturões naquela noite."
        ],
        when: "01/04/2023 · WrestleMania 39"
      },
      {
        who: "Gunther",
        period: "2024",
        status: "Vitória de Zayn",
        paragraphs: [
          "Gunther chegou à WrestleMania XL com 666 dias de reinado no Intercontinental Championship e a fama de campeão intocável. Zayn venceu a luta, conquistou o primeiro título individual no elenco principal e encerrou a maior sequência da história do cinturão."
        ],
        when: "06/04/2024 · WrestleMania XL"
      }
    ],
    aliancas: [
      { who: "Kevin Owens", period: "2015 · 2023–2024", kind: "Dupla", paragraphs: ["Campeões de duplas em 2023 e aliados durante a saída de Zayn da Bloodline. A parceria sobreviveu a duas rupturas e voltou ao ringue em 2024."] },
      { who: "The Bloodline", period: "2022–2023", kind: "Facção", paragraphs: ["Entrou como Honorary Uce ao lado de Roman Reigns, Jey Uso, Jimmy Uso, Solo Sikoa e Paul Heyman. Saiu do grupo no Royal Rumble de 2023."] }
    ],
    titulos: [
      { title: "WWE Intercontinental Championship", from: "06/04/2024", to: "03/08/2024", event: "WrestleMania XL", note: "Primeiro título individual no elenco principal" },
      { title: "Undisputed WWE Tag Team Championship", from: "01/04/2023", to: "09/2023", event: "WrestleMania 39", note: "Com Kevin Owens" },
      { title: "NXT Championship", from: "11/12/2014", to: "02/2015", event: "NXT TakeOver: R Evolution", note: "Primeiro título na WWE" }
    ],
    timeline: [
      { date: "2002", what: "Estreia nos circuitos independentes do Canadá", event: "Como El Generico" },
      { date: "2013", what: "Assina com a WWE e estreia no NXT", event: "NXT" },
      { date: "02/2015", what: "Perde o NXT Championship para Kevin Owens", event: "NXT TakeOver: Rival" },
      { date: "05/2015", what: "Estreia no elenco principal", event: "Monday Night Raw" },
      { date: "01/2023", what: "Rompe com a Bloodline", event: "Royal Rumble" }
    ]
  },

  "Roman Reigns": {
    historia: [
      {
        title: "A herança samoana",
        period: "2012–2014",
        paragraphs: [
          "Leati Joseph Anoa'i é filho de Sika Anoa'i, metade da dupla Wild Samoans, e cresceu dentro da maior família de lutadores da história: os Anoa'i. Antes de escolher o ringue, jogou futebol americano na Georgia Tech como defensive tackle.",
          "Assinou com a WWE em 2010 e estreou no elenco principal em novembro de 2012, ao lado de Dean Ambrose e Seth Rollins, como o Shield. O trio invadiu o Survivor Series e virou o grupo mais protegido da empresa em menos de um ano."
        ]
      },
      {
        title: "Do Shield ao trono",
        period: "2014–2020",
        paragraphs: [
          "Com o fim do Shield em 2014, virou o rosto do Raw e venceu o Royal Rumble de 2015 — decisão que a torcida rejeitou na noite. Foram quatro anos de resistência até o público aceitar o personagem, e a virada só veio quando ele parou de tentar ser querido.",
          "Em 2018 anunciou o retorno da leucemia que havia tratado antes da estreia. Voltou em 2019 e, em agosto de 2020, tomou o Universal Championship de Braun Strowman no Payback, começando o reinado mais longo da era moderna."
        ]
      },
      {
        title: "Chefe da mesa",
        period: "2020–2024",
        paragraphs: [
          "Como Head of the Table, transformou a Bloodline no eixo do SmackDown: Jey Uso, Jimmy Uso, Solo Sikoa, Sami Zayn e Paul Heyman giraram em volta do cinturão. A sequência de defesas chegou a 1.316 dias como Universal Champion, encerrada por Cody Rhodes na WrestleMania 40.",
          "Perdeu o título em abril de 2024 e saiu de cena por alguns meses. Voltou em 2025 com a mesma premissa, a de que a mesa é dele, e reconquistou o topo da empresa em 2026, agora como World Heavyweight Champion do Raw."
        ]
      }
    ],
    rivalidades: [
      { who: "Seth Rollins", period: "2014–atual", status: "Histórica", paragraphs: ["Rollins traiu o Shield em 2014 com uma cadeira nas costas de Reigns, e os dois nunca se desfizeram disso. Cada reencontro, individual ou em duplas, reabre a mesma conta."] },
      { who: "Cody Rhodes", period: "2023–2024", status: "Encerrada", paragraphs: ["Rhodes perdeu para Reigns na WrestleMania 39 e voltou um ano depois para vencer na WrestleMania 40, encerrando o reinado de 1.316 dias e o período mais longo de domínio da Bloodline."] },
      { who: "The 946", period: "2026", status: "Ativa", paragraphs: ["Depois de vencer a WarGames no Survivor Series, Reigns foi atacado pela The 946 ainda no ringue. Semanas depois, o grupo exibiu o World Heavyweight Championship roubado dele em plena abertura do Raw."], when: "07/12/2026 · Monday Night Raw" }
    ],
    aliancas: [
      { who: "The Bloodline", period: "2020–atual", kind: "Facção", paragraphs: ["Roman Reigns lidera a Bloodline ao lado de Jey Uso, Jimmy Uso, Solo Sikoa e Jacob Fatu. O grupo venceu a WarGames masculina do Survivor Series 2026 contra a The 946."] },
      { who: "The Shield", period: "2012–2014", kind: "Grupo", paragraphs: ["Com Seth Rollins e Dean Ambrose, formou o trio que dominou o elenco principal por dois anos e redefiniu o ritmo das lutas de trios na WWE."] }
    ],
    titulos: [
      { title: "WWE Universal Championship", from: "30/08/2020", to: "07/04/2024", event: "Payback", note: "1.316 dias de reinado" },
      { title: "WWE Championship", from: "2015", to: "2016", event: "WrestleMania 32", note: "Primeiro reinado mundial" },
      { title: "WWE United States Championship", from: "2016", to: "2017", event: "Clash of Champions", note: "Reinado curto no Raw" }
    ],
    timeline: [
      { date: "2012", what: "Estreia no elenco principal com o Shield", event: "Survivor Series" },
      { date: "2015", what: "Vence o Royal Rumble", event: "Royal Rumble" },
      { date: "2018", what: "Anuncia o retorno da leucemia", event: "Monday Night Raw" },
      { date: "30/08/2020", what: "Conquista o Universal Championship", event: "Payback" },
      { date: "07/04/2024", what: "Perde o título para Cody Rhodes", event: "WrestleMania 40" }
    ]
  },

  "Cody Rhodes": {
    historia: [
      {
        title: "Filho de Dusty",
        period: "2006–2016",
        paragraphs: [
          "Cody Garrett Runnels é filho de Dusty Rhodes e irmão de Goldust. Estreou na WWE em 2006, passou pela Legacy ao lado de Ted DiBiase e Randy Orton e virou campeão de duplas duas vezes antes dos 25 anos.",
          "Depois de anos no meio da tabela, assumiu a persona de Stardust, um personagem que ele mesmo descreveu como o ponto mais baixo da carreira. Pediu demissão em 2016 e passou a construir o próprio caminho fora da empresa."
        ]
      },
      {
        title: "Reconstrução fora da WWE",
        period: "2016–2022",
        paragraphs: [
          "Entre 2016 e 2022 lutou no circuito independente, no Japão e na AEW, onde foi um dos fundadores e um dos primeiros campeões de duplas. Foi nesse período que adotou o apelido American Nightmare e passou a falar abertamente sobre terminar a história do pai.",
          "Voltou à WWE na WrestleMania 38, em 2022, e venceu Seth Rollins na noite de retorno. Em 2023 ganhou o Royal Rumble e escolheu Roman Reigns como adversário, perdendo a luta mais importante da carreira na WrestleMania 39."
        ]
      },
      {
        title: "A história terminou",
        period: "2024–2026",
        paragraphs: [
          "Na WrestleMania 40, com ajuda de Jey Uso, Seth Rollins e John Cena, derrotou Roman Reigns e conquistou o Undisputed WWE Championship — o título que o pai nunca conseguiu. Defendeu o cinturão contra AJ Styles, Logan Paul e Solo Sikoa antes de perdê-lo no segundo semestre de 2026.",
          "No Crown Jewel de 2026 venceu Randy Orton em uma Last Man Standing, mas a vitória custou caro: Baron Corbin reapareceu no Survivor Series para sabotá-lo, e CM Punk passou a questionar em público a liderança dele no vestiário."
        ]
      }
    ],
    rivalidades: [
      { who: "Roman Reigns", period: "2023–2024", status: "Encerrada", paragraphs: ["Perdeu na WrestleMania 39 e voltou um ano depois para vencer, contando com Jey Uso, Seth Rollins e John Cena no ringue. A vitória encerrou o reinado de 1.316 dias de Reigns."] },
      { who: "Randy Orton", period: "2009 · 2026", status: "Encerrada", paragraphs: ["Foram parceiros na Legacy e adversários na Last Man Standing do Crown Jewel 2026, vencida por Rhodes. A relação atravessa as duas fases da carreira dele."] },
      { who: "Seth Rollins", period: "2022", status: "Encerrada", paragraphs: ["Rollins foi o adversário do retorno na WrestleMania 38. Os três combates entre os dois em 2022 serviram para recolocar Rhodes no topo do card."] }
    ],
    aliancas: [
      { who: "Legacy", period: "2008–2010", kind: "Grupo", paragraphs: ["Formado com Ted DiBiase e liderado por Randy Orton, foi o primeiro grupo de destaque da carreira dele — e também a primeira vez que apareceu como herdeiro de Dusty."] },
      { who: "The Elite", period: "2019–2022", kind: "Grupo", paragraphs: ["Um dos fundadores da AEW, onde ajudou a estruturar a divisão de duplas e conquistou o primeiro título de duplas da empresa com Adam Page."] }
    ],
    titulos: [
      { title: "Undisputed WWE Championship", from: "07/04/2024", to: "2026", event: "WrestleMania 40", note: "Encerrou o reinado de Roman Reigns" },
      { title: "WWE Intercontinental Championship", from: "2011", to: "2012", event: "SmackDown", note: "Dois reinados" },
      { title: "World Tag Team Championship", from: "2007", to: "2008", event: "Raw", note: "Com Hardcore Holly e Ted DiBiase" }
    ],
    timeline: [
      { date: "2006", what: "Estreia na WWE", event: "Raw" },
      { date: "2016", what: "Deixa a WWE e vai para o circuito independente", event: "" },
      { date: "2022", what: "Retorna na WrestleMania 38 e vence Seth Rollins", event: "WrestleMania 38" },
      { date: "2023", what: "Vence o Royal Rumble", event: "Royal Rumble" },
      { date: "07/04/2024", what: "Conquista o Undisputed WWE Championship", event: "WrestleMania 40" }
    ]
  },

  "Seth Rollins": {
    historia: [
      {
        title: "Tyler Black",
        period: "2005–2010",
        paragraphs: [
          "Colby Lopez lutou como Tyler Black no circuito independente americano antes de assinar com a WWE em 2010. No ROH, foi campeão mundial e construiu a reputação de lutador de alto voo com repertório técnico de base.",
          "Chegou à FCW em 2010 e estreou no elenco principal em 2012 como parte do Shield, ao lado de Roman Reigns e Dean Ambrose. O grupo durou 18 meses e mudou a forma como a WWE apresentava lutas de trios."
        ]
      },
      {
        title: "O traidor",
        period: "2014–2019",
        paragraphs: [
          "Em junho de 2014, traiu o Shield com uma cadeira nas costas de Reigns e entrou para a Authority. Em 2015, descontou a maleta do Money in the Bank no evento principal da WrestleMania 31 e saiu de lá como WWE Champion.",
          "Na década seguinte acumulou reinados mundiais, um Universal Championship em 2019 e a reputação de melhor lutador de grandes eventos da empresa — além de uma sequência de rivalidades que passou por John Cena, Triple H, Brock Lesnar e CM Punk."
        ]
      },
      {
        title: "O Visionário",
        period: "2023–2026",
        paragraphs: [
          "Como The Visionary, liderou o Raw em 2023 com o World Heavyweight Championship, título que ajudou a criar e que defendeu em séries longas contra Finn Bálor, Drew McIntyre e Sami Zayn.",
          "Em 2026 virou alvo fixo da The 946: o grupo o deixou caído na abertura do Raw de 7 de dezembro e atacou Dragon Lee nos bastidores para garantir o evento principal. Rollins respondeu recrutando um parceiro misterioso para o Wrestlepalooza: Perth."
        ]
      }
    ],
    rivalidades: [
      { who: "Roman Reigns", period: "2014–atual", status: "Histórica", paragraphs: ["A traição de 2014 definiu a carreira dos dois. Cada reencontro desde então é tratado como o capítulo seguinte da mesma história."] },
      { who: "CM Punk", period: "2024", status: "Encerrada", paragraphs: ["A rivalidade de 2024 rendeu três lutas de alto nível e uma das melhores séries do ano, com Punk vencendo a última delas."] },
      { who: "The 946", period: "2026", status: "Ativa", paragraphs: ["O grupo invadiu o Raw, atacou Rollins em sequência e tomou o cinturão de Roman Reigns. A resposta vem no Wrestlepalooza: Perth, com um parceiro ainda não revelado."], when: "12/12/2026 · Wrestlepalooza: Perth" }
    ],
    aliancas: [
      { who: "The Shield", period: "2012–2014", kind: "Grupo", paragraphs: ["Com Roman Reigns e Dean Ambrose, formou o trio mais influente da década e venceu os principais grupos da época."] },
      { who: "The Vision", period: "2025–2026", kind: "Grupo", paragraphs: ["A dupla de Bron Breakker e Austin Theory nasceu dentro da órbita dele, que os orientou antes de romper com os dois."] }
    ],
    titulos: [
      { title: "World Heavyweight Championship", from: "2023", to: "2024", event: "Night of Champions", note: "Primeiro campeão do cinturão" },
      { title: "WWE Universal Championship", from: "2019", to: "2019", event: "SummerSlam", note: "Vitória sobre Brock Lesnar" },
      { title: "WWE Championship", from: "2015", to: "2015", event: "WrestleMania 31", note: "Cash-in do Money in the Bank" }
    ],
    timeline: [
      { date: "2010", what: "Assina com a WWE e entra na FCW", event: "" },
      { date: "2012", what: "Estreia no elenco principal com o Shield", event: "Survivor Series" },
      { date: "2014", what: "Trai o Shield e entra para a Authority", event: "Monday Night Raw" },
      { date: "2015", what: "Conquista o WWE Championship", event: "WrestleMania 31" },
      { date: "2023", what: "Vira o primeiro World Heavyweight Champion", event: "Night of Champions" }
    ]
  },

  "CM Punk": {
    historia: [
      {
        title: "Straight edge",
        period: "2002–2006",
        paragraphs: [
          "Phillip Brooks começou no circuito independente de Chicago em 1999 e virou nome nacional na Ring of Honor, onde foi campeão mundial e construiu a persona straight edge que carrega até hoje.",
          "Assinou com a WWE em 2005 e estreou no ECW em 2006. Em dois anos passou de promessa a campeão mundial, com o World Heavyweight Championship conquistado em 2008."
        ]
      },
      {
        title: "O melhor do mundo",
        period: "2011–2014",
        paragraphs: [
          "Em 2011 saiu com o WWE Championship depois do contrato vencido no Money in the Bank, num dos momentos mais lembrados da história recente da empresa. O reinado durou 434 dias e passou por John Cena, Alberto Del Rio e Daniel Bryan.",
          "Deixou a WWE em 2014, em circunstâncias que ficaram públicas e mal resolvidas. Lutou MMA em 2016 e ficou sete anos longe do ringue antes de voltar."
        ]
      },
      {
        title: "O retorno",
        period: "2023–2026",
        paragraphs: [
          "Voltou na Survivor Series de 2023, no mesmo prédio de Chicago onde a carreira tinha começado, e em 2024 fez a série de lutas contra Drew McIntyre que reabriu o debate sobre quem é o melhor do mundo.",
          "No SmackDown de 2026 passou a questionar em público a liderança de Cody Rhodes no vestiário, o que colocou os dois em rota de colisão direta na brand azul."
        ]
      }
    ],
    rivalidades: [
      { who: "John Cena", period: "2011–2013", status: "Histórica", paragraphs: ["A série de 2011 e 2013 definiu o topo da empresa por dois anos e rendeu algumas das lutas mais lembradas do período."] },
      { who: "Drew McIntyre", period: "2024", status: "Encerrada", paragraphs: ["Uma das rivalidades mais longas de 2024, com três combates de stipulações diferentes e o desfecho em uma Hell in a Cell."] },
      { who: "Cody Rhodes", period: "2026", status: "Ativa", paragraphs: ["Punk criticou a postura de Rhodes como capitão do Team USA no Survivor Series e voltou ao assunto no SmackDown de 4 de dezembro, gerando atrito também com Penta."], when: "04/12/2026 · Friday Night SmackDown" }
    ],
    aliancas: [
      { who: "Straight Edge Society", period: "2009–2010", kind: "Facção", paragraphs: ["Grupo formado com Luke Gallows e Serena, o mais coerente com a persona dele e o que apresentou o personagem ao público do elenco principal."] }
    ],
    titulos: [
      { title: "WWE Championship", from: "17/07/2011", to: "2013", event: "Money in the Bank", note: "434 dias de reinado" },
      { title: "World Heavyweight Championship", from: "2008", to: "2009", event: "Raw", note: "Primeiro título mundial" },
      { title: "ECW Championship", from: "2006", to: "2007", event: "ECW", note: "Primeiro título na WWE" }
    ],
    timeline: [
      { date: "2005", what: "Assina com a WWE", event: "" },
      { date: "2006", what: "Estreia no ECW", event: "ECW" },
      { date: "17/07/2011", what: "Sai com o WWE Championship", event: "Money in the Bank" },
      { date: "2014", what: "Deixa a WWE", event: "" },
      { date: "2023", what: "Retorna na Survivor Series", event: "Survivor Series" }
    ]
  },

  "Kevin Owens": {
    historia: [
      {
        title: "Kevin Steen",
        period: "2000–2014",
        paragraphs: [
          "Kevin Steen construiu a carreira na Ring of Honor e na Pro Wrestling Guerrilla, onde foi campeão mundial e formou com El Generico uma das duplas mais lembradas do circuito independente.",
          "Assinou com a WWE em 2014 e estreou direto no NXT, onde venceu o NXT Championship em fevereiro de 2015 ao derrotar Sami Zayn — meses depois do ataque que encerrou a amizade dos dois."
        ]
      },
      {
        title: "Prizefighter",
        period: "2015–2022",
        paragraphs: [
          "Estreou no elenco principal em 2015 respondendo ao desafio aberto de John Cena e venceu na primeira noite. Em 2016 conquistou o Universal Championship com ajuda de Triple H, num dos momentos mais controversos do ano.",
          "Nos anos seguintes virou o tipo de lutador que a empresa usa em qualquer posição do card: Intercontinental Championship, duplas, ladder matches e rivalidades com Chris Jericho, Shane McMahon e Roman Reigns."
        ]
      },
      {
        title: "Irmandade com Sami Zayn",
        period: "2023–2026",
        paragraphs: [
          "Em 2023 foi o único a ficar ao lado de Zayn na saída dele da Bloodline, e os dois venceram The Usos na WrestleMania 39 para conquistar o Undisputed WWE Tag Team Championship.",
          "Em 2026, com Zayn como Undisputed WWE Champion, Owens virou o desafiante oficial ao título — anunciado por John Cena para o John Cena Classic antes de ser confirmado por Nick Aldis no SmackDown de 4 de dezembro."
        ]
      }
    ],
    rivalidades: [
      { who: "John Cena", period: "2015", status: "Encerrada", paragraphs: ["A série de três lutas em 2015, incluindo a estreia dele no elenco principal, estabeleceu Owens como ameaça imediata ao topo do card."] },
      { who: "Roman Reigns", period: "2020–2023", status: "Encerrada", paragraphs: ["Várias passagens pelo Universal Championship e pela Bloodline, sempre como o adversário que não recua."] }
    ],
    aliancas: [
      { who: "Sami Zayn", period: "2015 · 2023–2024", kind: "Dupla", paragraphs: ["Campeões de duplas em 2023 e aliados durante o rompimento de Zayn com a Bloodline."] },
      { who: "Chris Jericho", period: "2016–2017", kind: "Dupla", paragraphs: ["Parceria que começou como amizade e terminou em rivalidade, com Jericho levando o United States Championship na WrestleMania 33."] }
    ],
    titulos: [
      { title: "WWE Universal Championship", from: "2016", to: "2017", event: "Monday Night Raw", note: "Primeiro reinado mundial" },
      { title: "WWE Intercontinental Championship", from: "2020", to: "2021", event: "WrestleMania 36", note: "Dois reinados" },
      { title: "WWE United States Championship", from: "2015", to: "2016", event: "Night of Champions", note: "Primeiro título no elenco principal" }
    ],
    timeline: [
      { date: "2014", what: "Assina com a WWE e estreia no NXT", event: "NXT" },
      { date: "02/2015", what: "Conquista o NXT Championship", event: "NXT TakeOver: Rival" },
      { date: "2015", what: "Estreia no elenco principal contra John Cena", event: "Monday Night Raw" },
      { date: "2016", what: "Conquista o Universal Championship", event: "Monday Night Raw" },
      { date: "01/04/2023", what: "Vence The Usos com Sami Zayn", event: "WrestleMania 39" }
    ]
  },

  "Rhea Ripley": {
    historia: [
      {
        title: "Adelaide para o mundo",
        period: "2017–2021",
        paragraphs: [
          "Demi Bennett começou a lutar na Austrália aos 17 anos e assinou com a WWE em 2017, entrando no primeiro torneio feminino do NXT UK. Venceu o NXT UK Women's Championship e depois o NXT Women's Championship, tornando-se a primeira pessoa a deter os dois cinturões.",
          "Subiu ao elenco principal em 2021 e, no ano seguinte, entrou para o Judgment Day — a virada de personagem que a transformou em uma das figuras centrais do Raw."
        ]
      },
      {
        title: "Mami",
        period: "2023–2024",
        paragraphs: [
          "Na WrestleMania 39 venceu Charlotte Flair e conquistou o SmackDown Women's Championship, que passou a se chamar Women's World Championship. O reinado durou 380 dias e passou por Becky Lynch, Nia Jax, Ivy Nile e Shayna Baszler.",
          "Perdeu o título para Liv Morgan em 2024, em circunstâncias que envolveram lesão e uma rivalidade que se estendeu por meses. Desde então alterna entre a caça ao cinturão e a disputa interna dentro do próprio grupo."
        ]
      },
      {
        title: "Pós-Judgment Day",
        period: "2025–2026",
        paragraphs: [
          "Saiu do Judgment Day em 2024 e voltou a competir sozinha, com a mesma premissa de personagem: quem entra no caminho dela sai do caminho. Em 2025 e 2026 permaneceu na rota do título mundial feminino, disputando o topo da divisão com Liv Morgan, Bianca Belair e Stephanie Vaquer."
        ]
      }
    ],
    rivalidades: [
      { who: "Charlotte Flair", period: "2020 · 2023", status: "Encerrada", paragraphs: ["Duas lutas na WrestleMania, uma derrota em 2020 e a vitória que abriu o reinado de 380 dias em 2023."] },
      { who: "Liv Morgan", period: "2024–2026", status: "Ativa", paragraphs: ["A perda do Women's World Championship em 2024 abriu uma rivalidade que continua em 2026, com o Judgment Day ao lado de Morgan em todas as oportunidades."] },
      { who: "Becky Lynch", period: "2023–2024", status: "Encerrada", paragraphs: ["Série de defesas pelo título mundial que consolidou Ripley como a principal campeã da divisão no período."] }
    ],
    aliancas: [
      { who: "The Judgment Day", period: "2022–2024", kind: "Facção", paragraphs: ["Entrou no grupo com Damian Priest, Finn Bálor e Dominik Mysterio, e ajudou a transformá-lo na facção dominante do Raw."] }
    ],
    titulos: [
      { title: "Women's World Championship", from: "01/04/2023", to: "2024", event: "WrestleMania 39", note: "380 dias de reinado" },
      { title: "NXT Women's Championship", from: "2020", to: "2021", event: "NXT", note: "Primeira a vencer o título do NXT UK e do NXT" },
      { title: "NXT UK Women's Championship", from: "2018", to: "2019", event: "NXT UK", note: "Primeiro título na WWE" }
    ],
    timeline: [
      { date: "2017", what: "Assina com a WWE e entra no NXT UK", event: "NXT UK" },
      { date: "2018", what: "Conquista o NXT UK Women's Championship", event: "NXT UK" },
      { date: "2022", what: "Entra para o Judgment Day", event: "Monday Night Raw" },
      { date: "01/04/2023", what: "Conquista o Women's World Championship", event: "WrestleMania 39" }
    ]
  },

  "Tiffany Stratton": {
    historia: [
      {
        title: "Da ginástica ao ringue",
        period: "2021–2023",
        paragraphs: [
          "Jessica Woynilko competiu na ginástica antes de assinar com a WWE em 2021. A base acrobática apareceu rápido no NXT: moonsaults, saltos de corda e uma personagem construída em cima do próprio nome.",
          "Venceu o NXT Women's Championship em 2023 e defendeu o título em uma série de lutas que a colocaram como a próxima grande promoção da divisão feminina."
        ]
      },
      {
        title: "Elenco principal",
        period: "2024–2026",
        paragraphs: [
          "Subiu ao SmackDown e, em pouco tempo, virou parte do grupo de cima da divisão. Ganhou o torneio Money in the Bank e passou meses com a maleta na mão, administrando quando e contra quem descontaria.",
          "O cash-in veio no Crown Jewel de 2026, logo depois de Chelsea Green vencer Liv Morgan pelo Women's Crown Jewel Championship. Tiffany entrou no ringue, descontou a maleta e saiu como WWE Women's Champion em segundos."
        ]
      }
    ],
    rivalidades: [
      { who: "Chelsea Green", period: "2026", status: "Ativa", paragraphs: ["A revanche foi marcada para o Wrestlepalooza: Perth depois do cash-in do Crown Jewel. No SmackDown de 4 de dezembro, Chelsea se aliou a Paige e venceu Tiffany e Blake Monroe em uma luta de duplas."], when: "12/12/2026 · Wrestlepalooza: Perth" },
      { who: "Jacy Jayne", period: "2026", status: "Encerrada", paragraphs: ["Jacy derrotou Tiffany em Boston, no SmackDown de 14 de agosto de 2026, antes de conquistar o Women's United States Championship."] },
      { who: "Nia Jax", period: "2024–2025", status: "Encerrada", paragraphs: ["A disputa com Nia Jax foi o teste físico que faltava para o estilo dela, e a série de lutas entre as duas abriu caminho para o topo da divisão."] }
    ],
    aliancas: [
      { who: "Blake Monroe", period: "2026", kind: "Dupla", paragraphs: ["Parceira de duplas no SmackDown, incluindo a luta contra Paige e Chelsea Green em 4 de dezembro de 2026."] }
    ],
    titulos: [
      { title: "NXT Women's Championship", from: "2023", to: "2024", event: "NXT", note: "Primeiro título na WWE" }
    ],
    timeline: [
      { date: "2021", what: "Assina com a WWE e estreia no NXT", event: "NXT" },
      { date: "2023", what: "Conquista o NXT Women's Championship", event: "NXT" },
      { date: "2024", what: "Sobe ao elenco principal", event: "SmackDown" },
      { date: "07/11/2026", what: "Faz o cash-in do Money in the Bank no Crown Jewel", event: "Crown Jewel" }
    ]
  },

  "Liv Morgan": {
    historia: [
      {
        title: "Riott Squad",
        period: "2014–2019",
        paragraphs: [
          "Gionna Daddio assinou com a WWE em 2014 e estreou no NXT no ano seguinte. Subiu ao elenco principal em 2017 como integrante do Riott Squad, grupo que ocupou o centro da divisão feminina por dois anos.",
          "Depois da separação do trio, virou lutadora individual e passou a ser usada em combinações de duplas e desafios de várias competidoras ao mesmo tempo."
        ]
      },
      {
        title: "Do banco ao topo",
        period: "2022–2024",
        paragraphs: [
          "Em 2022 venceu o Money in the Bank e descontou a maleta em Ronda Rousey na mesma noite, conquistando o SmackDown Women's Championship. O reinado foi curto, mas mudou o status dela na empresa.",
          "Em 2024 voltou de lesão direto para o topo e tomou o Women's World Championship de Rhea Ripley no SummerSlam, com uma virada de personagem que a colocou como líder do Judgment Day."
        ]
      },
      {
        title: "Judgment Day",
        period: "2024–2026",
        paragraphs: [
          "Como Women's World Champion, passou a operar com o grupo inteiro ao lado do ringue: Dominik Mysterio, JD McDonagh, Raquel Rodriguez e Roxanne Perez. Defendeu o título contra Becky Lynch no Survivor Series 2026 antes de perder o reinado.",
          "Recuperou o cinturão no Money in the Bank de 2026 e segue no topo da divisão feminina do Raw, com Bayley e Stephanie Vaquer como principais adversárias nas segundas-feiras."
        ]
      }
    ],
    rivalidades: [
      { who: "Rhea Ripley", period: "2024–2026", status: "Ativa", paragraphs: ["A vitória no SummerSlam de 2024 abriu uma rivalidade que atravessa três anos e envolve o próprio Judgment Day, já que Ripley saiu do grupo e Morgan assumiu a liderança."] },
      { who: "Becky Lynch", period: "2024–2026", status: "Encerrada", paragraphs: ["A defesa do Women's World Championship no Survivor Series 2026 fechou a série entre as duas no período."] },
      { who: "Chelsea Green", period: "2026", status: "Encerrada", paragraphs: ["Perdeu para Chelsea Green no Women's Crown Jewel Championship de 2026, na mesma noite em que Tiffany Stratton descontou a maleta."] }
    ],
    aliancas: [
      { who: "The Judgment Day", period: "2024–atual", kind: "Facção", paragraphs: ["Lidera o grupo ao lado de Dominik Mysterio, com Raquel Rodriguez, Roxanne Perez e JD McDonagh na formação atual."] },
      { who: "Raquel Rodriguez", period: "2023–2024", kind: "Dupla", paragraphs: ["Campeãs de duplas femininas em dois reinados e parceiras fixas dentro do Judgment Day."] }
    ],
    titulos: [
      { title: "Women's World Championship", from: "03/08/2024", to: "2025", event: "SummerSlam", note: "Primeiro reinado mundial" },
      { title: "WWE Women's Tag Team Championship", from: "2023", to: "2024", event: "Raw", note: "Com Raquel Rodriguez" },
      { title: "SmackDown Women's Championship", from: "2022", to: "2022", event: "Money in the Bank", note: "Cash-in na mesma noite" }
    ],
    timeline: [
      { date: "2014", what: "Assina com a WWE", event: "" },
      { date: "2017", what: "Estreia no elenco principal com o Riott Squad", event: "SmackDown" },
      { date: "2022", what: "Vence o Money in the Bank e conquista o título", event: "Money in the Bank" },
      { date: "03/08/2024", what: "Conquista o Women's World Championship", event: "SummerSlam" }
    ]
  },

  "Gunther": {
    historia: [
      {
        title: "Ring General",
        period: "2019–2022",
        paragraphs: [
          "Walter Hahn construiu a carreira na Europa antes de assinar com a WWE em 2019, onde estreou no NXT UK. Lá conquistou o NXT UK Championship e o manteve por 870 dias, o reinado mais longo da história do título.",
          "A persona do Ring General nasceu nesse período: um campeão que não improvisa, não sorri e trata cada defesa como uma execução técnica."
        ]
      },
      {
        title: "666 dias",
        period: "2022–2024",
        paragraphs: [
          "Subiu ao elenco principal em 2022 e venceu o Intercontinental Championship em junho daquele ano. O reinado chegou a 666 dias, com defesas contra Drew McIntyre, Sheamus, Chad Gable e The Miz.",
          "A sequência terminou na WrestleMania XL, quando Sami Zayn o derrotou — a primeira derrota individual dele em quase dois anos."
        ]
      },
      {
        title: "Depois do cinturão",
        period: "2025–2026",
        paragraphs: [
          "Reinventou o personagem depois da perda: abandonou o discurso de superioridade e passou a atacar quem considera indigno de estar no mesmo ringue. Em 2026 entrou em rota de colisão com Finn Bálor, que prometeu trazer de volta a persona The Demon para enfrentá-lo no Wrestlepalooza."
        ]
      }
    ],
    rivalidades: [
      { who: "Finn Bálor", period: "2026", status: "Ativa", paragraphs: ["O confronto foi anunciado para o Wrestlepalooza: Perth depois de meses de provocações, com Bálor anunciando o retorno da persona demoníaca para a luta."], when: "12/12/2026 · Wrestlepalooza: Perth" },
      { who: "Ilja Dragunov", period: "2020–2023", status: "Encerrada", paragraphs: ["A série no NXT UK é considerada uma das melhores da década, e foi a única que tirou o título dele no período europeu."] },
      { who: "Seth Rollins", period: "2023–2024", status: "Encerrada", paragraphs: ["Disputas pelo topo do card do Raw, sempre com o contraste entre o campeão metódico e o campeão imprevisível."] }
    ],
    aliancas: [
      { who: "Imperium", period: "2019–2024", kind: "Facção", paragraphs: ["Grupo formado com Ludwig Kaiser e Giovanni Vinci, baseado na ideia de excelência europeia dentro do ringue."] }
    ],
    titulos: [
      { title: "WWE Intercontinental Championship", from: "10/06/2022", to: "06/04/2024", event: "SmackDown", note: "666 dias de reinado" },
      { title: "NXT UK Championship", from: "2019", to: "2022", event: "NXT UK TakeOver", note: "870 dias de reinado" }
    ],
    timeline: [
      { date: "2019", what: "Assina com a WWE e estreia no NXT UK", event: "NXT UK" },
      { date: "2019", what: "Conquista o NXT UK Championship", event: "NXT UK TakeOver" },
      { date: "10/06/2022", what: "Conquista o Intercontinental Championship", event: "SmackDown" },
      { date: "06/04/2024", what: "Perde o título para Sami Zayn", event: "WrestleMania XL" }
    ]
  },

  "Charlotte Flair": {
    historia: [
      {
        title: "Herdeira",
        period: "2012–2015",
        paragraphs: [
          "Ashley Fliehr é filha de Ric Flair e estreou no NXT em 2012, depois de uma carreira curta como treinadora de vôlei. No NXT foi campeã feminina e entrou na lista das quatro lutadoras que subiram juntas em 2015.",
          "No elenco principal virou campeã na primeira noite em que disputou o título e, em poucos anos, passou a acumular reinados em uma velocidade que só a divisão feminina dela viu."
        ]
      },
      {
        title: "Recordes",
        period: "2016–2023",
        paragraphs: [
          "Chegou a 14 reinados mundiais femininos, o maior número da história da empresa, e foi a primeira a main eventar um pay-per-view com uma luta de mulheres, contra Becky Lynch e Sasha Banks na WrestleMania 32.",
          "Venceu o Royal Rumble de 2020 e 2025 e manteve uma carreira de defesas no topo que passa por todas as gerações da divisão."
        ]
      },
      {
        title: "WarGames",
        period: "2026",
        paragraphs: [
          "Em 2026 liderou o Team Charlotte na Women's WarGames do Survivor Series, ao lado de Stephanie Vaquer, Bayley, Alexa Bliss e Tatum Paxley, e venceu a luta com o pin de Vaquer em Jade Cargill.",
          "Com Alexa Bliss lesionada, passou a ajudar Tatum Paxley a defender o Women's Tag Team Championship em eventos ao vivo."
        ]
      }
    ],
    rivalidades: [
      { who: "Becky Lynch", period: "2015–2026", status: "Histórica", paragraphs: ["A rivalidade que definiu a era moderna da divisão feminina, com trocas de título, lesões, retornos e o main event da WrestleMania 32."] },
      { who: "Rhea Ripley", period: "2020 · 2023", status: "Encerrada", paragraphs: ["Duas lutas na WrestleMania: a vitória em 2020 e a derrota em 2023, que abriu o reinado de 380 dias de Ripley."] },
      { who: "Nia Jax", period: "2024–2025", status: "Encerrada", paragraphs: ["Série de confrontos físicos que serviu de teste para o novo ciclo da personagem depois do retorno."] }
    ],
    aliancas: [
      { who: "Team Charlotte", period: "2026", kind: "Grupo", paragraphs: ["Formação da WarGames feminina de 2026 com Stephanie Vaquer, Bayley, Alexa Bliss e Tatum Paxley."] },
      { who: "Tatum Paxley", period: "2026", kind: "Parceria", paragraphs: ["Ajuda a defender o Women's Tag Team Championship enquanto Alexa Bliss se recupera da lesão."] }
    ],
    titulos: [
      { title: "WWE Women's Championship", from: "2016", to: "2023", event: "WrestleMania 32", note: "14 reinados mundiais" },
      { title: "NXT Women's Championship", from: "2014", to: "2015", event: "NXT TakeOver", note: "Primeiro título na WWE" },
      { title: "WWE Women's Tag Team Championship", from: "2022", to: "2023", event: "Raw", note: "Com Asuka" }
    ],
    timeline: [
      { date: "2012", what: "Assina com a WWE e estreia no NXT", event: "NXT" },
      { date: "2015", what: "Sobe ao elenco principal", event: "Monday Night Raw" },
      { date: "2016", what: "Main event da WrestleMania 32", event: "WrestleMania 32" },
      { date: "2020", what: "Vence o Royal Rumble", event: "Royal Rumble" },
      { date: "28/11/2026", what: "Vence a Women's WarGames", event: "Survivor Series" }
    ]
  },

  "Ethan Page": {
    historia: [
      {
        title: "All Ego",
        period: "2021–2024",
        paragraphs: [
          "Julian Micevski nasceu em Ontário e construiu a carreira no circuito independente canadense e na Impact Wrestling antes de assinar com a WWE em 2021. A persona All Ego chegou pronta ao NXT.",
          "Em 2024 conquistou o NXT Championship ao vencer uma luta de quatro competidores no NXT Heatwave, e passou a defender o título com o mesmo discurso de quem se considera o melhor da marca."
        ]
      },
      {
        title: "Intercontinental",
        period: "2025–2026",
        paragraphs: [
          "Subiu ao elenco principal e, em 2 de novembro de 2026, conquistou o Intercontinental Championship em um episódio do Monday Night Raw.",
          "Desde então transformou o título em ferramenta de provocação: na assinatura de contrato rumo ao Wrestlepalooza, foi pessoalmente atrás da família de Chad Gable para desestabilizar o desafiante."
        ]
      }
    ],
    rivalidades: [
      { who: "Chad Gable", period: "2026", status: "Ativa", paragraphs: ["A disputa pelo Intercontinental Championship virou pessoal depois que Page provocou a família de Gable na assinatura de contrato. A luta está marcada para o Wrestlepalooza: Perth."], when: "12/12/2026 · Wrestlepalooza: Perth" },
      { who: "Trick Williams", period: "2024", status: "Encerrada", paragraphs: ["A série no NXT colocou os dois como as principais figuras da marca e terminou com o título nas mãos de Page."] }
    ],
    aliancas: [
      { who: "The North", period: "2017–2021", kind: "Dupla", paragraphs: ["Com Josh Alexander, formou uma das duplas mais condecoradas da Impact Wrestling antes de chegar à WWE."] }
    ],
    titulos: [
      { title: "NXT Championship", from: "2024", to: "2025", event: "NXT Heatwave", note: "Primeiro título na WWE" }
    ],
    timeline: [
      { date: "2021", what: "Assina com a WWE e estreia no NXT", event: "NXT" },
      { date: "2024", what: "Conquista o NXT Championship", event: "NXT Heatwave" },
      { date: "02/11/2026", what: "Conquista o Intercontinental Championship", event: "Monday Night Raw" }
    ]
  },

  "Trick Williams": {
    historia: [
      {
        title: "NXT com Carmelo",
        period: "2021–2024",
        paragraphs: [
          "Trick Williams chegou ao NXT em 2021 e virou parceiro de Carmelo Hayes, primeiro como apoio de ringue e depois como dupla. A química dos dois fez a transição para lutador individual parecer inevitável.",
          "Em 2024 venceu o NXT Championship e passou a ser tratado como o rosto da marca, com um estilo construído em cima de presença e respostas rápidas no microfone."
        ]
      },
      {
        title: "Estados Unidos",
        period: "2025–2026",
        paragraphs: [
          "Subiu ao SmackDown e, em 6 de setembro de 2026, conquistou o United States Championship no Sunday Night's Main Event — o primeiro cinturão dele no elenco principal.",
          "Desde então defende o título com frequência e aparece como uma das apostas da empresa para o topo do card nos próximos anos."
        ]
      }
    ],
    rivalidades: [
      { who: "Carmelo Hayes", period: "2024", status: "Encerrada", paragraphs: ["A separação da dupla no NXT virou uma das rivalidades mais pessoais da marca, com os dois disputando o título e o posto de principal estrela da geração."] }
    ],
    aliancas: [
      { who: "Carmelo Hayes", period: "2021–2024", kind: "Dupla", paragraphs: ["Parceiros no NXT, com Hayes no papel de mentor e Williams como o parceiro que cresceu até virar campeão."] }
    ],
    titulos: [
      { title: "NXT Championship", from: "2024", to: "2024", event: "NXT Spring Breakin'", note: "Primeiro título na WWE" }
    ],
    timeline: [
      { date: "2021", what: "Estreia no NXT", event: "NXT" },
      { date: "2024", what: "Conquista o NXT Championship", event: "NXT Spring Breakin'" },
      { date: "06/09/2026", what: "Conquista o United States Championship", event: "Sunday Night's Main Event" }
    ]
  },

  "Jacy Jayne": {
    historia: [
      {
        title: "Toxic Attraction",
        period: "2021–2024",
        paragraphs: [
          "Jacy Jayne chegou ao NXT em 2021 e integrou o Toxic Attraction ao lado de Gigi Dolin e Mandy Rose, grupo que dominou a divisão feminina da marca por mais de um ano.",
          "Depois do fim do trio, passou a competir sozinha e a construir uma persona mais agressiva, com resultados cada vez mais consistentes."
        ]
      },
      {
        title: "Fatal Influence",
        period: "2024–2026",
        paragraphs: [
          "Liderou a formação da Fatal Influence com Fallon Henley e Lainey Reid e, em 14 de agosto de 2026, derrotou Tiffany Stratton em Boston para conquistar o Women's United States Championship.",
          "Em 4 de dezembro de 2026 defendeu o título com sucesso contra Tatum Paxley, no SmackDown de Grand Rapids."
        ]
      }
    ],
    rivalidades: [
      { who: "Tatum Paxley", period: "2026", status: "Ativa", paragraphs: ["A defesa de 4 de dezembro de 2026 abriu uma nova série entre as duas, com o título feminino dos Estados Unidos em jogo."] },
      { who: "Tiffany Stratton", period: "2026", status: "Encerrada", paragraphs: ["A vitória em Boston no SmackDown de 14 de agosto de 2026 foi o resultado que a colocou na rota do título secundário."] }
    ],
    aliancas: [
      { who: "Fatal Influence", period: "2024–atual", kind: "Facção", paragraphs: ["Grupo liderado por ela, com Fallon Henley e Lainey Reid, atuando como o principal trio feminino do SmackDown."] },
      { who: "Toxic Attraction", period: "2021–2023", kind: "Grupo", paragraphs: ["Formação original com Gigi Dolin e Mandy Rose, que dominou o NXT por mais de um ano."] }
    ],
    titulos: []
  }
};
