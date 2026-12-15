const WRESTLER_IMAGES = {
    "Angel":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Angel_Garza%2C_WrestleMania_XL.jpg/250px-Angel_Garza%2C_WrestleMania_XL.jpg",
    "Lash Legend":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Lash_Legend_at_San_Diego_Comic_Con_2026-2.jpg/960px-Lash_Legend_at_San_Diego_Comic_Con_2026-2.jpg",
    "Nia Jax":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Nia_Jax_RR25_%28cropped%29.jpg/960px-Nia_Jax_RR25_%28cropped%29.jpg",
    "Cody Rhodes":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Cody_Rhodes_Fort_Bragg_Army_250_Birthday_Celebration_%28headshot%29.jpg/960px-Cody_Rhodes_Fort_Bragg_Army_250_Birthday_Celebration_%28headshot%29.jpg",
    "Paige":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Saraya_Bevis%2C_September_2022_%28cropped%29.jpg/960px-Saraya_Bevis%2C_September_2022_%28cropped%29.jpg",
    "Maxxine Dupri":  "https://upload.wikimedia.org/wikipedia/commons/2/28/Maxxine_dupri_main_event_12_january_2026_%28cropped%29.jpg",
    "Berto":  "https://upload.wikimedia.org/wikipedia/commons/5/59/Berto%2C_WrestleMania_XL.jpg",
    "Tiffany Stratton":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Tiffany_Stratton_Las_Vegas_2026.jpg/960px-Tiffany_Stratton_Las_Vegas_2026.jpg",
    "Bronson Reed":  "https://upload.wikimedia.org/wikipedia/commons/2/24/Bronson_Reed_2022.jpg",
    "Austin Theory":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Austin_Theory_at_Alpha_1.jpg/960px-Austin_Theory_at_Alpha_1.jpg",
    "Rey Mysterio":  "https://upload.wikimedia.org/wikipedia/commons/1/19/Rey_Mysterio_at_San_Diego_Comic_Con_2026_%283x4_cropped%29.jpg",
    "JD McDonagh":  "https://upload.wikimedia.org/wikipedia/commons/8/81/JD_McDonagh%2C_2024.jpg",
    "Otis":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Otis_Dozovic_2018.jpg/960px-Otis_Dozovic_2018.jpg",
    "Axiom":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Ruiz_as_his_in_ring_character_%E2%80%9CAxiom%E2%80%9D.jpg/960px-Ruiz_as_his_in_ring_character_%E2%80%9CAxiom%E2%80%9D.jpg",
    "Charlotte Flair":  "https://upload.wikimedia.org/wikipedia/commons/b/bf/Charlotte_Flair_RR25_%28cropped2%29.jpg",
    "Oba Femi":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Oba_Femi_2024_%28cropped%29.jpg/960px-Oba_Femi_2024_%28cropped%29.jpg",
    "Logan Paul":  "https://upload.wikimedia.org/wikipedia/commons/6/6a/Logan_Paul_in_2026_%28crop%29.jpg",
    "Randy Orton":  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Randy_Orton_RR24_%28cropped%29.jpg",
    "Bron Breakker":  "https://upload.wikimedia.org/wikipedia/commons/a/a4/Breakker_vs_Rollins_%28cropped-2%29.jpg",
    "Michin":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Michin_RR25_%28cropped%29.jpg/960px-Michin_RR25_%28cropped%29.jpg",
    "Erik":  "https://upload.wikimedia.org/wikipedia/commons/e/ec/Raymond_Rowe_in_Japan_%28cropped%29.jpg",
    "Finn Bálor":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Finn_Balor_2024_%28cropped%29.jpg/960px-Finn_Balor_2024_%28cropped%29.jpg",
    "Rhea Ripley":  "https://upload.wikimedia.org/wikipedia/commons/f/fc/Rhea_Ripley%2C_April_2024_%28cropped%29_%28cropped%29.jpg",
    "Jacy Jayne":  "https://upload.wikimedia.org/wikipedia/commons/5/5c/Jacy_Jayne_2023.jpg",
    "Drew McIntyre":  "https://upload.wikimedia.org/wikipedia/commons/c/c2/Drew_McIntyre%2C_WrestleMania_XL_%28cropped%29.jpg",
    "Joe Hendry":  "https://upload.wikimedia.org/wikipedia/commons/a/a5/Joe_Hendry_headshot_%28cropped%29.jpg",
    "Rey Fénix":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Rey_Fenix_%28cropped%29.jpg/960px-Rey_Fenix_%28cropped%29.jpg",
    "LA Knight":  "https://upload.wikimedia.org/wikipedia/commons/2/29/LA_Knight_RR24_%282%29_%28headshot%29.jpg",
    "Jimmy Uso":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Jimmy_Uso_2024_%28cropped%29.jpg/960px-Jimmy_Uso_2024_%28cropped%29.jpg",
    "Jey Uso":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Jey_Uso_RR25_%281%29_%28cropped%29.jpg/960px-Jey_Uso_RR25_%281%29_%28cropped%29.jpg",
    "R-Truth":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/R-Truth_2024_%28cropped%29.jpg/960px-R-Truth_2024_%28cropped%29.jpg",
    "Fallon Henley":  "https://upload.wikimedia.org/wikipedia/commons/4/45/SHIMMER_Volume_101_-_Tesha_Price_01_%28cropped%29.jpg",
    "Giulia":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Giulia_RR25_%28cropped%29.jpg/960px-Giulia_RR25_%28cropped%29.jpg",
    "Je\u0027Von Evans":  "https://upload.wikimedia.org/wikipedia/commons/f/f9/Je%27Von_Evans_%28cropped-2%29.jpg",
    "Nathan Frazer":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Benjamin_Carter%2C_July_2020_%28cropped_2%29.jpg/960px-Benjamin_Carter%2C_July_2020_%28cropped_2%29.jpg",
    "Alexa Bliss":  "https://upload.wikimedia.org/wikipedia/commons/f/f0/Alexa_Bliss_RR25_%281%29_%28cropped%29.jpg",
    "Trick Williams":  "https://upload.wikimedia.org/wikipedia/commons/2/25/Trick_Williams_FOS_2026_version_3_%28cropped%29.png",
    "The Miz":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/The_Miz_Dec_2017.jpg/960px-The_Miz_Dec_2017.jpg",
    "Chad Gable":  "https://upload.wikimedia.org/wikipedia/commons/a/a9/WWE_Live_Road_To_WrestleMania%2C_Toronto%2C_2022_90_%28cropped%29.jpg",
    "B-Fab":  "https://upload.wikimedia.org/wikipedia/commons/b/bc/B-Fab%2C_WrestleMania_XL_2024_%28cropped%29.jpg",
    "Piper Niven":  "https://upload.wikimedia.org/wikipedia/commons/b/b8/Piper_Niven_Jan_2023.jpg",
    "Jordynne Grace":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Jordynne_Grace%2C_September_2024_%28cropped%29.jpg/960px-Jordynne_Grace%2C_September_2024_%28cropped%29.jpg",
    "Dragon Lee":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Dragon_Lee%2C_April_2019_%28cropped%29.jpg/960px-Dragon_Lee%2C_April_2019_%28cropped%29.jpg",
    "Jade Cargill":  "https://upload.wikimedia.org/wikipedia/commons/4/47/All_Elite_Wrestling_TBS_Champion_-_Jade_Cargill_%28cropped%29.jpg",
    "Kevin Owens":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Kevin_Owens_at_IGN_Live_2026.jpg/960px-Kevin_Owens_at_IGN_Live_2026.jpg",
    "Johnny Gargano":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Johnny_Gargano_at_Charity_Softball_Game_2025_%28cropped%29.jpg/960px-Johnny_Gargano_at_Charity_Softball_Game_2025_%28cropped%29.jpg",
    "Jacob Fatu":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Jacob_Fatu_RR25_%28cropped%29.jpg/960px-Jacob_Fatu_RR25_%28cropped%29.jpg",
    "Candice LeRae":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Candice_LeRae_RR25_%28cropped%29.jpg/960px-Candice_LeRae_RR25_%28cropped%29.jpg",
    "Natalya":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Natalya_WrestleMania_32_Axxess.jpg/960px-Natalya_WrestleMania_32_Axxess.jpg",
    "Ethan Page":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Ethan_Page_Josh_Alexander_celebrating_Impact_Tag_Team_Championship_win_%28cropped%29.jpg/960px-Ethan_Page_Josh_Alexander_celebrating_Impact_Tag_Team_Championship_win_%28cropped%29.jpg",
    "Stephanie Vaquer":  "https://upload.wikimedia.org/wikipedia/commons/6/66/Stephanie_Vaquer%2C_April_2024_2.jpg",
    "Gunther":  "https://upload.wikimedia.org/wikipedia/commons/d/db/Gunther_August_2024_%28headshot%29.jpg",
    "Roman Reigns":  "https://upload.wikimedia.org/wikipedia/commons/b/b5/Roman_Reigns_RR25_%281%29_%28headshot%29.jpg",
    "Ivar":  "https://upload.wikimedia.org/wikipedia/commons/e/e8/Hanson1_%28cropped%29.jpg",
    "Dominik Mysterio":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Dominik_Mysterio_2024.jpg/960px-Dominik_Mysterio_2024.jpg",
    "Penta":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Penta_RR25_%28cropped%29.jpg/960px-Penta_RR25_%28cropped%29.jpg",
    "Carmelo Hayes":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Carmelo_Hayes_RR25_%28cropped%29.jpg/960px-Carmelo_Hayes_RR25_%28cropped%29.jpg",
    "CM Punk":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/CM_Punk_at_San_Diego_Comic_Con_2026.jpg/960px-CM_Punk_at_San_Diego_Comic_Con_2026.jpg",
    "Roxanne Perez":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Roxanne_Perez_RR25.jpg/960px-Roxanne_Perez_RR25.jpg",
    "Asuka":  "https://upload.wikimedia.org/wikipedia/commons/8/85/Asuka%2C_WrestleMania_XL.jpg",
    "Tama Tonga":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2023.11.04-tama_%28cropped%29.jpg/960px-2023.11.04-tama_%28cropped%29.jpg",
    "Lyra Valkyria":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Lyra_Valkyria_RR25_%28cropped%29.jpg/960px-Lyra_Valkyria_RR25_%28cropped%29.jpg",
    "Raquel Rodriguez":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Raquel_Rodriguez_RR25_%28cropped%29.jpg/960px-Raquel_Rodriguez_RR25_%28cropped%29.jpg",
    "Bayley":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Bayley%2C_WrestleMania_XL_in_2024_2.jpg/960px-Bayley%2C_WrestleMania_XL_in_2024_2.jpg",
    "Chelsea Green":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Chelsea_Green_Las_Vegas_2025_%28cropped%29.jpg/960px-Chelsea_Green_Las_Vegas_2025_%28cropped%29.jpg",
    "Rusev":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/WMC_AEWMIRO-CHAMP.jpg/960px-WMC_AEWMIRO-CHAMP.jpg",
    "Jaida Parker":  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Jaida_Parker_RR25_%28cropped%29.jpg",
    "Solo Sikoa":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Solo_Sikoa_2024_%28cropped%29.jpg/960px-Solo_Sikoa_2024_%28cropped%29.jpg",
    "Damian Priest":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Damien_Priest_Las_Vegas_Fall_20925.jpg/960px-Damien_Priest_Las_Vegas_Fall_20925.jpg",
    "Iyo Sky":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Iyo_Sky_RR25.jpg/960px-Iyo_Sky_RR25.jpg",
    "Becky Lynch":  "https://upload.wikimedia.org/wikipedia/commons/1/1e/Becky_Lynch_at_Vulture_Festival_2024_03_%28cropped%29.jpg",
    "Baron Corbin":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Baron_Corbin_April_2018.jpg/960px-Baron_Corbin_April_2018.jpg",
    "Akira Tozawa":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Akira_Tozawa_2018.jpg/960px-Akira_Tozawa_2018.jpg",
    "AJ Lee":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/AJ_Lee_at_San_Diego_Comic_Con_2026-2.jpg/960px-AJ_Lee_at_San_Diego_Comic_Con_2026-2.jpg",
    "Shinsuke Nakamura":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Shinsuke_Nakamura_2024_%28cropped%29.jpg/960px-Shinsuke_Nakamura_2024_%28cropped%29.jpg",
    "Ivy Nile":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Ivy_Nile_RR25_%28cropped%29.jpg/960px-Ivy_Nile_RR25_%28cropped%29.jpg",
    "Sol Ruca":  "https://upload.wikimedia.org/wikipedia/commons/c/c2/Sol_Ruca_as_women%27s_IC_Champion_%28cropped%29.jpg",
    "Talla Tonga":  "https://upload.wikimedia.org/wikipedia/commons/b/b5/Hikuleo.png",
    "Liv Morgan":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Liv_Morgan_RR25_%281%29.jpg/960px-Liv_Morgan_RR25_%281%29.jpg",
    "Tatum Paxley":  "https://upload.wikimedia.org/wikipedia/commons/9/9f/Captura_de_ecr%C3%A3_2026-09-07_214711.png",
    "Sami Zayn":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Sami_Zayn%2C_April_2024.jpg/960px-Sami_Zayn%2C_April_2024.jpg",
    "Bianca Belair":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Bianca_Belair_RR25.jpg/960px-Bianca_Belair_RR25.jpg",
    "Naomi":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Naomi_RR25_%28cropped%29.jpg/960px-Naomi_RR25_%28cropped%29.jpg",
    "Lola Vice":  "https://upload.wikimedia.org/wikipedia/commons/c/c4/Lola_Vice_2026.jpg",
    "Seth Rollins":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Seth_Rollins_RR25_%28cropped%29.jpg/960px-Seth_Rollins_RR25_%28cropped%29.jpg",
    "Kiana James":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Kiana_james.jpg/960px-Kiana_james.jpg"
};

const CHAMPIONS = [
  {
    title: "Undisputed WWE Championship",
    brand: "smackdown",
    holders: ["Sami Zayn"],
    wonDate: "2026-09-11",
    wonDatePt: "11 de setembro de 2026",
    wonEvent: "Friday Night SmackDown",
    howWon: "Sami Zayn conquistou o cinturão principal da WWE em uma batalha emocionante no SmackDown, encerrando uma longa espera para se tornar campeão mundial indiscutível.",
    titleHistory: "O título mais prestigiado da WWE, unificando a linhagem clássica do WWE Championship (desde 1963) com o Universal Championship. Agora está em jogo contra Kevin Owens no Wrestlepalooza."
  },
  {
    title: "World Heavyweight Championship",
    brand: "raw",
    holders: ["Roman Reigns"],
    wonDate: "2026-04-19",
    wonDatePt: "19 de abril de 2026",
    wonEvent: "WrestleMania 42",
    howWon: "Roman Reigns venceu no maior palco de todos, a WrestleMania 42, consolidando mais um reinado dominante no Monday Night Raw e vencendo também o Crown Jewel Championship em novembro.",
    titleHistory: "Introduzido em 2023 como o cinturão mundial principal do Raw, focado em defesas constantes contra a elite da brand vermelha. Atualmente é alvo da facção The 946, que chegou a roubar o cinturão."
  },
  {
    title: "WWE Women's Championship",
    brand: "smackdown",
    holders: ["Tiffany Stratton"],
    wonDate: "2026-11-07",
    wonDatePt: "7 de novembro de 2026",
    wonEvent: "Crown Jewel",
    howWon: "Logo após Chelsea Green vencer Liv Morgan pelo Women's Crown Jewel Championship, Tiffany Stratton usou sua maleta do Money in the Bank para fazer o cash-in imediato e conquistar o título.",
    titleHistory: "Cinturão feminino máximo do SmackDown, com linhagem iniciada em 2016. A revanche contra Chelsea Green já está marcada para o Wrestlepalooza em Perth."
  },
  {
    title: "Women's World Championship",
    brand: "raw",
    holders: ["Liv Morgan"],
    wonDate: "2026-10-10",
    wonDatePt: "10 de outubro de 2026",
    wonEvent: "Money in the Bank",
    howWon: "Liv Morgan recuperou o título máximo feminino do Raw no Money in the Bank e reforçou seu reinado ao derrotar Becky Lynch no Survivor Series: WarGames.",
    titleHistory: "Principal cinturão feminino do Monday Night Raw. Liv defende o título com forte apoio do Judgment Day ao lado do ringue."
  },
  {
    title: "WWE Intercontinental Championship",
    brand: "raw",
    holders: ["Ethan Page"],
    wonDate: "2026-11-02",
    wonDatePt: "2 de novembro de 2026",
    wonEvent: "Monday Night Raw",
    howWon: "Ethan Page conquistou o título em um episódio do Monday Night Raw e agora provoca pessoalmente a família de seu desafiante, Chad Gable.",
    titleHistory: "Um dos títulos mais tradicionais da história da WWE (criado em 1979), sinônimo de excelência técnica no ringue. Será defendido contra Chad Gable no Wrestlepalooza."
  },
  {
    title: "WWE United States Championship",
    brand: "smackdown",
    holders: ["Trick Williams"],
    wonDate: "2026-09-06",
    wonDatePt: "6 de setembro de 2026",
    wonEvent: "Sunday Night's Main Event",
    howWon: "Em ascensão meteórica desde o NXT, Trick Williams capturou o título dos Estados Unidos no Sunday Night's Main Event.",
    titleHistory: "Com raízes históricas desde a NWA/WCW em 1975, é o título secundário masculino do SmackDown e porta de entrada para o main event."
  },
  {
    title: "WWE Women's Intercontinental Championship",
    brand: "raw",
    holders: ["Iyo Sky"],
    wonDate: "2026-11-16",
    wonDatePt: "16 de novembro de 2026",
    wonEvent: "Monday Night Raw",
    howWon: "Iyo Sky brilhou no Raw de 16 de novembro de 2026 para conquistar o cinturão Intercontinental feminino.",
    titleHistory: "Criado para ampliar as disputas individuais da divisão feminina do Raw, dando destaque técnico às melhores lutadoras da brand."
  },
  {
    title: "WWE Women's United States Championship",
    brand: "smackdown",
    holders: ["Jacy Jayne"],
    wonDate: "2026-08-14",
    wonDatePt: "14 de agosto de 2026",
    wonEvent: "Friday Night SmackDown",
    howWon: "Jacy Jayne derrotou Tiffany Stratton em Boston no SmackDown de 14 de agosto e manteve o cinturão recentemente contra Tatum Paxley.",
    titleHistory: "Título secundário feminino exclusivo do SmackDown, defendido com frequência pela líder da Fatal Influence."
  },
  {
    title: "World Tag Team Championship",
    brand: "raw",
    holders: ["Penta", "Je'Von Evans"],
    wonDate: "2026-11-07",
    wonDatePt: "7 de novembro de 2026",
    wonEvent: "Crown Jewel",
    howWon: "Penta e Je'Von Evans derrotaram The Vision (Bron Breakker & Austin Theory) no Crown Jewel em Riad para conquistar os cinturões de duplas do Raw.",
    titleHistory: "Principal título de duplas do Monday Night Raw (linhagem iniciada em 2002), combinando a experiência luchadora de Penta com a velocidade aérea de Je'Von Evans."
  },
  {
    title: "WWE Tag Team Championship",
    brand: "smackdown",
    holders: ["Tama Tonga", "Talla Tonga"],
    teamName: "The MFTs",
    wonDate: "2026-08-14",
    wonDatePt: "14 de agosto de 2026",
    wonEvent: "Friday Night SmackDown",
    howWon: "Os MFTs (Tama Tonga e Talla Tonga) dominaram a divisão de duplas do SmackDown em agosto de 2026 para conquistar os títulos.",
    titleHistory: "Cinturões de duplas do SmackDown, atualmente sob controle da força física da família Tonga."
  },
  {
    title: "WWE Women's Tag Team Championship",
    brand: "cross",
    holders: ["Alexa Bliss", "Tatum Paxley"],
    wonDate: "2026-11-23",
    wonDatePt: "23 de novembro de 2026",
    wonEvent: "SmackDown (exibido em 27/11/2026)",
    howWon: "Alexa Bliss e Tatum Paxley conquistaram os títulos em novembro; após lesão de Alexa no Survivor Series, Charlotte Flair tem ajudado a defender os cinturões em eventos ao vivo.",
    titleHistory: "Cinturão interbrand defendido entre Raw, SmackDown e NXT desde 2019."
  }
];

const ROSTER = [
  // RAW - Masculino
  { name: "Roman Reigns", brand: "raw", division: "Masculino", title: "World Heavyweight Champion", story: "Líder da Bloodline e Campeão Mundial Peso-Pesado desde a WrestleMania 42. Mesmo vencendo o WarGames, foi atacado pela facção The 946." },
  { name: "Solo Sikoa", brand: "raw", division: "Masculino", story: "Membro da Bloodline e sobrinho de Roman Reigns, decisivo na WarGames masculina de 2026 contra a The 946." },
  { name: "Ethan Page", brand: "raw", division: "Masculino", title: "Intercontinental Champion", story: "Atual Campeão Intercontinental no Raw. Provocou a família de Chad Gable na assinatura de contrato rumo ao Wrestlepalooza." },
  { name: "Penta", brand: "raw", division: "Masculino", title: "World Tag Team Champion", story: "Campeão Mundial de Duplas ao lado de Je'Von Evans e único sobrevivente pelo Team Mexico no Survivor Series 2026." },
  { name: "Je'Von Evans", brand: "raw", division: "Masculino", title: "World Tag Team Champion", story: "Jovem prodígio aéreo que conquistou o ouro de duplas no Crown Jewel ao lado de Penta." },
  { name: "Seth Rollins", brand: "raw", division: "Masculino", story: "Um dos pilares do Raw, em guerra aberta contra a facção The 946 após sofrer emboscadas consecutivas." },
  { name: "Jey Uso", brand: "raw", division: "Masculino", story: "Integrante da Bloodline ao lado de Roman Reigns e Jimmy Uso na batalha contra The 946." },
  { name: "Jimmy Uso", brand: "raw", division: "Masculino", story: "Veterano das lutas de duplas, voltou a atuar lado a lado com a Bloodline no WarGames." },
  { name: "LA Knight", brand: "raw", division: "Masculino", story: "Estrela carismática do Raw, atualmente em rivalidade direta com Dominik Mysterio e JD McDonagh do Judgment Day." },
  { name: "Bron Breakker", brand: "raw", division: "Masculino", story: "Ex-campeão de duplas pelo grupo The Vision, conhecido por sua força explosiva e Spear." },
  { name: "Oba Femi", brand: "raw", division: "Masculino", story: "Gigante dominante recém-chegado ao elenco principal do Raw com presença física avassaladora." },
  { name: "Jacob Fatu", brand: "raw", division: "Masculino", story: "Um dos lutadores mais intensos da Bloodline, decisivo no WarGames de 2026." },
  { name: "Logan Paul", brand: "raw", division: "Masculino", story: "Atração de grandes eventos, sempre envolvido em rivalidades midiáticas no Raw." },
  { name: "Rey Mysterio", brand: "raw", division: "Masculino", story: "Lenda Hall of Famer e líder do Team Mexico, ainda ativo no mais alto nível no Raw." },
  { name: "Dominik Mysterio", brand: "raw", division: "Masculino", story: "Membro-chave do Judgment Day, derrotou LA Knight no último Raw com ajuda de JD McDonagh." },
  { name: "Dragon Lee", brand: "raw", division: "Masculino", story: "Representante da LWO e do Team Mexico, foi atacado nos bastidores por Carmelo Hayes no último Raw." },
  { name: "Chad Gable", brand: "raw", division: "Masculino", story: "Especialista olímpico em luta agarrada; desafia Ethan Page pelo título Intercontinental no Wrestlepalooza." },
  { name: "Austin Theory", brand: "raw", division: "Masculino", story: "Ex-campeão de duplas ao lado de Bron Breakker no grupo The Vision." },
  { name: "Joe Hendry", brand: "raw", division: "Masculino", story: "Fenômeno de popularidade com a torcida, integrando o elenco do Monday Night Raw." },
  { name: "Bronson Reed", brand: "raw", division: "Masculino", story: "Peso-pesado destruidor da divisão masculina do Raw." },
  { name: "Rusev", brand: "raw", division: "Masculino", story: "Força bruta experiente de volta à ativa nas noites de segunda-feira." },
  { name: "Otis", brand: "raw", division: "Masculino", story: "Integrante carismático da Alpha Academy." },
  { name: "Akira Tozawa", brand: "raw", division: "Masculino", story: "Lutador ágil da Alpha Academy no elenco do Raw." },
  { name: "JD McDonagh", brand: "raw", division: "Masculino", story: "Membro estratégico do Judgment Day, aliado inseparável de Dominik Mysterio." },

  // RAW - Feminino
  { name: "Liv Morgan", brand: "raw", division: "Feminino", title: "Women's World Champion", story: "Campeã Mundial Feminina do Raw e peça central do Judgment Day." },
  { name: "Jaida Parker", brand: "raw", division: "Feminino", story: "Integrante da The 946, facção que invadiu o Raw em 2026 e atacou Roman Reigns depois do Survivor Series." },
  { name: "Sol Ruca", brand: "raw", division: "Feminino", story: "Atleta de alto voo do Raw, derrotada por Lyra Valkyria no Raw de 7 de dezembro de 2026." },
  { name: "Iyo Sky", brand: "raw", division: "Feminino", title: "Women's Intercontinental Champion", story: "Atual Campeã Intercontinental Feminina, conhecida por seu estilo aéreo impecável." },
  { name: "Rhea Ripley", brand: "raw", division: "Feminino", story: "Uma das maiores estrelas da WWE, sempre na rota pelo título mundial feminino." },
  { name: "Bianca Belair", brand: "raw", division: "Feminino", story: "Atleta de força e velocidade incomparáveis no topo da divisão feminina." },
  { name: "Becky Lynch", brand: "raw", division: "Feminino", story: "Ex-campeã mundial que disputou o cinturão contra Liv Morgan no Survivor Series 2026." },
  { name: "Bayley", brand: "raw", division: "Feminino", story: "Veterana estratégica, atualmente fazendo dupla com Stephanie Vaquer contra o Judgment Day." },
  { name: "AJ Lee", brand: "raw", division: "Feminino", story: "Ícone de retorno impactante ao elenco feminino do Raw em 2026." },
  { name: "Stephanie Vaquer", brand: "raw", division: "Feminino", story: "Estrela chilena em ascensão meteórica; garantiu a vitória de sua equipe no WarGames Feminino 2026." },
  { name: "Raquel Rodriguez", brand: "raw", division: "Feminino", story: "Força física do Judgment Day ao lado de Liv Morgan e Roxanne Perez." },
  { name: "Roxanne Perez", brand: "raw", division: "Feminino", story: "Jovem prodígio técnica integrada ao Judgment Day no Raw." },
  { name: "Lyra Valkyria", brand: "raw", division: "Feminino", story: "Vem de vitória por submissão sobre Sol Ruca no último Raw." },
  { name: "Asuka", brand: "raw", division: "Feminino", story: "Veterana temida por sua trocação e chaves de submissão." },
  { name: "Naomi", brand: "raw", division: "Feminino", story: "Atleta explosiva e experiente da divisão feminina do Raw." },
  { name: "Lola Vice", brand: "raw", division: "Feminino", story: "Ex-lutadora de MMA levando golpes pesados para o elenco principal do Raw." },
  { name: "Ivy Nile", brand: "raw", division: "Feminino", story: "Especialista em força e resistência física no Raw." },
  { name: "Maxxine Dupri", brand: "raw", division: "Feminino", story: "Membro da Alpha Academy em constante evolução no ringue." },
  { name: "Natalya", brand: "raw", division: "Feminino", story: "Recordista de lutas na WWE e mentora técnica da divisão." },

  // SMACKDOWN - Masculino
  { name: "Sami Zayn", brand: "smackdown", division: "Masculino", title: "Undisputed WWE Champion", story: "Campeão Indiscutível da WWE desde setembro de 2026. Defende o título contra seu amigo/rival Kevin Owens no Wrestlepalooza." },
  { name: "Trick Williams", brand: "smackdown", division: "Masculino", title: "United States Champion", story: "Campeão dos Estados Unidos no SmackDown, um dos nomes mais populares da nova geração." },
  { name: "Tama Tonga", brand: "smackdown", division: "Masculino", title: "WWE Tag Team Champion", story: "Campeão de Duplas da WWE ao lado de Talla Tonga pelos MFTs." },
  { name: "Talla Tonga", brand: "smackdown", division: "Masculino", title: "WWE Tag Team Champion", story: "Gigante da dupla The MFTs, dominando a divisão de duplas do SmackDown." },
  { name: "Cody Rhodes", brand: "smackdown", division: "Masculino", story: "Venceu Randy Orton no Crown Jewel, mas enfrenta interferências de Baron Corbin e atritos com CM Punk." },
  { name: "CM Punk", brand: "smackdown", division: "Masculino", story: "Questionou a liderança de Cody Rhodes no Survivor Series, criando tensão explosiva no SmackDown." },
  { name: "Randy Orton", brand: "smackdown", division: "Masculino", story: "Lenda ativa do SmackDown após batalha brutal de Last Man Standing contra Cody Rhodes." },
  { name: "Gunther", brand: "smackdown", division: "Masculino", story: "O 'Ring General' entrou em rota de colisão com Finn Bálor rumo ao Wrestlepalooza." },
  { name: "Kevin Owens", brand: "smackdown", division: "Masculino", story: "Desafiante oficial ao Undisputed WWE Championship contra Sami Zayn no Wrestlepalooza em Perth." },
  { name: "Drew McIntyre", brand: "smackdown", division: "Masculino", story: "Lutador escocês de porte físico imponente na rota principal da brand azul." },
  { name: "Finn Bálor", brand: "smackdown", division: "Masculino", story: "Prometeu trazer de volta a persona 'The Demon' para enfrentar Gunther no Wrestlepalooza." },
  { name: "Damian Priest", brand: "smackdown", division: "Masculino", story: "Enfrenta Lil Yachty no SmackDown de Perth após ser desqualificado contra Rey Fénix." },
  { name: "Carmelo Hayes", brand: "smackdown", division: "Masculino", story: "Integrante da temida facção The 946, atacou Dragon Lee e enfrenta Seth Rollins no Wrestlepalooza." },
  { name: "Shinsuke Nakamura", brand: "smackdown", division: "Masculino", story: "Veterano japonês de estilo marcante no elenco do SmackDown." },
  { name: "The Miz", brand: "smackdown", division: "Masculino", story: "Bicampeão Grand Slam em dupla com Kit Wilson no próximo SmackDown." },
  { name: "Rey Fénix", brand: "smackdown", division: "Masculino", story: "Membro do Team Mexico e um dos luchadores mais espetaculares do SmackDown." },
  { name: "Axiom", brand: "smackdown", division: "Masculino", story: "Metade da dupla Fraxiom, destaque em lutas de alta velocidade." },
  { name: "Nathan Frazer", brand: "smackdown", division: "Masculino", story: "Parceiro de Axiom na dupla Fraxiom no SmackDown." },
  { name: "Erik", brand: "smackdown", division: "Masculino", story: "Integrante da dupla The War Raiders na divisão de duplas do SmackDown." },
  { name: "Ivar", brand: "smackdown", division: "Masculino", story: "Força viking dos War Raiders no SmackDown." },
  { name: "Elton Prince", brand: "smackdown", division: "Masculino", story: "Integrante da dupla Pretty Deadly no SmackDown." },
  { name: "Kit Wilson", brand: "smackdown", division: "Masculino", story: "Membro do Pretty Deadly, escalado ao lado de The Miz no SmackDown de Perth." },
  { name: "Johnny Gargano", brand: "smackdown", division: "Masculino", story: "Veterano técnico querido pelo público na brand azul." },
  { name: "R-Truth", brand: "smackdown", division: "Masculino", story: "Um dos lutadores mais carismáticos e divertidos da história da WWE." },
  { name: "Baron Corbin", brand: "smackdown", division: "Masculino", story: "Retornou para sabotar Cody Rhodes no Survivor Series, reacendendo uma rivalidade intensa." },
  { name: "Angel", brand: "smackdown", division: "Masculino", story: "Integrante do grupo Legado del Fantasma / Los Garza no SmackDown." },
  { name: "Berto", brand: "smackdown", division: "Masculino", story: "Parceiro de Angel na divisão de duplas do SmackDown." },

  // SMACKDOWN - Feminino
  { name: "Tiffany Stratton", brand: "smackdown", division: "Feminino", title: "WWE Women's Champion", story: "Fez cash-in do Money in the Bank no Crown Jewel sobre Chelsea Green e defende o cinturão contra ela no Wrestlepalooza." },
  { name: "Jacy Jayne", brand: "smackdown", division: "Feminino", title: "Women's US Champion", story: "Campeã Feminina dos Estados Unidos e líder da Fatal Influence." },
  { name: "Alexa Bliss", brand: "smackdown", division: "Feminino", title: "Women's Tag Team Champion", story: "Campeã de Duplas Femininas ao lado de Tatum Paxley desde novembro de 2026." },
  { name: "Tatum Paxley", brand: "smackdown", division: "Feminino", title: "Women's Tag Team Champion", story: "Atual Campeã de Duplas Femininas, defendendo os títulos com apoio de Charlotte Flair durante recuperação de Alexa Bliss." },
  { name: "Charlotte Flair", brand: "smackdown", division: "Feminino", story: "Liderou o Team Charlotte à vitória no WarGames Feminino 2026." },
  { name: "Jade Cargill", brand: "smackdown", division: "Feminino", story: "Força física impressionante no SmackDown, esteve no centro da guerra do WarGames." },
  { name: "Nia Jax", brand: "smackdown", division: "Feminino", story: "Uma das lutadoras mais dominantes e pesadas da divisão feminina." },
  { name: "Chelsea Green", brand: "smackdown", division: "Feminino", story: "Venceu Liv Morgan no Crown Jewel antes de sofrer o cash-in de Tiffany Stratton; agora tem sua revanche no Wrestlepalooza." },
  { name: "Giulia", brand: "smackdown", division: "Feminino", story: "Estrela internacional de estilo agressivo e técnico no SmackDown." },
  { name: "Jordynne Grace", brand: "smackdown", division: "Feminino", story: "Potência muscular de destaque na divisão feminina da brand azul." },
  { name: "Lash Legend", brand: "smackdown", division: "Feminino", story: "Atleta imponente em ascensão no SmackDown." },
  { name: "Candice LeRae", brand: "smackdown", division: "Feminino", story: "Veterana técnica e astuta no elenco do SmackDown." },
  { name: "Michin", brand: "smackdown", division: "Feminino", story: "Lutadora versátil e experiente da brand azul." },
  { name: "B-Fab", brand: "smackdown", division: "Feminino", story: "Presença constante nas disputas da divisão feminina do SmackDown." },
  { name: "Piper Niven", brand: "smackdown", division: "Feminino", story: "Aliada fiel de Chelsea Green e força física na divisão." },
  { name: "Fallon Henley", brand: "smackdown", division: "Feminino", story: "Integrante da Fatal Influence ao lado de Jacy Jayne." },
  { name: "Kiana James", brand: "smackdown", division: "Feminino", story: "Estrategista competitiva no elenco feminino do SmackDown." },
  { name: "Paige", brand: "smackdown", division: "Feminino", story: "Retornou aos ringues da WWE no SmackDown, vencendo ao lado de Chelsea Green contra Tiffany Stratton." }
];

const WEEKLY_MATCHES = [
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "14/12/2026",
    "stipulation": "Luta pelo Título",
    "winners": [
      "Bayley"
    ],
    "losers": [
      "Stephanie Vaquer"
    ],
    "winnerLabel": "Bayley",
    "loserLabel": "Stephanie Vaquer",
    "summary": "Bayley defeated Stephanie Vaquer to become #1 contender for the WWE Women's World Championship"
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "14/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Carmelo Hayes"
    ],
    "losers": [
      "Los Americanos"
    ],
    "winnerLabel": "Carmelo Hayes & Cruz Montana",
    "loserLabel": "Los Americanos",
    "summary": "Carmelo Hayes & Cruz Montana defeated Los Americanos"
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "14/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "LA Knight"
    ],
    "losers": [
      "Chad Gable"
    ],
    "winnerLabel": "LA Knight",
    "loserLabel": "Chad Gable",
    "summary": "LA Knight defeated Chad Gable"
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "14/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Seth Rollins"
    ],
    "losers": [
      "Royce Keys"
    ],
    "winnerLabel": "Seth Rollins",
    "loserLabel": "Royce Keys",
    "summary": "Seth Rollins defeated Royce Keys via DQ"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "11/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Kevin Owens"
    ],
    "losers": [
      "Sami Zayn"
    ],
    "winnerLabel": "4 Next Steps For Kevin Owens After His WWE Wrestlepalooza Loss Kevin Owens keeps beating the men in his way. He cannot",
    "loserLabel": "Sami Zayn and the help Zayn brings with […] Sportsnaut",
    "summary": "4 Next Steps For Kevin Owens After His WWE Wrestlepalooza Loss Kevin Owens keeps beating the men in his way. He cannot beat Sami Zayn and the help Zayn brings with […] Sportsnaut"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "11/12/2026",
    "stipulation": "Luta pelo Título",
    "winners": [
      "Bayley"
    ],
    "losers": [
      "Stephanie Vaquer"
    ],
    "winnerLabel": "WWE Raw Results December 14, 2026: Bayley",
    "loserLabel": "Stephanie Vaquer",
    "summary": "WWE Raw Results December 14, 2026: Bayley Beats Stephanie Vaquer For No. 1 Contender Spot These latest WWE Raw results are the first since Wrestlepalooza on Saturday. The 946 continue to be a thorn in everybody’s side, and Bayley defeated “La Primera” Stephanie Vaquer to become the number one contender for the WWE Women’s World Championship. Here are the quick-hitting results and full show recap. WWE Raw Results: Quick-Hit The […] The post WWE Raw Results December 14, 2026: Bayley Beats Stephanie Vaquer For No. 1 Contender Spot appeared first on Stadium Rant. Stadium Rant"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "11/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Angel"
    ],
    "losers": [
      "The Miz",
      "Kit Wilson"
    ],
    "winnerLabel": "The Street Profits (Montez Ford & Angelo Dawkins)",
    "loserLabel": "The Miz & Kit Wilson",
    "summary": "The Street Profits (Montez Ford & Angelo Dawkins) def. The Miz & Kit Wilson"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "11/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Paige"
    ],
    "losers": [
      "Blake Monroe"
    ],
    "winnerLabel": "Paige",
    "loserLabel": "Blake Monroe",
    "summary": "Paige def. Blake Monroe. Tiffany Stratton and Chelsea Green got involved in the match."
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "11/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Cody Rhodes"
    ],
    "losers": [
      "Baron Corbin"
    ],
    "winnerLabel": "Cody Rhodes",
    "loserLabel": "Baron Corbin",
    "summary": "Cody Rhodes def. Baron Corbin"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "11/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Paige"
    ],
    "losers": [
      "Blake Monroe #SmackDown pic"
    ],
    "winnerLabel": "Paige",
    "loserLabel": "Blake Monroe #SmackDown pic",
    "summary": "Paige defeats Blake Monroe #SmackDown pic.twitter.com/6T8rJjcxCK"
  }
];

const MATCH_HISTORY = [
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "4 de dezembro de 2026 • Grand Rapids, MI",
    "stipulation": "Luta Individual Masculina",
    "winners": [
      "Rey Fénix"
    ],
    "losers": [
      "Damian Priest"
    ],
    "winnerLabel": "Rey Fénix (via DQ)",
    "loserLabel": "Damian Priest",
    "summary": "A luta terminou em desqualificação após Damian Priest atacar Rey Fénix de forma irregular."
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "4 de dezembro de 2026 • Grand Rapids, MI",
    "stipulation": "WWE Women's United States Championship",
    "winners": [
      "Jacy Jayne"
    ],
    "losers": [
      "Tatum Paxley"
    ],
    "winnerLabel": "Jacy Jayne (c)",
    "loserLabel": "Tatum Paxley",
    "summary": "Jacy Jayne derrotou Tatum Paxley e manteve o Women's United States Championship."
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "4 de dezembro de 2026 • Grand Rapids, MI",
    "stipulation": "Luta de Duplas Feminina",
    "winners": [
      "Paige",
      "Chelsea Green"
    ],
    "losers": [
      "Tiffany Stratton"
    ],
    "winnerLabel": "Paige & Chelsea Green",
    "loserLabel": "Tiffany Stratton & Blake Monroe",
    "summary": "Paige e Chelsea Green derrotaram a campeã feminina Tiffany Stratton e sua parceira Blake Monroe."
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "7 de dezembro de 2026 • Toledo, OH",
    "stipulation": "Evento Principal — 10-Man Tag Team Match",
    "winners": [
      "Carmelo Hayes"
    ],
    "losers": [
      "Rey Mysterio",
      "Penta",
      "Rey Fénix",
      "Je'Von Evans"
    ],
    "winnerLabel": "The 946 (Royce Keys, Carmelo Hayes, Lucien Price, Bronco Nima & Cruz Montana)",
    "loserLabel": "Team Mexico & Je'Von Evans",
    "summary": "A equipe The 946 venceu o evento principal após Carmelo Hayes atacar Dragon Lee nos bastidores."
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "7 de dezembro de 2026 • Toledo, OH",
    "stipulation": "Luta Individual Masculina",
    "winners": [
      "Dominik Mysterio"
    ],
    "losers": [
      "LA Knight"
    ],
    "winnerLabel": "Dominik Mysterio",
    "loserLabel": "LA Knight",
    "summary": "Dominik Mysterio (acompanhado por JD McDonagh) venceu LA Knight com um roll-up."
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "7 de dezembro de 2026 • Toledo, OH",
    "stipulation": "Luta Individual Feminina",
    "winners": [
      "Lyra Valkyria"
    ],
    "losers": [
      "Sol Ruca"
    ],
    "winnerLabel": "Lyra Valkyria",
    "loserLabel": "Sol Ruca",
    "summary": "Lyra Valkyria venceu Sol Ruca por submissão com o golpe Last Breath."
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "7 de dezembro de 2026 • Toledo, OH",
    "stipulation": "Luta de Duplas Feminina",
    "winners": [
      "Bayley",
      "Stephanie Vaquer"
    ],
    "losers": [
      "Raquel Rodriguez",
      "Roxanne Perez"
    ],
    "winnerLabel": "Bayley & Stephanie Vaquer",
    "loserLabel": "The Judgment Day (Raquel Rodriguez & Roxanne Perez)",
    "summary": "Bayley e Stephanie Vaquer venceram a dupla do Judgment Day (que contou com Liv Morgan ao lado do ringue)."
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "16 de novembro de 2026",
    "stipulation": "WWE Women's Intercontinental Championship",
    "winners": [
      "Iyo Sky"
    ],
    "losers": [
      "Lyra Valkyria"
    ],
    "winnerLabel": "Iyo Sky",
    "loserLabel": "Desafiante do Raw",
    "summary": "Iyo Sky conquistou o WWE Women's Intercontinental Championship no Raw de 16 de novembro de 2026."
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "27 de novembro de 2026",
    "stipulation": "WWE Women's Tag Team Championship",
    "winners": [
      "Alexa Bliss",
      "Tatum Paxley"
    ],
    "losers": [
      "Michin",
      "B-Fab"
    ],
    "winnerLabel": "Alexa Bliss & Tatum Paxley",
    "loserLabel": "Michin & B-Fab",
    "summary": "Alexa Bliss e Tatum Paxley conquistaram os cinturões de duplas femininas em edição gravada em 23/11 e exibida em 27/11."
  }
];

const UPCOMING_MATCHES = [];

const PLES = [
  {
    "id": "wrestlepalooza-2026",
    "name": "WWE Wrestlepalooza: Perth",
    "status": "past",
    "date": "12 de dezembro de 2026",
    "dateIso": "2026-12-12",
    "location": "RAC Arena • Perth, Austrália",
    "description": "Evento realizado em 12 de dezembro de 2026; resultados detalhados não informados.",
    "matches": [
      {
        "stipulation": "Undisputed WWE Championship",
        "match": "Sami Zayn (c) vs. Kevin Owens",
        "participants": [
          "Sami Zayn",
          "Kevin Owens"
        ],
        "result": "Resultado não informado"
      },
      {
        "stipulation": "WWE Women's Championship",
        "match": "Tiffany Stratton (c) vs. Chelsea Green",
        "participants": [
          "Tiffany Stratton",
          "Chelsea Green"
        ],
        "result": "Resultado não informado"
      },
      {
        "stipulation": "WWE Intercontinental Championship",
        "match": "Ethan Page (c) vs. Chad Gable",
        "participants": [
          "Ethan Page",
          "Chad Gable"
        ],
        "result": "Resultado não informado"
      },
      {
        "stipulation": "Singles Match",
        "match": "\"The Demon\" Finn Bálor vs. Gunther",
        "participants": [
          "Finn Bálor",
          "Gunther"
        ],
        "result": "Resultado não informado"
      },
      {
        "stipulation": "Tag Team Match",
        "match": "Seth Rollins & Parceiro Misterioso vs. The 946",
        "participants": [
          "Seth Rollins",
          "Carmelo Hayes"
        ],
        "result": "Resultado não informado"
      }
    ]
  },
  {
    "id": "royal-rumble-2027",
    "name": "WWE Royal Rumble 2027",
    "status": "upcoming",
    "date": "6 de fevereiro de 2027",
    "dateIso": "2027-02-06",
    "location": "State Farm Stadium • Glendale, Arizona",
    "description": "Pontapé oficial da Road to WrestleMania 43 com as batalhas de 30 lutadores.",
    "matches": [
      {
        "stipulation": "30-Man Royal Rumble Match",
        "match": "Vencedor garante luta mundial na WrestleMania 43",
        "participants": [
          "Roman Reigns",
          "Cody Rhodes",
          "CM Punk"
        ],
        "result": "A confirmar"
      },
      {
        "stipulation": "30-Woman Royal Rumble Match",
        "match": "Vencedora garante luta mundial na WrestleMania 43",
        "participants": [
          "Rhea Ripley",
          "Bianca Belair",
          "Charlotte Flair"
        ],
        "result": "A confirmar"
      }
    ]
  },
  {
    "id": "elimination-chamber-2027",
    "name": "WWE Elimination Chamber 2027",
    "status": "upcoming",
    "date": "27 de fevereiro de 2027",
    "dateIso": "2027-02-27",
    "location": "Prudential Center • Newark, Nova Jersey",
    "description": "Última parada antes da WrestleMania 43 dentro da estrutura de aço.",
    "matches": []
  },
  {
    "id": "wrestlemania-43",
    "name": "WrestleMania 43",
    "status": "upcoming",
    "date": "Abril de 2027",
    "location": "Riade, Arábia Saudita",
    "description": "Primeira WrestleMania realizada fora da América do Norte.",
    "matches": []
  },
  {
    "id": "survivor-series-2026",
    "name": "Survivor Series: WarGames 2026",
    "status": "past",
    "date": "28 de novembro de 2026",
    "location": "Daikin Park • Houston, Texas",
    "description": "Noite marcada por duas WarGames brutais e o ataque pós-luta da The 946 sobre Roman Reigns.",
    "matches": [
      {
        "stipulation": "Men's WarGames Match",
        "match": "The Bloodline venceu The 946",
        "participants": [
          "Roman Reigns",
          "Jey Uso",
          "Jacob Fatu"
        ],
        "result": "Vitória da Bloodline"
      },
      {
        "stipulation": "Women's WarGames Match",
        "match": "Team Charlotte venceu Fatal Influence, Jade Cargill & Michin",
        "participants": [
          "Charlotte Flair",
          "Stephanie Vaquer",
          "Bayley"
        ],
        "result": "Stephanie Vaquer fez o pin em Jade Cargill"
      },
      {
        "stipulation": "Traditional 5-on-5 Elimination",
        "match": "Team Mexico venceu Team USA",
        "participants": [
          "Penta",
          "Rey Mysterio",
          "Cody Rhodes"
        ],
        "result": "Penta foi o único sobrevivente"
      },
      {
        "stipulation": "Women's World Championship",
        "match": "Liv Morgan (c) venceu Becky Lynch",
        "participants": [
          "Liv Morgan",
          "Becky Lynch"
        ],
        "result": "Liv Morgan manteve o título"
      }
    ]
  },
  {
    "id": "crown-jewel-2026",
    "name": "WWE Crown Jewel 2026",
    "status": "past",
    "date": "7 de novembro de 2026",
    "location": "ANB Arena • Riade, Arábia Saudita",
    "description": "Evento com batalha de campeões, novos campeões de duplas e o cash-in surpresa de Tiffany Stratton.",
    "matches": [
      {
        "stipulation": "Men's Crown Jewel Championship",
        "match": "Roman Reigns venceu Sami Zayn",
        "participants": [
          "Roman Reigns",
          "Sami Zayn"
        ],
        "result": "Roman Reigns campeão"
      },
      {
        "stipulation": "WWE Women's Championship (Cash-in)",
        "match": "Tiffany Stratton venceu Chelsea Green",
        "participants": [
          "Tiffany Stratton",
          "Chelsea Green"
        ],
        "result": "Tiffany Stratton nova campeã feminina"
      },
      {
        "stipulation": "Women's Crown Jewel Championship",
        "match": "Chelsea Green venceu Liv Morgan",
        "participants": [
          "Chelsea Green",
          "Liv Morgan"
        ],
        "result": "Chelsea Green venceu antes do cash-in"
      },
      {
        "stipulation": "World Tag Team Championship",
        "match": "Penta & Je'Von Evans venceram The Vision",
        "participants": [
          "Penta",
          "Je'Von Evans"
        ],
        "result": "Novos campeões de duplas do Raw"
      },
      {
        "stipulation": "Last Man Standing",
        "match": "Cody Rhodes venceu Randy Orton",
        "participants": [
          "Cody Rhodes",
          "Randy Orton"
        ],
        "result": "Vitória de Cody Rhodes"
      }
    ]
  }
];

const FEUDS = [
  {
    title: "The 946 vs. Seth Rollins & The Bloodline",
    brand: "raw",
    intensity: "Guerra Aberta",
    sideA: ["Seth Rollins", "Roman Reigns", "Jey Uso"],
    sideB: ["Carmelo Hayes", "Jaida Parker"],
    summary: "A facção The 946 invadiu o Raw, roubou o cinturão de Roman Reigns e atacou Seth Rollins repetidamente.",
    origin: "Após perderem a WarGames Match para a Bloodline (Roman Reigns, Jey Uso, Jimmy Uso, Solo Sikoa e Jacob Fatu) no Survivor Series em 28 de novembro, os integrantes da The 946 (liderados por Royce Keys e Carmelo Hayes) se recusaram a aceitar a derrota e atacaram brutalmente Roman Reigns após o gongo.",
    current: "No Raw de 7 de dezembro, Royce Keys seguiu exibindo o World Heavyweight Championship roubado enquanto o grupo deixou Seth Rollins caído na abertura do show. Mais tarde, Carmelo Hayes atacou Dragon Lee nos bastidores para enfraquecer o time rival e garantir a vitória da The 946 no evento principal.",
    nextChapter: "Seth Rollins recrutou um parceiro misterioso para enfrentar Carmelo Hayes e Cruz Montana no Wrestlepalooza: Perth, em 12 de dezembro."
  },
  {
    title: "Sami Zayn vs. Kevin Owens",
    brand: "smackdown",
    intensity: "Pelo Título Mundial",
    sideA: ["Sami Zayn"],
    sideB: ["Kevin Owens"],
    summary: "Irmãos de estrada e rivais eternos colidem pelo Undisputed WWE Championship em Perth.",
    origin: "Sami Zayn realizou o sonho de conquistar o Undisputed WWE Championship em 11 de setembro de 2026 no SmackDown. Enquanto isso, Kevin Owens garantiu destaque no fim do ano após ser anunciado por John Cena para o John Cena Classic.",
    current: "No SmackDown de 4 de dezembro, o General Manager Nick Aldis oficializou a defesa de título entre Sami Zayn e Kevin Owens, colocando mais uma vez a amizade e a rivalidade histórica dos dois à prova com o maior cinturão da empresa em jogo.",
    nextChapter: "Os dois se enfrentam pelo Undisputed WWE Championship no evento principal do Wrestlepalooza: Perth (12/12/2026)."
  },
  {
    title: "Cody Rhodes vs. Baron Corbin & Tensão com CM Punk",
    brand: "smackdown",
    intensity: "Alta Tensão",
    sideA: ["Cody Rhodes"],
    sideB: ["Baron Corbin", "CM Punk"],
    summary: "Baron Corbin sabotou Cody no Survivor Series, enquanto CM Punk questionou publicamente sua liderança.",
    origin: "No Survivor Series: WarGames (28/11), Baron Corbin fez um retorno chocante interferindo na luta tradicional de eliminação, ajudando a eliminar Cody Rhodes e dando a vitória ao Team Mexico.",
    current: "Ao tentar explicar a derrota no SmackDown de 4 de dezembro, Cody Rhodes foi interrompido por Penta e depois por CM Punk, que criticou abertamente a postura de Cody como capitão do Team USA, gerando atrito também com Penta.",
    nextChapter: "Cody busca vingança contra Baron Corbin enquanto precisa conter a iminente explosão de ego com CM Punk no SmackDown."
  },
  {
    title: "The Judgment Day vs. Stephanie Vaquer, Bayley & LA Knight",
    brand: "raw",
    intensity: "Rivalidade em Grupo",
    sideA: ["Stephanie Vaquer", "Bayley", "LA Knight"],
    sideB: ["Liv Morgan", "Dominik Mysterio", "JD McDonagh"],
    summary: "O Judgment Day tenta controlar o Raw por meio de interferências, mas encontrou resistência em Bayley, Vaquer e LA Knight.",
    origin: "Com Liv Morgan como Women's World Champion e Dominik Mysterio atuando ao lado de JD McDonagh, Raquel Rodriguez e Roxanne Perez, o Judgment Day passou a dominar os bastidores do Raw.",
    current: "No Raw de 7 de dezembro, Bayley e Stephanie Vaquer derrotaram Raquel Rodriguez e Roxanne Perez mesmo com Liv Morgan tentando interferir. Na divisão masculina, Dominik venceu LA Knight com um roll-up sujo graças a JD McDonagh, mas LA Knight revidou aplicando um BFT em McDonagh.",
    nextChapter: "A rivalidade segue quente nas segundas-feiras com Bayley & Vaquer mirando o topo da divisão feminina e LA Knight caçando Dominik e McDonagh."
  },
  {
    title: "Tiffany Stratton vs. Chelsea Green",
    brand: "smackdown",
    intensity: "Revanche pelo Cinturão",
    sideA: ["Tiffany Stratton"],
    sideB: ["Chelsea Green", "Paige"],
    summary: "Após perder o cinturão no cash-in do Crown Jewel, Chelsea Green se uniu a Paige para derrotar Tiffany no SmackDown.",
    origin: "Em 7 de novembro no Crown Jewel, Chelsea Green acabou de vencer Liv Morgan pelo Women's Crown Jewel Championship quando Tiffany Stratton correu ao ringue, descontou sua maleta do Money in the Bank e tomou o WWE Women's Championship em segundos.",
    current: "Indignada por ter sido pega de surpresa, Chelsea Green se aliou à veterana Paige no SmackDown de 4 de dezembro e juntas derrotaram Tiffany Stratton e Blake Monroe.",
    nextChapter: "Chelsea Green recebe sua revanche oficial pelo WWE Women's Championship contra Tiffany Stratton no Wrestlepalooza: Perth (12/12/2026)."
  }
];

const TAG_TEAMS = [
  {
    name: "Penta & Je'Von Evans",
    brand: "raw",
    members: ["Penta", "Je'Von Evans"],
    title: "World Tag Team Champions",
    notes: "Campeões Mundiais de Duplas do Raw desde o Crown Jewel (07/11/2026), quando derrotaram The Vision."
  },
  {
    name: "The MFTs",
    brand: "smackdown",
    members: ["Tama Tonga", "Talla Tonga"],
    title: "WWE Tag Team Champions",
    notes: "Dominam a divisão de duplas do SmackDown desde 14 de agosto de 2026 com força física implacável."
  },
  {
    name: "Alexa Bliss & Tatum Paxley",
    brand: "cross",
    members: ["Alexa Bliss", "Tatum Paxley"],
    title: "WWE Women's Tag Team Champions",
    notes: "Campeãs de Duplas Femininas desde 23/11/2026. Charlotte Flair tem ajudado nas defesas enquanto Alexa se recupera."
  },
  {
    name: "The Usos",
    brand: "raw",
    members: ["Jey Uso", "Jimmy Uso"],
    notes: "Uma das duplas mais condecoradas da história da WWE, reunida novamente dentro da Bloodline."
  },
  {
    name: "The Judgment Day (Dupla Feminina)",
    brand: "raw",
    members: ["Raquel Rodriguez", "Roxanne Perez"],
    notes: "Representantes do Judgment Day na divisão de duplas femininas do Raw."
  },
  {
    name: "The Vision",
    brand: "raw",
    members: ["Bron Breakker", "Austin Theory"],
    notes: "Ex-campeões mundiais de duplas que perderam os cinturões para Penta & Je'Von Evans no Crown Jewel."
  },
  {
    name: "Bayley & Stephanie Vaquer",
    brand: "raw",
    members: ["Bayley", "Stephanie Vaquer"],
    notes: "Parceria formada para frear o domínio do Judgment Day; venceram no Raw de 7 de dezembro."
  },
  {
    name: "Fraxiom",
    brand: "smackdown",
    members: ["Axiom", "Nathan Frazer"],
    notes: "Dupla de altíssima velocidade e ritmo frenético no Friday Night SmackDown."
  },
  {
    name: "The War Raiders",
    brand: "smackdown",
    members: ["Erik", "Ivar"],
    notes: "Dupla viking veterana conhecida por lutas físicas e estilo brutal."
  },
  {
    name: "Pretty Deadly",
    brand: "smackdown",
    members: ["Elton Prince", "Kit Wilson"],
    notes: "Dupla britânica carismática do SmackDown."
  },
  {
    name: "Los Garza",
    brand: "smackdown",
    members: ["Angel", "Berto"],
    notes: "Primos mexicanos técnicos e ágeis na divisão de duplas da brand azul."
  },
  {
    name: "Paige & Chelsea Green",
    brand: "smackdown",
    members: ["Paige", "Chelsea Green"],
    notes: "Aliança recente que derrotou a campeã Tiffany Stratton & Blake Monroe no SmackDown."
  }
];

const GROUPS = [
  {
    name: "The Bloodline",
    brand: "cross",
    leader: "Roman Reigns",
    members: ["Roman Reigns", "Jey Uso", "Jimmy Uso", "Solo Sikoa", "Jacob Fatu"],
    description: "A dinastia samoana mais dominante da WWE moderna. Venceram a Men's WarGames Match no Survivor Series 2026 contra a The 946, mas foram surpreendidos por um ataque pós-luta."
  },
  {
    name: "The 946",
    brand: "raw",
    leader: "Royce Keys & Carmelo Hayes",
    members: ["Carmelo Hayes", "Jaida Parker"],
    extraMembers: "Royce Keys, Bronco Nima, Lucien Price & Cruz Montana",
    description: "Facção invasora e agressiva que tomou o Raw de assalto, roubou o cinturão de Roman Reigns e está em guerra direta contra Seth Rollins."
  },
  {
    name: "The Judgment Day",
    brand: "raw",
    leader: "Liv Morgan & Dominik Mysterio",
    members: ["Liv Morgan", "Dominik Mysterio", "Raquel Rodriguez", "Roxanne Perez", "JD McDonagh"],
    description: "Grupo heel dominante do Raw, liderado pela Campeã Mundial Feminina Liv Morgan, atuando sempre em vantagem numérica."
  },
  {
    name: "The MFTs",
    brand: "smackdown",
    leader: "Tama Tonga",
    members: ["Tama Tonga", "Talla Tonga"],
    description: "Facção da família Tonga no SmackDown e atuais detentores do WWE Tag Team Championship."
  },
  {
    name: "Fatal Influence",
    brand: "smackdown",
    leader: "Jacy Jayne",
    members: ["Jacy Jayne", "Fallon Henley"],
    extraMembers: "Lainey Reid",
    description: "Trio feminino do SmackDown liderado pela Campeã Feminina dos Estados Unidos Jacy Jayne."
  },
  {
    name: "Alpha Academy",
    brand: "raw",
    leader: "Chad Gable",
    members: ["Chad Gable", "Otis", "Akira Tozawa", "Maxxine Dupri"],
    description: "Equipe técnica e carismática do Raw; Chad Gable é o atual desafiante ao Intercontinental Championship."
  },
  {
    name: "Latino World Order (LWO)",
    brand: "raw",
    leader: "Rey Mysterio",
    members: ["Rey Mysterio", "Dragon Lee"],
    description: "Tradicional grupo de lucha libre no Raw liderado pelo Hall of Famer Rey Mysterio."
  }
];
