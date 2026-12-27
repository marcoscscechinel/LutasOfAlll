const DATA_UPDATED_AT = "2026-12-27";

const WRESTLER_IMAGES = {
  "Angel": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Angel_Garza%2C_WrestleMania_XL.jpg/250px-Angel_Garza%2C_WrestleMania_XL.jpg",
  "Lash Legend": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Lash_Legend_at_San_Diego_Comic_Con_2026-2.jpg/960px-Lash_Legend_at_San_Diego_Comic_Con_2026-2.jpg",
  "Nia Jax": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Nia_Jax_RR25_%28cropped%29.jpg/960px-Nia_Jax_RR25_%28cropped%29.jpg",
  "Cody Rhodes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Cody_Rhodes_Fort_Bragg_Army_250_Birthday_Celebration_%28headshot%29.jpg/960px-Cody_Rhodes_Fort_Bragg_Army_250_Birthday_Celebration_%28headshot%29.jpg",
  "Paige": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Saraya_Bevis%2C_September_2022_%28cropped%29.jpg/960px-Saraya_Bevis%2C_September_2022_%28cropped%29.jpg",
  "Maxxine Dupri": "https://upload.wikimedia.org/wikipedia/commons/2/28/Maxxine_dupri_main_event_12_january_2026_%28cropped%29.jpg",
  "Berto": "https://upload.wikimedia.org/wikipedia/commons/5/59/Berto%2C_WrestleMania_XL.jpg",
  "Tiffany Stratton": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Tiffany_Stratton_Las_Vegas_2026.jpg/960px-Tiffany_Stratton_Las_Vegas_2026.jpg",
  "Bronson Reed": "https://upload.wikimedia.org/wikipedia/commons/2/24/Bronson_Reed_2022.jpg",
  "Austin Theory": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Austin_Theory_at_Alpha_1.jpg/960px-Austin_Theory_at_Alpha_1.jpg",
  "Rey Mysterio": "https://upload.wikimedia.org/wikipedia/commons/1/19/Rey_Mysterio_at_San_Diego_Comic_Con_2026_%283x4_cropped%29.jpg",
  "JD McDonagh": "https://upload.wikimedia.org/wikipedia/commons/8/81/JD_McDonagh%2C_2024.jpg",
  "Otis": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Otis_Dozovic_2018.jpg/960px-Otis_Dozovic_2018.jpg",
  "Axiom": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Ruiz_as_his_in_ring_character_%E2%80%9CAxiom%E2%80%9D.jpg/960px-Ruiz_as_his_in_ring_character_%E2%80%9CAxiom%E2%80%9D.jpg",
  "Charlotte Flair": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Charlotte_Flair_RR25_%28cropped2%29.jpg",
  "Oba Femi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Oba_Femi_2024_%28cropped%29.jpg/960px-Oba_Femi_2024_%28cropped%29.jpg",
  "Logan Paul": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Logan_Paul_in_2026_%28crop%29.jpg",
  "Randy Orton": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Randy_Orton_RR24_%28cropped%29.jpg",
  "Bron Breakker": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Breakker_vs_Rollins_%28cropped-2%29.jpg",
  "Michin": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Michin_RR25_%28cropped%29.jpg/960px-Michin_RR25_%28cropped%29.jpg",
  "Erik": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Raymond_Rowe_in_Japan_%28cropped%29.jpg",
  "Finn Bálor": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Finn_Balor_2024_%28cropped%29.jpg/960px-Finn_Balor_2024_%28cropped%29.jpg",
  "Rhea Ripley": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Rhea_Ripley%2C_April_2024_%28cropped%29_%28cropped%29.jpg",
  "Jacy Jayne": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Jacy_Jayne_2023.jpg",
  "Drew McIntyre": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Drew_McIntyre%2C_WrestleMania_XL_%28cropped%29.jpg",
  "Joe Hendry": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Joe_Hendry_headshot_%28cropped%29.jpg",
  "Rey Fénix": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Rey_Fenix_%28cropped%29.jpg/960px-Rey_Fenix_%28cropped%29.jpg",
  "LA Knight": "https://upload.wikimedia.org/wikipedia/commons/2/29/LA_Knight_RR24_%282%29_%28headshot%29.jpg",
  "Jimmy Uso": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Jimmy_Uso_2024_%28cropped%29.jpg/960px-Jimmy_Uso_2024_%28cropped%29.jpg",
  "Jey Uso": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Jey_Uso_RR25_%281%29_%28cropped%29.jpg/960px-Jey_Uso_RR25_%281%29_%28cropped%29.jpg",
  "R-Truth": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/R-Truth_2024_%28cropped%29.jpg/960px-R-Truth_2024_%28cropped%29.jpg",
  "Fallon Henley": "https://upload.wikimedia.org/wikipedia/commons/4/45/SHIMMER_Volume_101_-_Tesha_Price_01_%28cropped%29.jpg",
  "Giulia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Giulia_RR25_%28cropped%29.jpg/960px-Giulia_RR25_%28cropped%29.jpg",
  "Je'Von Evans": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Je%27Von_Evans_%28cropped-2%29.jpg",
  "Nathan Frazer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Benjamin_Carter%2C_July_2020_%28cropped_2%29.jpg/960px-Benjamin_Carter%2C_July_2020_%28cropped_2%29.jpg",
  "Alexa Bliss": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Alexa_Bliss_RR25_%281%29_%28cropped%29.jpg",
  "Trick Williams": "https://upload.wikimedia.org/wikipedia/commons/2/25/Trick_Williams_FOS_2026_version_3_%28cropped%29.png",
  "The Miz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/The_Miz_Dec_2017.jpg/960px-The_Miz_Dec_2017.jpg",
  "Chad Gable": "https://upload.wikimedia.org/wikipedia/commons/a/a9/WWE_Live_Road_To_WrestleMania%2C_Toronto%2C_2022_90_%28cropped%29.jpg",
  "B-Fab": "https://upload.wikimedia.org/wikipedia/commons/b/bc/B-Fab%2C_WrestleMania_XL_2024_%28cropped%29.jpg",
  "Piper Niven": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Piper_Niven_Jan_2023.jpg",
  "Jordynne Grace": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Jordynne_Grace%2C_September_2024_%28cropped%29.jpg/960px-Jordynne_Grace%2C_September_2024_%28cropped%29.jpg",
  "Dragon Lee": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Dragon_Lee%2C_April_2019_%28cropped%29.jpg/960px-Dragon_Lee%2C_April_2019_%28cropped%29.jpg",
  "Jade Cargill": "https://upload.wikimedia.org/wikipedia/commons/4/47/All_Elite_Wrestling_TBS_Champion_-_Jade_Cargill_%28cropped%29.jpg",
  "Kevin Owens": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Kevin_Owens_at_IGN_Live_2026.jpg/960px-Kevin_Owens_at_IGN_Live_2026.jpg",
  "Johnny Gargano": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Johnny_Gargano_at_Charity_Softball_Game_2025_%28cropped%29.jpg/960px-Johnny_Gargano_at_Charity_Softball_Game_2025_%28cropped%29.jpg",
  "Jacob Fatu": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Jacob_Fatu_RR25_%28cropped%29.jpg/960px-Jacob_Fatu_RR25_%28cropped%29.jpg",
  "Candice LeRae": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Candice_LeRae_RR25_%28cropped%29.jpg/960px-Candice_LeRae_RR25_%28cropped%29.jpg",
  "Natalya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Natalya_WrestleMania_32_Axxess.jpg/960px-Natalya_WrestleMania_32_Axxess.jpg",
  "Ethan Page": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Ethan_Page_Josh_Alexander_celebrating_Impact_Tag_Team_Championship_win_%28cropped%29.jpg/960px-Ethan_Page_Josh_Alexander_celebrating_Impact_Tag_Team_Championship_win_%28cropped%29.jpg",
  "Stephanie Vaquer": "https://upload.wikimedia.org/wikipedia/commons/6/66/Stephanie_Vaquer%2C_April_2024_2.jpg",
  "Gunther": "https://upload.wikimedia.org/wikipedia/commons/d/db/Gunther_August_2024_%28headshot%29.jpg",
  "Roman Reigns": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Roman_Reigns_RR25_%281%29_%28headshot%29.jpg",
  "Ivar": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Hanson1_%28cropped%29.jpg",
  "Dominik Mysterio": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Dominik_Mysterio_2024.jpg/960px-Dominik_Mysterio_2024.jpg",
  "Penta": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Penta_RR25_%28cropped%29.jpg/960px-Penta_RR25_%28cropped%29.jpg",
  "Carmelo Hayes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Carmelo_Hayes_RR25_%28cropped%29.jpg/960px-Carmelo_Hayes_RR25_%28cropped%29.jpg",
  "CM Punk": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/CM_Punk_at_San_Diego_Comic_Con_2026.jpg/960px-CM_Punk_at_San_Diego_Comic_Con_2026.jpg",
  "Roxanne Perez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Roxanne_Perez_RR25.jpg/960px-Roxanne_Perez_RR25.jpg",
  "Asuka": "https://upload.wikimedia.org/wikipedia/commons/8/85/Asuka%2C_WrestleMania_XL.jpg",
  "Tama Tonga": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2023.11.04-tama_%28cropped%29.jpg/960px-2023.11.04-tama_%28cropped%29.jpg",
  "Lyra Valkyria": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Lyra_Valkyria_RR25_%28cropped%29.jpg/960px-Lyra_Valkyria_RR25_%28cropped%29.jpg",
  "Raquel Rodriguez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Raquel_Rodriguez_RR25_%28cropped%29.jpg/960px-Raquel_Rodriguez_RR25_%28cropped%29.jpg",
  "Bayley": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Bayley%2C_WrestleMania_XL_in_2024_2.jpg/960px-Bayley%2C_WrestleMania_XL_in_2024_2.jpg",
  "Chelsea Green": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Chelsea_Green_Las_Vegas_2025_%28cropped%29.jpg/960px-Chelsea_Green_Las_Vegas_2025_%28cropped%29.jpg",
  "Rusev": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/WMC_AEWMIRO-CHAMP.jpg/960px-WMC_AEWMIRO-CHAMP.jpg",
  "Jaida Parker": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Jaida_Parker_RR25_%28cropped%29.jpg",
  "Solo Sikoa": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Solo_Sikoa_2024_%28cropped%29.jpg/960px-Solo_Sikoa_2024_%28cropped%29.jpg",
  "Damian Priest": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Damien_Priest_Las_Vegas_Fall_20925.jpg/960px-Damien_Priest_Las_Vegas_Fall_20925.jpg",
  "Iyo Sky": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Iyo_Sky_RR25.jpg/960px-Iyo_Sky_RR25.jpg",
  "Becky Lynch": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Becky_Lynch_at_Vulture_Festival_2024_03_%28cropped%29.jpg",
  "Baron Corbin": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Baron_Corbin_April_2018.jpg/960px-Baron_Corbin_April_2018.jpg",
  "Akira Tozawa": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Akira_Tozawa_2018.jpg/960px-Akira_Tozawa_2018.jpg",
  "AJ Lee": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/AJ_Lee_at_San_Diego_Comic_Con_2026-2.jpg/960px-AJ_Lee_at_San_Diego_Comic_Con_2026-2.jpg",
  "Shinsuke Nakamura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Shinsuke_Nakamura_2024_%28cropped%29.jpg/960px-Shinsuke_Nakamura_2024_%28cropped%29.jpg",
  "Ivy Nile": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Ivy_Nile_RR25_%28cropped%29.jpg/960px-Ivy_Nile_RR25_%28cropped%29.jpg",
  "Sol Ruca": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Sol_Ruca_as_women%27s_IC_Champion_%28cropped%29.jpg",
  "Talla Tonga": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Hikuleo.png",
  "Liv Morgan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Liv_Morgan_RR25_%281%29.jpg/960px-Liv_Morgan_RR25_%281%29.jpg",
  "Tatum Paxley": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Captura_de_ecr%C3%A3_2026-09-07_214711.png",
  "Sami Zayn": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Sami_Zayn%2C_April_2024.jpg/960px-Sami_Zayn%2C_April_2024.jpg",
  "Bianca Belair": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Bianca_Belair_RR25.jpg/960px-Bianca_Belair_RR25.jpg",
  "Naomi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Naomi_RR25_%28cropped%29.jpg/960px-Naomi_RR25_%28cropped%29.jpg",
  "Lola Vice": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Lola_Vice_2026.jpg",
  "Seth Rollins": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Seth_Rollins_RR25_%28cropped%29.jpg/960px-Seth_Rollins_RR25_%28cropped%29.jpg",
  "Kiana James": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Kiana_james.jpg/960px-Kiana_james.jpg",
  "Powerhouse Hobbs": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Will_%22Powerhouse%22_Hobbs%2C_2022_%28cropped%29.jpg/960px-Will_%22Powerhouse%22_Hobbs%2C_2022_%28cropped%29.jpg",
  "Mariah May": "https://upload.wikimedia.org/wikipedia/commons/2/28/Mariah_May_in_April_2024_%28cropped%29.jpg",
  "Mike Santana": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Mike_Santana_2026.png/960px-Mike_Santana_2026.png",
  "Elton Prince": "https://www.wwe.com/f/styles/og_image/public/all/2021/02/NXTUK_London_10132020AT_0284--0e607b1baceae0b1f05c2e06e70d6c8a.jpg",
  "Kit Wilson": "https://www.wwe.com/f/styles/og_image/public/all/2021/02/NXTUK_London_10122020AT_1343--f53b60542304aae820a3868b37d67b77.jpg",
  "Danhausen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Danhausen_at_San_Diego_Comic_Con_2026-2.jpg/960px-Danhausen_at_San_Diego_Comic_Con_2026-2.jpg",
  "Ricky Starks": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/WMC_AEWSTARKS-CHAMP.jpg/960px-WMC_AEWSTARKS-CHAMP.jpg"
};

const SHOW_IMAGES = {
  "raw": "src/img/events/raw.svg",
  "smackdown": "src/img/events/smackdown.svg"
};

const CHAMPIONS = [
  {
    "title": "Undisputed WWE Championship",
    "brand": "smackdown",
    "holders": [
      "Sami Zayn"
    ],
    "wonDate": "2026-09-11",
    "wonDatePt": "11 de setembro de 2026",
    "wonEvent": "Friday Night SmackDown",
    "howWon": "Sami Zayn conquistou o cinturão principal da WWE em uma batalha emocionante no SmackDown.",
    "titleHistory": "O título mais prestigiado da WWE, unificando a linhagem clássica do WWE Championship (desde 1963) com o Universal Championship."
  },
  {
    "title": "World Heavyweight Championship",
    "brand": "raw",
    "holders": [
      "Roman Reigns"
    ],
    "wonDate": "2026-04-19",
    "wonDatePt": "19 de abril de 2026",
    "wonEvent": "WrestleMania 42",
    "howWon": "Roman Reigns venceu no maior palco de todos, a WrestleMania 42, consolidando seu reinado no Raw.",
    "titleHistory": "Cinturão mundial principal do Raw desde 2023, atualmente alvo da facção The 946."
  },
  {
    "title": "WWE Women's Championship",
    "brand": "smackdown",
    "holders": [
      "Tiffany Stratton"
    ],
    "wonDate": "2026-11-07",
    "wonDatePt": "7 de novembro de 2026",
    "wonEvent": "Crown Jewel",
    "howWon": "Tiffany Stratton usou sua maleta do Money in the Bank logo após Chelsea Green vencer Liv Morgan.",
    "titleHistory": "Cinturão feminino máximo do SmackDown, com revanche marcada contra Chelsea Green no Wrestlepalooza."
  },
  {
    "title": "Women's World Championship",
    "brand": "raw",
    "holders": [
      "Liv Morgan"
    ],
    "wonDate": "2026-10-10",
    "wonDatePt": "10 de outubro de 2026",
    "wonEvent": "Money in the Bank",
    "howWon": "Liv Morgan recuperou o título máximo feminino do Raw no Money in the Bank e defendeu contra Becky Lynch no Survivor Series.",
    "titleHistory": "Principal cinturão feminino do Monday Night Raw."
  },
  {
    "title": "WWE Intercontinental Championship",
    "brand": "raw",
    "holders": [
      "Ethan Page"
    ],
    "wonDate": "2026-11-02",
    "wonDatePt": "2 de novembro de 2026",
    "wonEvent": "Monday Night Raw",
    "howWon": "Ethan Page conquistou o título no Raw de 2 de novembro de 2026.",
    "titleHistory": "Título clássico desde 1979; será defendido contra Chad Gable no Wrestlepalooza."
  },
  {
    "title": "WWE United States Championship",
    "brand": "smackdown",
    "holders": [
      "Trick Williams"
    ],
    "wonDate": "2026-09-06",
    "wonDatePt": "6 de setembro de 2026",
    "wonEvent": "Sunday Night's Main Event",
    "howWon": "Trick Williams capturou o título dos Estados Unidos no Sunday Night's Main Event.",
    "titleHistory": "Com raízes históricas desde 1975, é o título secundário masculino do SmackDown."
  },
  {
    "title": "WWE Women's Intercontinental Championship",
    "brand": "raw",
    "holders": [
      "Iyo Sky"
    ],
    "wonDate": "2026-11-16",
    "wonDatePt": "16 de novembro de 2026",
    "wonEvent": "Monday Night Raw",
    "howWon": "Iyo Sky venceu no Raw de 16 de novembro de 2026.",
    "titleHistory": "Cinturão secundário feminino exclusivo do Monday Night Raw."
  },
  {
    "title": "WWE Women's United States Championship",
    "brand": "smackdown",
    "holders": [
      "Jacy Jayne"
    ],
    "wonDate": "2026-08-14",
    "wonDatePt": "14 de agosto de 2026",
    "wonEvent": "Friday Night SmackDown",
    "howWon": "Jacy Jayne derrotou Tiffany Stratton em Boston no SmackDown de 14 de agosto.",
    "titleHistory": "Título secundário feminino exclusivo do SmackDown."
  },
  {
    "title": "World Tag Team Championship",
    "brand": "raw",
    "holders": [
      "Penta",
      "Je'Von Evans"
    ],
    "wonDate": "2026-11-07",
    "wonDatePt": "7 de novembro de 2026",
    "wonEvent": "Crown Jewel",
    "howWon": "Penta e Je'Von Evans derrotaram The Vision (Bron Breakker & Austin Theory) no Crown Jewel.",
    "titleHistory": "Principal título de duplas do Monday Night Raw."
  },
  {
    "title": "WWE Tag Team Championship",
    "brand": "smackdown",
    "holders": [
      "Tama Tonga",
      "Talla Tonga"
    ],
    "teamName": "The MFTs",
    "wonDate": "2026-08-14",
    "wonDatePt": "14 de agosto de 2026",
    "wonEvent": "Friday Night SmackDown",
    "howWon": "Os MFTs dominaram a divisão de duplas do SmackDown em agosto de 2026.",
    "titleHistory": "Cinturões de duplas do SmackDown."
  },
  {
    "title": "WWE Women's Tag Team Championship",
    "brand": "cross",
    "holders": [
      "Alexa Bliss",
      "Tatum Paxley"
    ],
    "wonDate": "2026-11-23",
    "wonDatePt": "23 de novembro de 2026",
    "wonEvent": "SmackDown (exibido em 27/11/2026)",
    "howWon": "Alexa Bliss e Tatum Paxley conquistaram os títulos em novembro de 2026.",
    "titleHistory": "Cinturão interbrand defendido entre Raw, SmackDown e NXT desde 2019."
  }
];

const ROSTER = [
  {
    "name": "Roman Reigns",
    "brand": "raw",
    "division": "Masculino",
    "title": "World Heavyweight Champion",
    "story": "Líder da Bloodline e Campeão Mundial Peso-Pesado desde a WrestleMania 42.",
    "wiki": {
      "historia": [
        {
          "era": "Início no wrestling e chegada à WWE",
          "periodo": "2007–2012",
          "paragrafos": [
            "Roman Reigns, nome de ringue de Leati Joseph Anoaʻi, vem de uma família samoano-americana ligada ao wrestling. Antes de se dedicar integralmente à luta profissional, jogou futebol americano; estreou no wrestling na Florida Championship Wrestling, então território de desenvolvimento da WWE.",
            "Após a transição da FCW para a NXT, estreou no elenco principal em 2012 como integrante do The Shield, ao lado de Seth Rollins e Dean Ambrose. A data exata da estreia individual e detalhes contratuais devem ser conferidos em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "The Shield e ascensão individual",
          "periodo": "2012–2020",
          "paragrafos": [
            "Com o The Shield, ganhou destaque em rivalidades contra nomes importantes do elenco e conquistou títulos de duplas com Rollins. Depois da separação do grupo, passou a disputar os principais cinturões, venceu o Royal Rumble de 2015 e conquistou títulos mundiais.",
            "A trajetória individual incluiu rivalidades com Brock Lesnar, Triple H e outros nomes da divisão principal. A cronologia e a contagem precisa de cada reinado precisam ser confrontadas com as linhagens oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "The Tribal Chief e fase recente",
          "periodo": "2020–2026",
          "paragrafos": [
            "Em 2020, retornou à programação como chefe da Bloodline e adotou uma apresentação mais autoritária. O arco reuniu familiares e aliados, com disputas prolongadas contra Jey Uso, Sami Zayn, Cody Rhodes e outros integrantes do elenco.",
            "O roster deste projeto o lista no Raw e atribui a ele o Campeonato Mundial Peso-Pesado desde a WrestleMania 42. Esse dado de 2026 é informação fornecida pelo próprio cadastro local e requer conferência com a WWE antes de publicação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Brock Lesnar",
          "periodo": "2015–2022",
          "resumo": "Disputa recorrente por campeonatos mundiais que atravessou diferentes eventos principais. Seleção de combates e resultados requer conferência nas fontes oficiais.",
          "lutasMarcantes": [
            "WrestleMania — confrontos pelo título mundial [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Cody Rhodes",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Rivalidade pelo campeonato mundial que culminou em lutas principais de WrestleMania; validar datas, resultados e a continuidade exata.",
          "lutasMarcantes": [
            "WrestleMania 39 e WrestleMania 40 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Jey Uso e a Bloodline",
          "periodo": "2020–2023 [A CONFERIR]",
          "resumo": "Conflito familiar e de liderança dentro da Bloodline, com Jey Uso alternando entre aliado e adversário de Roman.",
          "lutasMarcantes": [
            "Hell in a Cell — I Quit Match [A CONFERIR]",
            "SummerSlam — disputa pelo título [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Shield",
          "membros": [
            "Seth Rollins",
            "Dean Ambrose"
          ],
          "periodo": "2012–2014; reuniões posteriores [A CONFERIR]",
          "status": "Encerrada como grupo regular",
          "revisaoPendente": true
        },
        {
          "nome": "The Bloodline",
          "membros": [
            "Jey Uso",
            "Jimmy Uso",
            "Solo Sikoa",
            "Paul Heyman; composição variável"
          ],
          "periodo": "2020–2024 [A CONFERIR]",
          "status": "Aliança histórica; estado atual requer confirmação",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Campeonatos mundiais da WWE (Universal e WWE Championship)",
          "reinados": null,
          "detalhes": "Conquistou os principais títulos mundiais da empresa. Não foi incluída contagem consolidada porque os registros e a nomenclatura dos cinturões devem ser conferidos nas linhagens oficiais.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistou títulos de duplas com Seth Rollins durante a fase do The Shield; nome oficial e número de reinados a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Royal Rumble",
          "reinados": 1,
          "detalhes": "Vencedor da edição de 2015; confirmar a ficha oficial do evento.",
          "revisaoPendente": true
        },
        {
          "titulo": "Campeonato Mundial Peso-Pesado (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster do projeto informa reinado iniciado na WrestleMania 42. Alegação de 2026 originada no cadastro local, não confirmada em fonte externa.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2007 [A CONFERIR]",
          "evento": "Início da carreira no sistema de desenvolvimento da WWE; validar a data de estreia profissional.",
          "revisaoPendente": true
        },
        {
          "ano": "2012",
          "evento": "Estreia no elenco principal como integrante do The Shield.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Vence o Royal Rumble; resultado a confirmar na página oficial do evento.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Retorna com a personagem Tribal Chief e inicia o arco da Bloodline.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster local o lista no Raw como Campeão Mundial Peso-Pesado; confirmar o dado antes de publicação.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Leati Joseph Anoaʻi [A CONFERIR]",
        "nomeDeRingue": "Roman Reigns",
        "dataNascimento": "25 de maio de 1985 [A CONFERIR]",
        "cidadeNatal": "Pensacola, Flórida, Estados Unidos [A CONFERIR]",
        "altura": "1,91 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2007 [A CONFERIR]",
        "estreiaWWE": "2010 na FCW; elenco principal em 2012 [A CONFERIR]",
        "finishers": [
          "Spear",
          "Guillotine Choke [A CONFERIR]"
        ],
        "musicaTema": "Head of the Table [A CONFERIR]",
        "brandAtual": "Raw — informação do roster local de 2026",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 40 [A CONFERIR]",
          "data": "2024",
          "adversario": "Cody Rhodes",
          "resultado": "Resultado e estipulação a confirmar na fonte oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Roman foi vinculado automaticamente a esta ficha.",
          "resultado": "Consultar matchHistory e weeklyMatches antes de adicionar resultados; ausência nesta lista não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Ethan Page",
    "brand": "raw",
    "division": "Masculino",
    "title": "Intercontinental Champion",
    "story": "Atual Campeão Intercontinental no Raw, em rivalidade com Chad Gable.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e Impact Wrestling",
          "periodo": "2006–2021 [A CONFERIR]",
          "paragrafos": [
            "Ethan Page é nome de ringue de Julian Micevski. Construiu carreira no circuito independente norte-americano e competiu em diferentes promoções, incluindo Impact Wrestling, onde formou a dupla The North com Josh Alexander.",
            "A dupla conquistou o campeonato de duplas da Impact. Datas exatas, quantidade de defesas e outros títulos desta fase precisam ser checados em registros das promoções."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE NXT e roster do Raw",
          "periodo": "2024–2026",
          "paragrafos": [
            "Page estreou no NXT em 2024 e conquistou o NXT Championship ao derrotar Trick Williams no evento NXT Heatwave daquele ano; confirmar data e duração do reinado na linhagem oficial.",
            "O roster deste projeto o lista no Raw como Campeão Intercontinental e em rivalidade com Chad Gable. Essas informações atuais são provenientes do cadastro local e não foram verificadas em fonte externa."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Trick Williams",
          "periodo": "2024",
          "resumo": "Disputa pelo NXT Championship que levou à conquista do cinturão por Page no NXT Heatwave; confirmar todos os resultados e datas.",
          "lutasMarcantes": [
            "NXT Heatwave 2024 — NXT Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Chad Gable",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster do projeto descreve uma rivalidade no Raw. Não há detalhes suficientes para afirmar segmentos, resultados ou lutas específicas.",
          "lutasMarcantes": [
            "Combate não localizado nos dados estruturados consultados [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Josh Alexander",
          "periodo": "2019–2021 [A CONFERIR]",
          "resumo": "Parceiro de dupla de Page no The North; não caracterizar como rivalidade sem validar o contexto das lutas entre ambos.",
          "lutasMarcantes": [
            "The North — combates de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The North",
          "membros": [
            "Josh Alexander"
          ],
          "periodo": "2019–2021 [A CONFERIR]",
          "status": "Dupla histórica; situação atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Championship",
          "reinados": 1,
          "detalhes": "Conquistado contra Trick Williams no NXT Heatwave de 2024; datas e duração do reinado a conferir.",
          "revisaoPendente": true
        },
        {
          "titulo": "Impact World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquista em dupla com Josh Alexander no The North; total e períodos dos reinados devem ser validados na linhagem da Impact.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "O roster local o identifica como campeão no Raw em 2026; reinado e resultado não foram verificados externamente.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2006 [A CONFERIR]",
          "evento": "Período aproximado de início da carreira profissional; confirmar data da estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2019 [A CONFERIR]",
          "evento": "Forma The North com Josh Alexander e compete na Impact Wrestling.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Chega ao NXT e conquista o NXT Championship; confirmar cronologia oficial.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Cadastro local o relaciona ao Raw e ao Intercontinental Championship; confirmar status.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Julian Micevski [A CONFERIR]",
        "nomeDeRingue": "Ethan Page",
        "dataNascimento": "20 de setembro de 1989 [A CONFERIR]",
        "cidadeNatal": "Stoney Creek, Ontário, Canadá [A CONFERIR]",
        "altura": "1,83 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2006 [A CONFERIR]",
        "estreiaWWE": "2024 — NXT [A CONFERIR]",
        "finishers": [
          "Ego's Edge [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT Heatwave",
          "data": "2024 [A CONFERIR]",
          "adversario": "Trick Williams",
          "resultado": "Combate pelo NXT Championship; resultado exato e data a conferir na WWE.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta individual de Ethan Page foi vinculada automaticamente.",
          "resultado": "Verificar o histórico estruturado do projeto antes de adicionar combates recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Penta",
    "brand": "raw",
    "division": "Masculino",
    "title": "World Tag Team Champion",
    "story": "Campeão Mundial de Duplas ao lado de Je'Von Evans.",
    "wiki": {
      "historia": [
        {
          "era": "Lucha libre e circuito mexicano",
          "periodo": "2004–2010 [A CONFERIR]",
          "paragrafos": [
            "Penta, também conhecido por Pentagón Jr., desenvolveu sua carreira na lucha libre mexicana antes de ganhar projeção internacional. A data de estreia, o nome civil e os primeiros campeonatos variam entre bases biográficas e precisam de checagem.",
            "A máscara e a apresentação de personagem tornaram-se parte central de sua identidade no ringue. Este resumo evita atribuir uma escola, treinador ou reinado específico sem confirmação."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Destaque internacional e WWE",
          "periodo": "2010–2026 [A CONFERIR]",
          "paragrafos": [
            "Penta trabalhou em diferentes promoções fora do México, incluindo circuitos norte-americanos e japoneses. Títulos e períodos por promoção devem ser separados e conferidos nas respectivas linhagens.",
            "O roster local o lista no Raw como World Tag Team Champion ao lado de Je'Von Evans; o registro atribui a conquista ao Crown Jewel de 7 de novembro de 2026."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The 946",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "Penta aparece como integrante da equipe derrotada por The 946 no evento principal do Raw de 7 de dezembro. O resultado e o resumo vêm de matchHistory local.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: The 946 venceu a equipe de Penta e Je'Von Evans"
          ],
          "revisaoPendente": false
        },
        {
          "oponente": "Rivalidades históricas a verificar",
          "periodo": "[A CONFERIR]",
          "resumo": "O projeto não mantém um arquivo completo de rivalidades da carreira de Penta; não se presume que a ausência de dados signifique ausência de feuds.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Penta & Je'Von Evans",
          "membros": [
            "Je'Von Evans"
          ],
          "periodo": "2026 — desde o Crown Jewel, conforme roster local",
          "status": "Campeões mundiais de duplas no cadastro do projeto",
          "revisaoPendente": false
        }
      ],
      "titulos": [
        {
          "titulo": "World Tag Team Championship",
          "reinados": null,
          "detalhes": "O cadastro local informa que Penta e Je'Von Evans conquistaram os cinturões no Crown Jewel de 07/11/2026; total de reinados e duração [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos em outras promoções",
          "reinados": null,
          "detalhes": "A carreira internacional de Penta inclui conquistas fora da WWE; nomes, promoções e contagem devem ser conferidos em fontes primárias.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2004 [A CONFERIR]",
          "evento": "Início de carreira indicado em biografias; confirmar data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2025 [A CONFERIR]",
          "evento": "Estreia no Raw/WWE indicada no cadastro de ficha; confirmar data do primeiro combate.",
          "revisaoPendente": true
        },
        {
          "ano": "07/11/2026",
          "evento": "Conquista do World Tag Team Championship com Je'Von Evans no Crown Jewel, conforme data do cadastro de campeões.",
          "revisaoPendente": false
        },
        {
          "ano": "07/12/2026",
          "evento": "Derrota no evento principal de duplas de dez homens do Raw, conforme matchHistory local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Pentagón Jr. [A CONFERIR]",
        "nomeDeRingue": "Penta (também Pentagón Jr.)",
        "dataNascimento": "26/02/1985 [A CONFERIR]",
        "cidadeNatal": "Ecatepec, México [A CONFERIR]",
        "altura": "1,80 m [A CONFERIR]",
        "peso": "96 kg [A CONFERIR]",
        "estreiaWrestling": "2004 [A CONFERIR]",
        "estreiaWWE": "2025 — Raw [A CONFERIR]",
        "finishers": [
          "Fear Factor",
          "Penta Driver [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Crown Jewel",
          "data": "07/11/2026",
          "adversario": "Adversários da disputa pelos World Tag Team Championship [A CONFERIR]",
          "resultado": "Penta e Je'Von Evans conquistaram os títulos, conforme cadastro de campeões e duplas.",
          "revisaoPendente": true
        },
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "The 946",
          "resultado": "The 946 venceu o evento principal de dez homens; Penta consta entre os derrotados, conforme matchHistory local.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Je'Von Evans",
    "brand": "raw",
    "division": "Masculino",
    "title": "World Tag Team Champion",
    "story": "Jovem prodígio aéreo campeão de duplas ao lado de Penta.",
    "wiki": {
      "historia": [
        {
          "era": "Início da carreira e NXT",
          "periodo": "2020–2025 [A CONFERIR]",
          "paragrafos": [
            "Je'Von Evans ganhou atenção como jovem lutador de alto voo e ingressou na estrutura de desenvolvimento da WWE. Idade, nome civil, data da estreia profissional e resultados anteriores ao NXT devem ser confirmados.",
            "No NXT, sua apresentação destacou velocidade e movimentos aéreos. O projeto não traz uma cronologia de combates ou conquistas dessa fase, então os marcos individuais permanecem para pesquisa."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Raw e títulos de duplas",
          "periodo": "2025–2026 [A CONFERIR]",
          "paragrafos": [
            "O roster do projeto descreve Evans como integrante do Raw e campeão de duplas ao lado de Penta. A estreia no elenco principal e a trajetória que levou à parceria precisam de fonte oficial.",
            "O cadastro de campeões atribui à dupla a conquista do World Tag Team Championship no Crown Jewel de 7 de novembro de 2026. O registro de 7 de dezembro também relaciona Evans à derrota contra The 946."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The 946",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "Je'Von Evans aparece entre os integrantes da equipe derrotada por The 946 no evento principal do Raw de 7 de dezembro.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: The 946 venceu a equipe de Penta e Je'Von Evans"
          ],
          "revisaoPendente": false
        },
        {
          "oponente": "Rivalidades anteriores a verificar",
          "periodo": "[A CONFERIR]",
          "resumo": "O arquivo do projeto não contém rivalidades anteriores de Evans; não inferir a ausência de rivalidades na carreira.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Penta & Je'Von Evans",
          "membros": [
            "Penta"
          ],
          "periodo": "2026 — desde o Crown Jewel, conforme roster local",
          "status": "Campeões mundiais de duplas no cadastro do projeto",
          "revisaoPendente": false
        }
      ],
      "titulos": [
        {
          "titulo": "World Tag Team Championship",
          "reinados": null,
          "detalhes": "O cadastro local aponta Je'Von Evans e Penta como campeões desde o Crown Jewel de 07/11/2026; número de reinados e duração [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos NXT e independentes",
          "reinados": null,
          "detalhes": "Não foram acrescentadas conquistas anteriores sem confirmação em fontes oficiais.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2020 [A CONFERIR]",
          "evento": "Início de carreira indicado em bases biográficas; confirmar estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2022 [A CONFERIR]",
          "evento": "Entrada na WWE/NXT indicada em bases biográficas; confirmar data e combate.",
          "revisaoPendente": true
        },
        {
          "ano": "07/11/2026",
          "evento": "Conquista do World Tag Team Championship com Penta no Crown Jewel, conforme cadastro de campeões.",
          "revisaoPendente": false
        },
        {
          "ano": "07/12/2026",
          "evento": "Derrota no evento principal de duplas de dez homens do Raw, conforme matchHistory local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "[A CONFERIR]",
        "nomeDeRingue": "Je'Von Evans",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "[A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "[A CONFERIR]",
        "estreiaWWE": "2022 — NXT [A CONFERIR]",
        "finishers": [
          "OG Cutter [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Crown Jewel",
          "data": "07/11/2026",
          "adversario": "Adversários da disputa pelos World Tag Team Championship [A CONFERIR]",
          "resultado": "Je'Von Evans e Penta conquistaram os títulos, conforme cadastro de campeões e duplas.",
          "revisaoPendente": true
        },
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "The 946",
          "resultado": "The 946 venceu o evento principal de dez homens; Evans consta entre os derrotados, conforme matchHistory local.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Seth Rollins",
    "brand": "raw",
    "division": "Masculino",
    "story": "Em guerra aberta contra a facção The 946.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e Ring of Honor",
          "periodo": "2005–2010 [A CONFERIR]",
          "paragrafos": [
            "Seth Rollins, nome de ringue de Colby Lopez, começou a carreira no circuito independente dos Estados Unidos e ganhou projeção na Ring of Honor sob o nome Tyler Black.",
            "Na ROH, conquistou o campeonato mundial da promoção. Datas e duração dos reinados, além da trajetória inicial completa, exigem confirmação em fontes biográficas confiáveis."
          ],
          "revisaoPendente": true
        },
        {
          "era": "The Shield e conquistas individuais",
          "periodo": "2012–2019",
          "paragrafos": [
            "Chegou à WWE como integrante do The Shield, ao lado de Roman Reigns e Dean Ambrose. Após a separação do grupo, tornou-se campeão individual, venceu o Money in the Bank de 2014 e fez o cash-in na WrestleMania 31, em um dos momentos mais conhecidos de sua carreira.",
            "Rollins também conquistou títulos de duplas com diferentes parceiros e participou de reuniões do Shield. A contagem total de cada cinturão deve ser confirmada nas páginas oficiais de títulos."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Visionário e fase recente",
          "periodo": "2020–2026",
          "paragrafos": [
            "Na década de 2020, alternou rivalidades pelo topo do card com mudanças de personagem e reinados de campeonato. Entre os adversários de destaque estão Cody Rhodes, Roman Reigns e membros do The Bloodline.",
            "O roster fornecido pelo projeto o coloca no Raw e menciona conflito com a facção The 946 em 2026. A informação e a composição dessa facção não foram confirmadas externamente."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Roman Reigns",
          "periodo": "2012–2014; rivalidades posteriores [A CONFERIR]",
          "resumo": "Ex-companheiros do The Shield que tiveram conflitos após a ruptura do grupo; confirmar períodos e combates individuais marcantes.",
          "lutasMarcantes": [
            "WWE Championship — disputa em 2016 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Cody Rhodes",
          "periodo": "2022–2023 [A CONFERIR]",
          "resumo": "Rivalidade que envolveu o retorno de Rhodes e lutas de alto perfil; conferir datas, estipulações e resultados.",
          "lutasMarcantes": [
            "Hell in a Cell 2022 [A CONFERIR]",
            "WrestleMania 39 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The 946",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster descreve uma guerra aberta contra a facção. Não há no cadastro informação suficiente para confirmar membros ou resultados.",
          "lutasMarcantes": [
            "Combates específicos [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Shield",
          "membros": [
            "Roman Reigns",
            "Dean Ambrose"
          ],
          "periodo": "2012–2014; reuniões posteriores [A CONFERIR]",
          "status": "Encerrada como grupo regular",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Championship / World Heavyweight Championship",
          "reinados": null,
          "detalhes": "Vários reinados mundiais ao longo da carreira; contagem e distinção entre cinturões precisam ser conferidas na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Conquistou o cinturão Intercontinental; número de reinados e duração a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistou títulos de duplas com mais de um parceiro, incluindo Roman Reigns no The Shield; linhagens e quantidades a conferir.",
          "revisaoPendente": true
        },
        {
          "titulo": "Money in the Bank",
          "reinados": 1,
          "detalhes": "Venceu a luta masculina de escadas em 2014 e realizou o cash-in na WrestleMania 31; confirmar a ficha oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "ROH World Championship",
          "reinados": null,
          "detalhes": "Conquistado durante a fase como Tyler Black; quantidade de reinados a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2005 [A CONFERIR]",
          "evento": "Início aproximado da carreira no circuito independente.",
          "revisaoPendente": true
        },
        {
          "ano": "2007–2010 [A CONFERIR]",
          "evento": "Compete na Ring of Honor como Tyler Black e conquista o ROH World Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2012",
          "evento": "Estreia no elenco principal da WWE como membro do The Shield.",
          "revisaoPendente": true
        },
        {
          "ano": "2014–2015",
          "evento": "Vence o Money in the Bank e faz cash-in na WrestleMania 31; confirmar datas e resultados oficiais.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster local o relaciona ao Raw e a um conflito com The 946; confirmar informações.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Colby Daniel Lopez [A CONFERIR]",
        "nomeDeRingue": "Seth Rollins",
        "dataNascimento": "28 de maio de 1986 [A CONFERIR]",
        "cidadeNatal": "Buffalo, Iowa, Estados Unidos [A CONFERIR]",
        "altura": "1,85 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2005 [A CONFERIR]",
        "estreiaWWE": "2010 — FCW; elenco principal em 2012 [A CONFERIR]",
        "finishers": [
          "Curb Stomp",
          "Pedigree [A CONFERIR]"
        ],
        "musicaTema": "The Second Coming [A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 31",
          "data": "2015",
          "adversario": "Brock Lesnar e Roman Reigns",
          "resultado": "Cash-in do Money in the Bank durante a luta pelo título; confirmar o registro oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Rollins vinculada automaticamente a esta ficha.",
          "resultado": "Consultar matchHistory e weeklyMatches antes de adicionar resultados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Jey Uso",
    "brand": "raw",
    "division": "Masculino",
    "story": "Integrante da Bloodline.",
    "wiki": {
      "historia": [
        {
          "era": "The Usos e a divisão de duplas",
          "periodo": "2009–2020 [A CONFERIR]",
          "paragrafos": [
            "Jey Uso iniciou a trajetória na WWE em parceria com seu irmão Jimmy, formando The Usos. A dupla conquistou diversos campeonatos de duplas e tornou-se presença constante nas divisões de Raw e SmackDown.",
            "A contagem de reinados, as datas e a cronologia de cada mudança de brand precisam ser confirmadas pela WWE; este resumo não atribui números históricos sem a linhagem oficial."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Bloodline e carreira individual",
          "periodo": "2020–2026 [A CONFERIR]",
          "paragrafos": [
            "Jey integrou a Bloodline ao lado de Roman Reigns, Jimmy Uso, Solo Sikoa e Jacob Fatu em diferentes fases. A ruptura e as mudanças de alinhamento do grupo foram marcos importantes de sua trajetória.",
            "No cadastro de dezembro de 2026, está no Raw, novamente associado à Bloodline e a The Usos; a descrição do grupo registra vitória no WarGames contra The 946."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The 946",
          "periodo": "2026 (cadastro local)",
          "resumo": "A rivalidade registrada no projeto descreve The 946 enfrentando Seth Rollins, Roman Reigns e Jey Uso. O texto informa ataques e disputa por um cinturão, além do desfecho no WarGames.",
          "lutasMarcantes": [
            "WarGames 2026 — The Bloodline venceu The 946, segundo a descrição local; card e participantes [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Bloodline",
          "membros": [
            "Roman Reigns",
            "Jimmy Uso",
            "Solo Sikoa",
            "Jacob Fatu"
          ],
          "periodo": "Formação e fases exatas [A CONFERIR]–2026",
          "status": "Ativa no roster local",
          "revisaoPendente": true
        },
        {
          "nome": "The Usos",
          "membros": [
            "Jimmy Uso"
          ],
          "periodo": "2009–presente; períodos de pausa [A CONFERIR]",
          "status": "Dupla histórica reunida no cadastro do projeto",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistas com Jimmy Uso; quantidade, marcas e cronologia [A CONFERIR] na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "Campeonatos individuais",
          "reinados": null,
          "detalhes": "Verificar títulos individuais e marcos de torneios em fontes oficiais; não há título atual indicado no roster local.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2009 [A CONFERIR]",
          "evento": "Início da dupla The Usos na WWE; confirmar estreia e data.",
          "revisaoPendente": true
        },
        {
          "ano": "2020 [A CONFERIR]",
          "evento": "Participação na história da Bloodline; confirmar cronologia e marcos.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster e a lista de grupos associam Jey à Bloodline; a facção é descrita como vencedora do WarGames.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Joshua Samuel Fatu [A CONFERIR]",
        "nomeDeRingue": "Jey Uso",
        "dataNascimento": "22/08/1985 [A CONFERIR]",
        "cidadeNatal": "San Francisco, Califórnia, EUA [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "108 kg [A CONFERIR]",
        "estreiaWrestling": "2009 [A CONFERIR]",
        "estreiaWWE": "2010 — FCW/SmackDown [A CONFERIR]",
        "finishers": [
          "Uso Splash",
          "Superkick [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WarGames",
          "data": "2026 [A CONFERIR]",
          "adversario": "The 946",
          "resultado": "The Bloodline venceu, segundo a descrição do grupo no cadastro local; participantes e resultado individual [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados recentes",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate individual de Jey aparece nos registros de resultados consultados para este lote.",
          "resultado": "Sem registro localizado no conjunto do projeto; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Jimmy Uso",
    "brand": "raw",
    "division": "Masculino",
    "story": "Veterano da Bloodline.",
    "wiki": {
      "historia": [
        {
          "era": "The Usos e campeonatos de duplas",
          "periodo": "2009–2020 [A CONFERIR]",
          "paragrafos": [
            "Jimmy Uso estreou na WWE como integrante de The Usos ao lado do irmão gêmeo Jey. A dupla alternou entre personagens de torcida e de vilões e acumulou vários reinados de duplas.",
            "Datas de estreia, quantidade de cinturões e duração de cada reinado precisam ser confrontadas com as páginas de histórico da WWE."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Bloodline e reencontro da dupla",
          "periodo": "2020–2026 [A CONFERIR]",
          "paragrafos": [
            "Jimmy participou de diferentes fases da Bloodline, grupo que envolveu Roman Reigns, Jey Uso, Solo Sikoa e Jacob Fatu. As alianças e rupturas variaram ao longo das histórias.",
            "O roster local o lista no Raw como membro da Bloodline e registra a reunião de The Usos. O grupo é descrito como vencedor do WarGames 2026 contra The 946."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The 946",
          "periodo": "2026 [A CONFERIR]",
          "resumo": "O roster enquadra a Bloodline na disputa com The 946 e informa que os grupos se enfrentaram no WarGames; não há combate individual de Jimmy detalhado.",
          "lutasMarcantes": [
            "WarGames 2026 — participantes e resultado oficial [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Bloodline",
          "membros": [
            "Roman Reigns",
            "Jey Uso",
            "Solo Sikoa",
            "Jacob Fatu"
          ],
          "periodo": "Formação e fases exatas [A CONFERIR]–2026",
          "status": "Ativa no roster local",
          "revisaoPendente": true
        },
        {
          "nome": "The Usos",
          "membros": [
            "Jey Uso"
          ],
          "periodo": "2009–presente; períodos de pausa [A CONFERIR]",
          "status": "Dupla histórica reunida no cadastro do projeto",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistas como integrante de The Usos; quantidade, nomenclaturas e datas [A CONFERIR] na linhagem oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2009 [A CONFERIR]",
          "evento": "Início da dupla The Usos na WWE; confirmar estreia e data.",
          "revisaoPendente": true
        },
        {
          "ano": "2020 [A CONFERIR]",
          "evento": "Integra a Bloodline em uma de suas fases; confirmar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Listado no Raw como integrante da Bloodline e de The Usos reunidos, conforme dados do projeto.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Jonathan Solofa Fatu [A CONFERIR]",
        "nomeDeRingue": "Jimmy Uso",
        "dataNascimento": "22/08/1985 [A CONFERIR]",
        "cidadeNatal": "San Francisco, Califórnia, EUA [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "114 kg [A CONFERIR]",
        "estreiaWrestling": "2009 [A CONFERIR]",
        "estreiaWWE": "2010 — FCW/SmackDown [A CONFERIR]",
        "finishers": [
          "Uso Splash",
          "Superkick [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WarGames",
          "data": "2026 [A CONFERIR]",
          "adversario": "The 946",
          "resultado": "A Bloodline venceu, segundo a descrição do grupo no cadastro local; confirmar presença de Jimmy e resultado oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate individual de Jimmy aparece nas listas de resultados consultadas para este lote.",
          "resultado": "Sem registro individual localizado; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "LA Knight",
    "brand": "raw",
    "division": "Masculino",
    "story": "Em rivalidade com Dominik Mysterio e JD McDonagh.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e TNA",
          "periodo": "2003–2021 [A CONFERIR]",
          "paragrafos": [
            "Shaun Ricker trabalhou no circuito independente e em promoções de wrestling antes de chegar à WWE, incluindo a TNA sob o nome Eli Drake. A cronologia de cada passagem e títulos externos exige validação.",
            "A experiência anterior ajudou a consolidar seu estilo de promoções faladas e personagem de confiança; este texto evita atribuir prêmios ou marcos específicos sem fontes."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT, elenco principal e Raw",
          "periodo": "2021–2026 [A CONFERIR]",
          "paragrafos": [
            "Knight passou pelo NXT antes de atuar no elenco principal e construir popularidade com o público. A conquista do United States Championship é um marco de sua trajetória na WWE, mas datas e duração devem ser confirmadas.",
            "No cadastro local de dezembro de 2026, está no Raw, em rivalidade com Dominik Mysterio e JD McDonagh. O projeto registra vitória sobre Chad Gable em 14 de dezembro e derrota para Dominik em 7 de dezembro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Dominik Mysterio, JD McDonagh e Judgment Day",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "O feud local diz que Dominik venceu Knight com ajuda de McDonagh em 7 de dezembro; o roster também lista Knight em rivalidade contra ambos.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: Dominik Mysterio venceu LA Knight, conforme matchHistory"
          ],
          "revisaoPendente": false
        }
      ],
      "aliancas": [
        {
          "nome": "Alianças e duplas a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "O cadastro de grupos/duplas não lista uma aliança atual para LA Knight.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE United States Championship",
          "reinados": null,
          "detalhes": "Conquista associada à carreira de LA Knight; quantidade, data e duração [A CONFERIR] na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Million Dollar Championship",
          "reinados": null,
          "detalhes": "Conquista durante a passagem pelo NXT indicada em biografias; validar nomenclatura, período e contagem.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2003 [A CONFERIR]",
          "evento": "Início de carreira indicado em bases biográficas; confirmar data.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Chegada ao NXT/WWE, segundo ficha local; confirmar combate de estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "07/12/2026",
          "evento": "Derrota para Dominik Mysterio em luta individual no Raw, conforme matchHistory local.",
          "revisaoPendente": false
        },
        {
          "ano": "14/12/2026",
          "evento": "Vitória sobre Chad Gable no Raw, conforme weeklyMatches local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Shaun Ricker [A CONFERIR]",
        "nomeDeRingue": "LA Knight",
        "dataNascimento": "17/11/1982 [A CONFERIR]",
        "cidadeNatal": "Hagerstown, Maryland, EUA [A CONFERIR]",
        "altura": "1,85 m [A CONFERIR]",
        "peso": "110 kg [A CONFERIR]",
        "estreiaWrestling": "2003 [A CONFERIR]",
        "estreiaWWE": "2021 — NXT [A CONFERIR]",
        "finishers": [
          "BFT [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "Dominik Mysterio",
          "resultado": "Dominik venceu Knight com um roll-up, acompanhado por JD McDonagh, conforme matchHistory local.",
          "revisaoPendente": false
        },
        {
          "evento": "Monday Night Raw",
          "data": "14/12/2026",
          "adversario": "Chad Gable",
          "resultado": "LA Knight venceu, conforme weeklyMatches local.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Bron Breakker",
    "brand": "raw",
    "division": "Masculino",
    "story": "Ex-campeão de duplas pelo grupo The Vision.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e início na WWE",
          "periodo": "2021–2024 [A CONFERIR]",
          "paragrafos": [
            "Bron Breakker chegou à WWE após uma trajetória atlética e iniciou sua carreira televisiva no NXT. Conquistou o NXT Championship e ganhou destaque por seu estilo físico, explosão e Spear.",
            "A cronologia exata de reinados, torneios e mudança de nome deve ser conferida em fontes oficiais; este resumo não estima quantidades."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e duplas",
          "periodo": "2024–2026 [A CONFERIR]",
          "paragrafos": [
            "Breakker passou ao elenco principal e atuou em histórias individuais e de duplas. O cadastro do projeto o descreve como ex-campeão de duplas associado a The Vision.",
            "A lista de duplas do projeto registra Bron Breakker e Austin Theory em The Vision, mas não contém a data do reinado nem o adversário da conquista."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Histórico de rivalidades a verificar",
          "periodo": "[A CONFERIR]",
          "resumo": "Não há feud individual de Bron Breakker cadastrado em data.json neste momento. O perfil deve receber adversários e lutas somente após validação em fontes.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Vision",
          "membros": [
            "Austin Theory"
          ],
          "periodo": "Período exato [A CONFERIR]",
          "status": "Ex-campeões mundiais de duplas segundo o cadastro de tagTeams",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Championship",
          "reinados": null,
          "detalhes": "Breakker conquistou o título durante sua passagem pelo NXT; número de reinados e datas [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "World Tag Team Championship",
          "reinados": null,
          "detalhes": "O projeto o descreve como ex-campeão de duplas pelo The Vision; confirmar nome do cinturão, parceiro oficial, adversário e duração.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Estreia na WWE/NXT, segundo dados biográficos do projeto; confirmar combate e data.",
          "revisaoPendente": true
        },
        {
          "ano": "2022–2024 [A CONFERIR]",
          "evento": "Conquistas e rivalidades no NXT; completar a partir das linhagens oficiais.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no Raw; tagTeams registra associação passada a The Vision.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Bronson Rechsteiner [A CONFERIR]",
        "nomeDeRingue": "Bron Breakker",
        "dataNascimento": "24/10/1997 [A CONFERIR]",
        "cidadeNatal": "Woodstock, Geórgia, EUA [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2021 — NXT [A CONFERIR]",
        "finishers": [
          "Spear",
          "Steiner Recliner [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate de Bron Breakker foi localizado nas listas de resultados consultadas para este lote.",
          "resultado": "Sem registro local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Oba Femi",
    "brand": "raw",
    "division": "Masculino",
    "story": "Gigante dominante do elenco principal do Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Formação atlética e NXT",
          "periodo": "2022–2025 [A CONFERIR]",
          "paragrafos": [
            "Oba Femi chegou à WWE por meio do programa de recrutamento de atletas e desenvolveu sua carreira no NXT. Antes do wrestling, competiu no atletismo universitário; instituição, provas e resultados precisam ser validados.",
            "No NXT, ganhou destaque pela força e presença física e conquistou títulos da brand. Datas, duração dos reinados e adversários não são especificados sem consulta à linhagem da WWE."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal",
          "periodo": "2026 [A CONFERIR]",
          "paragrafos": [
            "O roster do projeto o descreve como gigante dominante recém-chegado ao elenco principal do Raw.",
            "O arquivo local não registra ainda rivalidades, alianças, títulos atuais ou lutas recentes para Oba Femi; esses campos permanecem abertos para pesquisa documental."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Rivalidades a pesquisar",
          "periodo": "[A CONFERIR]",
          "resumo": "O cadastro atual do projeto não lista adversários ou rivalidades específicas de Oba Femi.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Alianças e grupos a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "Nenhuma aliança vinculada a Oba Femi consta nas listas locais de grupos e duplas.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Championship e títulos NXT",
          "reinados": null,
          "detalhes": "Conquistas associadas à passagem pelo NXT; confirmar nomes, quantidade, datas e duração nas linhagens oficiais.",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos do elenco principal",
          "reinados": null,
          "detalhes": "O roster local não apresenta título atual para Oba Femi; verificar conquistas recentes antes de preencher.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2022 [A CONFERIR]",
          "evento": "Entrada no sistema WWE/NXT indicada em fontes biográficas; confirmar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2024–2025 [A CONFERIR]",
          "evento": "Ascensão e possíveis conquistas no NXT; confirmar a cronologia oficial.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster do projeto o lista no Raw como recém-chegado ao elenco principal.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Isaac Odugbesan [A CONFERIR]",
        "nomeDeRingue": "Oba Femi",
        "dataNascimento": "22/04/1998 [A CONFERIR]",
        "cidadeNatal": "Lagos, Nigéria [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2022 [A CONFERIR]",
        "estreiaWWE": "2022 — NXT [A CONFERIR]",
        "finishers": [
          "Fall from Grace [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate de Oba Femi foi localizado nos registros consultados neste lote.",
          "resultado": "Sem registro local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Jacob Fatu",
    "brand": "raw",
    "division": "Masculino",
    "story": "Força destrutiva da Bloodline.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e MLW",
          "periodo": "2012–2024 [A CONFERIR]",
          "paragrafos": [
            "Jacob Fatu desenvolveu carreira no circuito independente e ganhou projeção em promoções norte-americanas antes de assinar com a WWE. Datas de estreia e conquistas fora da WWE precisam ser verificadas nas fontes de cada promoção.",
            "Sua linhagem familiar samoana é parte de sua apresentação pública, mas relações familiares e cronologia são mantidas para confirmação editorial."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e Bloodline",
          "periodo": "2024–2026 [A CONFERIR]",
          "paragrafos": [
            "Fatu chegou à WWE em 2024 e passou a integrar histórias da Bloodline no elenco principal. A data de estreia e a sequência de rivalidades devem ser validadas em fontes oficiais.",
            "O cadastro local o lista no Raw e na Bloodline ao lado de Roman Reigns, Jey Uso, Jimmy Uso e Solo Sikoa; a descrição do grupo informa vitória no WarGames de 2026."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The 946",
          "periodo": "2026 (cadastro local)",
          "resumo": "O grupo The Bloodline é descrito no projeto como vencedor do WarGames contra The 946. A ficha de Jacob não tem ainda combates individuais atribuídos a essa rivalidade.",
          "lutasMarcantes": [
            "WarGames 2026 — card e participação individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Bloodline",
          "membros": [
            "Roman Reigns",
            "Jey Uso",
            "Jimmy Uso",
            "Solo Sikoa"
          ],
          "periodo": "Fase no grupo e formação exata [A CONFERIR]–2026",
          "status": "Ativa no roster local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Títulos conquistados antes da WWE",
          "reinados": null,
          "detalhes": "Conquistas em promoções independentes devem ser listadas após verificar as linhagens oficiais.",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos WWE",
          "reinados": null,
          "detalhes": "O roster local não apresenta cinturão atual para Jacob Fatu; verificar histórico de conquistas antes de concluir que não possui títulos WWE.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2012 [A CONFERIR]",
          "evento": "Início de carreira indicado em bases biográficas; confirmar data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Chegada à WWE e associação à Bloodline; confirmar data e sequência oficial.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no Raw e na Bloodline; o grupo é descrito como vencedor do WarGames.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Jacob Fatu [A CONFERIR]",
        "nomeDeRingue": "Jacob Fatu",
        "dataNascimento": "18/04/1992 [A CONFERIR]",
        "cidadeNatal": "Sacramento, Califórnia, EUA [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2012 [A CONFERIR]",
        "estreiaWWE": "2024 [A CONFERIR]",
        "finishers": [
          "Moonsault [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WarGames",
          "data": "2026 [A CONFERIR]",
          "adversario": "The 946",
          "resultado": "The Bloodline venceu segundo a descrição do grupo no projeto; confirmar card e participação de Fatu.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate individual de Jacob Fatu foi localizado nas listas consultadas neste lote.",
          "resultado": "Sem registro local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Logan Paul",
    "brand": "raw",
    "division": "Masculino",
    "story": "Atração de grandes eventos do Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Entretenimento e entrada no wrestling",
          "periodo": "2013–2021 [A CONFERIR]",
          "paragrafos": [
            "Logan Paul ganhou projeção pública como criador de conteúdo e atleta antes de iniciar sua trajetória no wrestling profissional. Data de estreia, treinamento, primeiros combates e detalhes de contrato precisam de confirmação em fontes biográficas.",
            "A transição para grandes eventos da WWE ocorreu em aparições especiais antes de sua atuação regular. Este resumo não trata participações promocionais como lutas oficiais sem checagem."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e elenco principal",
          "periodo": "2021–2026 [A CONFERIR]",
          "paragrafos": [
            "Paul passou a competir em combates da WWE e conquistou o United States Championship, de acordo com sua trajetória pública; número e datas de reinado precisam ser verificados na linhagem oficial.",
            "O roster local de dezembro de 2026 o lista no Raw como atração de grandes eventos, mas não contém título atual, rivalidade ativa ou combate recente vinculado a ele."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Histórico de adversários a verificar",
          "periodo": "2021–2026 [A CONFERIR]",
          "resumo": "O cadastro de rivalidades do projeto não relaciona um feud de Logan Paul. Combates e rivalidades de sua carreira devem ser conferidos em fontes WWE antes de serem adicionados.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Alianças e duplas a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "O roster local não registra uma aliança ou dupla atual para Logan Paul.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE United States Championship",
          "reinados": null,
          "detalhes": "Conquista associada à carreira de Paul; quantidade de reinados e datas [A CONFERIR] na linhagem oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Primeiras participações de Logan Paul em histórias WWE; confirmar qual foi sua estreia oficial em ringue.",
          "revisaoPendente": true
        },
        {
          "ano": "2022–2023 [A CONFERIR]",
          "evento": "Passa a competir regularmente e conquista o United States Championship; validar datas e reinado.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster do projeto o lista no Raw, sem título atual cadastrado.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Logan Alexander Paul [A CONFERIR]",
        "nomeDeRingue": "Logan Paul",
        "dataNascimento": "01/04/1995 [A CONFERIR]",
        "cidadeNatal": "Westlake, Ohio, EUA [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "93 kg [A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2021 — SmackDown [A CONFERIR]",
        "finishers": [
          "Buckshot Lariat [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate de Logan Paul aparece nas listas de resultados consultadas neste lote.",
          "resultado": "Sem registro no conjunto local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Rey Mysterio",
    "brand": "raw",
    "division": "Masculino",
    "story": "Lenda Hall of Famer e líder do Team Mexico.",
    "wiki": {
      "historia": [
        {
          "era": "Lucha libre e projeção internacional",
          "periodo": "1989–2001 [A CONFERIR]",
          "paragrafos": [
            "Óscar Gutiérrez iniciou a carreira ainda jovem no México e construiu uma identidade de lucha libre com máscara, movimentos aéreos e o nome Rey Mysterio. Data de estreia, primeiros campeonatos e detalhes de formação precisam ser confirmados.",
            "Sua passagem por promoções mexicanas e norte-americanas ampliou sua projeção antes da chegada à WWE. Números e títulos dessa fase devem ser listados somente após conferir as linhagens."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e legado",
          "periodo": "2002–2026 [A CONFERIR]",
          "paragrafos": [
            "Rey Mysterio estreou na WWE em 2002 e tornou-se um dos nomes mais reconhecidos da lucha libre no elenco principal. Conquistou títulos mundiais e de outras divisões ao longo da carreira; reinados e datas exatas ainda precisam de conferência.",
            "No roster local de 2026, aparece como líder do Team Mexico e membro da Latino World Order. O matchHistory registra sua participação em uma derrota de equipe contra The 946 em 7 de dezembro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The 946",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "Rey Mysterio consta entre os derrotados no evento principal de dez homens do Raw de 7 de dezembro; o registro atribui a vitória a Carmelo Hayes e The 946.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: The 946 venceu Team Mexico & Je'Von Evans, conforme matchHistory local"
          ],
          "revisaoPendente": false
        },
        {
          "oponente": "Rivalidades históricas a verificar",
          "periodo": "Carreira WWE [A CONFERIR]",
          "resumo": "O perfil precisa incluir rivalidades marcantes e resultados após pesquisa em fontes WWE; este lote não infere uma lista completa.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Latino World Order (LWO)",
          "membros": [
            "Dragon Lee"
          ],
          "periodo": "Período exato [A CONFERIR]–2026",
          "status": "Ativa no grupo do projeto",
          "revisaoPendente": true
        },
        {
          "nome": "Team Mexico",
          "membros": [
            "Penta",
            "Rey Fénix",
            "Dragon Lee"
          ],
          "periodo": "2026 (cadastro local)",
          "status": "Equipe indicada no matchHistory; formação e status [A CONFERIR]",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Championship / World Heavyweight Championship",
          "reinados": null,
          "detalhes": "Mysterio conquistou títulos mundiais na WWE; separar cinturões, reinados e datas após conferência das linhagens oficiais.",
          "revisaoPendente": true
        },
        {
          "titulo": "Intercontinental, Cruiserweight, United States e Tag Team Championships",
          "reinados": null,
          "detalhes": "Títulos associados à carreira de Rey Mysterio; números e nomenclaturas exatas [A CONFERIR].",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "1989 [A CONFERIR]",
          "evento": "Início de carreira indicado em biografias; confirmar idade, data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2002",
          "evento": "Estreia na WWE indicada em registros biográficos; confirmar data e combate.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista como líder do Team Mexico e integrante da LWO.",
          "revisaoPendente": false
        },
        {
          "ano": "07/12/2026",
          "evento": "Participa de luta de dez homens perdida contra The 946, segundo matchHistory local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Óscar Gutiérrez [A CONFERIR]",
        "nomeDeRingue": "Rey Mysterio",
        "dataNascimento": "11/12/1974 [A CONFERIR]",
        "cidadeNatal": "Chula Vista, Califórnia, EUA [A CONFERIR]",
        "altura": "1,68 m [A CONFERIR]",
        "peso": "79 kg [A CONFERIR]",
        "estreiaWrestling": "1989 [A CONFERIR]",
        "estreiaWWE": "2002 [A CONFERIR]",
        "finishers": [
          "619",
          "West Coast Pop [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "The 946",
          "resultado": "Rey Mysterio consta entre os derrotados no evento principal de dez homens, conforme matchHistory do projeto.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Dominik Mysterio",
    "brand": "raw",
    "division": "Masculino",
    "story": "Membro-chave do Judgment Day.",
    "wiki": {
      "historia": [
        {
          "era": "Estreia e história com Rey Mysterio",
          "periodo": "2020–2022 [A CONFERIR]",
          "paragrafos": [
            "Dominik Mysterio apareceu inicialmente em histórias da WWE ao lado de seu pai, Rey Mysterio, e estreou em combate oficial em 2020. A data exata, o adversário e o resultado da estreia precisam de validação.",
            "A rivalidade entre pai e filho e a evolução de Dominik para um personagem vilanesco marcaram os primeiros anos de sua carreira no ringue."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Judgment Day e elenco principal",
          "periodo": "2022–2026 [A CONFERIR]",
          "paragrafos": [
            "Dominik passou a integrar o Judgment Day e construiu histórias com membros e adversários do grupo. Conquistas de título, mudanças de alinhamento e datas devem ser conferidas em fontes oficiais.",
            "Em dezembro de 2026, o projeto o lista no Raw no Judgment Day. O matchHistory local registra vitória sobre LA Knight em 7 de dezembro com acompanhamento de JD McDonagh."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "LA Knight",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "Dominik venceu LA Knight em luta individual no Raw de 7 de dezembro; o registro informa vitória por roll-up com JD McDonagh ao lado do ringue.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: Dominik Mysterio venceu LA Knight"
          ],
          "revisaoPendente": false
        },
        {
          "oponente": "Rey Mysterio",
          "periodo": "2022–2023 [A CONFERIR]",
          "resumo": "Rivalidade entre pai e filho associada à passagem de Dominik para o Judgment Day; a cronologia e as lutas marcantes exigem conferência.",
          "lutasMarcantes": [
            "Lutas de WrestleMania associadas à rivalidade — datas e resultados [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Judgment Day",
          "membros": [
            "Liv Morgan",
            "Raquel Rodriguez",
            "Roxanne Perez",
            "JD McDonagh"
          ],
          "periodo": "Fase no grupo e formação exata [A CONFERIR]–2026",
          "status": "Ativa no roster local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Conquista associada a Dominik Mysterio; datas e número de reinados precisam de confirmação oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT North American Championship",
          "reinados": null,
          "detalhes": "Conquista durante a passagem pelo NXT; conferir a linhagem oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2020",
          "evento": "Estreia no elenco principal, conforme ficha do projeto; confirmar data e resultado.",
          "revisaoPendente": true
        },
        {
          "ano": "2022 [A CONFERIR]",
          "evento": "Integra o Judgment Day; confirmar data de entrada e formação vigente.",
          "revisaoPendente": true
        },
        {
          "ano": "07/12/2026",
          "evento": "Vence LA Knight no Raw, conforme matchHistory local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Dominik Gutiérrez [A CONFERIR]",
        "nomeDeRingue": "Dominik Mysterio",
        "dataNascimento": "05/04/1997 [A CONFERIR]",
        "cidadeNatal": "San Diego, Califórnia, EUA [A CONFERIR]",
        "altura": "1,83 m [A CONFERIR]",
        "peso": "91 kg [A CONFERIR]",
        "estreiaWrestling": "2020 [A CONFERIR]",
        "estreiaWWE": "2020 — Raw [A CONFERIR]",
        "finishers": [
          "Frog Splash",
          "619 [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "LA Knight",
          "resultado": "Dominik venceu por roll-up com JD McDonagh ao lado do ringue, conforme matchHistory local.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Dragon Lee",
    "brand": "raw",
    "division": "Masculino",
    "story": "Integrante do Team Mexico e LWO.",
    "wiki": {
      "historia": [
        {
          "era": "Lucha libre mexicana",
          "periodo": "2014–2022 [A CONFERIR]",
          "paragrafos": [
            "Dragon Lee desenvolveu sua carreira na lucha libre mexicana e passou por promoções importantes no México e em outros países. A data da estreia, os nomes usados em cada fase e os títulos precisam ser checados em fontes primárias.",
            "Seu estilo de alto voo e ritmo acelerado tornou-se uma característica de sua apresentação. Esta síntese não lista campeonatos fora da WWE sem validar as respectivas linhagens."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE, NXT e LWO",
          "periodo": "2022–2026 [A CONFERIR]",
          "paragrafos": [
            "Dragon Lee chegou à WWE e atuou no NXT antes de integrar o elenco principal. A cronologia de sua estreia e eventuais conquistas no NXT requer pesquisa em fontes oficiais.",
            "O roster de dezembro de 2026 o lista no Raw, na Latino World Order e no Team Mexico. O resumo local informa que Carmelo Hayes o atacou nos bastidores em 7 de dezembro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Carmelo Hayes / The 946",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "O matchHistory do Raw de 7 de dezembro registra que Carmelo Hayes atacou Dragon Lee nos bastidores antes do evento principal.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: ataque nos bastidores registrado no resumo do evento"
          ],
          "revisaoPendente": false
        },
        {
          "oponente": "Rivalidades históricas a verificar",
          "periodo": "[A CONFERIR]",
          "resumo": "O cadastro do projeto não contém uma lista histórica de feuds individuais para Dragon Lee.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Latino World Order (LWO)",
          "membros": [
            "Rey Mysterio"
          ],
          "periodo": "Período exato [A CONFERIR]–2026",
          "status": "Ativa no grupo do projeto",
          "revisaoPendente": true
        },
        {
          "nome": "Team Mexico",
          "membros": [
            "Rey Mysterio",
            "Penta",
            "Rey Fénix"
          ],
          "periodo": "2026 (cadastro local)",
          "status": "Equipe indicada no matchHistory; formação e status [A CONFERIR]",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT North American Championship",
          "reinados": null,
          "detalhes": "Conquista atribuída a Dragon Lee em referências biográficas; datas e linhagem [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos mexicanos e internacionais",
          "reinados": null,
          "detalhes": "Completar apenas após conferência com as promoções e linhagens oficiais.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2014 [A CONFERIR]",
          "evento": "Início da carreira profissional; confirmar data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2022 [A CONFERIR]",
          "evento": "Chegada à WWE/NXT indicada em biografias; confirmar data e estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no Raw e na LWO.",
          "revisaoPendente": false
        },
        {
          "ano": "07/12/2026",
          "evento": "Carmelo Hayes o atacou nos bastidores, segundo o resumo de matchHistory local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "[A CONFERIR]",
        "nomeDeRingue": "Dragon Lee",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "[A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2014 [A CONFERIR]",
        "estreiaWWE": "2022 — NXT [A CONFERIR]",
        "finishers": [
          "Operation Dragon [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "Carmelo Hayes",
          "resultado": "O resumo do matchHistory informa ataque nos bastidores; não há combate oficial registrado entre ambos neste evento.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Chad Gable",
    "brand": "raw",
    "division": "Masculino",
    "story": "Desafiante ao título Intercontinental no Wrestlepalooza.",
    "wiki": {
      "historia": [
        {
          "era": "Luta amadora e estreia na WWE",
          "periodo": "Antes de 2015–2017 [A CONFERIR]",
          "paragrafos": [
            "Charles Betts competiu em luta amadora e representou os Estados Unidos em competições internacionais antes de seguir carreira profissional no wrestling. Resultados olímpicos e datas precisam ser confirmados em registros esportivos oficiais.",
            "Gable ingressou na WWE e estreou no NXT, levando ao ringue recursos técnicos de wrestling amador. A data exata de estreia e os primeiros parceiros de dupla requerem validação."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e Alpha Academy",
          "periodo": "2017–2026 [A CONFERIR]",
          "paragrafos": [
            "No elenco principal, Gable competiu em duplas e lutas individuais e formou a Alpha Academy. A contagem de títulos e a história completa do grupo devem ser checadas.",
            "O cadastro de dezembro de 2026 o identifica como desafiante ao Intercontinental Championship. Também registra derrota para LA Knight no Raw de 14 de dezembro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Ethan Page",
          "periodo": "Dezembro de 2026 (roster local)",
          "resumo": "A história de Chad Gable o apresenta como desafiante ao título Intercontinental de Ethan Page no Wrestlepalooza; confirmar anúncio, data e resultado.",
          "lutasMarcantes": [
            "Wrestlepalooza — disputa pelo Intercontinental Championship; data/resultado [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "LA Knight",
          "periodo": "14/12/2026 (cadastro local)",
          "resumo": "LA Knight venceu Chad Gable no Monday Night Raw, segundo weeklyMatches do projeto.",
          "lutasMarcantes": [
            "Raw — 14/12/2026: LA Knight venceu Chad Gable"
          ],
          "revisaoPendente": false
        }
      ],
      "aliancas": [
        {
          "nome": "Alpha Academy",
          "membros": [
            "Otis",
            "Akira Tozawa",
            "Maxxine Dupri"
          ],
          "periodo": "2020 [A CONFERIR]–2026",
          "status": "Ativa no grupo do projeto; formação e mudanças [A CONFERIR]",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Tag Team Championship",
          "reinados": null,
          "detalhes": "Gable conquistou títulos de duplas com parceiros diferentes; quantidade, nomenclaturas e datas [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos NXT",
          "reinados": null,
          "detalhes": "Verificar títulos de NXT e torneios em registros oficiais antes de informar totais.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2012 [A CONFERIR]",
          "evento": "Participação nos Jogos Olímpicos na luta greco-romana; confirmar categoria e resultado.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Estreia no NXT, segundo ficha do projeto; confirmar data e adversário.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Listado na Alpha Academy e como desafiante ao Intercontinental Championship, conforme roster local.",
          "revisaoPendente": false
        },
        {
          "ano": "14/12/2026",
          "evento": "Derrota para LA Knight no Raw, conforme weeklyMatches local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Charles Betts [A CONFERIR]",
        "nomeDeRingue": "Chad Gable",
        "dataNascimento": "08/03/1986 [A CONFERIR]",
        "cidadeNatal": "St. Michael, Minnesota, EUA [A CONFERIR]",
        "altura": "1,73 m [A CONFERIR]",
        "peso": "92 kg [A CONFERIR]",
        "estreiaWrestling": "2015 [A CONFERIR]",
        "estreiaWWE": "2015 — NXT [A CONFERIR]",
        "finishers": [
          "Ankle Lock",
          "Chaos Theory [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "14/12/2026",
          "adversario": "LA Knight",
          "resultado": "LA Knight venceu Chad Gable, conforme weeklyMatches local.",
          "revisaoPendente": false
        },
        {
          "evento": "Wrestlepalooza",
          "data": "2026 [A CONFERIR]",
          "adversario": "Ethan Page",
          "resultado": "Disputa pelo Intercontinental Championship indicada na história do roster; confirmar anúncio e resultado.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Austin Theory",
    "brand": "raw",
    "division": "Masculino",
    "story": "Integrante do grupo The Vision.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e NXT",
          "periodo": "2016–2020 [A CONFERIR]",
          "paragrafos": [
            "Austin Theory começou a carreira profissional no circuito independente e ingressou na WWE/NXT antes de aparecer regularmente no elenco principal. Datas de estreia e promoções devem ser confirmadas em fontes biográficas.",
            "No NXT, ganhou destaque em histórias individuais e de grupo. O histórico de títulos e mudanças de personagem precisa de referência à WWE."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e The Vision",
          "periodo": "2020–2026 [A CONFERIR]",
          "paragrafos": [
            "Theory atuou no elenco principal e conquistou o United States Championship, entre outros marcos que precisam de contagem e datas verificadas.",
            "O roster local o lista no Raw como membro de The Vision ao lado de Bron Breakker. A dupla aparece cadastrada como ex-campeã mundial de duplas, sem período ou adversário detalhados."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Rivalidades a verificar",
          "periodo": "[A CONFERIR]",
          "resumo": "O cadastro local não contém um feud individual associado a Austin Theory; completar com rivalidades oficiais e lutas documentadas.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Vision",
          "membros": [
            "Bron Breakker"
          ],
          "periodo": "Período exato [A CONFERIR]",
          "status": "Dupla/grupo listado como ex-campeão pelo cadastro de tagTeams",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE United States Championship",
          "reinados": null,
          "detalhes": "Conquista associada à carreira de Theory; quantidade e datas [A CONFERIR] na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "World Tag Team Championship",
          "reinados": null,
          "detalhes": "O projeto o descreve como ex-campeão de duplas com Bron Breakker em The Vision; verificar cinturão, datas e reinado.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2016 [A CONFERIR]",
          "evento": "Início de carreira profissional; confirmar data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2019 [A CONFERIR]",
          "evento": "Chegada ao NXT/WWE indicada em biografias; confirmar estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Listado no Raw e associado à dupla The Vision com Bron Breakker, conforme dados locais.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Austin White [A CONFERIR]",
        "nomeDeRingue": "Austin Theory",
        "dataNascimento": "02/08/1997 [A CONFERIR]",
        "cidadeNatal": "McDonough, Geórgia, EUA [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2016 [A CONFERIR]",
        "estreiaWWE": "2019 — NXT [A CONFERIR]",
        "finishers": [
          "A-Town Down [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate de Austin Theory foi localizado nos registros consultados neste lote.",
          "resultado": "Sem registro local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Joe Hendry",
    "brand": "raw",
    "division": "Masculino",
    "story": "Fenômeno de popularidade no Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Carreira independente e TNA",
          "periodo": "2013–2024 [A CONFERIR]",
          "paragrafos": [
            "Joe Hendry é um lutador escocês que construiu carreira em circuitos independentes e em promoções britânicas e norte-americanas. Datas de estreia, campeonatos e períodos devem ser confirmados em fontes de cada promoção.",
            "Também ganhou reconhecimento por segmentos musicais e personagens de entretenimento. Este perfil não transforma popularidade ou vídeos virais em estatísticas de luta."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE/NXT e Raw",
          "periodo": "2024–2026 [A CONFERIR]",
          "paragrafos": [
            "Hendry apareceu no NXT e passou a integrar o roster do projeto como membro do Monday Night Raw. A sequência de aparições, contrato e estreia oficial na WWE precisa de confirmação.",
            "O cadastro de dezembro de 2026 o descreve como fenômeno de popularidade, mas não contém lutas, títulos, facções ou rivalidades específicas para ele."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Rivalidades a verificar",
          "periodo": "[A CONFERIR]",
          "resumo": "O banco do projeto não associa um feud a Joe Hendry; rivalidades em TNA, NXT e WWE precisam de pesquisa em fontes primárias.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Duplas e grupos a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "Nenhuma aliança vinculada a Joe Hendry consta nos registros locais de grupos e duplas.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Títulos de promoções anteriores à WWE",
          "reinados": null,
          "detalhes": "Hendry conquistou títulos em promoções anteriores, mas nomes, contagem e datas devem ser conferidos em cada linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos WWE",
          "reinados": null,
          "detalhes": "O cadastro atual não indica título WWE; confirmar histórico antes de concluir que não houve conquista.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2013 [A CONFERIR]",
          "evento": "Início de carreira indicado em bases biográficas; confirmar estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2024 [A CONFERIR]",
          "evento": "Aparição no NXT/WWE; confirmar data e natureza do vínculo.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster do projeto o lista no Raw.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Joe Hendry [A CONFERIR]",
        "nomeDeRingue": "Joe Hendry",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Edimburgo, Escócia [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2013 [A CONFERIR]",
        "estreiaWWE": "2024 — NXT [A CONFERIR]",
        "finishers": [
          "Standing Ovation [A CONFERIR]"
        ],
        "musicaTema": "I Believe in Joe Hendry [A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate de Joe Hendry foi localizado nas listas de resultados consultadas neste lote.",
          "resultado": "Sem registro local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Bronson Reed",
    "brand": "raw",
    "division": "Masculino",
    "story": "Peso-pesado destruidor do Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e NXT",
          "periodo": "2007–2021 [A CONFERIR]",
          "paragrafos": [
            "Jermaine Haley iniciou sua carreira no circuito australiano e passou por promoções independentes antes de assinar com a WWE. Data de estreia e cronologia de suas passagens devem ser confirmadas.",
            "No NXT, atuou como Bronson Reed e conquistou o NXT North American Championship, marco que precisa de datas e duração conferidas na linhagem."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Retorno ao elenco principal",
          "periodo": "2021–2026 [A CONFERIR]",
          "paragrafos": [
            "Reed teve diferentes períodos na WWE e retornou ao elenco principal como competidor de força. Datas de saída, retorno e mudanças de brand devem ser validadas em fontes oficiais.",
            "O roster de dezembro de 2026 o lista no Raw como peso-pesado. O cadastro não relaciona uma rivalidade, aliança ou combate recente."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Rivalidades a verificar",
          "periodo": "[A CONFERIR]",
          "resumo": "O projeto não registra uma rivalidade atual para Bronson Reed; completar adversários e lutas históricas após pesquisa em fontes WWE.",
          "lutasMarcantes": [],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Duplas e grupos a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "Nenhuma aliança atual vinculada a Bronson Reed consta nas listas locais.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT North American Championship",
          "reinados": null,
          "detalhes": "Reed conquistou o cinturão na passagem pelo NXT; número de reinados, data e duração [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "Outros títulos WWE",
          "reinados": null,
          "detalhes": "Verificar títulos de duplas e demais conquistas antes de completar a lista.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2007 [A CONFERIR]",
          "evento": "Início de carreira indicado em bases biográficas; confirmar data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Estreia no NXT indicada na ficha do projeto; confirmar data e adversário.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no Raw.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Jermaine Haley [A CONFERIR]",
        "nomeDeRingue": "Bronson Reed",
        "dataNascimento": "1990 [A CONFERIR]",
        "cidadeNatal": "Brisbane, Austrália [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "150 kg [A CONFERIR]",
        "estreiaWrestling": "[A CONFERIR]",
        "estreiaWWE": "2019 — NXT [A CONFERIR]",
        "finishers": [
          "Tsunami [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhuma luta de Bronson Reed foi localizada nas listas de resultados consultadas neste lote.",
          "resultado": "Sem registro local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Rusev",
    "brand": "raw",
    "division": "Masculino",
    "story": "Força bruta experiente no Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Desenvolvimento e estreia no elenco principal",
          "periodo": "2010–2015 [A CONFERIR]",
          "paragrafos": [
            "Miroslav Barnyashev, conhecido como Rusev e mais tarde Miro em outras promoções, treinou nos Estados Unidos e ingressou no sistema de desenvolvimento da WWE antes de estrear no elenco principal em 2014.",
            "Foi apresentado como um competidor de origem búlgara acompanhado por Lana. No primeiro período na WWE, conquistou o United States Championship e construiu uma sequência de rivalidades na divisão masculina."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Retorno à WWE e cadastro atual",
          "periodo": "2016–2026",
          "paragrafos": [
            "A carreira na WWE incluiu reinados do United States Championship e participações em rivalidades de diferentes fases. Após deixar a empresa, competiu em outras promoções antes de retornar à WWE; a cronologia precisa ser confirmada nas fontes oficiais.",
            "O roster do projeto o lista no Raw em 2026. A situação contratual e a atividade recente devem ser verificadas antes de apresentar essa informação como atual."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "John Cena",
          "periodo": "2015 [A CONFERIR]",
          "resumo": "Rivalidade pelo United States Championship que incluiu uma série de desafios abertos; conferir datas, resultados e quantidade de combates.",
          "lutasMarcantes": [
            "WrestleMania 31 — United States Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roman Reigns",
          "periodo": "2016–2018 [A CONFERIR]",
          "resumo": "Disputas por títulos e rivalidades no elenco principal; detalhes específicos de cada sequência precisam ser confirmados.",
          "lutasMarcantes": [
            "Combate pelo United States Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Aliança de Rusev e Lana",
          "membros": [
            "Lana"
          ],
          "periodo": "2014–2020 [A CONFERIR]",
          "status": "Encerrada como parceria de tela regular",
          "revisaoPendente": true
        },
        {
          "nome": "The League of Nations",
          "membros": [
            "Sheamus",
            "Alberto Del Rio",
            "Wade Barrett"
          ],
          "periodo": "2015–2016 [A CONFERIR]",
          "status": "Encerrada",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE United States Championship",
          "reinados": null,
          "detalhes": "Conquistou o cinturão em mais de uma ocasião; número exato de reinados deve ser validado na linhagem oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2010 [A CONFERIR]",
          "evento": "Ingressa no sistema de desenvolvimento da WWE; confirmar estreia profissional e data de contrato.",
          "revisaoPendente": true
        },
        {
          "ano": "2014",
          "evento": "Estreia no elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Conquista o United States Championship e participa da rivalidade com John Cena; confirmar cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2020–2024 [A CONFERIR]",
          "evento": "Período fora da WWE e retorno posterior; datas e promoções a confirmar.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster local o lista no Raw; confirmar status com fonte oficial.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Miroslav Barnyashev [A CONFERIR]",
        "nomeDeRingue": "Rusev",
        "dataNascimento": "25 de dezembro de 1985 [A CONFERIR]",
        "cidadeNatal": "Plovdiv, Bulgária [A CONFERIR]",
        "altura": "1,83 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2008 [A CONFERIR]",
        "estreiaWWE": "2010 — desenvolvimento; elenco principal em 2014 [A CONFERIR]",
        "finishers": [
          "Accolade",
          "Machka Kick [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local de 2026",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 31",
          "data": "2015",
          "adversario": "John Cena",
          "resultado": "Disputa pelo United States Championship; confirmar resultado e estipulação na WWE.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Rusev foi vinculado automaticamente.",
          "resultado": "Conferir os arquivos de resultados para localizar combates antes de completar esta lista.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Otis",
    "brand": "raw",
    "division": "Masculino",
    "story": "Integrante da Alpha Academy.",
    "wiki": {
      "historia": [
        {
          "era": "Desenvolvimento da WWE e NXT",
          "periodo": "2015–2019 [A CONFERIR]",
          "paragrafos": [
            "Otis, nome de ringue de Nikola Bogojević, chegou à WWE após uma trajetória esportiva que incluiu luta greco-romana. Competiu no sistema de desenvolvimento e no NXT antes de se firmar no elenco principal.",
            "No NXT, formou a dupla Heavy Machinery com Tucker. Os dois passaram a competir no roster principal em 2019; datas de estreia e resultados específicos precisam de conferência."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Heavy Machinery e Alpha Academy",
          "periodo": "2019–2026",
          "paragrafos": [
            "Otis ganhou visibilidade com Heavy Machinery e depois se juntou à Alpha Academy, inicialmente liderada por Chad Gable. Em 2020, conquistou o contrato Money in the Bank, mas não concluiu um cash-in bem-sucedido.",
            "O roster local o identifica no Raw como integrante da Alpha Academy. A formação atual do grupo e a atividade de 2026 devem ser verificadas."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The Miz e John Morrison",
          "periodo": "2020 [A CONFERIR]",
          "resumo": "Disputa pelo contrato Money in the Bank e pela pasta vencida por Otis; confirmar segmentos, estipulações e sequência final.",
          "lutasMarcantes": [
            "WWE Hell in a Cell 2020 — combate pelo contrato [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Alpha Academy — competidores da divisão de duplas",
          "periodo": "2021–presente no cadastro local",
          "resumo": "Atua em duplas e segmentos associados à Alpha Academy. Não há rivalidade atual individual específica validada.",
          "lutasMarcantes": [
            "Combates de duplas não vinculados a esta ficha [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Heavy Machinery",
          "membros": [
            "Tucker"
          ],
          "periodo": "2016–2020 [A CONFERIR]",
          "status": "Encerrada como dupla regular",
          "revisaoPendente": true
        },
        {
          "nome": "Alpha Academy",
          "membros": [
            "Chad Gable",
            "Maxxine Dupri",
            "Akira Tozawa"
          ],
          "periodo": "2020–presente no cadastro local",
          "status": "Ativa no roster do projeto; formação e período a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Raw Tag Team Championship",
          "reinados": 1,
          "detalhes": "Conquistado com Tucker como Heavy Machinery; data e duração do reinado a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Money in the Bank",
          "reinados": 1,
          "detalhes": "Venceu a luta masculina de 2020 e recebeu a pasta; não registrar como cash-in ou reinado mundial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2015 [A CONFERIR]",
          "evento": "Ingressa no sistema de desenvolvimento da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2016–2019 [A CONFERIR]",
          "evento": "Forma Heavy Machinery com Tucker e compete no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Transição ao elenco principal com Heavy Machinery.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Vence o Money in the Bank; confirmar os eventos posteriores envolvendo a pasta.",
          "revisaoPendente": true
        },
        {
          "ano": "2021–2026",
          "evento": "Integra a Alpha Academy; o roster local o relaciona ao Raw.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Nikola Bogojević [A CONFERIR]",
        "nomeDeRingue": "Otis",
        "dataNascimento": "21 de dezembro de 1991 [A CONFERIR]",
        "cidadeNatal": "Duluth, Minnesota, Estados Unidos [A CONFERIR]",
        "altura": "1,78 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2015 [A CONFERIR]",
        "estreiaWWE": "2015 — NXT [A CONFERIR]",
        "finishers": [
          "Caterpillar",
          "World's Strongest Slam [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WWE Hell in a Cell",
          "data": "2020 [A CONFERIR]",
          "adversario": "The Miz",
          "resultado": "Combate relacionado ao contrato Money in the Bank; confirmar estipulação e resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Otis foi vinculado automaticamente.",
          "resultado": "Buscar nos históricos e resultados semanais antes de registrar lutas recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Akira Tozawa",
    "brand": "raw",
    "division": "Masculino",
    "story": "Lutador ágil da Alpha Academy.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito japonês e Dragon Gate",
          "periodo": "2005–2016",
          "paragrafos": [
            "Akira Tozawa iniciou a carreira profissional no Japão e ganhou experiência no circuito da Dragon Gate, promoção associada a lutas rápidas, trabalho em equipe e movimentos aéreos. Esta síntese cronológica precisa ser conferida com a biografia em japonês/inglês antes de publicação.",
            "Durante esse período, desenvolveu o estilo de alto ritmo pelo qual é conhecido e também trabalhou fora do Japão. Datas de estreia, excursões e nomes de grupos dessa fase não foram incluídos sem confirmação documental."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE: Cruiserweight Classic e elenco principal",
          "periodo": "2016–2026",
          "paragrafos": [
            "Tozawa participou do Cruiserweight Classic em 2016 e passou a competir na divisão cruiserweight da WWE. Em 2017, conquistou o Cruiserweight Championship ao derrotar Neville; a data exata e o reinado devem ser conferidos na linhagem oficial.",
            "O roster local o associa à Alpha Academy no Raw. O cadastro não contém resultados individuais recentes dele, portanto esta ficha não atribui lutas de 2026 que não estejam registradas."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Neville",
          "periodo": "2017",
          "resumo": "Disputa pelo Cruiserweight Championship que culminou na conquista de Tozawa e em uma revanche pelo cinturão. Datas e resultado da revanche requerem confirmação na WWE.",
          "lutasMarcantes": [
            "WWE Cruiserweight Championship — data e resultado [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Alpha Academy",
          "membros": [
            "Chad Gable",
            "Otis",
            "Maxxine Dupri"
          ],
          "periodo": "Período exato [A CONFERIR]–presente no cadastro do projeto",
          "status": "Ativa no roster local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Cruiserweight Championship",
          "reinados": 1,
          "detalhes": "O roster/protótipo local atribui um reinado; confirmar na linhagem oficial a data de conquista, defesa e término.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE 24/7 Championship",
          "reinados": null,
          "detalhes": "Há registros biográficos de conquistas desse cinturão; a quantidade de reinados não foi incluída sem conferência da linhagem.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2005 [A CONFERIR]",
          "evento": "Início da carreira profissional no Japão; conferir a data da estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Participação no Cruiserweight Classic da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2017 [A CONFERIR]",
          "evento": "Conquista do WWE Cruiserweight Championship contra Neville; confirmar data e duração do reinado.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster do projeto o lista no Raw e associado à Alpha Academy.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Akira Tozawa",
        "nomeDeRingue": "Akira Tozawa",
        "dataNascimento": "03/07/1985 [A CONFERIR — divergência com o exemplo recebido]",
        "cidadeNatal": "Kobe, Japão [A CONFERIR]",
        "altura": "1,70 m [A CONFERIR]",
        "peso": "77 kg [A CONFERIR]",
        "estreiaWrestling": "2005 [A CONFERIR]",
        "estreiaWWE": "2016 — Cruiserweight Classic [A CONFERIR]",
        "finishers": [
          "Top Rope Senton [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate de Tozawa foi localizado em weeklyMatches, matchHistory ou upcomingMatches.",
          "resultado": "Não há resultado individual cadastrado; não significa que não tenha lutado.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "JD McDonagh",
    "brand": "raw",
    "division": "Masculino",
    "story": "Membro estratégico do Judgment Day.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito europeu",
          "periodo": "2006–2016 [A CONFERIR]",
          "paragrafos": [
            "JD McDonagh é um lutador irlandês que atuou no circuito europeu antes de chegar à WWE. Nomes de ringue, promoções, conquistas e datas exatas dessa fase devem ser confirmados em fontes biográficas confiáveis.",
            "O perfil atual do projeto não contém uma cronologia anterior à WWE; por isso, este período é registrado como contexto provisório e não como biografia verificada."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e Judgment Day",
          "periodo": "2017–2026 [A CONFERIR]",
          "paragrafos": [
            "McDonagh passou a competir na estrutura de desenvolvimento da WWE e integrou o NXT antes de atuar no elenco principal. Uma conquista do NXT Cruiserweight Championship é frequentemente associada à sua carreira, mas requer validação de datas e contagem.",
            "No roster local de dezembro de 2026, aparece no Raw como membro do Judgment Day. A rivalidade vigente registrada no projeto envolve o grupo e a resistência de Bayley, Stephanie Vaquer e LA Knight."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Bayley, Stephanie Vaquer e LA Knight / Judgment Day",
          "periodo": "Dezembro de 2026 (segundo o cadastro do projeto)",
          "resumo": "O resumo local descreve o Judgment Day interferindo no Raw. Em 7 de dezembro, Bayley e Stephanie Vaquer venceram Raquel Rodriguez e Roxanne Perez; Dominik Mysterio venceu LA Knight com ajuda de McDonagh, e Knight respondeu com um BFT.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: Dominik Mysterio vs. LA Knight; resultado descrito no feud local, placar individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Judgment Day",
          "membros": [
            "Liv Morgan",
            "Dominik Mysterio",
            "Raquel Rodriguez",
            "Roxanne Perez"
          ],
          "periodo": "Início e alterações de formação [A CONFERIR]–2026",
          "status": "Ativa no roster local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Cruiserweight Championship",
          "reinados": 1,
          "detalhes": "Conquista associada à carreira de McDonagh/Jordan Devlin; conferir a linhagem oficial e a nomenclatura do título.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2006 [A CONFERIR]",
          "evento": "Início de carreira indicado em biografias; confirmar a data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2017 [A CONFERIR]",
          "evento": "Passagem pela estrutura WWE/NXT UK; confirmar estreia e cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Listado no Raw como integrante do Judgment Day no roster do projeto.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Jordan Devlin [A CONFERIR]",
        "nomeDeRingue": "JD McDonagh (também conhecido como Jordan Devlin) [A CONFERIR]",
        "dataNascimento": "15/08/1990 [A CONFERIR]",
        "cidadeNatal": "Bray, Irlanda [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2006 [A CONFERIR]",
        "estreiaWWE": "2017 [A CONFERIR]",
        "finishers": [
          "Devlin Side [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "LA Knight (conforme resumo da rivalidade no projeto)",
          "resultado": "O resumo local registra vitória de Dominik Mysterio com ajuda de McDonagh; confirmar se McDonagh participou de combate oficial.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Liv Morgan",
    "brand": "raw",
    "division": "Feminino",
    "title": "Women's World Champion",
    "story": "Campeã Mundial Feminina do Raw.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e chegada ao elenco principal",
          "periodo": "2014–2017",
          "paragrafos": [
            "Liv Morgan, nome de ringue de Gionna Daddio, ingressou na WWE em 2014 e passou pelo NXT antes de estrear no elenco principal como integrante do grupo Riott Squad.",
            "No elenco principal, desenvolveu uma carreira individual na divisão feminina e passou por diferentes alianças. Datas de estreia e resultados de cada fase devem ser conferidos no arquivo oficial da WWE."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Títulos e Judgment Day",
          "periodo": "2018–2026",
          "paragrafos": [
            "Morgan conquistou títulos de duplas e títulos individuais, incluindo o Money in the Bank feminino. Em 2022, venceu o SmackDown Women's Championship após realizar o cash-in da pasta.",
            "A fase seguinte incluiu rivalidade com Rhea Ripley e associação ao Judgment Day. O roster local a lista como Campeã Mundial Feminina do Raw em 2026; esse reinado atual requer validação externa."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Ronda Rousey",
          "periodo": "2022",
          "resumo": "Rivalidade pelo SmackDown Women's Championship, com Morgan vencendo o título e enfrentando Rousey novamente. Confirmar datas e resultados na linhagem.",
          "lutasMarcantes": [
            "SummerSlam 2022 — SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Rhea Ripley",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Conflito associado à história do Judgment Day e a disputas por títulos femininos; cronologia e combates específicos a validar.",
          "lutasMarcantes": [
            "Combates pelo Women's World Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Becky Lynch",
          "periodo": "2024 [A CONFERIR]",
          "resumo": "Disputa pelo Women's World Championship; conferir estipulações e eventos envolvidos.",
          "lutasMarcantes": [
            "King and Queen of the Ring 2024 [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Riott Squad",
          "membros": [
            "Ruby Riott",
            "Sarah Logan"
          ],
          "periodo": "2017–2019 [A CONFERIR]",
          "status": "Encerrada",
          "revisaoPendente": true
        },
        {
          "nome": "Judgment Day",
          "membros": [
            "Rhea Ripley",
            "Dominik Mysterio",
            "Finn Bálor",
            "outros integrantes em períodos distintos"
          ],
          "periodo": "2024–2025 [A CONFERIR]",
          "status": "Aliança de período limitado; estado atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE SmackDown Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado em 2022 após o cash-in do Money in the Bank; confirmar duração e linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistou o título de duplas femininas; número de reinados e parceiras devem ser conferidos.",
          "revisaoPendente": true
        },
        {
          "titulo": "Money in the Bank feminino",
          "reinados": 1,
          "detalhes": "Venceu a luta em 2022 e realizou o cash-in pelo SmackDown Women's Championship.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's World Championship (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster do projeto a identifica como campeã no Raw; confirmar se o reinado ocorreu e sua linhagem antes de publicar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2014",
          "evento": "Assina com a WWE e começa a atuar no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Estreia no elenco principal como integrante do Riott Squad.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Vence o Money in the Bank e conquista o SmackDown Women's Championship via cash-in.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Retorna à programação após pausa e inicia uma história envolvendo Rhea Ripley e o Judgment Day; validar detalhes.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster local a lista como Campeã Mundial Feminina do Raw; status a confirmar.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Gionna Jene Daddio [A CONFERIR]",
        "nomeDeRingue": "Liv Morgan",
        "dataNascimento": "8 de junho de 1994 [A CONFERIR]",
        "cidadeNatal": "Morristown, Nova Jersey, Estados Unidos [A CONFERIR]",
        "altura": "1,60 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2014 [A CONFERIR]",
        "estreiaWWE": "2014 — NXT; elenco principal em 2017 [A CONFERIR]",
        "finishers": [
          "ObLIVion [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local de 2026",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Money in the Bank",
          "data": "2022 [A CONFERIR]",
          "adversario": "Ronda Rousey",
          "resultado": "Cash-in pelo SmackDown Women's Championship; confirmar sequência e resultado oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Liv Morgan foi vinculada automaticamente.",
          "resultado": "Cruzar resultados e histórico do projeto antes de adicionar combates recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Iyo Sky",
    "brand": "raw",
    "division": "Feminino",
    "title": "Women's Intercontinental Champion",
    "story": "Atual Campeã Intercontinental Feminina.",
    "wiki": {
      "historia": [
        {
          "era": "Carreira no Japão",
          "periodo": "2007–2018 [A CONFERIR]",
          "paragrafos": [
            "Iyo Sky, anteriormente conhecida como Io Shirai, construiu sua carreira no wrestling japonês e ganhou destaque em promoções independentes e na Stardom. Datas de estreia, títulos e mudanças de nome precisam ser comparadas às fontes originais.",
            "Seu estilo aéreo e técnico levou a lutas de destaque no Japão antes da assinatura com a WWE. A lista completa de campeonatos fora da WWE não é reproduzida aqui sem validação."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE: NXT e elenco principal",
          "periodo": "2018–2026",
          "paragrafos": [
            "Sky chegou ao NXT em 2018, conquistou o NXT Women's Championship e depois subiu ao elenco principal. Em 2023, venceu a luta Money in the Bank e realizou o cash-in pelo WWE Women's Championship.",
            "O cadastro do projeto registra Iyo como campeã intercontinental feminina desde 16 de novembro de 2026, após vencer Lyra Valkyria no Monday Night Raw. Esse reinado atual segue a fonte interna do site; a linhagem WWE deve ser consultada para publicação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Histórico completo a conferir",
          "periodo": "2018–2026 [A CONFERIR]",
          "resumo": "O cadastro de rivalidades do projeto não relaciona um feud individual para Iyo Sky. Não se deve interpretar a ausência de registro como ausência de rivalidades na carreira.",
          "lutasMarcantes": [
            "NXT Women's Championship e combates de título — oponentes/datas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Damage CTRL",
          "membros": [
            "Bayley",
            "Dakota Kai",
            "Iyo Sky"
          ],
          "periodo": "2022–2024 [A CONFERIR]",
          "status": "Histórica; datas de encerramento [A CONFERIR]",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's Intercontinental Championship",
          "reinados": 1,
          "detalhes": "O cadastro do projeto registra a conquista em 16/11/2026 contra Lyra Valkyria; validar reinado com a linhagem oficial.",
          "revisaoPendente": false
        },
        {
          "titulo": "WWE Women's Championship",
          "reinados": null,
          "detalhes": "Conquista após cash-in em 2023; número total de reinados e datas [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquista durante a passagem pelo NXT; datas e detalhes [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "Money in the Bank",
          "reinados": 1,
          "detalhes": "Vencedora da luta feminina em 2023; confirmar referência oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2007 [A CONFERIR]",
          "evento": "Início da carreira no Japão; confirmar estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Chegada ao NXT da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Vitória na luta Money in the Bank e cash-in pelo título feminino; confirmar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "16/11/2026",
          "evento": "Conquista do Women's Intercontinental Championship sobre Lyra Valkyria, conforme matchHistory local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Masami Odate [A CONFERIR]",
        "nomeDeRingue": "Iyo Sky (anteriormente Io Shirai) [A CONFERIR]",
        "dataNascimento": "08/05/1991 [A CONFERIR — verificar ano]",
        "cidadeNatal": "Kamakura, Japão [A CONFERIR]",
        "altura": "1,56 m [A CONFERIR]",
        "peso": "55 kg [A CONFERIR]",
        "estreiaWrestling": "[A CONFERIR]",
        "estreiaWWE": "2018 — NXT [A CONFERIR]",
        "finishers": [
          "Over the Moonsault [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "16/11/2026",
          "adversario": "Lyra Valkyria",
          "resultado": "Iyo Sky venceu e conquistou o WWE Women's Intercontinental Championship, conforme matchHistory do projeto.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Rhea Ripley",
    "brand": "raw",
    "division": "Feminino",
    "story": "Uma das maiores estrelas da WWE.",
    "wiki": {
      "historia": [
        {
          "era": "Início na WWE e NXT",
          "periodo": "2017–2020",
          "paragrafos": [
            "Rhea Ripley, nome de ringue de Demi Bennett, é uma lutadora australiana que participou do Mae Young Classic e avançou pelo NXT. Em 2019, conquistou o NXT Women's Championship e se tornou uma das figuras centrais da divisão.",
            "Também participou de combates intermarcas e do primeiro WarGames feminino do NXT. Datas e detalhes de cada aparição devem ser comparados com os arquivos oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e Judgment Day",
          "periodo": "2021–2026",
          "paragrafos": [
            "No elenco principal, conquistou o Raw Women's Championship e títulos de duplas femininas. Mais tarde, tornou-se integrante de destaque do Judgment Day e venceu o Royal Rumble feminino de 2023.",
            "Ripley conquistou o Women's World Championship na WrestleMania 39 e manteve posição central na divisão. O roster do projeto a lista no Raw em 2026; a condição de campeã atual não está indicada nesse registro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Charlotte Flair",
          "periodo": "2020–2023 [A CONFERIR]",
          "resumo": "Rivalidade por títulos femininos em diferentes fases, incluindo uma luta de alto perfil na WrestleMania 39.",
          "lutasMarcantes": [
            "WrestleMania 36 [A CONFERIR]",
            "WrestleMania 39 — SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Liv Morgan",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Conflito ligado ao Judgment Day e a disputas pelo Women's World Championship; validar a sequência exata.",
          "lutasMarcantes": [
            "Combates pelo Women's World Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Bianca Belair",
          "periodo": "2021–2022 [A CONFERIR]",
          "resumo": "Encontros em disputas importantes da divisão feminina; detalhes de rivalidade e resultados a confirmar.",
          "lutasMarcantes": [
            "WrestleMania 37 [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Judgment Day",
          "membros": [
            "Damian Priest",
            "Finn Bálor",
            "Dominik Mysterio",
            "integrantes em períodos distintos"
          ],
          "periodo": "2022–2024 [A CONFERIR]",
          "status": "Aliança histórica; saída/estado atual requer confirmação",
          "revisaoPendente": true
        },
        {
          "nome": "The Eradicator e aliados de Judgment Day",
          "membros": [
            "Membros variáveis do Judgment Day"
          ],
          "periodo": "2022–2024 [A CONFERIR]",
          "status": "Identidade de personagem/aliança; não tratar como grupo separado sem confirmação",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's World Championship",
          "reinados": null,
          "detalhes": "Conquistou o título mundial feminino após vencer Charlotte Flair na WrestleMania 39; total de reinados e duração a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Raw Women's Championship",
          "reinados": null,
          "detalhes": "Conquistou o cinturão antes da mudança de nomenclatura; quantidade de reinados a verificar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistou o título em 2019; data exata e duração a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistou o título de duplas femininas com Nikki A.S.H.; total de reinados e duração a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Royal Rumble feminino",
          "reinados": 1,
          "detalhes": "Vencedora da edição de 2023; confirmar a ficha oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2017",
          "evento": "Participa do Mae Young Classic e assina com a WWE; confirmar cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Conquista o NXT Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Conquista o Raw Women's Championship e o Women's Tag Team Championship; confirmar datas e parceira.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Vence o Royal Rumble feminino e conquista o Women's World Championship na WrestleMania 39.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista na brand Raw; não informa título atual.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Demi Bennett [A CONFERIR]",
        "nomeDeRingue": "Rhea Ripley",
        "dataNascimento": "11 de outubro de 1996 [A CONFERIR]",
        "cidadeNatal": "Adelaide, Austrália [A CONFERIR]",
        "altura": "1,70 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2013 [A CONFERIR]",
        "estreiaWWE": "2017 — Mae Young Classic [A CONFERIR]",
        "finishers": [
          "Riptide",
          "Prism Trap [A CONFERIR]"
        ],
        "musicaTema": "Demon in Your Dreams [A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 39",
          "data": "2023",
          "adversario": "Charlotte Flair",
          "resultado": "Disputa pelo SmackDown Women's Championship; confirmar estipulação e resultado na WWE.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Rhea Ripley vinculada automaticamente.",
          "resultado": "Consultar resultados do site antes de completar a lista de lutas.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Bianca Belair",
    "brand": "raw",
    "division": "Feminino",
    "story": "Atleta de força e velocidade no topo da divisão.",
    "wiki": {
      "historia": [
        {
          "era": "Da carreira atlética ao NXT",
          "periodo": "2016–2020 [A CONFERIR]",
          "paragrafos": [
            "Bianca Belair ingressou na WWE após uma trajetória esportiva universitária e iniciou sua formação no NXT. Desenvolveu uma personagem associada à força, velocidade e ao uso de sua longa trança como parte da apresentação.",
            "No NXT, disputou o NXT Women's Championship e participou de lutas importantes da divisão. Datas e resultados específicos dessa etapa precisam ser comparados com o arquivo oficial da WWE."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e grandes eventos",
          "periodo": "2020–2026 [A CONFERIR]",
          "paragrafos": [
            "Belair tornou-se uma das principais estrelas da divisão feminina do elenco principal. Venceu a Royal Rumble feminina de 2021 e derrotou Sasha Banks na WrestleMania 37 pelo SmackDown Women's Championship.",
            "O perfil do projeto a descreve como atleta de força e velocidade no topo da divisão, mas não lista títulos atuais nem lutas de 2026. A cronologia recente, os reinados e as lutas marcantes precisam ser completados com fontes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Sasha Banks",
          "periodo": "2021 [A CONFERIR]",
          "resumo": "Rivalidade pelo SmackDown Women's Championship que culminou na luta da WrestleMania 37. Confirmar datas e sequência completa de combates.",
          "lutasMarcantes": [
            "WrestleMania 37 — data e resultado oficial [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Alianças e duplas a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "O roster local não registra uma aliança atual para Bianca; histórico a pesquisar.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "SmackDown Women's Championship",
          "reinados": 1,
          "detalhes": "Conquista sobre Sasha Banks na WrestleMania 37; verificar duração e nome vigente do título à época.",
          "revisaoPendente": true
        },
        {
          "titulo": "Women's Royal Rumble",
          "reinados": 1,
          "detalhes": "Vencedora em 2021; confirmar ficha oficial do evento.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2016 [A CONFERIR]",
          "evento": "Ingresso na WWE/NXT; confirmar a data de estreia em ringue.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Vence a Royal Rumble feminina e conquista o SmackDown Women's Championship na WrestleMania 37; validar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster do projeto a lista no Raw, sem título atual cadastrado.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Bianca Blair [A CONFERIR]",
        "nomeDeRingue": "Bianca Belair",
        "dataNascimento": "09/04/1989 [A CONFERIR]",
        "cidadeNatal": "Knoxville, Tennessee, EUA [A CONFERIR]",
        "altura": "1,70 m [A CONFERIR]",
        "peso": "75 kg [A CONFERIR]",
        "estreiaWrestling": "2016 — NXT [A CONFERIR]",
        "estreiaWWE": "2016 — NXT [A CONFERIR]",
        "finishers": [
          "KOD / Kiss of Death [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 37",
          "data": "2021 [A CONFERIR]",
          "adversario": "Sasha Banks",
          "resultado": "Belair venceu e conquistou o SmackDown Women's Championship; confirmar placar e data exata.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhum combate recente foi localizado para Bianca nas listas de resultados do projeto.",
          "resultado": "Sem registro local; não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Becky Lynch",
    "brand": "raw",
    "division": "Feminino",
    "story": "Ex-campeã mundial no Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito europeu e chegada à WWE",
          "periodo": "2002–2015 [A CONFERIR]",
          "paragrafos": [
            "Rebecca Quin começou a lutar no circuito independente europeu sob o nome Rebecca Knox antes de assinar com a WWE. Após um período afastada do wrestling, retornou aos ringues e ingressou no NXT em 2013.",
            "No NXT, desenvolveu a personagem que levaria ao elenco principal. A data de estreia profissional, o intervalo da lesão e os detalhes da assinatura devem ser confirmados em fontes biográficas."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e The Man",
          "periodo": "2015–2026 [A CONFERIR]",
          "paragrafos": [
            "Lynch estreou no elenco principal em 2015 e construiu rivalidades pelo título feminino. A personagem The Man tornou-se central após sua popularidade crescer entre 2018 e 2019.",
            "O cadastro local a lista no Raw como ex-campeã mundial e registra uma disputa contra Liv Morgan no Survivor Series de 2026. O resultado e o histórico completo do período recente ainda exigem confirmação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Charlotte Flair",
          "periodo": "2018–2019 [A CONFERIR]",
          "resumo": "Rivalidade de longa duração na divisão feminina que culminou em combates de alto destaque, incluindo a disputa pelo título no caminho para a WrestleMania 35.",
          "lutasMarcantes": [
            "WrestleMania 35 — luta pelo título feminino [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Liv Morgan",
          "periodo": "2026 (conforme roster local)",
          "resumo": "O cadastro do projeto registra Becky como desafiante em disputa pelo cinturão contra Liv Morgan no Survivor Series 2026; confirmar resultado e detalhes do combate.",
          "lutasMarcantes": [
            "Survivor Series 2026 — resultado e stipulation [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Alianças e duplas a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "O roster local não registra uma aliança atual para Becky; histórico a pesquisar.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's Championship / Raw Women's Championship",
          "reinados": null,
          "detalhes": "Lynch conquistou campeonatos femininos da WWE em diferentes fases; quantidade, nomenclaturas e datas precisam ser apuradas pela linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Títulos de duplas femininas associados à carreira; quantidade de reinados e parceiras [A CONFERIR].",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2002 [A CONFERIR]",
          "evento": "Início da carreira profissional; confirmar data e nome de ringue.",
          "revisaoPendente": true
        },
        {
          "ano": "2013",
          "evento": "Chegada ao NXT da WWE; confirmar data da estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Estreia no elenco principal da WWE; confirmar data e combate.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster do projeto a lista no Raw e registra participação em rivalidade com Liv Morgan.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Rebecca Quin [A CONFERIR]",
        "nomeDeRingue": "Becky Lynch",
        "dataNascimento": "30/01/1987 [A CONFERIR]",
        "cidadeNatal": "Limerick, Irlanda [A CONFERIR]",
        "altura": "1,68 m [A CONFERIR]",
        "peso": "61 kg [A CONFERIR]",
        "estreiaWrestling": "2002 [A CONFERIR]",
        "estreiaWWE": "2013 — NXT [A CONFERIR]",
        "finishers": [
          "Dis-arm-her",
          "Manhandle Slam [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Survivor Series",
          "data": "2026 [A CONFERIR]",
          "adversario": "Liv Morgan",
          "resultado": "O roster local confirma a disputa pelo cinturão, mas não informa resultado ou stipulation.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Bayley",
    "brand": "raw",
    "division": "Feminino",
    "story": "Aliada de Stephanie Vaquer contra o Judgment Day.",
    "wiki": {
      "historia": [
        {
          "era": "NXT: construção da personagem",
          "periodo": "2012–2016 [A CONFERIR]",
          "paragrafos": [
            "Bayley assinou com a WWE e iniciou sua trajetória televisiva no NXT, onde construiu uma personagem popular e conquistou o NXT Women's Championship. Os detalhes e datas da conquista devem ser verificados em registros da WWE.",
            "A rivalidade com Sasha Banks e o combate no NXT TakeOver: Brooklyn são marcos frequentemente citados dessa fase, mas as datas e resultados precisam de conferência antes de serem tratados como ficha definitiva."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal, títulos e alianças",
          "periodo": "2016–2026",
          "paragrafos": [
            "No elenco principal, Bayley conquistou títulos individuais e de duplas e integrou grupos como Damage CTRL. O total de reinados e a cronologia de cada aliança não são resumidos sem consulta às fontes oficiais.",
            "No cadastro de dezembro de 2026, aparece no Raw como parceira de Stephanie Vaquer contra o Judgment Day e como vencedora de uma luta de contender em 14 de dezembro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Sasha Banks",
          "periodo": "2015–2020 [A CONFERIR]",
          "resumo": "Rivalidade e parceria recorrentes desde o NXT até o elenco principal, com disputas pelos títulos femininos e de duplas. Datas e sequência de combates [A CONFERIR].",
          "lutasMarcantes": [
            "NXT TakeOver: Brooklyn — data e resultado [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Judgment Day",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "Bayley e Stephanie Vaquer são descritas como oposição ao grupo. O histórico local registra vitória da dupla sobre Raquel Rodriguez e Roxanne Perez em 7 de dezembro.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: Bayley & Stephanie Vaquer venceram Raquel Rodriguez & Roxanne Perez"
          ],
          "revisaoPendente": false
        }
      ],
      "aliancas": [
        {
          "nome": "Bayley & Stephanie Vaquer",
          "membros": [
            "Stephanie Vaquer"
          ],
          "periodo": "Dezembro de 2026 (cadastro local)",
          "status": "Ativa no cadastro do projeto",
          "revisaoPendente": false
        },
        {
          "nome": "Damage CTRL",
          "membros": [
            "Iyo Sky",
            "Dakota Kai"
          ],
          "periodo": "2022–2024 [A CONFERIR]",
          "status": "Histórica; datas e formação completa [A CONFERIR]",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's Championship",
          "reinados": null,
          "detalhes": "Bayley conquistou títulos femininos individuais na WWE; quantidade, nomenclaturas históricas e datas [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquista na fase NXT; datas e duração do reinado [A CONFERIR].",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistas em duplas; total de reinados e parceiras [A CONFERIR].",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2012 [A CONFERIR]",
          "evento": "Entrada na WWE/NXT; confirmar data da estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2015 [A CONFERIR]",
          "evento": "Conquista do NXT Women's Championship; confirmar evento e data.",
          "revisaoPendente": true
        },
        {
          "ano": "2022–2024 [A CONFERIR]",
          "evento": "Integra Damage CTRL; confirmar período exato.",
          "revisaoPendente": true
        },
        {
          "ano": "07/12/2026",
          "evento": "Bayley e Stephanie Vaquer venceram Raquel Rodriguez e Roxanne Perez, conforme matchHistory local.",
          "revisaoPendente": false
        },
        {
          "ano": "14/12/2026",
          "evento": "Bayley venceu Stephanie Vaquer e tornou-se #1 contender ao WWE Women's World Championship, conforme weeklyMatches local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Pamela Rose Martinez [A CONFERIR]",
        "nomeDeRingue": "Bayley",
        "dataNascimento": "15/06/1989 [A CONFERIR]",
        "cidadeNatal": "San Jose, Califórnia, EUA [A CONFERIR]",
        "altura": "1,68 m [A CONFERIR]",
        "peso": "60 kg [A CONFERIR]",
        "estreiaWrestling": "[A CONFERIR]",
        "estreiaWWE": "2012 — NXT [A CONFERIR]",
        "finishers": [
          "Rose Plant",
          "Bayley-to-Belly [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "Raquel Rodriguez & Roxanne Perez",
          "resultado": "Bayley e Stephanie Vaquer venceram a luta de duplas feminina, conforme matchHistory local.",
          "revisaoPendente": false
        },
        {
          "evento": "Monday Night Raw",
          "data": "14/12/2026",
          "adversario": "Stephanie Vaquer",
          "resultado": "Bayley venceu e tornou-se #1 contender ao WWE Women's World Championship, conforme weeklyMatches local.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "AJ Lee",
    "brand": "raw",
    "division": "Feminino",
    "story": "Ícone de retorno impactante ao Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Início e ascensão na WWE",
          "periodo": "2007–2015 [A CONFERIR]",
          "paragrafos": [
            "April Mendez construiu a carreira no circuito independente antes de ingressar no sistema de desenvolvimento da WWE. No elenco principal, AJ Lee ganhou destaque por histórias centradas em sua personalidade imprevisível e por rivalidades na divisão feminina.",
            "Conquistou o Divas Championship e participou de histórias com nomes como Kaitlyn e as Bella Twins. Número de reinados, datas e sequência de feuds devem ser confirmados pela WWE."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Retorno indicado pelo cadastro do projeto",
          "periodo": "2026 [A CONFERIR]",
          "paragrafos": [
            "O roster local descreve AJ Lee como um retorno impactante ao Raw em 2026. Essa informação reflete apenas o estado configurado no projeto e ainda precisa de fonte oficial para confirmação.",
            "Não foram acrescentadas lutas, rivalidades ou resultados de retorno sem correspondência verificável nos dados do site."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Kaitlyn",
          "periodo": "2012–2013 [A CONFERIR]",
          "resumo": "Rivalidade pelo Divas Championship associada à fase de maior destaque de AJ Lee na WWE; confirmar cronologia, stipulations e resultados.",
          "lutasMarcantes": [
            "Disputa pelo Divas Championship — datas e resultados [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Alianças e duplas a verificar",
          "membros": [],
          "periodo": "[A CONFERIR]",
          "status": "O roster local não registra uma aliança atual para AJ Lee; histórico a pesquisar.",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Divas Championship",
          "reinados": null,
          "detalhes": "AJ Lee conquistou o Divas Championship; quantidade e datas dos reinados [A CONFERIR] na linhagem oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2007 [A CONFERIR]",
          "evento": "Início da carreira profissional; confirmar data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2009 [A CONFERIR]",
          "evento": "Entrada na FCW/WWE; confirmar data de estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2015 [A CONFERIR]",
          "evento": "Afastamento dos ringues da WWE; confirmar data oficial.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Retorno mencionado no roster do projeto; confirmação oficial pendente.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "April Jeanette Mendez [A CONFERIR]",
        "nomeDeRingue": "AJ Lee",
        "dataNascimento": "19/03/1987 [A CONFERIR]",
        "cidadeNatal": "Union City, Nova Jersey, EUA [A CONFERIR]",
        "altura": "1,57 m [A CONFERIR]",
        "peso": "52 kg [A CONFERIR]",
        "estreiaWrestling": "2007 [A CONFERIR]",
        "estreiaWWE": "2009 — FCW [A CONFERIR]",
        "finishers": [
          "Black Widow",
          "Shining Wizard [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados do projeto",
          "data": "Até 15/12/2026",
          "adversario": "Nenhuma luta de AJ Lee foi localizada nos registros do projeto.",
          "resultado": "Sem resultado local cadastrado; a ausência de registro não significa ausência de combates.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Stephanie Vaquer",
    "brand": "raw",
    "division": "Feminino",
    "story": "Estrela chilena em ascensão meteórica.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito latino-americano e Japão",
          "periodo": "2009–2024 [A CONFERIR]",
          "paragrafos": [
            "Stephanie Vaquer é uma lutadora chilena que construiu carreira em circuitos da América Latina e do Japão antes de chegar à WWE. Promoções, campeonatos e datas exatas dessa trajetória precisam ser checados em fontes biográficas.",
            "Sua carreira internacional antecede a contratação pela WWE; este resumo não atribui números de reinados nem resultados fora do banco de dados do projeto sem documentação."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e Raw",
          "periodo": "2024–2026 [A CONFERIR]",
          "paragrafos": [
            "Vaquer ingressou na WWE e passou pelo NXT antes de ser associada ao elenco principal. Datas de estreia, títulos e a transição de brand exigem confirmação por fontes oficiais.",
            "No roster local de dezembro de 2026, está no Raw e forma dupla com Bayley contra o Judgment Day. O arquivo também registra a derrota para Bayley em 14 de dezembro, em luta que definiu a desafiante ao WWE Women's World Championship."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The Judgment Day",
          "periodo": "Dezembro de 2026 (cadastro local)",
          "resumo": "O resumo do projeto descreve Bayley e Vaquer resistindo às interferências do Judgment Day. A dupla venceu Raquel Rodriguez e Roxanne Perez em 7 de dezembro.",
          "lutasMarcantes": [
            "Raw — 07/12/2026: Bayley & Stephanie Vaquer venceram Raquel Rodriguez & Roxanne Perez"
          ],
          "revisaoPendente": false
        },
        {
          "oponente": "Bayley",
          "periodo": "14/12/2026 (cadastro local)",
          "resumo": "Bayley venceu Vaquer em luta para definir a #1 contender ao WWE Women's World Championship, conforme weeklyMatches do projeto.",
          "lutasMarcantes": [
            "Raw — 14/12/2026: Bayley venceu Stephanie Vaquer"
          ],
          "revisaoPendente": false
        }
      ],
      "aliancas": [
        {
          "nome": "Bayley & Stephanie Vaquer",
          "membros": [
            "Bayley"
          ],
          "periodo": "Dezembro de 2026 (cadastro local)",
          "status": "Parceria ativa no cadastro do projeto",
          "revisaoPendente": false
        }
      ],
      "titulos": [
        {
          "titulo": "Conquistas anteriores à WWE",
          "reinados": null,
          "detalhes": "Não listadas sem fonte verificável. Conferir os títulos de Vaquer em promoções latino-americanas e japonesas.",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos WWE",
          "reinados": null,
          "detalhes": "O roster local não aponta título atual para Vaquer; histórico de conquistas WWE a verificar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2009 [A CONFERIR]",
          "evento": "Início de carreira indicado em fontes biográficas; confirmar estreia e país.",
          "revisaoPendente": true
        },
        {
          "ano": "2024 [A CONFERIR]",
          "evento": "Chegada à WWE/NXT; confirmar data e torneio/estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "07/12/2026",
          "evento": "Vitória em dupla com Bayley sobre Raquel Rodriguez e Roxanne Perez, conforme matchHistory local.",
          "revisaoPendente": false
        },
        {
          "ano": "14/12/2026",
          "evento": "Derrota para Bayley em luta de contender, conforme weeklyMatches local.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Stephanie Vaquer [A CONFERIR]",
        "nomeDeRingue": "Stephanie Vaquer",
        "dataNascimento": "29/03/1993 [A CONFERIR]",
        "cidadeNatal": "Santiago, Chile [A CONFERIR]",
        "altura": "1,65 m [A CONFERIR]",
        "peso": "60 kg [A CONFERIR]",
        "estreiaWrestling": "2009 [A CONFERIR]",
        "estreiaWWE": "2024 [A CONFERIR]",
        "finishers": [
          "Dragon Suplex [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster do projeto",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "07/12/2026",
          "adversario": "Raquel Rodriguez & Roxanne Perez",
          "resultado": "Stephanie Vaquer e Bayley venceram a luta de duplas feminina, conforme matchHistory local.",
          "revisaoPendente": false
        },
        {
          "evento": "Monday Night Raw",
          "data": "14/12/2026",
          "adversario": "Bayley",
          "resultado": "Bayley venceu e tornou-se #1 contender ao WWE Women's World Championship, conforme weeklyMatches local.",
          "revisaoPendente": false
        }
      ]
    }
  },
  {
    "name": "Raquel Rodriguez",
    "brand": "raw",
    "division": "Feminino",
    "story": "Força física do Judgment Day.",
    "wiki": {
      "historia": [
        {
          "era": "WWE NXT",
          "periodo": "2016–2022",
          "paragrafos": [
            "Raquel Rodriguez, nome de ringue de Victoria González, ingressou na WWE e desenvolveu sua carreira no NXT. Ganhou destaque ao lado de Dakota Kai e conquistou o NXT Women's Tag Team Championship.",
            "Em 2021, venceu o NXT Women's Championship, consolidando sua posição na divisão. Datas exatas, número de reinados e duração devem ser confirmados nas linhagens oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal",
          "periodo": "2022–2026",
          "paragrafos": [
            "Após a transição ao elenco principal, competiu em ambas as brands e conquistou o WWE Women's Tag Team Championship com diferentes parceiras. Também teve uma aliança de tela com Liv Morgan.",
            "O roster local a lista no Raw e a descreve como força física do Judgment Day. A participação e o estado atual dessa aliança devem ser verificados em fontes recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Dakota Kai",
          "periodo": "2020–2022 [A CONFERIR]",
          "resumo": "A relação evoluiu de parceria no NXT para conflito em diferentes histórias; confirmar os períodos e combates específicos.",
          "lutasMarcantes": [
            "NXT Women's Championship — disputa [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Liv Morgan e equipes da divisão",
          "periodo": "2022–2024 [A CONFERIR]",
          "resumo": "Raquel atuou ao lado de Liv Morgan em uma fase e também enfrentou equipes na disputa pelos títulos de duplas; adversárias específicas a validar.",
          "lutasMarcantes": [
            "WWE Women's Tag Team Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Rhea Ripley",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Disputas individuais e de duplas podem ter ocorrido, mas esta ficha não fixa uma rivalidade ou resultados sem confirmação.",
          "lutasMarcantes": [
            "Combate específico [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Raquel González e Dakota Kai",
          "membros": [
            "Dakota Kai"
          ],
          "periodo": "2020–2021 [A CONFERIR]",
          "status": "Encerrada como dupla regular",
          "revisaoPendente": true
        },
        {
          "nome": "Raquel Rodriguez e Liv Morgan",
          "membros": [
            "Liv Morgan"
          ],
          "periodo": "2022–2023 [A CONFERIR]",
          "status": "Dupla de período limitado; confirmar datas",
          "revisaoPendente": true
        },
        {
          "nome": "Judgment Day",
          "membros": [
            "Membros variáveis da facção"
          ],
          "periodo": "2026 — informação do roster local",
          "status": "Associada segundo o roster do projeto; integração e status não verificados",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado no NXT em 2021; data e duração do reinado a conferir.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado com Dakota Kai; quantidade de reinados e período devem ser verificados.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado com diferentes parceiras no elenco principal; contagem e parceiras requerem conferência oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2016",
          "evento": "Ingressa na WWE e inicia trajetória no NXT; confirmar a estreia em ringue.",
          "revisaoPendente": true
        },
        {
          "ano": "2020–2021",
          "evento": "Forma parceria com Dakota Kai e conquista títulos de duplas do NXT; validar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Conquista o NXT Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Transição para o elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster do projeto a lista no Raw e a associa ao Judgment Day; confirmar status.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Victoria González [A CONFERIR]",
        "nomeDeRingue": "Raquel Rodriguez (anteriormente Raquel González) [A CONFERIR]",
        "dataNascimento": "12 de janeiro de 1991 [A CONFERIR]",
        "cidadeNatal": "La Feria, Texas, Estados Unidos [A CONFERIR]",
        "altura": "1,83 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2016 [A CONFERIR]",
        "estreiaWWE": "2016 — NXT [A CONFERIR]",
        "finishers": [
          "Tejana Bomb [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT TakeOver: Stand & Deliver",
          "data": "2021 [A CONFERIR]",
          "adversario": "Io Shirai",
          "resultado": "Disputa pelo NXT Women's Championship; confirmar data e resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Raquel Rodriguez foi vinculada automaticamente.",
          "resultado": "Consultar resultados e histórico para associar combates cadastrados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Roxanne Perez",
    "brand": "raw",
    "division": "Feminino",
    "story": "Jovem prodígio do Judgment Day.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente",
          "periodo": "2018–2022 [A CONFERIR]",
          "paragrafos": [
            "Roxanne Perez, nome de ringue de Carla Gonzalez, começou a competir ainda jovem no circuito independente dos Estados Unidos, usando também o nome Rok-C. Ganhou destaque fora da WWE e conquistou títulos em promoções independentes.",
            "Os registros de estreia, nomes de cinturões e duração de reinados dessa fase variam entre bases de dados e precisam ser conferidos antes de uma biografia definitiva."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE NXT",
          "periodo": "2022–2025 [A CONFERIR]",
          "paragrafos": [
            "Perez chegou ao NXT em 2022 e rapidamente passou a disputar títulos. Conquistou o NXT Women's Championship e participou de rivalidades com Cora Jade, Mandy Rose e outras competidoras da divisão.",
            "Também integrou o grupo de desenvolvimento Chase University em histórias do NXT. A cronologia de reinados, lesões e retornos deve ser validada na WWE."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e roster local",
          "periodo": "2025–2026",
          "paragrafos": [
            "Após a passagem pelo NXT, passou a competir no elenco principal. O roster local a lista no Raw e a associa ao Judgment Day; não há detalhes recentes confirmados neste registro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Cora Jade",
          "periodo": "2022–2023 [A CONFERIR]",
          "resumo": "A parceria e a rivalidade entre Perez e Jade foram parte de histórias centrais do NXT; confirmar a sequência e os resultados.",
          "lutasMarcantes": [
            "NXT — disputa por títulos femininos [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Mandy Rose",
          "periodo": "2022",
          "resumo": "Conflito pelo NXT Women's Championship que culminou na conquista do título por Perez; validar o evento e a data exata.",
          "lutasMarcantes": [
            "NXT — NXT Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Judgment Day",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster local a associa ao grupo; não especifica adversários ou rivalidades em curso.",
          "lutasMarcantes": [
            "Combates não identificados nos dados do projeto [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Dupla com Cora Jade",
          "membros": [
            "Cora Jade"
          ],
          "periodo": "2022 [A CONFERIR]",
          "status": "Encerrada após conflito de história",
          "revisaoPendente": true
        },
        {
          "nome": "Chase University",
          "membros": [
            "Andre Chase",
            "Duke Hudson",
            "Thea Hail; composição variável"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Aliança de história; participação e duração a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Women's Championship",
          "reinados": null,
          "detalhes": "Conquistou o título no NXT; número de reinados e duração devem ser confirmados na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Há registro de conquista em dupla no NXT; parceira, período e contagem a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos do circuito independente",
          "reinados": null,
          "detalhes": "Competiu como Rok-C e conquistou títulos fora da WWE; nomes e quantidades não foram registrados sem fonte verificável.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2018 [A CONFERIR]",
          "evento": "Começa a competir no circuito independente como Rok-C.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Ingressa no NXT e passa a disputar títulos da divisão feminina.",
          "revisaoPendente": true
        },
        {
          "ano": "2022–2023",
          "evento": "Conquista o NXT Women's Championship e desenvolve rivalidade com Cora Jade; confirmar datas e resultados.",
          "revisaoPendente": true
        },
        {
          "ano": "2025–2026 [A CONFERIR]",
          "evento": "Passa ao elenco principal; cadastro local a lista no Raw.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Carla Gonzalez [A CONFERIR]",
        "nomeDeRingue": "Roxanne Perez (anteriormente Rok-C) [A CONFERIR]",
        "dataNascimento": "5 de novembro de 2001 [A CONFERIR]",
        "cidadeNatal": "Laredo, Texas, Estados Unidos [A CONFERIR]",
        "altura": "1,55 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2018 [A CONFERIR]",
        "estreiaWWE": "2022 — NXT [A CONFERIR]",
        "finishers": [
          "Pop Rox [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — disputa pelo NXT Women's Championship",
          "data": "2022–2023 [A CONFERIR]",
          "adversario": "Mandy Rose / Cora Jade",
          "resultado": "Não atribuir resultado sem validar cada combate e sua estipulação.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Roxanne Perez vinculado automaticamente.",
          "resultado": "Cruzar weeklyMatches e matchHistory antes de registrar resultados recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Lyra Valkyria",
    "brand": "raw",
    "division": "Feminino",
    "story": "Vencedora por submissão no último Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito europeu e NXT UK",
          "periodo": "2015–2020 [A CONFERIR]",
          "paragrafos": [
            "Lyra Valkyria, nome de ringue de Valkyrie Cain, é uma lutadora irlandesa que desenvolveu a carreira no circuito europeu antes de ingressar na WWE. Competiu no NXT UK e no NXT, com estilo baseado em agilidade e ataques aéreos.",
            "A data de estreia profissional, promoções em que atuou e a cronologia do contrato precisam de confirmação em fontes biográficas."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e ascensão ao elenco principal",
          "periodo": "2021–2026",
          "paragrafos": [
            "No NXT, conquistou o NXT Women's Championship em 2023 e competiu em histórias de duplas com Tatum Paxley. Posteriormente passou ao elenco principal e continuou na divisão feminina.",
            "O cadastro do projeto a relaciona ao Raw e registra uma vitória por submissão em um Raw, sem data nem adversária. O resultado deve ser identificado antes de ser descrito como marco."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Becky Lynch",
          "periodo": "2023",
          "resumo": "Valkyria derrotou Lynch para conquistar o NXT Women's Championship; confirmar detalhes da luta e da sequência.",
          "lutasMarcantes": [
            "NXT — NXT Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Tatum Paxley",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "A história começou como parceria e evoluiu para conflito no NXT; validar o período e os combates.",
          "lutasMarcantes": [
            "NXT — confronto de dupla [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roster feminino do Raw",
          "periodo": "2026 — cadastro local",
          "resumo": "O projeto a identifica no Raw, mas não contém adversária ou rivalidade individual confirmada.",
          "lutasMarcantes": [
            "Raw — vitória por submissão, oponente e data não informadas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Parceria com Tatum Paxley",
          "membros": [
            "Tatum Paxley"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Parceria de história no NXT; situação encerrada ou atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado contra Becky Lynch em 2023; duração e data exata a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "O cadastro local não registra conquistas neste título; verificar a linhagem oficial antes de acrescentar um reinado.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2015 [A CONFERIR]",
          "evento": "Início aproximado da carreira no circuito europeu; confirmar estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Ingressa na WWE e compete no NXT UK; validar a data.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Conquista o NXT Women's Championship contra Becky Lynch.",
          "revisaoPendente": true
        },
        {
          "ano": "2024–2026 [A CONFERIR]",
          "evento": "Transição ao elenco principal; roster local a lista no Raw.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Valkyrie Cain [A CONFERIR]",
        "nomeDeRingue": "Lyra Valkyria",
        "dataNascimento": "23 de outubro de 1996 [A CONFERIR]",
        "cidadeNatal": "Dublin, Irlanda [A CONFERIR]",
        "altura": "1,68 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2015 [A CONFERIR]",
        "estreiaWWE": "2020 — NXT UK [A CONFERIR]",
        "finishers": [
          "Nightwing [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — NXT Women's Championship",
          "data": "2023 [A CONFERIR]",
          "adversario": "Becky Lynch",
          "resultado": "Vitória de Valkyria pelo título; confirmar data e estipulação oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Monday Night Raw",
          "data": "[A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "O roster do projeto informa vitória por submissão, mas não identifica o combate.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Asuka",
    "brand": "raw",
    "division": "Feminino",
    "story": "Veterana temida por sua trocação.",
    "wiki": {
      "historia": [
        {
          "era": "Carreira no Japão e circuito internacional",
          "periodo": "2004–2015",
          "paragrafos": [
            "Asuka, nome de ringue de Kanako Urai, começou a carreira no Japão e competiu sob diferentes nomes antes de adotar a persona pela qual ficou conhecida. Também trabalhou em promoções internacionais e desenvolveu um estilo que combina golpes de submissão, chutes e strikes.",
            "A biografia detalhada das promoções e títulos conquistados antes da WWE requer consulta a fontes japonesas e registros oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e invencibilidade",
          "periodo": "2015–2017",
          "paragrafos": [
            "Asuka assinou com a WWE em 2015 e construiu uma longa sequência sem derrotas no NXT. Conquistou o NXT Women's Championship e encerrou o reinado ao deixar o título vago por lesão.",
            "A contagem exata da sequência e a duração do reinado são frequentemente reportadas com critérios diferentes e devem ser confirmadas antes da publicação."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e títulos",
          "periodo": "2017–2026",
          "paragrafos": [
            "No elenco principal, venceu o primeiro Royal Rumble feminino, o Money in the Bank feminino e títulos principais e de duplas. Também formou alianças com Kairi Sane e outros nomes da divisão.",
            "O roster local a lista no Raw. Não há nele um título atual atribuído a Asuka; registrar o estado de 2026 apenas após consulta a fontes recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Charlotte Flair",
          "periodo": "2018–2020 [A CONFERIR]",
          "resumo": "Disputas por títulos femininos em diferentes fases do elenco principal; conferir a cronologia e os combates principais.",
          "lutasMarcantes": [
            "WrestleMania 34 — SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Becky Lynch",
          "periodo": "2018–2019 [A CONFERIR]",
          "resumo": "Conflito pela divisão feminina e pelo SmackDown Women's Championship; validar datas e resultados.",
          "lutasMarcantes": [
            "Royal Rumble 2019 — disputa pelo SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Bayley",
          "periodo": "2017–2020 [A CONFERIR]",
          "resumo": "Adversárias em rivalidades por títulos no NXT e no elenco principal; lutas específicas requerem fonte.",
          "lutasMarcantes": [
            "NXT Women's Championship / SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Kabuki Warriors",
          "membros": [
            "Kairi Sane"
          ],
          "periodo": "2019–2020; retornos posteriores [A CONFERIR]",
          "status": "Dupla de períodos distintos; status atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Damage CTRL",
          "membros": [
            "Bayley",
            "Dakota Kai",
            "IYO SKY; composição variável"
          ],
          "periodo": "2022–2023 [A CONFERIR]",
          "status": "Aliança histórica; participação e duração de Asuka a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Raw Women's Championship / Women's World Championship",
          "reinados": null,
          "detalhes": "Conquistou o cinturão feminino do Raw; nomes, contagem e relação com a nomenclatura atual devem ser conferidos na linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE SmackDown Women's Championship",
          "reinados": null,
          "detalhes": "Conquistou o título em mais de uma fase da carreira; quantidade e duração a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado durante a passagem pelo NXT; duração exata a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistou títulos de duplas femininas, inclusive como Kabuki Warriors; total de reinados e parceiras a conferir.",
          "revisaoPendente": true
        },
        {
          "titulo": "Royal Rumble feminino e Money in the Bank feminino",
          "reinados": 1,
          "detalhes": "Venceu o Royal Rumble feminino de 2018 e o Money in the Bank feminino de 2020; confirmar registros oficiais.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2004",
          "evento": "Início da carreira profissional no Japão; validar a data e os primeiros nomes de ringue.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Transição ao elenco principal após deixar vago o NXT Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Vence o primeiro Royal Rumble feminino.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Vence o Money in the Bank feminino e conquista o Raw Women's Championship; validar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no Raw; título e atividade atual não estão confirmados.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Kanako Urai [A CONFERIR]",
        "nomeDeRingue": "Asuka",
        "dataNascimento": "26 de setembro de 1981 [A CONFERIR]",
        "cidadeNatal": "Osaka, Japão [A CONFERIR]",
        "altura": "1,60 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2004 [A CONFERIR]",
        "estreiaWWE": "2015 — NXT [A CONFERIR]",
        "finishers": [
          "Asuka Lock",
          "Empress Impact [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 34",
          "data": "2018",
          "adversario": "Charlotte Flair",
          "resultado": "Disputa pelo SmackDown Women's Championship; confirmar detalhes e resultado oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate recente de Asuka vinculado automaticamente.",
          "resultado": "Consultar dados locais antes de acrescentar lutas de 2026.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Naomi",
    "brand": "raw",
    "division": "Feminino",
    "story": "Atleta explosiva da divisão feminina.",
    "wiki": {
      "historia": [
        {
          "era": "Início na WWE e Funkadactyls",
          "periodo": "2009–2014 [A CONFERIR]",
          "paragrafos": [
            "Naomi, nome de ringue de Trinity Fatu, ingressou no sistema de desenvolvimento da WWE após participar de competições de dança e entretenimento esportivo. Estreou no elenco principal como integrante das Funkadactyls, ao lado de Cameron.",
            "A passagem inicial incluiu participação em histórias de duplas e evolução gradual para a divisão individual. Datas e marcos específicos precisam de confirmação."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Campeonatos e retorno à WWE",
          "periodo": "2015–2026",
          "paragrafos": [
            "Naomi conquistou o SmackDown Women's Championship em 2017 e o Women's Tag Team Championship em diferentes parcerias. As conquistas e resultados de outras lutas de escada não foram registrados sem verificação.",
            "Após um período fora da WWE, retornou em 2024 e participou de histórias e disputas por títulos. O roster local a relaciona ao SmackDown; seu estado em dezembro de 2026 precisa ser atualizado com fontes oficiais."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Alexa Bliss",
          "periodo": "2017 [A CONFERIR]",
          "resumo": "Disputa pelo SmackDown Women's Championship que incluiu a conquista do título por Naomi; conferir a cronologia e as lutas.",
          "lutasMarcantes": [
            "WrestleMania 33 — SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Carmella",
          "periodo": "2017–2018 [A CONFERIR]",
          "resumo": "Rivalidade na divisão feminina do SmackDown; confirmar os encontros e resultados mais relevantes.",
          "lutasMarcantes": [
            "SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Bayley e a divisão feminina",
          "periodo": "2020–2023 [A CONFERIR]",
          "resumo": "Participou de disputas pelo título feminino e do Money in the Bank. Adversárias e combates individuais devem ser checados antes de fixar uma rivalidade.",
          "lutasMarcantes": [
            "Money in the Bank 2023 — luta de escadas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Funkadactyls",
          "membros": [
            "Cameron"
          ],
          "periodo": "2012–2014 [A CONFERIR]",
          "status": "Encerrada",
          "revisaoPendente": true
        },
        {
          "nome": "Dupla com Sasha Banks",
          "membros": [
            "Sasha Banks"
          ],
          "periodo": "2020–2021 [A CONFERIR]",
          "status": "Dupla de período limitado; confirmar datas e reinados",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE SmackDown Women's Championship",
          "reinados": null,
          "detalhes": "Conquistou o título em 2017; verificar a linhagem, as ocasiões e a duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistou o cinturão em duplas; parceiras e contagem de reinados requerem conferência.",
          "revisaoPendente": true
        },
        {
          "titulo": "Outros títulos e conquistas",
          "reinados": null,
          "detalhes": "O número de reinados e eventuais conquistas adicionais não foram verificados; consultar as linhagens oficiais antes de acrescentar resultados.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2009–2010 [A CONFERIR]",
          "evento": "Ingressa no sistema de desenvolvimento da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2012",
          "evento": "Estreia no elenco principal como integrante das Funkadactyls.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Conquista o SmackDown Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "A atividade e os resultados dessa temporada precisam ser conferidos nas fontes oficiais.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Retorna à WWE no Royal Rumble feminino; confirmar registro oficial.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster local a lista no SmackDown; status atual a confirmar.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Trinity Fatu [A CONFERIR]",
        "nomeDeRingue": "Naomi",
        "dataNascimento": "30 de novembro de 1987 [A CONFERIR]",
        "cidadeNatal": "Sanford, Flórida, Estados Unidos [A CONFERIR]",
        "altura": "1,65 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2009 [A CONFERIR]",
        "estreiaWWE": "2010 — FCW; elenco principal em 2012 [A CONFERIR]",
        "finishers": [
          "Rear View",
          "Feel the Glow [A CONFERIR]"
        ],
        "musicaTema": "Amazing [A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 33",
          "data": "2017",
          "adversario": "Alexa Bliss e outras competidoras",
          "resultado": "Combate pelo SmackDown Women's Championship; confirmar participantes e resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados de lutas",
          "data": "2023–2026 [A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "Não há um combate específico verificado neste rascunho; consultar resultados oficiais.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Lola Vice",
    "brand": "raw",
    "division": "Feminino",
    "story": "Ex-lutadora de MMA no elenco do Raw.",
    "wiki": {
      "historia": [
        {
          "era": "Carreira no MMA e ingresso na WWE",
          "periodo": "2016–2022 [A CONFERIR]",
          "paragrafos": [
            "Lola Vice é nome de ringue de Valerie Loureda, atleta cubano-americana que competiu em artes marciais mistas antes de ingressar na WWE. Sua experiência de combate influenciou a apresentação e o repertório de golpes no wrestling.",
            "A quantidade de lutas profissionais de MMA, resultados e data da assinatura com a WWE precisam ser confirmadas em registros esportivos e fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e elenco do Raw",
          "periodo": "2022–2026",
          "paragrafos": [
            "Vice estreou no NXT em 2022 e passou a competir na divisão feminina, com histórias envolvendo duplas e o NXT Women's Championship. Os resultados de cada rivalidade precisam ser conferidos.",
            "O cadastro local a lista no Raw em 2026 e a descreve como ex-lutadora de MMA; não informa títulos ou combates recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Elektra Lopez",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Conflito entre competidoras de origem latina em histórias do NXT; confirmar a grafia, o período e a lista de lutas.",
          "lutasMarcantes": [
            "NXT — rivalidade individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Tatum Paxley",
          "periodo": "2024 [A CONFERIR]",
          "resumo": "Participou de histórias de duplas e combates de campeonato no NXT; validar adversárias e estipulações.",
          "lutasMarcantes": [
            "NXT Women's Tag Team Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Duplas do NXT",
          "membros": [
            "Parceiras variáveis [A CONFERIR]"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Composição não registrada com segurança",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Conquistas na WWE",
          "reinados": null,
          "detalhes": "Nenhum título da WWE foi confirmado neste rascunho. Consultar a linhagem oficial antes de concluir que não possui conquistas.",
          "revisaoPendente": true
        },
        {
          "titulo": "MMA — cartel profissional",
          "reinados": null,
          "detalhes": "A carreira pré-WWE inclui MMA; cartel e reconhecimentos não foram incluídos sem fonte verificável.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2016 [A CONFERIR]",
          "evento": "Início aproximado da atividade em artes marciais mistas; validar o primeiro combate profissional.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Assina com a WWE e inicia trajetória no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2024–2025 [A CONFERIR]",
          "evento": "Continua na divisão feminina do NXT; cronologia de histórias e títulos requer confirmação.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no Raw.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Valerie Loureda [A CONFERIR]",
        "nomeDeRingue": "Lola Vice",
        "dataNascimento": "19 de julho de 1998 [A CONFERIR]",
        "cidadeNatal": "Miami, Flórida, Estados Unidos [A CONFERIR]",
        "altura": "1,63 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2022 [A CONFERIR]",
        "estreiaWWE": "2022 — NXT [A CONFERIR]",
        "finishers": [
          "Spinning Backfist [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT",
          "data": "[A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "Nenhum resultado individual de Vice foi confirmado nos dados estruturados consultados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Ivy Nile",
    "brand": "raw",
    "division": "Feminino",
    "story": "Especialista em força física.",
    "wiki": {
      "historia": [
        {
          "era": "Desenvolvimento e Diamond Mine",
          "periodo": "2020–2023",
          "paragrafos": [
            "Ivy Nile, nome de ringue de Emily Andzulis, ingressou na WWE em 2020 e desenvolveu sua personagem no NXT. Foi apresentada como integrante do Diamond Mine, grupo associado a competidores de estilo atlético e de força.",
            "Antes do wrestling, praticou esportes de combate e treinamento físico. Os dados biográficos específicos e a cronologia de cada aliança devem ser confirmados em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal",
          "periodo": "2023–2026",
          "paragrafos": [
            "Nile passou ao elenco principal como integrante da Alpha Academy em histórias do Raw. O roster do projeto a identifica como especialista em força física, mas não registra títulos ou combates de 2026."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Tatum Paxley",
          "periodo": "2022–2023 [A CONFERIR]",
          "resumo": "Encontros no NXT e histórias relacionadas ao Diamond Mine; confirmar se houve rivalidade prolongada e identificar resultados.",
          "lutasMarcantes": [
            "NXT — combate individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Alpha Academy — divisão de duplas",
          "periodo": "2023–2026",
          "resumo": "Nile aparece em histórias associadas ao grupo no elenco principal; adversários específicos não estão cadastrados.",
          "lutasMarcantes": [
            "Combates de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Diamond Mine",
          "membros": [
            "Roderick Strong",
            "The Creed Brothers",
            "Tatum Paxley; integrantes variáveis"
          ],
          "periodo": "2021–2023 [A CONFERIR]",
          "status": "Grupo histórico do NXT; estado posterior a validar",
          "revisaoPendente": true
        },
        {
          "nome": "Alpha Academy",
          "membros": [
            "Chad Gable",
            "Otis",
            "Maxxine Dupri",
            "Akira Tozawa"
          ],
          "periodo": "2023–presente no cadastro local [A CONFERIR]",
          "status": "Associada segundo o roster do projeto; formação e status atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Títulos da WWE",
          "reinados": null,
          "detalhes": "Nenhum cinturão da WWE foi confirmado neste rascunho. Verificar a linhagem oficial antes de concluir que não possui títulos.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2020",
          "evento": "Ingressa na WWE e inicia o desenvolvimento no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Passa a integrar o Diamond Mine no NXT; confirmar a data de estreia do grupo.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Transição ao elenco principal e associação à Alpha Academy.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no Raw.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Emily Andzulis [A CONFERIR]",
        "nomeDeRingue": "Ivy Nile",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Knoxville, Tennessee, Estados Unidos [A CONFERIR]",
        "altura": "1,52 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2020 [A CONFERIR]",
        "estreiaWWE": "2020 — NXT [A CONFERIR]",
        "finishers": [
          "Nile Rear Naked Choke [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT",
          "data": "[A CONFERIR]",
          "adversario": "Tatum Paxley",
          "resultado": "Combate e resultado não validados; manter como item para pesquisa, não como luta confirmada.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Ivy Nile vinculada automaticamente.",
          "resultado": "Cruzar os dados de Raw e de duplas antes de incluir resultados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Maxxine Dupri",
    "brand": "raw",
    "division": "Feminino",
    "story": "Membro da Alpha Academy.",
    "wiki": {
      "historia": [
        {
          "era": "Chegada à WWE e Maximum Male Models",
          "periodo": "2021–2022 [A CONFERIR]",
          "paragrafos": [
            "Maxxine Dupri, nome de ringue de Sydney Zmrzel, chegou à WWE e apareceu inicialmente em histórias ligadas ao grupo Maximum Male Models. A personagem foi apresentada como empresária e figura de moda antes de passar a competir no ringue.",
            "A data de contratação e o histórico de apresentações anteriores precisam ser verificados em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Alpha Academy e carreira no ringue",
          "periodo": "2023–2026",
          "paragrafos": [
            "Dupri passou a integrar a Alpha Academy e iniciou treinamento e participação regular em combates. O roster local a identifica como membro da equipe no Raw.",
            "Não há no cadastro conquistas de títulos ou resultados recentes vinculados individualmente a ela; esses dados devem ser pesquisados antes da versão final."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Valhalla e The Viking Raiders",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Histórias da Alpha Academy envolveram confrontos com The Viking Raiders; identificar quais combates incluíram Dupri e validar os resultados.",
          "lutasMarcantes": [
            "Raw — combates de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Divisão feminina do Raw",
          "periodo": "2023–2026",
          "resumo": "O cadastro local não especifica uma rivalidade individual atual.",
          "lutasMarcantes": [
            "Combates individuais não vinculados [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Maximum Male Models",
          "membros": [
            "Max Dupri / LA Knight",
            "Mace",
            "Mån.sôör"
          ],
          "periodo": "2022 [A CONFERIR]",
          "status": "Encerrada; confirmar nomes e duração da formação",
          "revisaoPendente": true
        },
        {
          "nome": "Alpha Academy",
          "membros": [
            "Chad Gable",
            "Otis",
            "Akira Tozawa",
            "Ivy Nile"
          ],
          "periodo": "2023–presente no cadastro local",
          "status": "Ativa no roster do projeto; formação completa a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Títulos da WWE",
          "reinados": null,
          "detalhes": "Nenhuma conquista de título foi confirmada neste rascunho. Consultar as linhagens oficiais antes de afirmar ausência de títulos.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021 [A CONFERIR]",
          "evento": "Ingressa na WWE; data e função inicial a confirmar.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Aparece nas histórias do Maximum Male Models.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Passa a integrar a Alpha Academy e começa a competir no ringue.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no Raw como integrante da Alpha Academy.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Sydney Zmrzel [A CONFERIR]",
        "nomeDeRingue": "Maxxine Dupri",
        "dataNascimento": "19 de dezembro de 1997 [A CONFERIR]",
        "cidadeNatal": "[A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2023 [A CONFERIR]",
        "estreiaWWE": "2022 — personagem Maximum Male Models; estreia no ringue em 2023 [A CONFERIR]",
        "finishers": [
          "Alabama Slam [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "Raw — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Monday Night Raw",
          "data": "2023 [A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "Não incluir combate específico sem conferir sua estreia e o resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum resultado individual de Maxxine Dupri foi vinculado automaticamente.",
          "resultado": "Consultar os dados de lutas e de duplas para preencher esta seção.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Natalya",
    "brand": "raw",
    "division": "Feminino",
    "story": "Recordista de lutas na WWE.",
    "wiki": {
      "historia": [
        {
          "era": "Família Hart e início na WWE",
          "periodo": "2000–2008 [A CONFERIR]",
          "paragrafos": [
            "Natalya, nome de ringue de Natalie Neidhart, pertence à família Hart e treinou no Dungeon. Antes da estreia no elenco principal, passou pelo circuito independente e pelo sistema de desenvolvimento da WWE.",
            "A biografia da família, as datas do treinamento e os primeiros registros de carreira devem ser confirmados com fontes biográficas e oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e títulos",
          "periodo": "2008–2026",
          "paragrafos": [
            "Estreou no elenco principal em 2008 e conquistou títulos femininos individuais e de duplas em diferentes períodos. Também integrou grupos como The Hart Dynasty e The Divas of Doom.",
            "O roster local destaca seu grande número de combates na WWE e a lista no SmackDown em 2026. A contagem exata de lutas, reinados e seu status atual precisam ser conferidos nas bases oficiais."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Michelle McCool e Layla",
          "periodo": "2010 [A CONFERIR]",
          "resumo": "Natalya participou de histórias pelo campeonato feminino da WWE contra integrantes do Lay-Cool; confirmar os combates principais.",
          "lutasMarcantes": [
            "Survivor Series 2010 — WWE Divas Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Charlotte Flair",
          "periodo": "2017 [A CONFERIR]",
          "resumo": "Rivalidade pelo SmackDown Women's Championship que culminou em luta de título; validar datas e resultados.",
          "lutasMarcantes": [
            "SummerSlam 2017 — SmackDown Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Divisão feminina da WWE",
          "periodo": "2018–2026",
          "resumo": "Natalya enfrentou diversas adversárias em disputas por títulos; adversárias e lutas específicas ainda precisam ser cruzadas com fontes oficiais.",
          "lutasMarcantes": [
            "Combates pelo Raw Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Hart Dynasty",
          "membros": [
            "Tyson Kidd",
            "David Hart Smith"
          ],
          "periodo": "2008–2010 [A CONFERIR]",
          "status": "Encerrada",
          "revisaoPendente": true
        },
        {
          "nome": "The Divas of Doom",
          "membros": [
            "Beth Phoenix"
          ],
          "periodo": "2011–2012; aparições posteriores [A CONFERIR]",
          "status": "Dupla histórica; status atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "The Dungeon / família Hart",
          "membros": [
            "Membros da família Hart"
          ],
          "periodo": "Aliança familiar e de treinamento; períodos específicos [A CONFERIR]",
          "status": "Não é stable ativa confirmada; contexto familiar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Divas Championship",
          "reinados": 1,
          "detalhes": "Conquistado em 2010; data e duração a confirmar na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE SmackDown Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado em 2017; validar a contagem e o período do reinado.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado em duplas com diferentes parceiras; contagem e nomes precisam ser conferidos.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2000 [A CONFERIR]",
          "evento": "Início do treinamento de wrestling na tradição da família Hart.",
          "revisaoPendente": true
        },
        {
          "ano": "2007–2008 [A CONFERIR]",
          "evento": "Ingressa no sistema de desenvolvimento da WWE e estreia no elenco principal.",
          "revisaoPendente": true
        },
        {
          "ano": "2010",
          "evento": "Conquista o WWE Divas Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Conquista o SmackDown Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster do projeto a lista no SmackDown; confirmar a atividade atual.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Natalie Katherine Neidhart [A CONFERIR]",
        "nomeDeRingue": "Natalya",
        "dataNascimento": "27 de maio de 1982 [A CONFERIR]",
        "cidadeNatal": "Calgary, Alberta, Canadá [A CONFERIR]",
        "altura": "1,65 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2000 [A CONFERIR]",
        "estreiaWWE": "2007 — desenvolvimento; elenco principal em 2008 [A CONFERIR]",
        "finishers": [
          "Sharpshooter",
          "Hart Attack [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "SummerSlam",
          "data": "2017 [A CONFERIR]",
          "adversario": "Charlotte Flair",
          "resultado": "Disputa pelo SmackDown Women's Championship; confirmar resultado oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Natalya foi vinculado automaticamente.",
          "resultado": "Consultar o histórico de lutas antes de afirmar quantidade recorde ou listar combates recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Sami Zayn",
    "brand": "smackdown",
    "division": "Masculino",
    "title": "Undisputed WWE Champion",
    "story": "Campeão Indiscutível da WWE desde setembro de 2026.",
    "wiki": {
      "historia": [
        {
          "era": "Início da carreira",
          "periodo": "2002–2012",
          "paragrafos": [
            "Rami Sebei nasceu em Laval, no Quebec, em 12 de julho de 1984, filho de um pai sírio e de uma mãe canadense. Começou a lutar em 2002 nos circuitos independentes do Canadá, mascarado, sob o nome de El Generico — personagem que se apresentava como um luchador vindo de Tijuana.",
            "Entre 2005 e 2012 passou pela Ring of Honor, pela Pro Wrestling Guerrilla e pela Chikara, onde acumulou títulos de duplas e a reputação de melhor técnico da cena independente americana. Foi nesse período que montou a base do estilo que levaria para a WWE: quedas, trocação de alto ritmo e uma resistência incomum a castigo.",
            "A máscara só caiu em 2013, quando assinou com a WWE. O personagem de El Generico ficou para trás, mas o repertório de golpes atravessou a transição inteiro."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT",
          "periodo": "2013–2015",
          "paragrafos": [
            "Estreou no NXT em 2013 com o nome Sami Zayn. Em 11 de dezembro de 2014, no NXT TakeOver: R Evolution, venceu Adrian Neville e conquistou o NXT Championship, o primeiro cinturão da carreira na WWE.",
            "A conquista durou minutos. Kevin Owens, amigo dele desde a chegada ao NXT, o atacou na saída do ringue. Os dois se enfrentaram em fevereiro de 2015, no NXT TakeOver: Rival, e Owens levou o título. A rivalidade entre eles atravessaria a década seguinte."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Estreia no elenco principal",
          "periodo": "2015–2021",
          "paragrafos": [
            "Subiu ao elenco principal em maio de 2015, ao aceitar o desafio aberto do United States Champion John Cena no Monday Night Raw. Perdeu a luta e ganhou o apelido que carrega até hoje: o lutador que a torcida escolhe antes do resultado.",
            "Nos anos seguintes alternou entre a divisão de duplas e o meio da tabela individual, em séries contra Cesaro, Chris Jericho e Johnny Knoxville — esta última levada ao WrestleMania 38. Um título individual no elenco principal, porém, seguiu fora de alcance até 2024."
          ],
          "revisaoPendente": true
        },
        {
          "era": "A Bloodline",
          "periodo": "2022–2023",
          "paragrafos": [
            "Em 2022 aproximou-se de Roman Reigns e passou a andar com a Bloodline ao lado de Jey Uso, Jimmy Uso, Solo Sikoa e Paul Heyman. O grupo o chamava de Honorary Uce, e a lealdade dele era testada toda semana.",
            "A ruptura veio no Royal Rumble de 2023, quando se recusou a atacar Kevin Owens com uma cadeira e virou a cadeira contra Roman Reigns. Na WrestleMania 39, ele e Owens venceram The Usos no evento principal da primeira noite e conquistaram o Undisputed WWE Tag Team Championship."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Intercontinental",
          "periodo": "2024–2025",
          "paragrafos": [
            "Em 6 de abril de 2024, na WrestleMania XL, derrotou Gunther e encerrou o reinado de 666 dias do Intercontinental Championship — o mais longo da história do título. Era o primeiro cinturão individual dele no elenco principal, dez anos depois do NXT Championship.",
            "Perdeu o título em agosto de 2024, no SummerSlam, para Bron Breakker. A vitória sobre Gunther ficou como a luta que definiu a segunda metade da carreira: um técnico de circuito independente derrubando o campeão mais protegido da empresa."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Situação no roster do projeto",
          "periodo": "2026",
          "paragrafos": [
            "Campeão Indiscutível da WWE desde setembro de 2026."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Kevin Owens",
          "periodo": "Desde 2014",
          "resumo": "Os dois se conheceram no circuito independente e dividiram o vestiário do NXT em 2013. A amizade terminou em dezembro de 2014, quando Owens atacou Zayn minutos depois de ele conquistar o NXT Championship. Em fevereiro de 2015, Owens venceu a revanche e tomou o título. Em 2023 se reconciliaram: Owens ficou ao lado de Zayn durante o rompimento com a Bloodline, e a dupla venceu The Usos na WrestleMania 39. Em 2026 a relação voltou ao ponto de partida — os dois disputam o Undisputed WWE Championship no Wrestlepalooza: Perth. Status registrado: Ativa.",
          "lutasMarcantes": [
            "12/12/2026 · Wrestlepalooza: Perth"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roman Reigns e a Bloodline",
          "periodo": "2022–2023",
          "resumo": "Entrou na Bloodline em 2022 como aliado de Reigns e chegou a ser apresentado como Honorary Uce. A posição dependia de obediência, e a primeira recusa aconteceu no Royal Rumble de 2023, quando se negou a atacar Kevin Owens com uma cadeira. O desfecho veio na WrestleMania 39, com Zayn e Owens derrotando The Usos e levando os títulos de duplas. A Bloodline respondeu nas semanas seguintes, mas o grupo não recuperou os cinturões naquela noite. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "01/04/2023 · WrestleMania 39"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Gunther",
          "periodo": "2024",
          "resumo": "Gunther chegou à WrestleMania XL com 666 dias de reinado no Intercontinental Championship e a fama de campeão intocável. Zayn venceu a luta, conquistou o primeiro título individual no elenco principal e encerrou a maior sequência da história do cinturão. Status registrado: Vitória de Zayn.",
          "lutasMarcantes": [
            "06/04/2024 · WrestleMania XL"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Kevin Owens",
          "membros": [],
          "periodo": "2015 · 2023–2024",
          "status": "Dupla; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "The Bloodline",
          "membros": [],
          "periodo": "2022–2023",
          "status": "Facção; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Início informado: 06/04/2024. Fim informado: 03/08/2024. Evento associado: WrestleMania XL. Primeiro título individual no elenco principal",
          "revisaoPendente": true
        },
        {
          "titulo": "Undisputed WWE Tag Team Championship",
          "reinados": null,
          "detalhes": "Início informado: 01/04/2023. Fim informado: 09/2023. Evento associado: WrestleMania 39. Com Kevin Owens",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Championship",
          "reinados": null,
          "detalhes": "Início informado: 11/12/2014. Fim informado: 02/2015. Evento associado: NXT TakeOver: R Evolution. Primeiro título na WWE",
          "revisaoPendente": true
        },
        {
          "titulo": "Undisputed WWE Championship",
          "reinados": null,
          "detalhes": "O roster local o identifica como campeão desde setembro de 2026; título, data de início e status atual precisam de validação externa.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2002",
          "evento": "Estreia nos circuitos independentes do Canadá — Como El Generico",
          "revisaoPendente": true
        },
        {
          "ano": "2013",
          "evento": "Assina com a WWE e estreia no NXT — NXT",
          "revisaoPendente": true
        },
        {
          "ano": "02/2015",
          "evento": "Perde o NXT Championship para Kevin Owens — NXT TakeOver: Rival",
          "revisaoPendente": true
        },
        {
          "ano": "05/2015",
          "evento": "Estreia no elenco principal — Monday Night Raw",
          "revisaoPendente": true
        },
        {
          "ano": "01/2023",
          "evento": "Rompe com a Bloodline — Royal Rumble",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Campeão Indiscutível da WWE desde setembro de 2026.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Rami Sebei",
        "nomeDeRingue": "Sami Zayn",
        "dataNascimento": "12/07/1984 [A CONFERIR]",
        "cidadeNatal": "Laval, Quebec, Canadá",
        "altura": "1,85 m",
        "peso": "100 kg",
        "estreiaWrestling": "2013 (NXT)",
        "estreiaWWE": "2013 (NXT)",
        "finishers": [
          "Helluva Kick",
          "Blue Thunder Bomb"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "12/12/2026 · Wrestlepalooza: Perth",
          "data": "Desde 2014",
          "adversario": "Kevin Owens",
          "resultado": "Os dois se conheceram no circuito independente e dividiram o vestiário do NXT em 2013. A amizade terminou em dezembro de 2014, quando Owens atacou Zayn minutos depois de ele conquistar o NXT Championship. Em fevereiro de 2015, Owens venceu a revanche e tomou o título. Em 2023 se reconciliaram: Owens ficou ao lado de Zayn durante o rompimento com a Bloodline, e a dupla venceu The Usos na WrestleMania 39. Em 2026 a relação voltou ao ponto de partida — os dois disputam o Undisputed WWE Championship no Wrestlepalooza: Perth. Status registrado: Ativa.",
          "revisaoPendente": true
        },
        {
          "evento": "01/04/2023 · WrestleMania 39",
          "data": "2022–2023",
          "adversario": "Roman Reigns e a Bloodline",
          "resultado": "Entrou na Bloodline em 2022 como aliado de Reigns e chegou a ser apresentado como Honorary Uce. A posição dependia de obediência, e a primeira recusa aconteceu no Royal Rumble de 2023, quando se negou a atacar Kevin Owens com uma cadeira. O desfecho veio na WrestleMania 39, com Zayn e Owens derrotando The Usos e levando os títulos de duplas. A Bloodline respondeu nas semanas seguintes, mas o grupo não recuperou os cinturões naquela noite. Status registrado: Encerrada.",
          "revisaoPendente": true
        },
        {
          "evento": "06/04/2024 · WrestleMania XL",
          "data": "2024",
          "adversario": "Gunther",
          "resultado": "Gunther chegou à WrestleMania XL com 666 dias de reinado no Intercontinental Championship e a fama de campeão intocável. Zayn venceu a luta, conquistou o primeiro título individual no elenco principal e encerrou a maior sequência da história do cinturão. Status registrado: Vitória de Zayn.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Trick Williams",
    "brand": "smackdown",
    "division": "Masculino",
    "title": "United States Champion",
    "story": "Campeão dos Estados Unidos no SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Início no NXT",
          "periodo": "2021–2023",
          "paragrafos": [
            "Trick Williams ingressou na WWE em 2021 e desenvolveu sua carreira no NXT. Inicialmente apareceu ao lado de Carmelo Hayes, com quem formou uma parceria que ajudou a introduzir sua personagem ao público.",
            "Com o tempo, passou a atuar como competidor individual e a disputar títulos do NXT. Os detalhes de cada reinado, mudança de personagem e data de estreia devem ser confirmados nas fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Campeonatos e elenco principal",
          "periodo": "2024–2026",
          "paragrafos": [
            "Williams conquistou títulos no NXT e tornou-se um dos nomes em destaque da divisão masculina. O roster local o lista no SmackDown e o identifica como Campeão dos Estados Unidos em 2026; este status pertence ao cadastro do projeto e requer validação externa."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Carmelo Hayes",
          "periodo": "2021–2023 [A CONFERIR]",
          "resumo": "Parceiros de longa duração no NXT cuja história passou por tensões e disputas individuais; conferir cronologia e resultados.",
          "lutasMarcantes": [
            "NXT — rivalidade entre ex-parceiros [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Ilja Dragunov",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Disputa pelo NXT Championship que envolveu Williams e Dragunov; validar datas, resultado e sequência de combates.",
          "lutasMarcantes": [
            "NXT — NXT Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Sami Zayn",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster local descreve Williams como campeão dos Estados Unidos e Sami Zayn como campeão indiscutível. Não confirma rivalidade ou combate direto.",
          "lutasMarcantes": [
            "Combate direto não confirmado [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Parceria com Carmelo Hayes",
          "membros": [
            "Carmelo Hayes"
          ],
          "periodo": "2021–2023 [A CONFERIR]",
          "status": "Encerrada como dupla regular; confirmar período",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Championship",
          "reinados": null,
          "detalhes": "Conquistado durante a passagem pelo NXT; quantidade e duração dos reinados devem ser verificadas na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT North American Championship",
          "reinados": null,
          "detalhes": "Williams conquistou o cinturão North American no NXT; total de reinados e datas a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE United States Championship (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster do projeto o identifica como campeão do SmackDown; não há dados de data ou resultado de conquista.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Ingressa na WWE e inicia trajetória no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2021–2023",
          "evento": "Forma parceria de tela com Carmelo Hayes e passa a competir individualmente.",
          "revisaoPendente": true
        },
        {
          "ano": "2023–2024 [A CONFERIR]",
          "evento": "Conquista títulos no NXT, incluindo o NXT Championship; datas e sequência a confirmar.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown como Campeão dos Estados Unidos; confirmar status.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Matrick Belton [A CONFERIR]",
        "nomeDeRingue": "Trick Williams",
        "dataNascimento": "26 de maio de 1994 [A CONFERIR]",
        "cidadeNatal": "Columbus, Ohio, Estados Unidos [A CONFERIR]",
        "altura": "1,85 m [A CONFERIR]",
        "peso": "95 kg [A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2021 — NXT [A CONFERIR]",
        "finishers": [
          "Trick Shot [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — disputa pelo NXT Championship",
          "data": "2023–2024 [A CONFERIR]",
          "adversario": "Ilja Dragunov",
          "resultado": "Não registrar o resultado sem conferir os combates na WWE.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum resultado de Trick Williams vinculado automaticamente.",
          "resultado": "Verificar o histórico de lutas antes de listar combates recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Tama Tonga",
    "brand": "smackdown",
    "division": "Masculino",
    "title": "WWE Tag Team Champion",
    "story": "Campeão de Duplas pelos MFTs.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito internacional e New Japan Pro-Wrestling",
          "periodo": "2008–2024",
          "paragrafos": [
            "Tama Tonga, nome de ringue de Alipate Aloisio Leone, construiu carreira internacional e passou muitos anos na New Japan Pro-Wrestling. Tornou-se um dos fundadores do Bullet Club e formou a dupla Guerrillas of Destiny com Tanga Loa.",
            "Na NJPW, conquistou campeonatos de duplas e participou de rivalidades por títulos de equipes. O número de reinados, datas e demais conquistas fora da WWE precisa ser validado na promoção."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e roster do SmackDown",
          "periodo": "2024–2026",
          "paragrafos": [
            "Tama Tonga estreou na WWE em 2024 e passou a integrar histórias da Bloodline e de grupos derivados. O cadastro do projeto o lista no SmackDown e o descreve como campeão de duplas com os MFTs em 2026; esse status atual não foi conferido externamente."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Bullet Club",
          "periodo": "2013–2024 [A CONFERIR]",
          "resumo": "Tama foi um dos fundadores do Bullet Club; conflitos e mudanças de formação são parte da história do grupo, não uma única rivalidade individual.",
          "lutasMarcantes": [
            "NJPW — combates de facções [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Bloodline e rivais do SmackDown",
          "periodo": "2024–2026 [A CONFERIR]",
          "resumo": "Participou de histórias associadas à Bloodline e a grupos relacionados. A evolução dessas alianças e os adversários individuais precisam ser conferidos.",
          "lutasMarcantes": [
            "SmackDown — confrontos de facções [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Bullet Club",
          "membros": [
            "Integrantes variáveis ao longo dos anos"
          ],
          "periodo": "2013–2024 [A CONFERIR]",
          "status": "Grupo histórico; composição e situação atual variáveis",
          "revisaoPendente": true
        },
        {
          "nome": "Guerrillas of Destiny",
          "membros": [
            "Tanga Loa"
          ],
          "periodo": "2016–2024 [A CONFERIR]",
          "status": "Dupla histórica; status atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "The MFTs",
          "membros": [
            "Talla Tonga",
            "outros integrantes conforme a formação"
          ],
          "periodo": "2025–2026 — cadastro local",
          "status": "Ativa segundo o roster do projeto; composição e datas a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Tag Team Championship (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster do projeto o identifica como campeão de duplas pelos MFTs; cinturão, parceiro e reinado precisam de confirmação.",
          "revisaoPendente": true
        },
        {
          "titulo": "IWGP Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistados em equipe na NJPW ao longo da carreira; nomes oficiais, divisões e quantidade de reinados a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NJPW NEVER Openweight 6-Man Tag Team Championship",
          "reinados": null,
          "detalhes": "Tama participou de reinados de trios; parceiros e contagem devem ser checados na linhagem da NJPW.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2008 [A CONFERIR]",
          "evento": "Início aproximado da carreira profissional; confirmar data de estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2013",
          "evento": "Participa da formação do Bullet Club na NJPW.",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Forma Guerrillas of Destiny com Tanga Loa.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Estreia na WWE e entra em histórias relacionadas à Bloodline.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown e atribui a ele um título de duplas com os MFTs; confirmar status.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Alipate Aloisio Leone [A CONFERIR]",
        "nomeDeRingue": "Tama Tonga",
        "dataNascimento": "15 de outubro de 1982 [A CONFERIR]",
        "cidadeNatal": "Nukuʻalofa, Tonga [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "96 kg [A CONFERIR]",
        "estreiaWrestling": "2008 [A CONFERIR]",
        "estreiaWWE": "2024 — SmackDown [A CONFERIR]",
        "finishers": [
          "Gun Stun [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NJPW — lutas de duplas",
          "data": "2016–2024 [A CONFERIR]",
          "adversario": "Equipes da divisão de duplas",
          "resultado": "Combates específicos e resultados não listados sem consulta à linhagem da NJPW.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Tama Tonga foi vinculada automaticamente.",
          "resultado": "Consultar matchHistory e weeklyMatches antes de completar os resultados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Talla Tonga",
    "brand": "smackdown",
    "division": "Masculino",
    "title": "WWE Tag Team Champion",
    "story": "Gigante da dupla The MFTs.",
    "wiki": {
      "historia": [
        {
          "era": "Início no elenco principal",
          "periodo": "2025–2026 [A CONFERIR]",
          "paragrafos": [
            "Talla Tonga é apresentado pelo roster local como integrante dos MFTs e competidor de grande porte no SmackDown. O arquivo do projeto não fornece biografia, origem, trajetória de treinamento ou resultados anteriores.",
            "Por não haver informações biográficas independentes confirmadas neste contexto, a história de carreira fica limitada ao que consta no roster do site. Datas e relações familiares não foram presumidas."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Adversários dos MFTs",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster o identifica como integrante dos MFTs, mas não registra rivalidades individuais ou resultados específicos.",
          "lutasMarcantes": [
            "Combates de facção não vinculados [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The MFTs",
          "membros": [
            "Tama Tonga",
            "integrantes adicionais a confirmar"
          ],
          "periodo": "2025–2026 — cadastro local",
          "status": "Ativa segundo o roster do projeto; integrantes e início da aliança a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Tag Team Championship (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster identifica os MFTs como campeões de duplas, mas não confirma se Talla é um dos campeões reconhecidos. Não atribuir reinado individual até validar a linhagem.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2025–2026 [A CONFERIR]",
          "evento": "O roster local o lista no SmackDown como integrante dos MFTs.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "[A CONFERIR]",
        "nomeDeRingue": "Talla Tonga",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "[A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "[A CONFERIR]",
        "estreiaWWE": "[A CONFERIR]",
        "finishers": [
          "[A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Talla Tonga foi vinculado automaticamente.",
          "resultado": "Aguardar uma ficha oficial ou resultados com adversário e data antes de inserir lutas.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Cody Rhodes",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Em conflito com Baron Corbin e tensão com CM Punk.",
    "wiki": {
      "historia": [
        {
          "era": "Filho de Dusty",
          "periodo": "2006–2016",
          "paragrafos": [
            "Cody Garrett Runnels é filho de Dusty Rhodes e irmão de Goldust. Estreou na WWE em 2006, passou pela Legacy ao lado de Ted DiBiase e Randy Orton e virou campeão de duplas duas vezes antes dos 25 anos.",
            "Depois de anos no meio da tabela, assumiu a persona de Stardust, um personagem que ele mesmo descreveu como o ponto mais baixo da carreira. Pediu demissão em 2016 e passou a construir o próprio caminho fora da empresa."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Reconstrução fora da WWE",
          "periodo": "2016–2022",
          "paragrafos": [
            "Entre 2016 e 2022 lutou no circuito independente, no Japão e na AEW, onde foi um dos fundadores e um dos primeiros campeões de duplas. Foi nesse período que adotou o apelido American Nightmare e passou a falar abertamente sobre terminar a história do pai.",
            "Voltou à WWE na WrestleMania 38, em 2022, e venceu Seth Rollins na noite de retorno. Em 2023 ganhou o Royal Rumble e escolheu Roman Reigns como adversário, perdendo a luta mais importante da carreira na WrestleMania 39."
          ],
          "revisaoPendente": true
        },
        {
          "era": "A história terminou",
          "periodo": "2024–2026",
          "paragrafos": [
            "Na WrestleMania 40, com ajuda de Jey Uso, Seth Rollins e John Cena, derrotou Roman Reigns e conquistou o Undisputed WWE Championship — o título que o pai nunca conseguiu. Defendeu o cinturão contra AJ Styles, Logan Paul e Solo Sikoa antes de perdê-lo no segundo semestre de 2026.",
            "No Crown Jewel de 2026 venceu Randy Orton em uma Last Man Standing, mas a vitória custou caro: Baron Corbin reapareceu no Survivor Series para sabotá-lo, e CM Punk passou a questionar em público a liderança dele no vestiário."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Situação no roster do projeto",
          "periodo": "2026",
          "paragrafos": [
            "Em conflito com Baron Corbin e tensão com CM Punk."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Roman Reigns",
          "periodo": "2023–2024",
          "resumo": "Perdeu na WrestleMania 39 e voltou um ano depois para vencer, contando com Jey Uso, Seth Rollins e John Cena no ringue. A vitória encerrou o reinado de 1.316 dias de Reigns. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Randy Orton",
          "periodo": "2009 · 2026",
          "resumo": "Foram parceiros na Legacy e adversários na Last Man Standing do Crown Jewel 2026, vencida por Rhodes. A relação atravessa as duas fases da carreira dele. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Seth Rollins",
          "periodo": "2022",
          "resumo": "Rollins foi o adversário do retorno na WrestleMania 38. Os três combates entre os dois em 2022 serviram para recolocar Rhodes no topo do card. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Legacy",
          "membros": [],
          "periodo": "2008–2010",
          "status": "Grupo; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "The Elite",
          "membros": [],
          "periodo": "2019–2022",
          "status": "Grupo; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Undisputed WWE Championship",
          "reinados": null,
          "detalhes": "Início informado: 07/04/2024. Fim informado: 2026. Evento associado: WrestleMania 40. Encerrou o reinado de Roman Reigns",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Início informado: 2011. Fim informado: 2012. Evento associado: SmackDown. Dois reinados",
          "revisaoPendente": true
        },
        {
          "titulo": "World Tag Team Championship",
          "reinados": null,
          "detalhes": "Início informado: 2007. Fim informado: 2008. Evento associado: Raw. Com Hardcore Holly e Ted DiBiase",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2006",
          "evento": "Estreia na WWE — Raw",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Deixa a WWE e vai para o circuito independente",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Retorna na WrestleMania 38 e vence Seth Rollins — WrestleMania 38",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Vence o Royal Rumble — Royal Rumble",
          "revisaoPendente": true
        },
        {
          "ano": "07/04/2024",
          "evento": "Conquista o Undisputed WWE Championship — WrestleMania 40",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Em conflito com Baron Corbin e tensão com CM Punk.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Cody Garrett Runnels",
        "nomeDeRingue": "Cody Rhodes",
        "dataNascimento": "30/06/1985 [A CONFERIR]",
        "cidadeNatal": "Marietta, Geórgia, EUA",
        "altura": "1,88 m",
        "peso": "111 kg",
        "estreiaWrestling": "2006",
        "estreiaWWE": "2006",
        "finishers": [
          "Cross Rhodes",
          "Cody Cutter"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "[A CONFERIR]",
          "data": "2023–2024",
          "adversario": "Roman Reigns",
          "resultado": "Perdeu na WrestleMania 39 e voltou um ano depois para vencer, contando com Jey Uso, Seth Rollins e John Cena no ringue. A vitória encerrou o reinado de 1.316 dias de Reigns. Status registrado: Encerrada.",
          "revisaoPendente": true
        },
        {
          "evento": "[A CONFERIR]",
          "data": "2009 · 2026",
          "adversario": "Randy Orton",
          "resultado": "Foram parceiros na Legacy e adversários na Last Man Standing do Crown Jewel 2026, vencida por Rhodes. A relação atravessa as duas fases da carreira dele. Status registrado: Encerrada.",
          "revisaoPendente": true
        },
        {
          "evento": "[A CONFERIR]",
          "data": "2022",
          "adversario": "Seth Rollins",
          "resultado": "Rollins foi o adversário do retorno na WrestleMania 38. Os três combates entre os dois em 2022 serviram para recolocar Rhodes no topo do card. Status registrado: Encerrada.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "CM Punk",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Em atrito com Cody Rhodes no SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Straight edge",
          "periodo": "2002–2006",
          "paragrafos": [
            "Phillip Brooks começou no circuito independente de Chicago em 1999 e virou nome nacional na Ring of Honor, onde foi campeão mundial e construiu a persona straight edge que carrega até hoje.",
            "Assinou com a WWE em 2005 e estreou no ECW em 2006. Em dois anos passou de promessa a campeão mundial, com o World Heavyweight Championship conquistado em 2008."
          ],
          "revisaoPendente": true
        },
        {
          "era": "O melhor do mundo",
          "periodo": "2011–2014",
          "paragrafos": [
            "Em 2011 saiu com o WWE Championship depois do contrato vencido no Money in the Bank, num dos momentos mais lembrados da história recente da empresa. O reinado durou 434 dias e passou por John Cena, Alberto Del Rio e Daniel Bryan.",
            "Deixou a WWE em 2014, em circunstâncias que ficaram públicas e mal resolvidas. Lutou MMA em 2016 e ficou sete anos longe do ringue antes de voltar."
          ],
          "revisaoPendente": true
        },
        {
          "era": "O retorno",
          "periodo": "2023–2026",
          "paragrafos": [
            "Voltou na Survivor Series de 2023, no mesmo prédio de Chicago onde a carreira tinha começado, e em 2024 fez a série de lutas contra Drew McIntyre que reabriu o debate sobre quem é o melhor do mundo.",
            "No SmackDown de 2026 passou a questionar em público a liderança de Cody Rhodes no vestiário, o que colocou os dois em rota de colisão direta na brand azul."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Situação no roster do projeto",
          "periodo": "2026",
          "paragrafos": [
            "Em atrito com Cody Rhodes no SmackDown."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "John Cena",
          "periodo": "2011–2013",
          "resumo": "A série de 2011 e 2013 definiu o topo da empresa por dois anos e rendeu algumas das lutas mais lembradas do período. Status registrado: Histórica.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Drew McIntyre",
          "periodo": "2024",
          "resumo": "Uma das rivalidades mais longas de 2024, com três combates de stipulações diferentes e o desfecho em uma Hell in a Cell. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Cody Rhodes",
          "periodo": "2026",
          "resumo": "Punk criticou a postura de Rhodes como capitão do Team USA no Survivor Series e voltou ao assunto no SmackDown de 4 de dezembro, gerando atrito também com Penta. Status registrado: Ativa.",
          "lutasMarcantes": [
            "04/12/2026 · Friday Night SmackDown"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Straight Edge Society",
          "membros": [],
          "periodo": "2009–2010",
          "status": "Facção; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Championship",
          "reinados": null,
          "detalhes": "Início informado: 17/07/2011. Fim informado: 2013. Evento associado: Money in the Bank. 434 dias de reinado",
          "revisaoPendente": true
        },
        {
          "titulo": "World Heavyweight Championship",
          "reinados": null,
          "detalhes": "Início informado: 2008. Fim informado: 2009. Evento associado: Raw. Primeiro título mundial",
          "revisaoPendente": true
        },
        {
          "titulo": "ECW Championship",
          "reinados": null,
          "detalhes": "Início informado: 2006. Fim informado: 2007. Evento associado: ECW. Primeiro título na WWE",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2005",
          "evento": "Assina com a WWE",
          "revisaoPendente": true
        },
        {
          "ano": "2006",
          "evento": "Estreia no ECW — ECW",
          "revisaoPendente": true
        },
        {
          "ano": "17/07/2011",
          "evento": "Sai com o WWE Championship — Money in the Bank",
          "revisaoPendente": true
        },
        {
          "ano": "2014",
          "evento": "Deixa a WWE",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Retorna na Survivor Series — Survivor Series",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Em atrito com Cody Rhodes no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Phillip Brooks",
        "nomeDeRingue": "CM Punk",
        "dataNascimento": "26/10/1978 [A CONFERIR]",
        "cidadeNatal": "Chicago, Illinois, EUA",
        "altura": "1,88 m",
        "peso": "99 kg",
        "estreiaWrestling": "2006 (ECW)",
        "estreiaWWE": "2006 (ECW)",
        "finishers": [
          "GTS",
          "Anaconda Vise"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "[A CONFERIR]",
          "data": "2011–2013",
          "adversario": "John Cena",
          "resultado": "A série de 2011 e 2013 definiu o topo da empresa por dois anos e rendeu algumas das lutas mais lembradas do período. Status registrado: Histórica.",
          "revisaoPendente": true
        },
        {
          "evento": "[A CONFERIR]",
          "data": "2024",
          "adversario": "Drew McIntyre",
          "resultado": "Uma das rivalidades mais longas de 2024, com três combates de stipulações diferentes e o desfecho em uma Hell in a Cell. Status registrado: Encerrada.",
          "revisaoPendente": true
        },
        {
          "evento": "04/12/2026 · Friday Night SmackDown",
          "data": "2026",
          "adversario": "Cody Rhodes",
          "resultado": "Punk criticou a postura de Rhodes como capitão do Team USA no Survivor Series e voltou ao assunto no SmackDown de 4 de dezembro, gerando atrito também com Penta. Status registrado: Ativa.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Randy Orton",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Lenda ativa do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Início na WWE e Evolution",
          "periodo": "2000–2004",
          "paragrafos": [
            "Randy Orton vem de uma família ligada ao wrestling e iniciou a carreira profissional no início dos anos 2000. Entrou no sistema de desenvolvimento da WWE e estreou no elenco principal em 2002.",
            "Como integrante da Evolution, ao lado de Triple H, Ric Flair e Batista, conquistou o Intercontinental Championship e tornou-se campeão mundial ainda jovem. A cronologia exata de estreia e reinados deve ser confirmada nas fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "The Legend Killer e carreira de topo",
          "periodo": "2004–2026",
          "paragrafos": [
            "Orton alternou entre personagens de vilão e aliado, venceu diversos campeonatos mundiais e formou duplas com diferentes parceiros, incluindo Edge no Rated-RKO e Matt Riddle no RK-Bro.",
            "O roster local o lista no SmackDown como lenda ativa. Não há nele reinado atual ou rivalidade individual de 2026 descrita; sua situação recente precisa ser verificada."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "John Cena",
          "periodo": "2007–2014 [A CONFERIR]",
          "resumo": "Rivalidade recorrente por campeonatos mundiais que atravessou diversas temporadas e eventos principais.",
          "lutasMarcantes": [
            "WrestleMania — disputas pelo título mundial [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Triple H e Evolution",
          "periodo": "2004 [A CONFERIR]",
          "resumo": "Após a saída de Orton da Evolution, a antiga aliança virou uma rivalidade pelo World Heavyweight Championship.",
          "lutasMarcantes": [
            "Unforgiven 2004 — World Heavyweight Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Fiend / Bray Wyatt",
          "periodo": "2020 [A CONFERIR]",
          "resumo": "Conflito narrativo com Bray Wyatt que culminou em lutas de estipulação especial; confirmar a cronologia e resultados.",
          "lutasMarcantes": [
            "TLC 2020 — Firefly Inferno Match [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Evolution",
          "membros": [
            "Triple H",
            "Ric Flair",
            "Batista"
          ],
          "periodo": "2003–2004; reuniões posteriores [A CONFERIR]",
          "status": "Aliança histórica",
          "revisaoPendente": true
        },
        {
          "nome": "RK-Bro",
          "membros": [
            "Matt Riddle"
          ],
          "periodo": "2021–2022 [A CONFERIR]",
          "status": "Dupla histórica",
          "revisaoPendente": true
        },
        {
          "nome": "Rated-RKO",
          "membros": [
            "Edge"
          ],
          "periodo": "2006–2007 [A CONFERIR]",
          "status": "Dupla encerrada",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Championship / World Heavyweight Championship",
          "reinados": null,
          "detalhes": "Orton conquistou campeonatos mundiais em várias ocasiões; contagem e nomenclaturas devem ser conferidas nas linhagens oficiais.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": 1,
          "detalhes": "Conquistado durante a fase da Evolution; confirmar data e duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistou títulos de duplas com diferentes parceiros; quantidade e linhagens a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Royal Rumble",
          "reinados": null,
          "detalhes": "Venceu edições do Royal Rumble; confirmar quantas e quais anos na página oficial do evento.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2000",
          "evento": "Início aproximado da carreira profissional; data e promoção de estreia a confirmar.",
          "revisaoPendente": true
        },
        {
          "ano": "2002",
          "evento": "Estreia no elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2003–2004",
          "evento": "Integra a Evolution e conquista títulos individuais.",
          "revisaoPendente": true
        },
        {
          "ano": "2013–2014 [A CONFERIR]",
          "evento": "Participa da formação da Authority e vence campeonatos mundiais.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster local o lista no SmackDown; atividade e resultados atuais não especificados.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Randal Keith Orton [A CONFERIR]",
        "nomeDeRingue": "Randy Orton",
        "dataNascimento": "1 de abril de 1980 [A CONFERIR]",
        "cidadeNatal": "Knoxville, Tennessee, Estados Unidos [A CONFERIR]",
        "altura": "1,96 m [A CONFERIR]",
        "peso": "113 kg [A CONFERIR]",
        "estreiaWrestling": "2000 [A CONFERIR]",
        "estreiaWWE": "2000 — desenvolvimento; elenco principal em 2002 [A CONFERIR]",
        "finishers": [
          "RKO",
          "Punt Kick [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Unforgiven",
          "data": "2004 [A CONFERIR]",
          "adversario": "Triple H",
          "resultado": "Disputa pelo World Heavyweight Championship; confirmar detalhes e resultado oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "TLC",
          "data": "2020 [A CONFERIR]",
          "adversario": "The Fiend (Bray Wyatt)",
          "resultado": "Firefly Inferno Match; conferir ficha oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Orton vinculado automaticamente.",
          "resultado": "Cruzar resultados e histórico do site antes de completar lutas recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Gunther",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Enfrenta Finn Bálor no Wrestlepalooza.",
    "wiki": {
      "historia": [
        {
          "era": "Ring General",
          "periodo": "2019–2022",
          "paragrafos": [
            "Walter Hahn construiu a carreira na Europa antes de assinar com a WWE em 2019, onde estreou no NXT UK. Lá conquistou o NXT UK Championship e o manteve por 870 dias, o reinado mais longo da história do título.",
            "A persona do Ring General nasceu nesse período: um campeão que não improvisa, não sorri e trata cada defesa como uma execução técnica."
          ],
          "revisaoPendente": true
        },
        {
          "era": "666 dias",
          "periodo": "2022–2024",
          "paragrafos": [
            "Subiu ao elenco principal em 2022 e venceu o Intercontinental Championship em junho daquele ano. O reinado chegou a 666 dias, com defesas contra Drew McIntyre, Sheamus, Chad Gable e The Miz.",
            "A sequência terminou na WrestleMania XL, quando Sami Zayn o derrotou — a primeira derrota individual dele em quase dois anos."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Depois do cinturão",
          "periodo": "2025–2026",
          "paragrafos": [
            "Reinventou o personagem depois da perda: abandonou o discurso de superioridade e passou a atacar quem considera indigno de estar no mesmo ringue. Em 2026 entrou em rota de colisão com Finn Bálor, que prometeu trazer de volta a persona The Demon para enfrentá-lo no Wrestlepalooza."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Situação no roster do projeto",
          "periodo": "2026",
          "paragrafos": [
            "Enfrenta Finn Bálor no Wrestlepalooza."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Finn Bálor",
          "periodo": "2026",
          "resumo": "O confronto foi anunciado para o Wrestlepalooza: Perth depois de meses de provocações, com Bálor anunciando o retorno da persona demoníaca para a luta. Status registrado: Ativa.",
          "lutasMarcantes": [
            "12/12/2026 · Wrestlepalooza: Perth"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Ilja Dragunov",
          "periodo": "2020–2023",
          "resumo": "A série no NXT UK é considerada uma das melhores da década, e foi a única que tirou o título dele no período europeu. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Seth Rollins",
          "periodo": "2023–2024",
          "resumo": "Disputas pelo topo do card do Raw, sempre com o contraste entre o campeão metódico e o campeão imprevisível. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Imperium",
          "membros": [],
          "periodo": "2019–2024",
          "status": "Facção; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Início informado: 10/06/2022. Fim informado: 06/04/2024. Evento associado: SmackDown. 666 dias de reinado",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT UK Championship",
          "reinados": null,
          "detalhes": "Início informado: 2019. Fim informado: 2022. Evento associado: NXT UK TakeOver. 870 dias de reinado",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2019",
          "evento": "Assina com a WWE e estreia no NXT UK — NXT UK",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Conquista o NXT UK Championship — NXT UK TakeOver",
          "revisaoPendente": true
        },
        {
          "ano": "10/06/2022",
          "evento": "Conquista o Intercontinental Championship — SmackDown",
          "revisaoPendente": true
        },
        {
          "ano": "06/04/2024",
          "evento": "Perde o título para Sami Zayn — WrestleMania XL",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Enfrenta Finn Bálor no Wrestlepalooza.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Walter Hahn",
        "nomeDeRingue": "Gunther",
        "dataNascimento": "18/08/1987 [A CONFERIR]",
        "cidadeNatal": "Viena, Áustria",
        "altura": "1,93 m",
        "peso": "136 kg",
        "estreiaWrestling": "2019 (NXT UK)",
        "estreiaWWE": "2019 (NXT UK)",
        "finishers": [
          "Powerbomb",
          "Sleeper"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "12/12/2026 · Wrestlepalooza: Perth",
          "data": "2026",
          "adversario": "Finn Bálor",
          "resultado": "O confronto foi anunciado para o Wrestlepalooza: Perth depois de meses de provocações, com Bálor anunciando o retorno da persona demoníaca para a luta. Status registrado: Ativa.",
          "revisaoPendente": true
        },
        {
          "evento": "[A CONFERIR]",
          "data": "2020–2023",
          "adversario": "Ilja Dragunov",
          "resultado": "A série no NXT UK é considerada uma das melhores da década, e foi a única que tirou o título dele no período europeu. Status registrado: Encerrada.",
          "revisaoPendente": true
        },
        {
          "evento": "[A CONFERIR]",
          "data": "2023–2024",
          "adversario": "Seth Rollins",
          "resultado": "Disputas pelo topo do card do Raw, sempre com o contraste entre o campeão metódico e o campeão imprevisível. Status registrado: Encerrada.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Kevin Owens",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Desafiante ao título mundial contra Sami Zayn.",
    "wiki": {
      "historia": [
        {
          "era": "Kevin Steen",
          "periodo": "2000–2014",
          "paragrafos": [
            "Kevin Steen construiu a carreira na Ring of Honor e na Pro Wrestling Guerrilla, onde foi campeão mundial e formou com El Generico uma das duplas mais lembradas do circuito independente.",
            "Assinou com a WWE em 2014 e estreou direto no NXT, onde venceu o NXT Championship em fevereiro de 2015 ao derrotar Sami Zayn — meses depois do ataque que encerrou a amizade dos dois."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Prizefighter",
          "periodo": "2015–2022",
          "paragrafos": [
            "Estreou no elenco principal em 2015 respondendo ao desafio aberto de John Cena e venceu na primeira noite. Em 2016 conquistou o Universal Championship com ajuda de Triple H, num dos momentos mais controversos do ano.",
            "Nos anos seguintes virou o tipo de lutador que a empresa usa em qualquer posição do card: Intercontinental Championship, duplas, ladder matches e rivalidades com Chris Jericho, Shane McMahon e Roman Reigns."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Irmandade com Sami Zayn",
          "periodo": "2023–2026",
          "paragrafos": [
            "Em 2023 foi o único a ficar ao lado de Zayn na saída dele da Bloodline, e os dois venceram The Usos na WrestleMania 39 para conquistar o Undisputed WWE Tag Team Championship.",
            "Em 2026, com Zayn como Undisputed WWE Champion, Owens virou o desafiante oficial ao título — anunciado por John Cena para o John Cena Classic antes de ser confirmado por Nick Aldis no SmackDown de 4 de dezembro."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Situação no roster do projeto",
          "periodo": "2026",
          "paragrafos": [
            "Desafiante ao título mundial contra Sami Zayn."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "John Cena",
          "periodo": "2015",
          "resumo": "A série de três lutas em 2015, incluindo a estreia dele no elenco principal, estabeleceu Owens como ameaça imediata ao topo do card. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roman Reigns",
          "periodo": "2020–2023",
          "resumo": "Várias passagens pelo Universal Championship e pela Bloodline, sempre como o adversário que não recua. Status registrado: Encerrada.",
          "lutasMarcantes": [
            "[A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Sami Zayn",
          "membros": [],
          "periodo": "2015 · 2023–2024",
          "status": "Dupla; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Chris Jericho",
          "membros": [],
          "periodo": "2016–2017",
          "status": "Dupla; integrantes adicionais e situação atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Universal Championship",
          "reinados": null,
          "detalhes": "Início informado: 2016. Fim informado: 2017. Evento associado: Monday Night Raw. Primeiro reinado mundial",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Início informado: 2020. Fim informado: 2021. Evento associado: WrestleMania 36. Dois reinados",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE United States Championship",
          "reinados": null,
          "detalhes": "Início informado: 2015. Fim informado: 2016. Evento associado: Night of Champions. Primeiro título no elenco principal",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2014",
          "evento": "Assina com a WWE e estreia no NXT — NXT",
          "revisaoPendente": true
        },
        {
          "ano": "02/2015",
          "evento": "Conquista o NXT Championship — NXT TakeOver: Rival",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Estreia no elenco principal contra John Cena — Monday Night Raw",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Conquista o Universal Championship — Monday Night Raw",
          "revisaoPendente": true
        },
        {
          "ano": "01/04/2023",
          "evento": "Vence The Usos com Sami Zayn — WrestleMania 39",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Desafiante ao título mundial contra Sami Zayn.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Kevin Steen",
        "nomeDeRingue": "Kevin Owens",
        "dataNascimento": "07/05/1984 [A CONFERIR]",
        "cidadeNatal": "Marieville, Quebec, Canadá",
        "altura": "1,83 m",
        "peso": "121 kg",
        "estreiaWrestling": "2014 (NXT)",
        "estreiaWWE": "2014 (NXT)",
        "finishers": [
          "Stunner",
          "Pop-up Powerbomb"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "[A CONFERIR]",
          "data": "2015",
          "adversario": "John Cena",
          "resultado": "A série de três lutas em 2015, incluindo a estreia dele no elenco principal, estabeleceu Owens como ameaça imediata ao topo do card. Status registrado: Encerrada.",
          "revisaoPendente": true
        },
        {
          "evento": "[A CONFERIR]",
          "data": "2020–2023",
          "adversario": "Roman Reigns",
          "resultado": "Várias passagens pelo Universal Championship e pela Bloodline, sempre como o adversário que não recua. Status registrado: Encerrada.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Drew McIntyre",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Força escocesa do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Primeira passagem pela WWE",
          "periodo": "2001–2014 [A CONFERIR]",
          "paragrafos": [
            "Drew McIntyre, nome de ringue de Andrew Galloway, é um lutador escocês que iniciou a carreira ainda jovem e assinou com a WWE antes de chegar ao elenco principal em 2007.",
            "Na primeira passagem conquistou títulos de duplas e o Intercontinental Championship. Após deixar a WWE, competiu em promoções independentes e na Impact Wrestling, onde reconstruiu sua carreira."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Retorno e campeonatos mundiais",
          "periodo": "2017–2026",
          "paragrafos": [
            "McIntyre retornou ao NXT em 2017 e depois ao elenco principal. Em 2020 venceu o Royal Rumble masculino e conquistou o WWE Championship, tornando-se campeão mundial em plena pandemia.",
            "Mais tarde venceu outros títulos e manteve rivalidades de alto perfil. O roster local o relaciona ao SmackDown em 2026; título e situação atual precisam ser conferidos."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Brock Lesnar",
          "periodo": "2020",
          "resumo": "Rivalidade pelo WWE Championship que culminou em uma luta na WrestleMania 36.",
          "lutasMarcantes": [
            "WrestleMania 36 — WWE Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "CM Punk",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Conflito pessoal e de campeonato que atravessou segmentos e combates de estipulação especial; confirmar cronologia.",
          "lutasMarcantes": [
            "SummerSlam 2024 — combate com árbitro especial [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Seth Rollins",
          "periodo": "2020–2023 [A CONFERIR]",
          "resumo": "Disputas por títulos mundiais e rivalidades no Raw; verificar datas e resultados.",
          "lutasMarcantes": [
            "WrestleMania — disputa pelo WWE Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "3MB",
          "membros": [
            "Heath Slater",
            "Jinder Mahal"
          ],
          "periodo": "2012–2014 [A CONFERIR]",
          "status": "Encerrada",
          "revisaoPendente": true
        },
        {
          "nome": "The New Day",
          "membros": [
            "Kofi Kingston",
            "Xavier Woods"
          ],
          "periodo": "2020 [A CONFERIR]",
          "status": "Aliança temporária de história; confirmar período",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Championship",
          "reinados": null,
          "detalhes": "Conquistado em mais de uma ocasião; número e duração dos reinados devem ser verificados na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "World Heavyweight Championship",
          "reinados": null,
          "detalhes": "McIntyre conquistou o título mundial; confirmar a nomenclatura, contagem e cronologia dos reinados.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Conquistado na primeira passagem pela WWE; total de reinados e duração a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Royal Rumble",
          "reinados": 1,
          "detalhes": "Vencedor da edição masculina de 2020; confirmar a ficha oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2001 [A CONFERIR]",
          "evento": "Início da carreira profissional na Escócia.",
          "revisaoPendente": true
        },
        {
          "ano": "2007",
          "evento": "Estreia no elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2014–2017 [A CONFERIR]",
          "evento": "Deixa a WWE e compete em promoções independentes e na Impact Wrestling.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Vence o Royal Rumble e conquista o WWE Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown; status atual requer confirmação.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Andrew McLean Galloway IV [A CONFERIR]",
        "nomeDeRingue": "Drew McIntyre",
        "dataNascimento": "6 de junho de 1985 [A CONFERIR]",
        "cidadeNatal": "Ayr, Escócia [A CONFERIR]",
        "altura": "1,96 m [A CONFERIR]",
        "peso": "120 kg [A CONFERIR]",
        "estreiaWrestling": "2001 [A CONFERIR]",
        "estreiaWWE": "2007 — elenco principal [A CONFERIR]",
        "finishers": [
          "Claymore",
          "Future Shock DDT [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 36",
          "data": "2020",
          "adversario": "Brock Lesnar",
          "resultado": "Disputa pelo WWE Championship; confirmar a ficha e estipulação oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de McIntyre foi vinculada automaticamente.",
          "resultado": "Consultar os dados de lutas antes de completar a seção.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Finn Bálor",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Traz 'The Demon' de volta contra Gunther.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito irlandês e New Japan Pro-Wrestling",
          "periodo": "2000–2014",
          "paragrafos": [
            "Finn Bálor, nome de ringue de Fergal Devitt, iniciou a carreira na Irlanda e ganhou reconhecimento internacional na New Japan Pro-Wrestling. No Japão, usou o nome Prince Devitt e foi um dos fundadores do Bullet Club.",
            "Conquistou títulos individuais e de duplas na NJPW. A contagem e as datas exatas precisam ser conferidas na promoção."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT, elenco principal e Judgment Day",
          "periodo": "2014–2026",
          "paragrafos": [
            "Bálor chegou à WWE em 2014 e foi o primeiro Universal Champion, embora uma lesão tenha interrompido o reinado. Depois de passagens entre NXT e elenco principal, integrou o Judgment Day e retomou a personagem Demon em momentos especiais.",
            "O roster local o lista no SmackDown e afirma que enfrenta Gunther no Wrestlepalooza; validar evento, data e resultado antes de publicar como fato."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Seth Rollins",
          "periodo": "2016–2023 [A CONFERIR]",
          "resumo": "Rivalidade associada à disputa pelo Universal Championship e a confrontos posteriores; validar datas e resultados.",
          "lutasMarcantes": [
            "SummerSlam 2016 — Universal Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Edge",
          "periodo": "2022–2023 [A CONFERIR]",
          "resumo": "Conflito pela liderança e direção do Judgment Day, com combates envolvendo integrantes do grupo.",
          "lutasMarcantes": [
            "WrestleMania 39 — Hell in a Cell [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Gunther",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster afirma que Bálor enfrenta Gunther no Wrestlepalooza. Nenhum resultado ou detalhe adicional foi confirmado.",
          "lutasMarcantes": [
            "Wrestlepalooza — data e resultado [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Bullet Club",
          "membros": [
            "Integrantes variáveis; fundação com Prince Devitt"
          ],
          "periodo": "2013–2014 [A CONFERIR]",
          "status": "Grupo histórico; composição variável",
          "revisaoPendente": true
        },
        {
          "nome": "The Judgment Day",
          "membros": [
            "Damian Priest",
            "Rhea Ripley",
            "Dominik Mysterio",
            "integrantes em períodos distintos"
          ],
          "periodo": "2022–2024 [A CONFERIR]",
          "status": "Aliança histórica; estado atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Universal Championship",
          "reinados": 1,
          "detalhes": "Conquistado em 2016; reinado encerrado por lesão. Datas e duração a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Conquistou o título Intercontinental; quantidade e períodos a verificar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistou títulos de duplas com diferentes parceiros; total e parceiros a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2000",
          "evento": "Início da carreira profissional na Irlanda; data exata a confirmar.",
          "revisaoPendente": true
        },
        {
          "ano": "2006–2014 [A CONFERIR]",
          "evento": "Compete na NJPW como Prince Devitt e participa da formação do Bullet Club.",
          "revisaoPendente": true
        },
        {
          "ano": "2014",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Conquista o Universal Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Integra o Judgment Day.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown; cita combate com Gunther a confirmar.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Fergal Devitt [A CONFERIR]",
        "nomeDeRingue": "Finn Bálor (Prince Devitt no Japão)",
        "dataNascimento": "25 de julho de 1981 [A CONFERIR]",
        "cidadeNatal": "Bray, Condado de Wicklow, Irlanda [A CONFERIR]",
        "altura": "1,80 m [A CONFERIR]",
        "peso": "86 kg [A CONFERIR]",
        "estreiaWrestling": "2000 [A CONFERIR]",
        "estreiaWWE": "2014 — NXT [A CONFERIR]",
        "finishers": [
          "Coup de Grâce",
          "1916 [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "SummerSlam",
          "data": "2016",
          "adversario": "Seth Rollins",
          "resultado": "Disputa pelo Universal Championship; confirmar estipulação e resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "WrestleMania 39",
          "data": "2023",
          "adversario": "Edge",
          "resultado": "Hell in a Cell Match; confirmar detalhes oficiais.",
          "revisaoPendente": true
        },
        {
          "evento": "Wrestlepalooza",
          "data": "2026 — cadastro local",
          "adversario": "Gunther",
          "resultado": "Combate informado pelo roster; resultado não confirmado.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Damian Priest",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Escalado para o SmackDown de Perth.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e NXT",
          "periodo": "2004–2020 [A CONFERIR]",
          "paragrafos": [
            "Damian Priest, nome de ringue de Luis Martínez, competiu no circuito independente antes de ingressar na WWE. No NXT usou também o nome Punishment Martinez e conquistou o NXT North American Championship.",
            "Sua trajetória inclui diferentes promoções e nomes de ringue; as datas e títulos anteriores precisam ser verificados em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e Judgment Day",
          "periodo": "2021–2026",
          "paragrafos": [
            "Priest passou ao elenco principal e conquistou títulos individuais e de duplas. Foi integrante do Judgment Day e venceu o Money in the Bank masculino de 2023, realizando o cash-in em 2024.",
            "O roster local o lista no SmackDown e menciona sua participação em uma edição em Perth. O evento, a data e a situação atual precisam de validação externa."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Bad Bunny",
          "periodo": "2023",
          "resumo": "Priest enfrentou o artista em uma luta de alto perfil após histórias envolvendo o Judgment Day; confirmar a sequência e os detalhes oficiais.",
          "lutasMarcantes": [
            "Backlash 2023 — San Juan Street Fight [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Seth Rollins",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Disputas pelo World Heavyweight Championship e o cash-in do Money in the Bank; verificar datas e resultados.",
          "lutasMarcantes": [
            "SummerSlam 2023 [A CONFERIR]",
            "WrestleMania 40 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roster do SmackDown",
          "periodo": "2026 — cadastro local",
          "resumo": "Nenhuma rivalidade atual específica aparece nos dados do projeto.",
          "lutasMarcantes": [
            "Evento em Perth [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Judgment Day",
          "membros": [
            "Finn Bálor",
            "Rhea Ripley",
            "Dominik Mysterio",
            "integrantes em períodos distintos"
          ],
          "periodo": "2022–2024 [A CONFERIR]",
          "status": "Aliança histórica; estado atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Tag team com Finn Bálor",
          "membros": [
            "Finn Bálor"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Dupla de período limitado",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE World Heavyweight Championship",
          "reinados": 1,
          "detalhes": "Priest conquistou o título em 2024 após o cash-in do Money in the Bank; confirmar datas e duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE United States Championship",
          "reinados": 1,
          "detalhes": "Conquistado durante sua passagem pelo elenco principal; data e duração a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado em dupla; parceiros e número de reinados a validar na linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "Money in the Bank masculino",
          "reinados": 1,
          "detalhes": "Venceu a luta de escadas de 2023 e realizou o cash-in em 2024.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2004 [A CONFERIR]",
          "evento": "Início aproximado da carreira independente.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Assina com a WWE e inicia a trajetória no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Estreia no elenco principal e conquista o United States Championship; validar cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2023–2024",
          "evento": "Vence o Money in the Bank e torna-se World Heavyweight Champion após o cash-in.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown; aparição em Perth a confirmar.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Luis Martínez [A CONFERIR]",
        "nomeDeRingue": "Damian Priest (Punishment Martinez no circuito independente) [A CONFERIR]",
        "dataNascimento": "26 de setembro de 1982 [A CONFERIR]",
        "cidadeNatal": "Nova York, Estados Unidos [A CONFERIR]",
        "altura": "1,96 m [A CONFERIR]",
        "peso": "114 kg [A CONFERIR]",
        "estreiaWrestling": "2004 [A CONFERIR]",
        "estreiaWWE": "2018 — NXT [A CONFERIR]",
        "finishers": [
          "South of Heaven",
          "Razor's Edge [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Backlash",
          "data": "2023",
          "adversario": "Bad Bunny",
          "resultado": "San Juan Street Fight; confirmar detalhes oficiais.",
          "revisaoPendente": true
        },
        {
          "evento": "SummerSlam",
          "data": "2023",
          "adversario": "Seth Rollins",
          "resultado": "Disputa pelo World Heavyweight Championship; resultado e estipulação a verificar.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Carmelo Hayes",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Integrante da facção The 946.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e ascensão individual",
          "periodo": "2021–2024",
          "paragrafos": [
            "Carmelo Hayes, nome de ringue de Christian Brigham, assinou com a WWE em 2021 e se destacou no NXT por sua velocidade e habilidade atlética. Conquistou o NXT North American Championship e o NXT Championship.",
            "Durante parte dessa fase, esteve associado a Trick Williams; os dois depois seguiram caminhos individuais. Contagens e datas de conquistas exigem consulta às linhagens oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e The 946",
          "periodo": "2024–2026",
          "paragrafos": [
            "Hayes passou ao elenco principal em 2024 e foi designado ao SmackDown. O roster local também o associa à facção The 946 em 2026; formação, rivalidades e resultados atuais precisam ser confirmados."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Trick Williams",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "A antiga parceria converteu-se em rivalidade com disputas no NXT; verificar cronologia, estipulações e resultados.",
          "lutasMarcantes": [
            "NXT — combate pelo NXT Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Ilja Dragunov",
          "periodo": "2023 [A CONFERIR]",
          "resumo": "Disputas pelo NXT Championship; lutas específicas e resultados devem ser validados.",
          "lutasMarcantes": [
            "NXT — NXT Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The 946",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster local associa Hayes à facção; não informa adversários ou lutas.",
          "lutasMarcantes": [
            "Confrontos de facção não especificados [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Parceria com Trick Williams",
          "membros": [
            "Trick Williams"
          ],
          "periodo": "2021–2023 [A CONFERIR]",
          "status": "Encerrada como dupla regular",
          "revisaoPendente": true
        },
        {
          "nome": "The 946",
          "membros": [
            "Integrantes não confirmados"
          ],
          "periodo": "2026 — cadastro local",
          "status": "Ativa segundo o roster do projeto; integrantes e situação atual a verificar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Championship",
          "reinados": null,
          "detalhes": "Hayes conquistou o principal título do NXT; quantidade e duração dos reinados devem ser conferidas.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT North American Championship",
          "reinados": null,
          "detalhes": "Conquistado em mais de uma ocasião segundo registros biográficos; contagem exata a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2021–2023",
          "evento": "Conquista títulos no NXT e forma parceria com Trick Williams.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Transição ao elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster local o lista no SmackDown e associado à The 946.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Christian Brigham [A CONFERIR]",
        "nomeDeRingue": "Carmelo Hayes",
        "dataNascimento": "7 de agosto de 1994 [A CONFERIR]",
        "cidadeNatal": "Worcester, Massachusetts, Estados Unidos [A CONFERIR]",
        "altura": "1,78 m [A CONFERIR]",
        "peso": "91 kg [A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2021 — NXT [A CONFERIR]",
        "finishers": [
          "Nothing But Net",
          "Fade Away [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — NXT Championship",
          "data": "2023–2024 [A CONFERIR]",
          "adversario": "Trick Williams / Ilja Dragunov",
          "resultado": "Não atribuir resultado sem validar cada combate.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Hayes foi vinculada automaticamente.",
          "resultado": "Consultar weeklyMatches e matchHistory para preencher combates recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Shinsuke Nakamura",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Veterano japonês do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "New Japan Pro-Wrestling",
          "periodo": "2002–2016",
          "paragrafos": [
            "Shinsuke Nakamura começou a carreira na New Japan Pro-Wrestling e tornou-se um dos principais nomes da promoção. Conquistou o IWGP Heavyweight Championship e ganhou destaque em lutas pelo título Intercontinental da NJPW.",
            "Também participou da formação do grupo CHAOS. O total de conquistas e a cronologia dos reinados precisam ser verificados nas fontes da NJPW."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e elenco principal da WWE",
          "periodo": "2016–2026",
          "paragrafos": [
            "Nakamura assinou com a WWE em 2016, conquistou o NXT Championship e passou ao elenco principal em 2017. Venceu o Royal Rumble masculino de 2018 e conquistou títulos Intercontinental e dos Estados Unidos.",
            "O roster local o identifica no SmackDown em 2026, sem indicar título atual. A atividade recente e o tema musical precisam ser conferidos."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "AJ Styles",
          "periodo": "2018 [A CONFERIR]",
          "resumo": "Rivalidade pelo WWE Championship que incluiu a luta de alto perfil na WrestleMania 34 e confrontos posteriores.",
          "lutasMarcantes": [
            "WrestleMania 34 — WWE Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Sami Zayn e Kevin Owens",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Disputas do elenco principal envolveram Nakamura e os dois canadenses; confirmar se formam uma rivalidade única ou várias histórias separadas.",
          "lutasMarcantes": [
            "Combates individuais no SmackDown [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "CHAOS",
          "membros": [
            "Integrantes variáveis da NJPW"
          ],
          "periodo": "2009–2016 [A CONFERIR]",
          "status": "Grupo histórico de Nakamura; período de saída e composição a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Championship",
          "reinados": 1,
          "detalhes": "Conquistado na passagem pelo NXT; confirmar a data e duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Conquistado no elenco principal; total de reinados e datas a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE United States Championship",
          "reinados": null,
          "detalhes": "Conquistado no elenco principal; total e duração a validar na linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "Royal Rumble",
          "reinados": 1,
          "detalhes": "Vencedor da edição masculina de 2018; confirmar registro oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "IWGP Heavyweight Championship",
          "reinados": null,
          "detalhes": "Conquistado na NJPW; quantidade de reinados e datas devem ser conferidas.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2002",
          "evento": "Estreia profissional na New Japan Pro-Wrestling.",
          "revisaoPendente": true
        },
        {
          "ano": "2009",
          "evento": "Passa a integrar o grupo CHAOS; confirmar a cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Transição ao elenco principal.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Vence o Royal Rumble masculino.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown.",
          "revisaoPendente": false
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Shinsuke Nakamura",
        "nomeDeRingue": "Shinsuke Nakamura",
        "dataNascimento": "24 de fevereiro de 1980 [A CONFERIR]",
        "cidadeNatal": "Mineyama, Kyoto, Japão [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "104 kg [A CONFERIR]",
        "estreiaWrestling": "2002 [A CONFERIR]",
        "estreiaWWE": "2016 — NXT [A CONFERIR]",
        "finishers": [
          "Kinshasa",
          "Bomaye [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 34",
          "data": "2018",
          "adversario": "AJ Styles",
          "resultado": "Disputa pelo WWE Championship; confirmar estipulação e resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Nakamura foi vinculada automaticamente.",
          "resultado": "Consultar resultados do site antes de completar a lista.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "The Miz",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Bicampeão Grand Slam.",
    "wiki": {
      "historia": [
        {
          "era": "Reality show e início na WWE",
          "periodo": "2001–2006",
          "paragrafos": [
            "Michael Mizanin tornou-se conhecido em programas de reality show antes de ingressar na WWE. Participou do Tough Enough e passou pelo território de desenvolvimento antes de estrear no elenco principal.",
            "A transição de personalidade televisiva para lutador estabelecido ocorreu ao longo de vários anos; datas e títulos iniciais devem ser confirmados nas fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Campeão e carreira de veterano",
          "periodo": "2007–2026",
          "paragrafos": [
            "The Miz conquistou o WWE Championship, o Intercontinental Championship e diversos títulos de duplas. Também formou parcerias com John Morrison e participou de rivalidades pelo topo do card.",
            "O roster local o lista no SmackDown e o descreve como bicampeão Grand Slam. A definição e a contagem de cada título devem ser conferidas antes de confirmar essa classificação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "John Cena",
          "periodo": "2011 [A CONFERIR]",
          "resumo": "Disputa pelo WWE Championship que culminou no evento principal da WrestleMania 27.",
          "lutasMarcantes": [
            "WrestleMania 27 — WWE Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Daniel Bryan",
          "periodo": "2010–2018 [A CONFERIR]",
          "resumo": "Rivalidade que atravessou diferentes fases e incluiu uma série de confrontos; confirmar cronologia e resultados.",
          "lutasMarcantes": [
            "SummerSlam 2018 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Rey Mysterio",
          "periodo": "2020–2021 [A CONFERIR]",
          "resumo": "Disputas individuais e de duplas envolvendo a família Mysterio; verificar lutas relevantes.",
          "lutasMarcantes": [
            "WWE Championship / rivalidade de família [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Miz e John Morrison",
          "membros": [
            "John Morrison"
          ],
          "periodo": "2007–2009; reuniões posteriores [A CONFERIR]",
          "status": "Dupla de várias fases; situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Awesome Truth",
          "membros": [
            "R-Truth"
          ],
          "periodo": "2011; reencontros posteriores [A CONFERIR]",
          "status": "Dupla de períodos distintos",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Championship",
          "reinados": null,
          "detalhes": "The Miz conquistou o título mundial; contagem e datas a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Intercontinental Championship",
          "reinados": null,
          "detalhes": "Conquistou o cinturão em diferentes fases; quantidade e duração de reinados a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistou títulos de duplas com múltiplos parceiros; confirmar total e linhagens.",
          "revisaoPendente": true
        },
        {
          "titulo": "Money in the Bank",
          "reinados": 1,
          "detalhes": "Venceu a luta de escadas masculina de 2010 e realizou o cash-in em 2010; conferir registro oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2001",
          "evento": "Participa de reality show e inicia exposição pública.",
          "revisaoPendente": true
        },
        {
          "ano": "2004–2006 [A CONFERIR]",
          "evento": "Ingressa no sistema de desenvolvimento e estreia no elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2010",
          "evento": "Vence o Money in the Bank e conquista o WWE Championship via cash-in.",
          "revisaoPendente": true
        },
        {
          "ano": "2011",
          "evento": "Defende o WWE Championship contra John Cena na WrestleMania 27.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown e o descreve como bicampeão Grand Slam; validar.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Michael Gregory Mizanin [A CONFERIR]",
        "nomeDeRingue": "The Miz",
        "dataNascimento": "8 de outubro de 1980 [A CONFERIR]",
        "cidadeNatal": "Parma, Ohio, Estados Unidos [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "100 kg [A CONFERIR]",
        "estreiaWrestling": "2003 [A CONFERIR]",
        "estreiaWWE": "2004 — Tough Enough; elenco principal em 2006 [A CONFERIR]",
        "finishers": [
          "Skull-Crushing Finale",
          "Figure Four Leglock [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 27",
          "data": "2011",
          "adversario": "John Cena",
          "resultado": "Defesa do WWE Championship; confirmar o registro oficial do combate.",
          "revisaoPendente": true
        },
        {
          "evento": "SummerSlam",
          "data": "2018 [A CONFERIR]",
          "adversario": "Daniel Bryan",
          "resultado": "Combate individual; resultado e estipulação a confirmar.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Rey Fénix",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Membro do Team Mexico no SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito mexicano e Lucha Underground",
          "periodo": "2004–2019 [A CONFERIR]",
          "paragrafos": [
            "Rey Fénix é um lutador mexicano de lucha libre que competiu em promoções do México e dos Estados Unidos. Atuou também em Lucha Underground sob o nome Fénix e construiu carreira internacional com seu estilo aéreo.",
            "As datas de início, campeonatos e principais promoções dessa fase precisam ser conferidos em registros das empresas."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Lucha Brothers e WWE",
          "periodo": "2017–2026",
          "paragrafos": [
            "Ao lado do irmão Penta, formou os Lucha Brothers, dupla que conquistou títulos em diferentes promoções. Fénix competiu na AEW antes de assinar com a WWE; a cronologia da transição e o status de 2026 precisam de validação.",
            "O roster local o lista no SmackDown e o associa ao Team Mexico. O projeto não fornece resultados individuais recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Penta",
          "periodo": "Carreira em dupla; períodos exatos [A CONFERIR]",
          "resumo": "Irmãos e parceiros frequentes nos Lucha Brothers; não classificar encontros entre eles como rivalidade sem consultar os registros.",
          "lutasMarcantes": [
            "Combates dos Lucha Brothers [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Young Bucks",
          "periodo": "2018–2021 [A CONFERIR]",
          "resumo": "Rivalidade de duplas em diferentes promoções, incluindo disputas por títulos; verificar datas e resultados.",
          "lutasMarcantes": [
            "Combates por títulos de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Team Mexico — adversários do torneio",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster o lista como membro do Team Mexico, mas não identifica o torneio, adversários ou combates.",
          "lutasMarcantes": [
            "Combates do Team Mexico não especificados [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Lucha Brothers",
          "membros": [
            "Penta"
          ],
          "periodo": "2017–presente; períodos de atuação em dupla a conferir",
          "status": "Dupla de carreira; status atual na WWE precisa de confirmação",
          "revisaoPendente": true
        },
        {
          "nome": "Team Mexico",
          "membros": [
            "Integrantes não identificados no roster"
          ],
          "periodo": "2026 — cadastro local",
          "status": "Ativa segundo o projeto; composição e competição a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "AEW World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado como integrante dos Lucha Brothers; contagem de reinados e datas a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Impact World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado em dupla com Penta; período e contagem a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "AAA World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado com Penta; confirmar nomenclatura e quantidade de reinados.",
          "revisaoPendente": true
        },
        {
          "titulo": "Conquistas na WWE",
          "reinados": null,
          "detalhes": "Nenhum título da WWE foi confirmado neste rascunho; verificar linhagens antes de concluir ausência de títulos.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2004 [A CONFERIR]",
          "evento": "Início aproximado da carreira no México.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Forma a dupla Lucha Brothers com Penta; confirmar o período de estreia da equipe.",
          "revisaoPendente": true
        },
        {
          "ano": "2019–2025 [A CONFERIR]",
          "evento": "Compete na AEW e em outras promoções; validar datas de contrato e saída.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown e no Team Mexico.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Fénix [A CONFERIR]",
        "nomeDeRingue": "Rey Fénix",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Ecatepec de Morelos, México [A CONFERIR]",
        "altura": "1,73 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2004 [A CONFERIR]",
        "estreiaWWE": "2025 [A CONFERIR]",
        "finishers": [
          "Fire Driver [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "AEW — combate de duplas",
          "data": "2019–2025 [A CONFERIR]",
          "adversario": "The Young Bucks",
          "resultado": "Combates específicos e resultados não registrados sem consulta às fontes da promoção.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Rey Fénix vinculada automaticamente.",
          "resultado": "Cruzar resultados de SmackDown e Team Mexico antes de completar.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Axiom",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Metade da dupla Fraxiom.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito espanhol e NXT UK",
          "periodo": "2012–2021 [A CONFERIR]",
          "paragrafos": [
            "Axiom, nome de ringue de Carlos Ruiz, é um lutador espanhol que competiu no circuito europeu antes de ingressar na WWE. No início da carreira ficou conhecido como A-Kid e conquistou títulos em promoções independentes.",
            "Passou pelo NXT UK e pelo Heritage Cup, desenvolvendo um estilo técnico e de alto ritmo. Datas, títulos e duração dos reinados devem ser confirmados nas fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e Fraxiom",
          "periodo": "2022–2026",
          "paragrafos": [
            "A WWE apresentou Axiom no NXT em 2022, usando máscara e uma personagem inspirada em tecnologia. Formou a dupla Fraxiom com Nathan Frazer, com quem conquistou títulos de duplas do NXT.",
            "O roster local o lista no SmackDown como parceiro de Frazer. A transferência, os reinados e a atividade de 2026 precisam de validação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Nathan Frazer",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Parceiros de Fraxiom que também tiveram confrontos individuais no NXT; verificar a cronologia e os resultados.",
          "lutasMarcantes": [
            "NXT — combate individual entre parceiros [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Pretty Deadly",
          "periodo": "2022–2024 [A CONFERIR]",
          "resumo": "Axiom enfrentou a dupla em disputas no NXT e no NXT UK; validar eventos e resultados.",
          "lutasMarcantes": [
            "NXT — campeonatos de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Fraxiom",
          "membros": [
            "Nathan Frazer"
          ],
          "periodo": "2023–presente no cadastro local",
          "status": "Ativa segundo o roster do projeto; datas e formação a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado como integrante da Fraxiom; número de reinados e parceiros a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT UK Heritage Cup",
          "reinados": 1,
          "detalhes": "Conquistada como A-Kid; período e número de defesas a confirmar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2012 [A CONFERIR]",
          "evento": "Início aproximado da carreira no circuito espanhol.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Chega ao NXT UK como A-Kid; confirmar data de estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Assume o nome Axiom e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2023–2024",
          "evento": "Forma Fraxiom com Nathan Frazer e conquista títulos de duplas.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown como metade de Fraxiom.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Carlos Ruiz [A CONFERIR]",
        "nomeDeRingue": "Axiom (anteriormente A-Kid)",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Madrid, Espanha [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2012 [A CONFERIR]",
        "estreiaWWE": "2020 — NXT UK [A CONFERIR]",
        "finishers": [
          "Golden Ratio [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — NXT Tag Team Championship",
          "data": "2023–2024 [A CONFERIR]",
          "adversario": "Pretty Deadly / equipes do NXT",
          "resultado": "Não atribuir resultados sem consultar a linhagem oficial.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Nathan Frazer",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Parceiro de Axiom no Fraxiom.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito britânico e NXT UK",
          "periodo": "2018–2021 [A CONFERIR]",
          "paragrafos": [
            "Nathan Frazer, nome de ringue de Benjamin Timms, é um lutador britânico que passou pelo circuito europeu e assinou com a WWE. Desenvolveu-se no NXT UK antes de competir com regularidade no NXT.",
            "Sua trajetória inicial e os resultados fora da WWE precisam ser checados em fontes oficiais e bases confiáveis."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e Fraxiom",
          "periodo": "2022–2026",
          "paragrafos": [
            "Frazer passou ao NXT e tornou-se conhecido por seu estilo aéreo e acelerado. Ao lado de Axiom, formou a Fraxiom, dupla que conquistou títulos de equipes no NXT.",
            "O roster local o lista no SmackDown como parceiro de Axiom; status e resultados em 2026 requerem confirmação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Axiom",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Parceiros de Fraxiom que se enfrentaram em combates individuais; confirmar eventos e desfechos.",
          "lutasMarcantes": [
            "NXT — combate entre parceiros [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Pretty Deadly",
          "periodo": "2022–2024 [A CONFERIR]",
          "resumo": "Rivalidade de duplas em disputas do NXT e NXT UK; confirmar as lutas mais relevantes.",
          "lutasMarcantes": [
            "NXT — combate por títulos de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Fraxiom",
          "membros": [
            "Axiom"
          ],
          "periodo": "2023–presente no roster local",
          "status": "Ativa segundo o cadastro do projeto; cronologia a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado como parte da Fraxiom; datas e quantidade de reinados a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2018 [A CONFERIR]",
          "evento": "Início aproximado da carreira no circuito britânico.",
          "revisaoPendente": true
        },
        {
          "ano": "2020–2021 [A CONFERIR]",
          "evento": "Integra o sistema de desenvolvimento da WWE e compete no NXT UK.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Passa a competir no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Forma a Fraxiom com Axiom.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Benjamin Timms [A CONFERIR]",
        "nomeDeRingue": "Nathan Frazer",
        "dataNascimento": "23 de julho de 1998 [A CONFERIR]",
        "cidadeNatal": "Jersey, Ilhas do Canal [A CONFERIR]",
        "altura": "1,80 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2018 [A CONFERIR]",
        "estreiaWWE": "2020 — NXT UK [A CONFERIR]",
        "finishers": [
          "Phoenix Splash [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT Tag Team Championship",
          "data": "2023–2024 [A CONFERIR]",
          "adversario": "Pretty Deadly / outras equipes",
          "resultado": "Combates específicos e resultados não registrados neste rascunho.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Erik",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Integrante dos War Raiders.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e War Raiders",
          "periodo": "2003–2018 [A CONFERIR]",
          "paragrafos": [
            "Erik, nome de ringue de Raymond Rowe, competiu no circuito independente e formou a dupla War Machine com Hanson, mais tarde conhecido na WWE como Ivar. A dupla conquistou títulos de equipes em várias promoções.",
            "As datas de início, promoções e nomes dos campeonatos precisam ser validados nas fontes das empresas."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e War Raiders",
          "periodo": "2018–2026",
          "paragrafos": [
            "Erik chegou à WWE com a dupla, primeiro no NXT sob o nome War Raiders e depois como Viking Raiders no elenco principal. Conquistou títulos de duplas na WWE com Ivar.",
            "O roster local o lista no SmackDown como integrante dos War Raiders; títulos e atividade recente precisam de confirmação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The New Day",
          "periodo": "2019–2020 [A CONFERIR]",
          "resumo": "Disputas de duplas pelo Raw Tag Team Championship; verificar datas e resultados.",
          "lutasMarcantes": [
            "Raw Tag Team Championship — combates de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Alpha Academy",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "War Raiders enfrentaram equipes do Raw, incluindo Alpha Academy; confirmar os confrontos específicos.",
          "lutasMarcantes": [
            "Monday Night Raw — luta de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "War Raiders / Viking Raiders",
          "membros": [
            "Ivar"
          ],
          "periodo": "2014–presente; períodos de atividade a conferir",
          "status": "Dupla indicada como ativa no roster local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Tag Team Championship",
          "reinados": 1,
          "detalhes": "Conquistado como War Raiders; confirmar data e duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Raw Tag Team Championship / World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado com Ivar; número de reinados e mudanças de nomenclatura a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2003 [A CONFERIR]",
          "evento": "Início aproximado da carreira profissional.",
          "revisaoPendente": true
        },
        {
          "ano": "2014",
          "evento": "Forma War Machine com Hanson, posteriormente Ivar.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Estreia na WWE como War Raiders no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Passa ao elenco principal como Viking Raiders.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown com Ivar nos War Raiders.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Raymond Rowe [A CONFERIR]",
        "nomeDeRingue": "Erik (anteriormente War Machine / Rowe) [A CONFERIR]",
        "dataNascimento": "21 de agosto de 1984 [A CONFERIR]",
        "cidadeNatal": "Cleveland, Ohio, Estados Unidos [A CONFERIR]",
        "altura": "1,85 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2003 [A CONFERIR]",
        "estreiaWWE": "2018 — NXT [A CONFERIR]",
        "finishers": [
          "Viking Experience [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT TakeOver: New Orleans",
          "data": "2018 [A CONFERIR]",
          "adversario": "Equipes da divisão de duplas",
          "resultado": "Luta de duplas; participantes e resultado a validar.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Ivar",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Integrante dos War Raiders.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e War Machine",
          "periodo": "2001–2018 [A CONFERIR]",
          "paragrafos": [
            "Ivar, nome de ringue de Todd Smith, competiu no circuito independente como Hanson e formou War Machine com Raymond Rowe, mais tarde Erik. A dupla ganhou destaque por combinar força e movimentos aéreos.",
            "Os títulos e datas da carreira anterior à WWE devem ser conferidos nas promoções em que competiu."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e Viking Raiders",
          "periodo": "2018–2026",
          "paragrafos": [
            "Na WWE, a dupla passou a se chamar War Raiders e, no elenco principal, Viking Raiders. Ivar conquistou títulos de duplas com Erik e também teve períodos de atuação individual.",
            "O roster local o lista no SmackDown como integrante dos War Raiders; resultados e condições atuais não são detalhados."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The New Day",
          "periodo": "2019–2020 [A CONFERIR]",
          "resumo": "Confrontos de duplas pelo campeonato de equipes do Raw; validar datas e resultados.",
          "lutasMarcantes": [
            "Raw Tag Team Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Alpha Academy",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Rivalidade de equipes no Raw envolvendo os Viking Raiders; identificar quais lutas incluíram Ivar.",
          "lutasMarcantes": [
            "Raw — luta de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "War Raiders / Viking Raiders",
          "membros": [
            "Erik"
          ],
          "periodo": "2014–presente; períodos de atividade a confirmar",
          "status": "Dupla ativa segundo o cadastro local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Tag Team Championship",
          "reinados": 1,
          "detalhes": "Conquistado como War Raiders; reinado e duração a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Raw Tag Team Championship / World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado com Erik; número de reinados e nomes oficiais a confirmar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2001 [A CONFERIR]",
          "evento": "Início aproximado da carreira profissional.",
          "revisaoPendente": true
        },
        {
          "ano": "2014",
          "evento": "Forma War Machine com Raymond Rowe.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Estreia no NXT como integrante dos War Raiders.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Chega ao elenco principal como Viking Raiders.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown com Erik nos War Raiders.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Todd Smith [A CONFERIR]",
        "nomeDeRingue": "Ivar (anteriormente Hanson) [A CONFERIR]",
        "dataNascimento": "3 de março de 1984 [A CONFERIR]",
        "cidadeNatal": "Lynn, Massachusetts, Estados Unidos [A CONFERIR]",
        "altura": "1,80 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2001 [A CONFERIR]",
        "estreiaWWE": "2018 — NXT [A CONFERIR]",
        "finishers": [
          "Viking Experience [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT TakeOver: New Orleans",
          "data": "2018 [A CONFERIR]",
          "adversario": "Equipes da divisão de duplas",
          "resultado": "Combate de equipes; participantes e resultado a conferir.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Elton Prince",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Integrante do Pretty Deadly.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito britânico e NXT UK",
          "periodo": "2010–2022 [A CONFERIR]",
          "paragrafos": [
            "Elton Prince, nome de ringue de Lewis Howley, é um lutador britânico que competiu no circuito do Reino Unido antes de assinar com a WWE. Ao lado de Kit Wilson formou Pretty Deadly.",
            "A dupla conquistou títulos no NXT UK e tornou-se presença importante na divisão de equipes. Datas, eventos e número de reinados precisam de conferência."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e elenco principal",
          "periodo": "2022–2026",
          "paragrafos": [
            "Pretty Deadly passou ao NXT dos Estados Unidos e depois ao elenco principal, onde competiu em divisões de duplas do SmackDown. O roster local mantém a dupla no SmackDown em 2026; títulos atuais não estão indicados."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Axiom e Nathan Frazer",
          "periodo": "2022–2024 [A CONFERIR]",
          "resumo": "Pretty Deadly enfrentou Fraxiom em combates de equipes no NXT; identificar eventos e resultados oficiais.",
          "lutasMarcantes": [
            "NXT — disputa por títulos de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Brawling Brutes",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Confrontos de duplas no SmackDown; a sequência e os combates principais devem ser confirmados.",
          "lutasMarcantes": [
            "SmackDown — luta de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Pretty Deadly",
          "membros": [
            "Kit Wilson"
          ],
          "periodo": "2015–presente; períodos de atividade a confirmar",
          "status": "Dupla ativa segundo o roster local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT UK Tag Team Championship",
          "reinados": null,
          "detalhes": "Pretty Deadly conquistou títulos de duplas no NXT UK; contagem e datas a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado pela dupla no NXT; reinados e duração a conferir.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2010 [A CONFERIR]",
          "evento": "Início aproximado da carreira no circuito britânico.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Forma Pretty Deadly com Kit Wilson; validar a data de formação.",
          "revisaoPendente": true
        },
        {
          "ano": "2020–2021 [A CONFERIR]",
          "evento": "Passa a competir no NXT UK e conquista títulos de duplas.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Transição ao NXT dos Estados Unidos.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Estreia no elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown como integrante de Pretty Deadly.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Lewis Howley [A CONFERIR]",
        "nomeDeRingue": "Elton Prince",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Gravesend, Kent, Inglaterra [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2010 [A CONFERIR]",
        "estreiaWWE": "2020 — NXT UK [A CONFERIR]",
        "finishers": [
          "Spilt Milk [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — títulos de duplas",
          "data": "2022–2023 [A CONFERIR]",
          "adversario": "Fraxiom / outras equipes",
          "resultado": "Combates e resultados específicos precisam de consulta às fontes oficiais.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Kit Wilson",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Integrante do Pretty Deadly.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito britânico e NXT UK",
          "periodo": "2010–2022 [A CONFERIR]",
          "paragrafos": [
            "Kit Wilson, nome de ringue de Sam Stoker, competiu no circuito britânico antes de entrar na WWE. Com Lewis Howley, formou Pretty Deadly, dupla conhecida por personagens e apresentação teatral.",
            "A equipe conquistou títulos no NXT UK e se transferiu para o NXT dos Estados Unidos. Datas e reinados exatos precisam ser verificados."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT e elenco principal",
          "periodo": "2022–2026",
          "paragrafos": [
            "Pretty Deadly passou ao elenco principal em 2023 e competiu em histórias de duplas do SmackDown. O roster local mantém Wilson na brand azul ao lado de Elton Prince; o estado atual da dupla requer validação."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Axiom e Nathan Frazer",
          "periodo": "2022–2024 [A CONFERIR]",
          "resumo": "Confrontos de Pretty Deadly com Fraxiom em disputas de duplas no NXT; verificar as lutas e os resultados.",
          "lutasMarcantes": [
            "NXT Tag Team Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Brawling Brutes",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Rivalidade de duplas no elenco principal; cronologia e participantes específicos a confirmar.",
          "lutasMarcantes": [
            "SmackDown — combate de equipes [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Pretty Deadly",
          "membros": [
            "Elton Prince"
          ],
          "periodo": "2015–presente; período exato a confirmar",
          "status": "Dupla ativa segundo o roster local",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT UK Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado com Elton Prince; contagem e datas a conferir.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado pela Pretty Deadly; período e número de reinados a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2010 [A CONFERIR]",
          "evento": "Início aproximado da carreira no circuito do Reino Unido.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Forma Pretty Deadly com Lewis Howley.",
          "revisaoPendente": true
        },
        {
          "ano": "2020–2021 [A CONFERIR]",
          "evento": "Estreia no NXT UK e conquista de títulos de duplas.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Chega ao elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "O roster do projeto o lista no SmackDown como metade de Pretty Deadly.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Sam Stoker [A CONFERIR]",
        "nomeDeRingue": "Kit Wilson",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Gravesend, Kent, Inglaterra [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2010 [A CONFERIR]",
        "estreiaWWE": "2020 — NXT UK [A CONFERIR]",
        "finishers": [
          "Spilt Milk [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — disputa por títulos de duplas",
          "data": "2022–2023 [A CONFERIR]",
          "adversario": "Fraxiom / outras equipes",
          "resultado": "Participantes e resultados específicos precisam de validação.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Johnny Gargano",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Veterano técnico do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e NXT",
          "periodo": "2005–2019",
          "paragrafos": [
            "Johnny Gargano iniciou a carreira no circuito independente e competiu em promoções como Evolve e Pro Wrestling Guerrilla. Ingressou na WWE em 2015 e construiu parte importante de sua trajetória no NXT.",
            "Como integrante do DIY com Tommaso Ciampa, conquistou o NXT Tag Team Championship. Em seguida, venceu o NXT Championship e o North American Championship; a contagem precisa deve ser verificada."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Retorno ao elenco principal",
          "periodo": "2022–2026",
          "paragrafos": [
            "Gargano voltou à WWE em 2022 após um período fora e passou a competir no Raw e no SmackDown, incluindo reencontros do DIY. O roster local o lista no SmackDown como veterano técnico.",
            "Títulos e resultados recentes não estão especificados no cadastro local."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Tommaso Ciampa",
          "periodo": "2017–2019; reencontros posteriores [A CONFERIR]",
          "resumo": "A parceria DIY virou uma rivalidade pessoal no NXT, com lutas de alto perfil e estipulações especiais.",
          "lutasMarcantes": [
            "NXT TakeOver: New Orleans [A CONFERIR]",
            "NXT TakeOver: Toronto [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Adam Cole",
          "periodo": "2019 [A CONFERIR]",
          "resumo": "Gargano disputou o NXT Championship com Adam Cole em uma série de combates; conferir datas e resultados.",
          "lutasMarcantes": [
            "NXT TakeOver: New York [A CONFERIR]",
            "NXT TakeOver: XXV [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "DIY",
          "membros": [
            "Tommaso Ciampa"
          ],
          "periodo": "2015–2019; reuniões posteriores [A CONFERIR]",
          "status": "Dupla de várias fases; situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "The Way",
          "membros": [
            "Candice LeRae",
            "Austin Theory",
            "Indi Hartwell"
          ],
          "periodo": "2020–2021 [A CONFERIR]",
          "status": "Aliança histórica do NXT",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Championship",
          "reinados": null,
          "detalhes": "Gargano conquistou o título do NXT; quantidade e duração dos reinados a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT North American Championship",
          "reinados": null,
          "detalhes": "Conquistado em mais de uma ocasião segundo registros biográficos; contagem exata a conferir.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado como integrante do DIY; número de reinados e parceiro a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2005",
          "evento": "Início da carreira profissional no circuito independente; confirmar a data.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Ingressa no NXT e forma o DIY com Tommaso Ciampa.",
          "revisaoPendente": true
        },
        {
          "ano": "2018–2019",
          "evento": "Conquista títulos do NXT e protagoniza rivalidades com Ciampa e Adam Cole.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Retorna à WWE após período fora.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "John Anthony Nicholas Gargano [A CONFERIR]",
        "nomeDeRingue": "Johnny Gargano",
        "dataNascimento": "14 de agosto de 1987 [A CONFERIR]",
        "cidadeNatal": "Lakewood, Ohio, Estados Unidos [A CONFERIR]",
        "altura": "1,80 m [A CONFERIR]",
        "peso": "90 kg [A CONFERIR]",
        "estreiaWrestling": "2005 [A CONFERIR]",
        "estreiaWWE": "2015 — NXT [A CONFERIR]",
        "finishers": [
          "One Final Beat",
          "Garga-No Escape [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT TakeOver: New York",
          "data": "2019 [A CONFERIR]",
          "adversario": "Adam Cole",
          "resultado": "Combate pelo NXT Championship; confirmar detalhes da luta.",
          "revisaoPendente": true
        },
        {
          "evento": "NXT TakeOver: New Orleans",
          "data": "2018 [A CONFERIR]",
          "adversario": "Tommaso Ciampa",
          "resultado": "Combate entre ex-parceiros; confirmar estipulação e resultado.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "R-Truth",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Veterano carismático do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e primeira passagem pela WWE",
          "periodo": "1997–2007 [A CONFERIR]",
          "paragrafos": [
            "R-Truth, nome de ringue de Ron Killings, iniciou a carreira no fim dos anos 1990 e competiu em diferentes promoções. Também atuou na WWE como K-Kwik antes de retornar com a persona R-Truth.",
            "Conquistou títulos fora e dentro da WWE; nomes, datas e contagens precisam ser comparados com as linhagens oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Veterano e títulos 24/7",
          "periodo": "2008–2026",
          "paragrafos": [
            "R-Truth consolidou-se como veterano de longa duração, alternando histórias cômicas e combates por títulos. Tornou-se especialmente associado ao WWE 24/7 Championship e a parcerias com outros lutadores.",
            "O roster local o lista no SmackDown em 2026. A contagem de reinados e resultados recentes deve ser conferida, sem repetir números não verificados."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "The Miz",
          "periodo": "2011; reencontros posteriores [A CONFERIR]",
          "resumo": "Rivalidade que incluiu a formação e a ruptura da dupla Awesome Truth.",
          "lutasMarcantes": [
            "Survivor Series 2011 — combate de equipes [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Divisão do WWE 24/7 Championship",
          "periodo": "2019–2022 [A CONFERIR]",
          "resumo": "R-Truth participou de numerosas histórias pelo cinturão 24/7; não listar contagens ou resultados sem validar o registro.",
          "lutasMarcantes": [
            "Segmentos e defesas do 24/7 Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Awesome Truth",
          "membros": [
            "The Miz"
          ],
          "periodo": "2011; reuniões posteriores [A CONFERIR]",
          "status": "Dupla de diferentes períodos",
          "revisaoPendente": true
        },
        {
          "nome": "The Judgment Day — associação de história",
          "membros": [
            "Membros variáveis do grupo"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Participação em segmentos; não presumir filiação permanente",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE 24/7 Championship",
          "reinados": null,
          "detalhes": "R-Truth conquistou o título diversas vezes; número exato de reinados requer conferência na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE United States Championship",
          "reinados": null,
          "detalhes": "Conquistado durante a carreira; quantidade e período a verificar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championships",
          "reinados": null,
          "detalhes": "Conquistou títulos de duplas com diferentes parceiros; contagem a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "1997",
          "evento": "Início aproximado da carreira profissional; data e promoção a confirmar.",
          "revisaoPendente": true
        },
        {
          "ano": "2000–2001 [A CONFERIR]",
          "evento": "Passa a competir na WWE como K-Kwik.",
          "revisaoPendente": true
        },
        {
          "ano": "2008",
          "evento": "Retorna à WWE como R-Truth.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Conquista o WWE 24/7 Championship e protagoniza histórias recorrentes pelo cinturão.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Ronald Killings [A CONFERIR]",
        "nomeDeRingue": "R-Truth",
        "dataNascimento": "19 de janeiro de 1972 [A CONFERIR]",
        "cidadeNatal": "Atlanta, Geórgia, Estados Unidos [A CONFERIR]",
        "altura": "1,88 m [A CONFERIR]",
        "peso": "100 kg [A CONFERIR]",
        "estreiaWrestling": "1997 [A CONFERIR]",
        "estreiaWWE": "2000 — K-Kwik; retorno em 2008 [A CONFERIR]",
        "finishers": [
          "Truth or Consequences",
          "Five Knuckle Shuffle [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Survivor Series",
          "data": "2011 [A CONFERIR]",
          "adversario": "The Miz e integrantes do Team Awesome Truth",
          "resultado": "Combate de equipes; confirmar participantes e resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de R-Truth foi vinculado automaticamente.",
          "resultado": "Consultar os históricos antes de listar lutas recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Baron Corbin",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Em rivalidade com Cody Rhodes.",
    "wiki": {
      "historia": [
        {
          "era": "Esportes e estreia na WWE",
          "periodo": "2009–2016 [A CONFERIR]",
          "paragrafos": [
            "Baron Corbin, nome de ringue de Thomas Pestock, praticou esportes antes de se dedicar ao wrestling profissional. Entrou no sistema de desenvolvimento da WWE e competiu no NXT antes de estrear no elenco principal em 2016.",
            "Sua trajetória inicial incluiu a vitória no Andre the Giant Memorial Battle Royal. Datas de contrato e marcos esportivos anteriores precisam ser confirmados."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e mudanças de personagem",
          "periodo": "2016–2026",
          "paragrafos": [
            "Corbin passou por diferentes personagens no elenco principal, incluindo Lone Wolf, King Corbin e Happy Corbin. Conquistou o United States Championship e o torneio King of the Ring, além de formar dupla com Bron Breakker.",
            "O roster local o lista no SmackDown e afirma que está em rivalidade com Cody Rhodes em 2026. Não há resultados ou detalhes dessa história no cadastro."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Cody Rhodes",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster do projeto informa uma rivalidade entre Corbin e Rhodes, sem descrever segmentos, lutas ou resultados.",
          "lutasMarcantes": [
            "Combates específicos não identificados [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Seth Rollins",
          "periodo": "2019 [A CONFERIR]",
          "resumo": "Disputas por títulos e combates de estipulação especial; confirmar quais fazem parte de uma rivalidade contínua.",
          "lutasMarcantes": [
            "Raw — combate de cadeiras [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Dupla com Bron Breakker",
          "membros": [
            "Bron Breakker"
          ],
          "periodo": "2024 [A CONFERIR]",
          "status": "Dupla de período limitado; situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "The Wolf Dogs",
          "membros": [
            "Bron Breakker"
          ],
          "periodo": "2024 [A CONFERIR]",
          "status": "Nome de equipe usado em história do NXT; período a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE United States Championship",
          "reinados": 1,
          "detalhes": "Conquistado no elenco principal; data e duração a confirmar na linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "King of the Ring",
          "reinados": 1,
          "detalhes": "Venceu o torneio de 2019; confirmar a ficha oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "Andre the Giant Memorial Battle Royal",
          "reinados": 1,
          "detalhes": "Vencedor da edição de 2016; validar registro oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquista em dupla com Bron Breakker atribuída por registros secundários; validar na linhagem da WWE.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2012 [A CONFERIR]",
          "evento": "Ingressa no sistema de desenvolvimento da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Estreia no elenco principal e vence o Andre the Giant Memorial Battle Royal.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Vence o Money in the Bank masculino e conquista o United States Championship; confirmar cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Vence o King of the Ring.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown em rivalidade com Cody Rhodes.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Thomas Pestock [A CONFERIR]",
        "nomeDeRingue": "Baron Corbin",
        "dataNascimento": "13 de setembro de 1984 [A CONFERIR]",
        "cidadeNatal": "Lenexa, Kansas, Estados Unidos [A CONFERIR]",
        "altura": "2,03 m [A CONFERIR]",
        "peso": "129 kg [A CONFERIR]",
        "estreiaWrestling": "2012 [A CONFERIR]",
        "estreiaWWE": "2012 — NXT; elenco principal em 2016 [A CONFERIR]",
        "finishers": [
          "End of Days",
          "Deep Six [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Money in the Bank",
          "data": "2017",
          "adversario": "Participantes da luta masculina de escadas",
          "resultado": "Vitória de Corbin na luta de escadas; confirmar participantes.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Corbin foi vinculado automaticamente.",
          "resultado": "Cruzar resultados do SmackDown antes de adicionar lutas atuais.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Angel",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Integrante dos Los Garza.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e início no elenco principal",
          "periodo": "2017–2021",
          "paragrafos": [
            "Angel, anteriormente conhecido como Angel Garza, é um lutador mexicano que assinou com a WWE e competiu no NXT antes de chegar ao elenco principal em 2019. Sua trajetória inclui rivalidades na divisão de duplas e individual.",
            "As datas de estreia e resultados específicos precisam ser confirmados em registros oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Los Garza e roster atual",
          "periodo": "2022–2026",
          "paragrafos": [
            "Angel voltou a atuar ao lado de Berto como Los Garza, com histórias no SmackDown e no NXT. O roster local o lista na brand azul e associa a dupla à facção Legado del Fantasma.",
            "Não há título atual nem resultados recentes indicados no cadastro local."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Lucha House Party",
          "periodo": "2019–2020 [A CONFERIR]",
          "resumo": "Confrontos na divisão de duplas do Raw envolvendo Angel Garza e Andrade; confirmar resultados e eventos.",
          "lutasMarcantes": [
            "Raw — disputa de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Legado del Fantasma — adversários do grupo",
          "periodo": "2022–2026 [A CONFERIR]",
          "resumo": "Angel atuou ao lado de integrantes do Legado del Fantasma; adversários e rivalidades atuais precisam ser identificados.",
          "lutasMarcantes": [
            "SmackDown — combates de facções [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Los Garza",
          "membros": [
            "Berto"
          ],
          "periodo": "2019–presente; períodos de atuação a confirmar",
          "status": "Dupla ativa segundo o roster local",
          "revisaoPendente": true
        },
        {
          "nome": "Legado del Fantasma",
          "membros": [
            "Santos Escobar",
            "Berto",
            "integrantes em períodos distintos"
          ],
          "periodo": "2022–presente no cadastro local [A CONFERIR]",
          "status": "Aliança atual segundo o roster; composição a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Cruiserweight Championship",
          "reinados": 1,
          "detalhes": "Angel conquistou o cinturão durante a passagem pelo NXT; confirmar a linhagem oficial.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championship",
          "reinados": null,
          "detalhes": "Não há conquista confirmada nesta ficha; verificar a linhagem antes de declarar ausência de títulos.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2017",
          "evento": "Ingressa na WWE e inicia trajetória no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Passa ao elenco principal e compete sob o nome Angel Garza.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Conquista o NXT Cruiserweight Championship; confirmar data e duração.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Forma Los Garza com Berto e integra histórias do Legado del Fantasma.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown e em Los Garza.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Humberto Garza Solano [A CONFERIR]",
        "nomeDeRingue": "Angel (anteriormente Angel Garza)",
        "dataNascimento": "23 de setembro de 1992 [A CONFERIR]",
        "cidadeNatal": "Monterrey, Nuevo León, México [A CONFERIR]",
        "altura": "1,80 m [A CONFERIR]",
        "peso": "93 kg [A CONFERIR]",
        "estreiaWrestling": "2008 [A CONFERIR]",
        "estreiaWWE": "2017 — NXT [A CONFERIR]",
        "finishers": [
          "Wing Clipper [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — NXT Cruiserweight Championship",
          "data": "2020 [A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "Conquista do título atribuída a Angel; confirmar adversário, data e resultado.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Berto",
    "brand": "smackdown",
    "division": "Masculino",
    "story": "Integrante dos Los Garza.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e transição ao elenco principal",
          "periodo": "2018–2021",
          "paragrafos": [
            "Berto, anteriormente conhecido como Humberto Carrillo, é um lutador mexicano que ingressou na WWE em 2018 e competiu no NXT antes de estrear no elenco principal em 2019.",
            "Teve passagens por divisões individuais e de duplas. Datas de estreia, títulos e mudanças de nome precisam ser confirmados em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Los Garza e Legado del Fantasma",
          "periodo": "2022–2026",
          "paragrafos": [
            "Berto passou a atuar regularmente ao lado de Angel Garza como Los Garza e em histórias associadas ao Legado del Fantasma. O roster local o lista no SmackDown.",
            "O cadastro não indica títulos atuais nem resultados recentes; a formação e a atividade de 2026 devem ser verificadas."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Angel",
          "periodo": "Parceria com fases de conflito [A CONFERIR]",
          "resumo": "Angel e Berto são parceiros de Los Garza; não presumir rivalidade entre eles sem confirmar as histórias.",
          "lutasMarcantes": [
            "Lucha libre / WWE — combates específicos [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Lucha House Party",
          "periodo": "2019–2020 [A CONFERIR]",
          "resumo": "Berto participou de histórias e combates contra equipes do elenco principal; validar lutas e participantes.",
          "lutasMarcantes": [
            "Raw — combate de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Los Garza",
          "membros": [
            "Angel"
          ],
          "periodo": "2019–presente; períodos de atuação a confirmar",
          "status": "Dupla ativa segundo o roster local",
          "revisaoPendente": true
        },
        {
          "nome": "Legado del Fantasma",
          "membros": [
            "Santos Escobar",
            "Angel",
            "integrantes em períodos distintos"
          ],
          "periodo": "2022–presente no cadastro local [A CONFERIR]",
          "status": "Aliança no roster do projeto; composição e situação a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE 24/7 Championship",
          "reinados": null,
          "detalhes": "Há registro de conquista do título por Humberto Carrillo; confirmar data e linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Tag Team Championship",
          "reinados": null,
          "detalhes": "Nenhuma conquista de duplas foi confirmada nesta ficha; consultar linhagens oficiais.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2018",
          "evento": "Assina com a WWE e ingressa no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Estreia no elenco principal como Humberto Carrillo.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Passa a atuar em histórias do Legado del Fantasma.",
          "revisaoPendente": true
        },
        {
          "ano": "2023–2024 [A CONFERIR]",
          "evento": "Adota o nome Berto e compete com Angel como Los Garza.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local o lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Humberto Garza Carrillo [A CONFERIR]",
        "nomeDeRingue": "Berto (anteriormente Humberto Carrillo) [A CONFERIR]",
        "dataNascimento": "20 de outubro de 1995 [A CONFERIR]",
        "cidadeNatal": "Monterrey, Nuevo León, México [A CONFERIR]",
        "altura": "1,75 m [A CONFERIR]",
        "peso": "90 kg [A CONFERIR]",
        "estreiaWrestling": "2012 [A CONFERIR]",
        "estreiaWWE": "2018 — NXT [A CONFERIR]",
        "finishers": [
          "Wing Clipper [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WWE — lutas pelo 24/7 Championship",
          "data": "2019–2020 [A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "Conquista atribuída a Humberto Carrillo; identificar adversário e data oficial.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Tiffany Stratton",
    "brand": "smackdown",
    "division": "Feminino",
    "title": "WWE Women's Champion",
    "story": "Atual Campeã Feminina da WWE.",
    "wiki": {
      "historia": [
        {
          "era": "Início no NXT",
          "periodo": "2021–2023",
          "paragrafos": [
            "Tiffany Stratton, nome de ringue de Jessica Woynilko, ingressou na WWE em 2021 e estreou no NXT em 2022. Antes do wrestling, praticou ginástica e outros esportes.",
            "No NXT, conquistou o NXT Women's Championship e participou de rivalidades pelo topo da divisão. Datas de reinado e resultados específicos devem ser conferidos."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e títulos",
          "periodo": "2024–2026",
          "paragrafos": [
            "Stratton passou ao SmackDown e venceu o Money in the Bank feminino de 2024. Em 2025 realizou o cash-in pelo WWE Women's Championship.",
            "O roster local a lista como Campeã Feminina da WWE em 2026; título atual e histórico de reinados devem ser validados na linhagem oficial."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Becky Lynch",
          "periodo": "2023 [A CONFERIR]",
          "resumo": "Rivalidade pelo NXT Women's Championship que culminou em luta de título; confirmar a cronologia e o resultado.",
          "lutasMarcantes": [
            "NXT No Mercy 2023 — NXT Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Bayley",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Rivalidade no elenco principal envolvendo o Money in the Bank e o WWE Women's Championship; validar combates e resultados.",
          "lutasMarcantes": [
            "SmackDown — WWE Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Aliança com Nia Jax",
          "membros": [
            "Nia Jax"
          ],
          "periodo": "2024–2025 [A CONFERIR]",
          "status": "Aliança de história; encerramento e status a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado em 2023; data e duração a validar na linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Championship",
          "reinados": null,
          "detalhes": "Conquistado após cash-in em 2025; confirmar data, adversária e duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "Money in the Bank feminino",
          "reinados": 1,
          "detalhes": "Vencedora da luta de escadas de 2024; confirmar registro oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Assina com a WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Conquista o NXT Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Transição ao elenco principal e vitória no Money in the Bank feminino.",
          "revisaoPendente": true
        },
        {
          "ano": "2025–2026",
          "evento": "Realiza cash-in pelo WWE Women's Championship; roster local a lista como campeã em 2026.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Jessica Woynilko [A CONFERIR]",
        "nomeDeRingue": "Tiffany Stratton",
        "dataNascimento": "1 de maio de 1999 [A CONFERIR]",
        "cidadeNatal": "Prior Lake, Minnesota, Estados Unidos [A CONFERIR]",
        "altura": "1,70 m [A CONFERIR]",
        "peso": "65 kg [A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2022 — NXT [A CONFERIR]",
        "finishers": [
          "Prettiest Moonsault Ever [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT No Mercy",
          "data": "2023 [A CONFERIR]",
          "adversario": "Becky Lynch",
          "resultado": "Disputa pelo NXT Women's Championship; confirmar a ficha oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Money in the Bank",
          "data": "2024",
          "adversario": "Participantes da luta feminina de escadas",
          "resultado": "Vitória de Stratton; confirmar lista de participantes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Jacy Jayne",
    "brand": "smackdown",
    "division": "Feminino",
    "title": "Women's US Champion",
    "story": "Campeã Feminina dos Estados Unidos.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e Toxic Attraction",
          "periodo": "2021–2023",
          "paragrafos": [
            "Jacy Jayne, nome de ringue de Taylor Grado, assinou com a WWE em 2021 e estreou no NXT. Ganhou destaque como integrante do Toxic Attraction ao lado de Mandy Rose e Gigi Dolin.",
            "O grupo conquistou títulos femininos de duplas e participou de histórias pelo NXT Women's Championship. A cronologia dos reinados de Jayne e suas parceiras deve ser confirmada."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Fatal Influence e roster local",
          "periodo": "2023–2026",
          "paragrafos": [
            "Depois do fim do Toxic Attraction, Jayne continuou no NXT e formou a facção Fatal Influence. O roster local a lista no SmackDown e a identifica como Campeã Feminina dos Estados Unidos em 2026; confirmar a transição e o título nas fontes oficiais."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Gigi Dolin",
          "periodo": "2023 [A CONFERIR]",
          "resumo": "A dupla do Toxic Attraction se desfez em uma rivalidade no NXT; confirmar sequência e resultados.",
          "lutasMarcantes": [
            "NXT — combate individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roxanne Perez",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Jayne enfrentou Perez em disputas pelo NXT Women's Championship; verificar datas e títulos envolvidos.",
          "lutasMarcantes": [
            "NXT — NXT Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Toxic Attraction",
          "membros": [
            "Mandy Rose",
            "Gigi Dolin"
          ],
          "periodo": "2021–2023 [A CONFERIR]",
          "status": "Encerrada",
          "revisaoPendente": true
        },
        {
          "nome": "Fatal Influence",
          "membros": [
            "Fallon Henley",
            "Jazmyn Nyx [A CONFERIR]"
          ],
          "periodo": "2024–2026 [A CONFERIR]",
          "status": "Grupo listado no roster local; integrantes e situação atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE NXT Women's Championship",
          "reinados": null,
          "detalhes": "Jayne conquistou o título do NXT; número de reinados e duração devem ser conferidos.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado como integrante do Toxic Attraction; parceiras e contagem a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's United States Championship (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster a identifica como campeã feminina dos Estados Unidos; confirmar o título, a data e a linhagem.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Forma Toxic Attraction com Mandy Rose e Gigi Dolin.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Fim do Toxic Attraction e rivalidade com Gigi Dolin.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Forma Fatal Influence no NXT; confirmar a composição oficial.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown como Campeã Feminina dos Estados Unidos.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Taylor Grado [A CONFERIR]",
        "nomeDeRingue": "Jacy Jayne",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Tampa, Flórida, Estados Unidos [A CONFERIR]",
        "altura": "1,65 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2021 — NXT [A CONFERIR]",
        "finishers": [
          "Kiss the Ring [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — disputa pelo NXT Women's Championship",
          "data": "2024–2025 [A CONFERIR]",
          "adversario": "Roxanne Perez",
          "resultado": "Combates específicos e resultados a confirmar na WWE.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Alexa Bliss",
    "brand": "smackdown",
    "division": "Feminino",
    "title": "Women's Tag Team Champion",
    "story": "Campeã de Duplas Femininas.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e chegada ao elenco principal",
          "periodo": "2013–2016",
          "paragrafos": [
            "Alexa Bliss, nome de ringue de Alexis Kaufman, ingressou na WWE em 2013 e começou no NXT. No início, participou de histórias de equipes antes de desenvolver personagens e rivalidades individuais.",
            "Subiu ao elenco principal em 2016 e passou a competir nas divisões femininas do Raw e do SmackDown."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Campeonatos e retorno",
          "periodo": "2017–2026",
          "paragrafos": [
            "Bliss conquistou títulos femininos individuais e de duplas, além de atuar em histórias ligadas a Bray Wyatt. Após um período afastada, retornou à programação em 2025; confirmar cronologia e conquistas.",
            "O roster local a lista no SmackDown como Campeã de Duplas Femininas ao lado de Tatum Paxley em 2026. Esse reinado e a parceria precisam de validação externa."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Becky Lynch",
          "periodo": "2016–2018 [A CONFERIR]",
          "resumo": "Disputas por títulos femininos em diferentes fases; confirmar combates e resultados principais.",
          "lutasMarcantes": [
            "SmackDown — disputa pelo título feminino [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Bayley",
          "periodo": "2017–2020 [A CONFERIR]",
          "resumo": "Rivalidades pelo Raw Women's Championship e em lutas de estipulação; cronologia a validar.",
          "lutasMarcantes": [
            "Payback 2017 — Raw Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Bray Wyatt / The Fiend",
          "periodo": "2020–2021 [A CONFERIR]",
          "resumo": "História de personagens sobrenaturais e alianças que mudou a apresentação de Bliss; verificar eventos e desfechos.",
          "lutasMarcantes": [
            "WrestleMania 37 [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Dupla com Nikki Cross",
          "membros": [
            "Nikki Cross"
          ],
          "periodo": "2019–2020 [A CONFERIR]",
          "status": "Dupla encerrada; títulos e datas a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Dupla com Tatum Paxley",
          "membros": [
            "Tatum Paxley"
          ],
          "periodo": "2026 — cadastro local",
          "status": "Ativa segundo o roster do projeto; confirmação externa pendente",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Raw Women's Championship / WWE SmackDown Women's Championship",
          "reinados": null,
          "detalhes": "Bliss conquistou os principais títulos femininos em diferentes períodos; contagens por cinturão a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado com parceiras em diferentes períodos; número de reinados e parceiras devem ser conferidos.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship (cadastro local 2026)",
          "reinados": null,
          "detalhes": "O roster lista Bliss como campeã com Tatum Paxley; reinado atual a verificar na linhagem.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2013",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2016",
          "evento": "Estreia no elenco principal.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Conquista títulos femininos do Raw e do SmackDown; confirmar cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Passa a participar de histórias ligadas a Bray Wyatt e The Fiend.",
          "revisaoPendente": true
        },
        {
          "ano": "2025–2026",
          "evento": "Retorna à programação e é listada como campeã de duplas com Tatum Paxley no roster local.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Alexis Kaufman [A CONFERIR]",
        "nomeDeRingue": "Alexa Bliss",
        "dataNascimento": "9 de agosto de 1991 [A CONFERIR]",
        "cidadeNatal": "Columbus, Ohio, Estados Unidos [A CONFERIR]",
        "altura": "1,55 m [A CONFERIR]",
        "peso": "47 kg [A CONFERIR]",
        "estreiaWrestling": "2013 [A CONFERIR]",
        "estreiaWWE": "2013 — NXT [A CONFERIR]",
        "finishers": [
          "Twisted Bliss",
          "Sister Abigail [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Payback",
          "data": "2017 [A CONFERIR]",
          "adversario": "Bayley",
          "resultado": "Disputa pelo Raw Women's Championship; validar resultado e estipulação.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Tatum Paxley",
          "resultado": "Roster local registra a dupla como campeã; luta de conquista e resultado não foram identificados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Tatum Paxley",
    "brand": "smackdown",
    "division": "Feminino",
    "title": "Women's Tag Team Champion",
    "story": "Campeã de Duplas Femininas.",
    "wiki": {
      "historia": [
        {
          "era": "NXT",
          "periodo": "2021–2025 [A CONFERIR]",
          "paragrafos": [
            "Tatum Paxley ingressou na WWE e desenvolveu sua personagem no NXT. Competiu em histórias individuais e de duplas, incluindo uma relação de tela com Lyra Valkyria.",
            "Os detalhes biográficos, a data de estreia e os resultados de sua passagem pelo NXT precisam de confirmação em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Roster do SmackDown",
          "periodo": "2026 — cadastro local",
          "paragrafos": [
            "O roster do projeto a lista no SmackDown como Campeã de Duplas Femininas ao lado de Alexa Bliss. Não há no cadastro informação sobre a luta de conquista ou o início do reinado."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Lyra Valkyria",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "A relação no NXT passou de parceria a conflito de história; validar datas e combates.",
          "lutasMarcantes": [
            "NXT — combate individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Divisão feminina do SmackDown",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster não informa adversárias ou rivalidades específicas pelo título de duplas.",
          "lutasMarcantes": [
            "Luta de conquista dos títulos [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Aliança com Lyra Valkyria",
          "membros": [
            "Lyra Valkyria"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Parceria de história no NXT; situação encerrada ou atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Dupla com Alexa Bliss",
          "membros": [
            "Alexa Bliss"
          ],
          "periodo": "2026 — cadastro local",
          "status": "Ativa segundo o roster; título e duração a verificar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's Tag Team Championship (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster a lista como campeã com Alexa Bliss; verificar a linhagem e a data de conquista.",
          "revisaoPendente": true
        },
        {
          "titulo": "Conquistas no NXT",
          "reinados": null,
          "detalhes": "Não há título do NXT confirmado neste rascunho; verificar linhagens antes de afirmar ausência.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Ingressa no sistema de desenvolvimento da WWE; confirmar estreia em ringue.",
          "revisaoPendente": true
        },
        {
          "ano": "2022–2024 [A CONFERIR]",
          "evento": "Compete no NXT e participa de histórias com Lyra Valkyria.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown como campeã de duplas com Alexa Bliss.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "[A CONFERIR]",
        "nomeDeRingue": "Tatum Paxley",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "[A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "[A CONFERIR]",
        "estreiaWWE": "2021–2022 — NXT [A CONFERIR]",
        "finishers": [
          "[A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT",
          "data": "2023–2024 [A CONFERIR]",
          "adversario": "Lyra Valkyria",
          "resultado": "Combate específico e resultado precisam ser confirmados.",
          "revisaoPendente": true
        },
        {
          "evento": "WWE Women's Tag Team Championship",
          "data": "2026 — roster local",
          "adversario": "Adversárias não identificadas",
          "resultado": "Roster lista Tatum como campeã; combate de conquista não consta no arquivo.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Charlotte Flair",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Líder do Team Charlotte no WarGames 2026.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e estreia no elenco principal",
          "periodo": "2012–2015",
          "paragrafos": [
            "Charlotte Flair, nome de ringue de Ashley Fliehr, ingressou na WWE em 2012 e passou pelo NXT. Conquistou o NXT Women's Championship e participou da geração que ampliou a presença da divisão feminina em lutas principais.",
            "Estreou no elenco principal em 2015 e passou a disputar títulos femininos em Raw e SmackDown."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Campeonatos e rivalidades",
          "periodo": "2016–2026",
          "paragrafos": [
            "Flair conquistou diversos campeonatos femininos e participou de rivalidades com Becky Lynch, Sasha Banks, Rhea Ripley e outras competidoras. Números de reinados e a distinção entre títulos com nomenclaturas diferentes exigem consulta às linhagens.",
            "O roster local a coloca no SmackDown e menciona a liderança do Team Charlotte no WarGames de 2026; evento e formação do grupo precisam ser verificados."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Becky Lynch",
          "periodo": "2016–2021 [A CONFERIR]",
          "resumo": "Rivalidade de longa duração envolvendo títulos femininos e lutas em eventos principais.",
          "lutasMarcantes": [
            "Survivor Series 2021 [A CONFERIR]",
            "WrestleMania 35 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Rhea Ripley",
          "periodo": "2020–2023 [A CONFERIR]",
          "resumo": "Disputas no NXT e no elenco principal por títulos femininos; confirmar os períodos e resultados.",
          "lutasMarcantes": [
            "WrestleMania 36 [A CONFERIR]",
            "WrestleMania 39 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Team Charlotte — adversárias de WarGames",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster informa que Flair liderou a equipe no WarGames de 2026, sem identificar adversárias ou resultado.",
          "lutasMarcantes": [
            "WarGames 2026 — participantes e resultado [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Team PCB",
          "membros": [
            "Becky Lynch",
            "Paige"
          ],
          "periodo": "2015 [A CONFERIR]",
          "status": "Aliança de história encerrada",
          "revisaoPendente": true
        },
        {
          "nome": "Team Charlotte",
          "membros": [
            "Integrantes não identificados no roster"
          ],
          "periodo": "2026 — cadastro local",
          "status": "Equipe de WarGames mencionada no roster; composição a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Raw Women's Championship / Women's World Championship",
          "reinados": null,
          "detalhes": "Flair conquistou títulos femininos do Raw em múltiplas ocasiões; contagem e nomenclatura oficial a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE SmackDown Women's Championship / WWE Women's Championship",
          "reinados": null,
          "detalhes": "Conquistou os principais títulos femininos do SmackDown; quantidade e linhagem a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado durante sua passagem pelo NXT; confirmar duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistou o cinturão de duplas; parceiras e contagem a validar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2012",
          "evento": "Assina com a WWE e inicia carreira no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2014",
          "evento": "Conquista o NXT Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Estreia no elenco principal e integra o Team PCB.",
          "revisaoPendente": true
        },
        {
          "ano": "2016–2025 [A CONFERIR]",
          "evento": "Conquista títulos femininos em diferentes períodos; datas e contagens a validar.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown e como líder do Team Charlotte no WarGames.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Ashley Elizabeth Fliehr [A CONFERIR]",
        "nomeDeRingue": "Charlotte Flair",
        "dataNascimento": "5 de abril de 1986 [A CONFERIR]",
        "cidadeNatal": "Charlotte, Carolina do Norte, Estados Unidos [A CONFERIR]",
        "altura": "1,78 m [A CONFERIR]",
        "peso": "66 kg [A CONFERIR]",
        "estreiaWrestling": "2012 [A CONFERIR]",
        "estreiaWWE": "2012 — NXT [A CONFERIR]",
        "finishers": [
          "Figure Eight",
          "Natural Selection [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 39",
          "data": "2023",
          "adversario": "Rhea Ripley",
          "resultado": "Disputa pelo SmackDown Women's Championship; validar resultado na WWE.",
          "revisaoPendente": true
        },
        {
          "evento": "WarGames",
          "data": "2026 — cadastro local",
          "adversario": "Equipe adversária não identificada",
          "resultado": "Roster a lista como líder do Team Charlotte; participantes e resultado a confirmar.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Jade Cargill",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Força física impressionante no SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Início no wrestling e All Elite Wrestling",
          "periodo": "2020–2023",
          "paragrafos": [
            "Jade Cargill iniciou sua carreira no wrestling profissional em 2020 e estreou na All Elite Wrestling em 2021. Sua personagem foi apresentada como atleta de força e ela manteve uma longa sequência sem derrotas na promoção.",
            "Conquistou o TBS Championship e encerrou o reinado após uma série de defesas. Datas, duração e estatísticas devem ser confirmadas em registros da AEW."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e divisão de duplas",
          "periodo": "2023–2026",
          "paragrafos": [
            "Cargill assinou com a WWE em 2023 e estreou no elenco principal no Royal Rumble de 2024. Formou dupla com Bianca Belair e conquistou títulos de equipes.",
            "O roster local a lista no SmackDown em 2026, sem informar um título atual. A formação das parcerias e os resultados recentes devem ser validados."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Kris Statlander",
          "periodo": "2021–2023 [A CONFERIR]",
          "resumo": "Disputa pelo AEW TBS Championship que culminou na derrota de Cargill; verificar a cronologia e as lutas.",
          "lutasMarcantes": [
            "AEW Double or Nothing 2023 — TBS Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Nia Jax",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Cargill enfrentou adversárias do elenco principal em histórias pelo título de duplas; rivalidade específica e resultados a confirmar.",
          "lutasMarcantes": [
            "WWE Women's Tag Team Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Divisão feminina do SmackDown",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster não identifica uma rivalidade individual atual.",
          "lutasMarcantes": [
            "Combates específicos [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Dupla com Bianca Belair",
          "membros": [
            "Bianca Belair"
          ],
          "periodo": "2024–2025 [A CONFERIR]",
          "status": "Dupla de campeãs; atividade atual a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "AEW TBS Championship",
          "reinados": 1,
          "detalhes": "Cargill foi a primeira campeã do título; período e duração do reinado a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado em dupla com Bianca Belair; confirmar datas e duração na linhagem oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2020",
          "evento": "Início da carreira profissional no wrestling.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Estreia na AEW e inicia sequência invicta.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Conquista o AEW TBS Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Assina com a WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Estreia no elenco principal da WWE no Royal Rumble.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Jade Cargill",
        "nomeDeRingue": "Jade Cargill",
        "dataNascimento": "3 de junho de 1992 [A CONFERIR]",
        "cidadeNatal": "Vero Beach, Flórida, Estados Unidos [A CONFERIR]",
        "altura": "1,78 m [A CONFERIR]",
        "peso": "71 kg [A CONFERIR]",
        "estreiaWrestling": "2020 [A CONFERIR]",
        "estreiaWWE": "2024 — Royal Rumble [A CONFERIR]",
        "finishers": [
          "Jaded",
          "Pump Kick [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "AEW — TBS Championship",
          "data": "2023 [A CONFERIR]",
          "adversario": "Kris Statlander",
          "resultado": "Combate pelo TBS Championship; conferir data e resultado oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "WWE Women's Tag Team Championship",
          "data": "2024 [A CONFERIR]",
          "adversario": "Equipe adversária [A CONFERIR]",
          "resultado": "Conquista em dupla com Bianca Belair; identificar combate e resultado na WWE.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Nia Jax",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Uma das lutadoras mais dominantes da divisão.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e ascensão no elenco principal",
          "periodo": "2014–2019",
          "paragrafos": [
            "Nia Jax, nome de ringue de Savelina Fanene, ingressou na WWE em 2014 e competiu no NXT antes de estrear no elenco principal em 2015. Foi apresentada como uma competidora de força física e conquistou o Raw Women's Championship.",
            "Também participou de rivalidades pelo título e de histórias envolvendo a divisão de duplas. Datas de estreia e reinados exatos precisam ser confirmados."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Retorno e campeonatos recentes",
          "periodo": "2021–2026",
          "paragrafos": [
            "Após um período fora da WWE, Jax retornou em 2023 e voltou a disputar títulos femininos. Conquistou o WWE Women's Championship e formou alianças com diferentes lutadoras.",
            "O roster local a lista no SmackDown em 2026. A condição de campeã ou integrante de uma aliança atual deve ser verificada."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Ronda Rousey",
          "periodo": "2018 [A CONFERIR]",
          "resumo": "Disputa pelo Raw Women's Championship que culminou em luta de título no Money in the Bank; confirmar datas e resultado.",
          "lutasMarcantes": [
            "Money in the Bank 2018 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Becky Lynch",
          "periodo": "2018–2019 [A CONFERIR]",
          "resumo": "Conflito em torno de títulos femininos e lutas de equipes; cronologia a validar.",
          "lutasMarcantes": [
            "Survivor Series 2018 [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Tiffany Stratton",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Aliança de tela que passou por tensões em disputas pelo título; confirmar se houve rivalidade individual e os resultados.",
          "lutasMarcantes": [
            "WWE Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Dupla com Shayna Baszler",
          "membros": [
            "Shayna Baszler"
          ],
          "periodo": "2020–2021; retorno posterior [A CONFERIR]",
          "status": "Dupla de períodos distintos; situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Aliança com Tiffany Stratton",
          "membros": [
            "Tiffany Stratton"
          ],
          "periodo": "2024–2025 [A CONFERIR]",
          "status": "Aliança de história; encerramento e status a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Raw Women's Championship",
          "reinados": 1,
          "detalhes": "Conquistado em 2018; data e duração a validar na linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Championship",
          "reinados": null,
          "detalhes": "Jax conquistou o título em uma fase posterior da carreira; contagem e período a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado em dupla com Shayna Baszler; número de reinados e duração a verificar.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2014",
          "evento": "Ingressa no sistema de desenvolvimento da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2015",
          "evento": "Estreia no elenco principal.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Conquista o Raw Women's Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Deixa a WWE; confirmar data e circunstâncias.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Retorna à WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Savelina Fanene [A CONFERIR]",
        "nomeDeRingue": "Nia Jax",
        "dataNascimento": "29 de maio de 1984 [A CONFERIR]",
        "cidadeNatal": "Sydney, Austrália [A CONFERIR]",
        "altura": "1,83 m [A CONFERIR]",
        "peso": "124 kg [A CONFERIR]",
        "estreiaWrestling": "2014 [A CONFERIR]",
        "estreiaWWE": "2014 — NXT [A CONFERIR]",
        "finishers": [
          "Annihilator",
          "Samoan Drop [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Money in the Bank",
          "data": "2018",
          "adversario": "Ronda Rousey",
          "resultado": "Disputa pelo Raw Women's Championship; confirmar detalhes oficiais.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhum combate de Jax foi vinculado automaticamente.",
          "resultado": "Consultar os arquivos de resultados antes de preencher a lista recente.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Chelsea Green",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Desafiante ao título feminino no Wrestlepalooza.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e primeiras passagens na WWE",
          "periodo": "2014–2021 [A CONFERIR]",
          "paragrafos": [
            "Chelsea Green competiu no circuito independente e em promoções como Impact Wrestling antes de assinar com a WWE. Passou pelo NXT e teve uma primeira passagem pelo elenco principal.",
            "Após deixar a WWE, voltou a competir em outras promoções antes de retornar em 2023. A cronologia e os títulos dessa fase devem ser conferidos."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Retorno e campeonatos",
          "periodo": "2023–2026",
          "paragrafos": [
            "Green voltou à WWE no Royal Rumble de 2023 e passou a aparecer em histórias de duplas e na divisão feminina. Em 2024 conquistou o inaugural Women's United States Championship.",
            "O roster local a lista no SmackDown e a descreve como desafiante no Wrestlepalooza; o estado do título e a luta citada precisam de atualização."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Michin",
          "periodo": "2024 [A CONFERIR]",
          "resumo": "Green e Michin disputaram a final pelo inaugural Women's United States Championship; validar o combate e resultado.",
          "lutasMarcantes": [
            "Saturday Night's Main Event — final do torneio [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Bianca Belair e Jade Cargill",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Histórias de equipes envolveram Green e a divisão de duplas femininas; identificar adversárias e resultados.",
          "lutasMarcantes": [
            "WWE Women's Tag Team Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Wrestlepalooza — adversária do título",
          "periodo": "2026 — cadastro local",
          "resumo": "O roster informa que Green desafia pelo título feminino no Wrestlepalooza, sem indicar adversária ou título.",
          "lutasMarcantes": [
            "Wrestlepalooza — combate não especificado [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Dupla com Sonya Deville e Piper Niven",
          "membros": [
            "Sonya Deville",
            "Piper Niven"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Aliança de história; composição e situação a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's United States Championship",
          "reinados": 1,
          "detalhes": "Venceu o torneio inaugural em 2024; confirmar a data e duração do reinado.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado em dupla; parceira, contagem e datas a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Impact Knockouts World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquista fora da WWE atribuída a Green; confirmar parceiro e linhagem.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2014",
          "evento": "Início aproximado da carreira profissional.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Ingressa no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2021–2022 [A CONFERIR]",
          "evento": "Compete fora da WWE antes de retornar.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Retorna à WWE no Royal Rumble.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Conquista o primeiro Women's United States Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown e como desafiante no Wrestlepalooza.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Chelsea Anne Green [A CONFERIR]",
        "nomeDeRingue": "Chelsea Green",
        "dataNascimento": "4 de abril de 1991 [A CONFERIR]",
        "cidadeNatal": "Victoria, Colúmbia Britânica, Canadá [A CONFERIR]",
        "altura": "1,70 m [A CONFERIR]",
        "peso": "57 kg [A CONFERIR]",
        "estreiaWrestling": "2014 [A CONFERIR]",
        "estreiaWWE": "2018 — NXT [A CONFERIR]",
        "finishers": [
          "Unprettier [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Saturday Night's Main Event",
          "data": "2024 [A CONFERIR]",
          "adversario": "Michin",
          "resultado": "Final do torneio inaugural pelo Women's United States Championship; verificar resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Wrestlepalooza",
          "data": "2026 — cadastro local",
          "adversario": "[A CONFERIR]",
          "resultado": "Desafio pelo título mencionado no roster, mas sem adversária ou resultado registrados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Giulia",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Estrela internacional do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito internacional e Stardom",
          "periodo": "2017–2024",
          "paragrafos": [
            "Giulia, nome de ringue de Giulia Laura Ronchi, iniciou a carreira no Japão e tornou-se uma das principais figuras da Stardom. Conquistou campeonatos individuais e de duplas e participou de histórias centrais da promoção.",
            "Os títulos exatos, reinados e datas de transição entre promoções precisam ser verificados em fontes japonesas e oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE NXT e elenco principal",
          "periodo": "2024–2026",
          "paragrafos": [
            "Giulia assinou com a WWE em 2024 e estreou no NXT, onde conquistou o NXT Women's Championship e o Women's North American Championship.",
            "O roster local a lista no SmackDown como estrela internacional. A trajetória no elenco principal e os títulos atuais devem ser verificados em fontes recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Roxanne Perez",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Disputas pelo NXT Women's Championship após a chegada de Giulia ao NXT; verificar datas e resultados.",
          "lutasMarcantes": [
            "NXT — NXT Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Stephanie Vaquer",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Rivalidade no NXT que envolveu o título feminino; cronologia e lutas precisam ser confirmadas.",
          "lutasMarcantes": [
            "NXT — disputa pelo título feminino [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Donna del Mondo",
          "membros": [
            "Membros variáveis da Stardom"
          ],
          "periodo": "2020–2024 [A CONFERIR]",
          "status": "Facção histórica; composição e período de participação a verificar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE NXT Women's Championship",
          "reinados": null,
          "detalhes": "Giulia conquistou o título feminino do NXT; número de reinados e duração precisam ser conferidos.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE NXT Women's North American Championship",
          "reinados": null,
          "detalhes": "Conquista atribuída a Giulia durante a passagem pelo NXT; confirmar a linhagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "Campeonatos da Stardom",
          "reinados": null,
          "detalhes": "Venceu títulos no Japão; nomes oficiais e contagem a validar em fontes da promoção.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2017",
          "evento": "Início da carreira profissional; confirmar data e promoção.",
          "revisaoPendente": true
        },
        {
          "ano": "2020",
          "evento": "Passa a atuar na Stardom e forma Donna del Mondo; validar cronologia.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2025–2026 [A CONFERIR]",
          "evento": "Conquista títulos no NXT e passa ao elenco principal; confirmar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Giulia Laura Ronchi [A CONFERIR]",
        "nomeDeRingue": "Giulia",
        "dataNascimento": "21 de fevereiro de 1994 [A CONFERIR]",
        "cidadeNatal": "Londres, Inglaterra; criada no Japão [A CONFERIR]",
        "altura": "1,66 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2017 [A CONFERIR]",
        "estreiaWWE": "2024 — NXT [A CONFERIR]",
        "finishers": [
          "Northern Lights Bomb [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT — NXT Women's Championship",
          "data": "2024–2025 [A CONFERIR]",
          "adversario": "Roxanne Perez",
          "resultado": "Lutas pelo título feminino do NXT; confirmar datas e resultados.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Giulia foi vinculada automaticamente.",
          "resultado": "Consultar resultados do SmackDown antes de adicionar combates recentes.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Jordynne Grace",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Potência muscular da brand azul.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e Impact Wrestling",
          "periodo": "2011–2024",
          "paragrafos": [
            "Jordynne Grace iniciou a carreira no circuito independente dos Estados Unidos e tornou-se uma das principais lutadoras da Impact Wrestling. Conquistou o Knockouts World Championship e títulos de duplas.",
            "Também competiu em powerlifting e outras promoções. Datas, estatísticas atléticas e número de reinados precisam de confirmação em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE NXT e roster do SmackDown",
          "periodo": "2024–2026",
          "paragrafos": [
            "Grace apareceu em eventos do NXT antes de assinar com a WWE e integrou a divisão feminina de desenvolvimento. O roster local a lista no SmackDown em 2026 como potência muscular.",
            "A transição ao elenco principal e eventuais conquistas da WWE devem ser confirmadas antes de registrar títulos atuais."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Masha Slamovich",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "Rivalidade pelo Knockouts World Championship na Impact; verificar datas, estipulações e resultados.",
          "lutasMarcantes": [
            "Impact — Knockouts World Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roster feminino do NXT",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Grace participou de combates e histórias no NXT antes da transição; adversárias e resultados precisam ser conferidos.",
          "lutasMarcantes": [
            "NXT — combates individuais [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The OGK / equipe de duplas",
          "membros": [
            "Parceiros variáveis [A CONFERIR]"
          ],
          "periodo": "[A CONFERIR]",
          "status": "Nenhuma stable atual confirmada neste rascunho",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Impact Knockouts World Championship",
          "reinados": null,
          "detalhes": "Grace conquistou o título feminino da Impact em diferentes fases; quantidade e datas a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Impact Knockouts World Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquistado em dupla durante a passagem pela Impact; parceira e reinados a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Conquistas na WWE",
          "reinados": null,
          "detalhes": "Nenhum título da WWE foi confirmado neste rascunho; verificar linhagens antes de afirmar ausência.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2011",
          "evento": "Início da carreira profissional.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Assina com a Impact Wrestling e conquista destaque na divisão Knockouts.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Aparece no NXT e participa do Royal Rumble feminino; confirmar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2025",
          "evento": "Assina com a WWE; validar a data do contrato e a estreia regular.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Patricia Forrest Parker [A CONFERIR]",
        "nomeDeRingue": "Jordynne Grace",
        "dataNascimento": "5 de março de 1996 [A CONFERIR]",
        "cidadeNatal": "Austin, Texas, Estados Unidos [A CONFERIR]",
        "altura": "1,68 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2011 [A CONFERIR]",
        "estreiaWWE": "2024 — NXT appearances [A CONFERIR]",
        "finishers": [
          "Juggernaut Driver [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Impact — Knockouts World Championship",
          "data": "2023–2024 [A CONFERIR]",
          "adversario": "Masha Slamovich",
          "resultado": "Disputas pelo título; confirmar datas e resultados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Lash Legend",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Atleta imponente em ascensão.",
    "wiki": {
      "historia": [
        {
          "era": "NXT e Meta-Four",
          "periodo": "2021–2024",
          "paragrafos": [
            "Lash Legend, nome de ringue de Anriel Howard, ingressou na WWE em 2021 após uma trajetória no basquete universitário. Desenvolveu sua personagem no NXT e integrou a facção Meta-Four.",
            "Competiu em histórias individuais e de duplas. A cronologia de suas lutas, títulos e parceiros precisa ser confirmada nas fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e roster local",
          "periodo": "2025–2026",
          "paragrafos": [
            "Legend passou ao elenco principal e o roster local a lista no SmackDown como atleta em ascensão. Não há nesse arquivo um título atual ou resultado recente registrado."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "NXT Women's Division",
          "periodo": "2021–2025 [A CONFERIR]",
          "resumo": "Lash competiu em disputas do NXT contra diferentes lutadoras; adversárias e histórias específicas precisam de pesquisa.",
          "lutasMarcantes": [
            "NXT — combates individuais [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Meta-Four",
          "periodo": "2023–2024 [A CONFERIR]",
          "resumo": "A facção era uma aliança, não necessariamente uma rivalidade interna; conferir sua participação e adversários.",
          "lutasMarcantes": [
            "NXT — combates de equipes [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Meta-Four",
          "membros": [
            "Noam Dar",
            "Oro Mensah",
            "Jakara Jackson"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Grupo histórico do NXT; estado atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Dupla com Jakara Jackson",
          "membros": [
            "Jakara Jackson"
          ],
          "periodo": "2024–2025 [A CONFERIR]",
          "status": "Parceria de duplas do NXT; títulos e datas a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Lash Legend conquistou títulos de duplas do NXT com Jakara Jackson; contagem e duração a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Conquistas no elenco principal",
          "reinados": null,
          "detalhes": "Nenhum título do elenco principal foi confirmado neste rascunho; validar a linhagem antes de concluir ausência.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Assina com a WWE após carreira no basquete e começa no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Integra a Meta-Four.",
          "revisaoPendente": true
        },
        {
          "ano": "2024–2025 [A CONFERIR]",
          "evento": "Conquista títulos de duplas e passa ao elenco principal.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Anriel Howard [A CONFERIR]",
        "nomeDeRingue": "Lash Legend",
        "dataNascimento": "6 de maio de 1997 [A CONFERIR]",
        "cidadeNatal": "Atlanta, Geórgia, Estados Unidos [A CONFERIR]",
        "altura": "1,83 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2021 — NXT [A CONFERIR]",
        "finishers": [
          "Big Boot [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT Women's Tag Team Championship",
          "data": "2024–2025 [A CONFERIR]",
          "adversario": "Equipes da divisão de duplas",
          "resultado": "Combate de conquista e resultado precisam ser identificados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Candice LeRae",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Veterana técnica do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e NXT",
          "periodo": "2002–2018",
          "paragrafos": [
            "Candice LeRae competiu por muitos anos no circuito independente, incluindo a Pro Wrestling Guerrilla, antes de ingressar na WWE. No NXT, participou de rivalidades individuais e formou a equipe The Way com Johnny Gargano.",
            "A carreira independente inclui lutas intergênero e títulos de duplas; cronologia e conquistas precisam ser verificadas em fontes das promoções."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e duplas",
          "periodo": "2019–2026",
          "paragrafos": [
            "LeRae passou ao elenco principal, onde conquistou o WWE Women's Tag Team Championship com Indi Hartwell e voltou a competir ao lado de Johnny Gargano como DIY/The Way em diferentes histórias.",
            "O roster local a lista no SmackDown em 2026, sem título atual atribuído."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Io Shirai",
          "periodo": "2019–2020 [A CONFERIR]",
          "resumo": "Disputas pelo NXT Women's Championship e lutas de alto perfil no NXT; verificar datas e resultados.",
          "lutasMarcantes": [
            "NXT TakeOver: Toronto [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Way — adversárias do grupo",
          "periodo": "2020–2021 [A CONFERIR]",
          "resumo": "Candice participou de histórias de grupos e de duplas no NXT; identificar adversários sem presumir rivalidade interna.",
          "lutasMarcantes": [
            "NXT — combates de duplas [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Way",
          "membros": [
            "Johnny Gargano",
            "Austin Theory",
            "Indi Hartwell"
          ],
          "periodo": "2020–2021 [A CONFERIR]",
          "status": "Aliança histórica do NXT",
          "revisaoPendente": true
        },
        {
          "nome": "Dupla com Indi Hartwell",
          "membros": [
            "Indi Hartwell"
          ],
          "periodo": "2023 [A CONFERIR]",
          "status": "Dupla campeã; período posterior a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": 1,
          "detalhes": "Conquistado com Indi Hartwell; confirmar a data e duração do reinado.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Não há conquista confirmada nesta ficha; verificar a linhagem oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2002",
          "evento": "Início aproximado da carreira profissional no circuito independente.",
          "revisaoPendente": true
        },
        {
          "ano": "2017",
          "evento": "Estreia no NXT como competidora contratada.",
          "revisaoPendente": true
        },
        {
          "ano": "2018–2021",
          "evento": "Integra histórias centrais do NXT e The Way.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Conquista o WWE Women's Tag Team Championship com Indi Hartwell.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Candice Dawson [A CONFERIR]",
        "nomeDeRingue": "Candice LeRae",
        "dataNascimento": "29 de setembro de 1985 [A CONFERIR]",
        "cidadeNatal": "Riverside, Califórnia, Estados Unidos [A CONFERIR]",
        "altura": "1,60 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2002 [A CONFERIR]",
        "estreiaWWE": "2017 — NXT [A CONFERIR]",
        "finishers": [
          "Wicked Stepsister [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT TakeOver: Toronto",
          "data": "2019 [A CONFERIR]",
          "adversario": "Io Shirai",
          "resultado": "Combate individual; confirmar data, resultado e estipulação.",
          "revisaoPendente": true
        },
        {
          "evento": "WWE Women's Tag Team Championship",
          "data": "2023 [A CONFERIR]",
          "adversario": "Liv Morgan e Raquel Rodriguez",
          "resultado": "Conquista atribuída a Candice e Indi Hartwell; confirmar combate e resultado oficial.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Michin",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Lutadora versátil da brand azul.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito independente e TNA",
          "periodo": "2004–2018",
          "paragrafos": [
            "Michin, nome de ringue de Stephanie Lee, iniciou a carreira no circuito independente e competiu em promoções como TNA/Impact Wrestling. Usou o nome Mia Yim em grande parte desse período.",
            "Sua trajetória inclui diferentes grupos e disputas por títulos; datas, reinados e nomes de ringue devem ser confirmados em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "WWE e roster do SmackDown",
          "periodo": "2018–2026",
          "paragrafos": [
            "Yim ingressou na WWE e competiu no NXT antes de passar ao elenco principal. Em 2022 retornou à empresa como integrante do The O.C., posteriormente usando o nome Michin.",
            "O roster local a lista no SmackDown em 2026. Não registra título atual nem resultados recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Chelsea Green",
          "periodo": "2024 [A CONFERIR]",
          "resumo": "Michin enfrentou Green na final pelo inaugural Women's United States Championship; confirmar o evento e o resultado.",
          "lutasMarcantes": [
            "Saturday Night's Main Event — final do torneio [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The O.C. — adversários do grupo",
          "periodo": "2022–2024 [A CONFERIR]",
          "resumo": "Michin integrou histórias envolvendo The O.C.; não há rivalidade individual específica confirmada.",
          "lutasMarcantes": [
            "SmackDown — combates de facções [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The O.C.",
          "membros": [
            "AJ Styles",
            "Luke Gallows",
            "Karl Anderson"
          ],
          "periodo": "2022–2024 [A CONFERIR]",
          "status": "Aliança de diferentes períodos; status atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "Damage CTRL — rivalidade/aliança de história",
          "membros": [
            "Bayley",
            "IYO SKY",
            "Dakota Kai"
          ],
          "periodo": "2023 [A CONFERIR]",
          "status": "Não presumir filiação; confirmar aparições em conjunto",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's United States Championship",
          "reinados": null,
          "detalhes": "Michin chegou à final inaugural em 2024; resultado e eventual conquista devem ser verificados.",
          "revisaoPendente": true
        },
        {
          "titulo": "Títulos da TNA/Impact",
          "reinados": null,
          "detalhes": "Conquistas anteriores à WWE devem ser identificadas e contadas por fonte oficial.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2004",
          "evento": "Início aproximado da carreira no circuito independente.",
          "revisaoPendente": true
        },
        {
          "ano": "2010–2018 [A CONFERIR]",
          "evento": "Compete na TNA/Impact e em promoções independentes como Mia Yim.",
          "revisaoPendente": true
        },
        {
          "ano": "2018",
          "evento": "Ingressa na WWE e atua no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2022",
          "evento": "Retorna à WWE e integra histórias do The O.C.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Disputa a final do torneio inaugural pelo Women's United States Championship.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Stephanie Lee [A CONFERIR]",
        "nomeDeRingue": "Michin (anteriormente Mia Yim)",
        "dataNascimento": "16 de abril de 1989 [A CONFERIR]",
        "cidadeNatal": "Fontana, Califórnia, Estados Unidos [A CONFERIR]",
        "altura": "1,68 m [A CONFERIR]",
        "peso": "59 kg [A CONFERIR]",
        "estreiaWrestling": "2004 [A CONFERIR]",
        "estreiaWWE": "2018 — NXT [A CONFERIR]",
        "finishers": [
          "Eat Defeat [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "Saturday Night's Main Event",
          "data": "2024 [A CONFERIR]",
          "adversario": "Chelsea Green",
          "resultado": "Final do torneio inaugural pelo Women's United States Championship; confirmar resultado oficial.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Nenhuma luta de Michin foi vinculada automaticamente.",
          "resultado": "Consultar os resultados e histórico do site antes de completar.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "B-Fab",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Presença constante na divisão feminina.",
    "wiki": {
      "historia": [
        {
          "era": "WWE e Hit Row",
          "periodo": "2020–2022",
          "paragrafos": [
            "B-Fab, nome de ringue de Briana Brandy, ingressou na WWE em 2020 e apareceu no NXT como integrante do Hit Row. O grupo reuniu competidores e personagens ligados à cena do hip-hop.",
            "Após a chegada ao elenco principal, o grupo passou por mudanças e separações. Datas de estreia e a participação exata de B-Fab em combates devem ser confirmadas."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e roster local",
          "periodo": "2022–2026",
          "paragrafos": [
            "B-Fab continuou aparecendo em histórias do SmackDown e de facções, incluindo associação ao grupo de Bobby Lashley em uma fase. O roster local a lista no SmackDown em 2026.",
            "O cadastro não indica títulos conquistados nem resultados individuais recentes; não afirmar ausência de lutas ou campeonatos sem conferir fontes oficiais."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Legado del Fantasma",
          "periodo": "2022–2023 [A CONFERIR]",
          "resumo": "Hit Row teve confrontos com o Legado del Fantasma no SmackDown; verificar se B-Fab participou dos combates e a sequência dos resultados.",
          "lutasMarcantes": [
            "SmackDown — rivalidade de facções [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Bloodline",
          "periodo": "2023 [A CONFERIR]",
          "resumo": "B-Fab apareceu em histórias de facções do SmackDown; adversários e combates individuais não foram confirmados.",
          "lutasMarcantes": [
            "Combates de facções [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Hit Row",
          "membros": [
            "Top Dolla",
            "Ashante \"Thee\" Adonis"
          ],
          "periodo": "2020–2022 [A CONFERIR]",
          "status": "Grupo passou por separações e mudanças; situação atual a confirmar",
          "revisaoPendente": true
        },
        {
          "nome": "The Hurt Business / aliança com Bobby Lashley",
          "membros": [
            "Bobby Lashley",
            "The Street Profits; integrantes variáveis"
          ],
          "periodo": "2023–2024 [A CONFERIR]",
          "status": "Aliança de história; nome, formação e período a validar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "Conquistas na WWE",
          "reinados": null,
          "detalhes": "Nenhum título foi confirmado neste rascunho. Verificar as linhagens oficiais antes de afirmar ausência de conquistas.",
          "revisaoPendente": true
        },
        {
          "titulo": "Marcos de carreira",
          "reinados": null,
          "detalhes": "Integrante feminina do Hit Row no NXT e no elenco principal; datas e distinções requerem validação.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2020",
          "evento": "Ingressa na WWE e aparece no NXT com Hit Row.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Hit Row passa ao elenco principal; confirmar a participação individual de B-Fab.",
          "revisaoPendente": true
        },
        {
          "ano": "2022–2024 [A CONFERIR]",
          "evento": "Participa de histórias do SmackDown e de alianças de facções.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Briana Brandy [A CONFERIR]",
        "nomeDeRingue": "B-Fab",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Minneapolis, Minnesota, Estados Unidos [A CONFERIR]",
        "altura": "[A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2020 [A CONFERIR]",
        "estreiaWWE": "2020 — NXT [A CONFERIR]",
        "finishers": [
          "[A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WWE NXT / SmackDown",
          "data": "2020–2026 [A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "Não há combate individual confirmado nos dados estruturados consultados.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Piper Niven",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Aliada fiel de Chelsea Green.",
    "wiki": {
      "historia": [
        {
          "era": "Circuito britânico e NXT UK",
          "periodo": "2007–2021",
          "paragrafos": [
            "Piper Niven, nome de ringue de Kimberly Benson, competiu no circuito britânico e europeu antes de ingressar na WWE. No NXT UK, disputou o Women's Championship e se tornou uma das principais competidoras da divisão.",
            "A carreira anterior inclui passagens por promoções independentes e lutas em diferentes países. Datas e títulos devem ser checados em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e duplas",
          "periodo": "2021–2026",
          "paragrafos": [
            "Niven passou ao elenco principal e competiu sob diferentes nomes e alianças, incluindo uma parceria com Chelsea Green. Participou da divisão de duplas femininas e de histórias do SmackDown.",
            "O roster local a lista no SmackDown em 2026, sem informar título atual ou resultados recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "NXT UK Women's Division",
          "periodo": "2019–2021 [A CONFERIR]",
          "resumo": "Niven disputou o NXT UK Women's Championship contra diferentes adversárias; rivalidades específicas e resultados devem ser identificados.",
          "lutasMarcantes": [
            "NXT UK — disputa pelo Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Chelsea Green — fases de parceria e conflito",
          "periodo": "2023–2025 [A CONFERIR]",
          "resumo": "As duas atuaram como parceiras em histórias de duplas; não registrar conflito entre elas sem confirmar segmentos e lutas.",
          "lutasMarcantes": [
            "WWE Women's Tag Team Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Dupla com Chelsea Green",
          "membros": [
            "Chelsea Green"
          ],
          "periodo": "2023–2025 [A CONFERIR]",
          "status": "Parceria de tela; estado atual e reconhecimento de reinado a validar",
          "revisaoPendente": true
        },
        {
          "nome": "Dupla com Viper / Piper Niven",
          "membros": [
            "Parceiras do circuito independente [A CONFERIR]"
          ],
          "periodo": "[A CONFERIR]",
          "status": "Dados de alianças anteriores à WWE pendentes",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Piper atuou em histórias pelo título de duplas com Chelsea Green; verificar se a linhagem oficial reconhece reinado e contagem.",
          "revisaoPendente": true
        },
        {
          "titulo": "Campeonatos do circuito independente",
          "reinados": null,
          "detalhes": "Conquistas anteriores à WWE não foram listadas sem confirmar nomes e linhagens.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2007 [A CONFERIR]",
          "evento": "Início aproximado da carreira no circuito britânico.",
          "revisaoPendente": true
        },
        {
          "ano": "2019",
          "evento": "Chega ao NXT UK.",
          "revisaoPendente": true
        },
        {
          "ano": "2021",
          "evento": "Transição ao elenco principal da WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2023–2025 [A CONFERIR]",
          "evento": "Forma parceria de tela com Chelsea Green e participa de histórias de duplas.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Kimberly Benson [A CONFERIR]",
        "nomeDeRingue": "Piper Niven (também Viper) [A CONFERIR]",
        "dataNascimento": "6 de maio de 1991 [A CONFERIR]",
        "cidadeNatal": "Ayrshire, Escócia [A CONFERIR]",
        "altura": "1,70 m [A CONFERIR]",
        "peso": "93 kg [A CONFERIR]",
        "estreiaWrestling": "2007 [A CONFERIR]",
        "estreiaWWE": "2019 — NXT UK [A CONFERIR]",
        "finishers": [
          "Piper Driver [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT UK Women's Championship",
          "data": "2019–2021 [A CONFERIR]",
          "adversario": "[A CONFERIR]",
          "resultado": "Combates pelo título e resultados requerem consulta às fontes oficiais.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Fallon Henley",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Integrante da Fatal Influence.",
    "wiki": {
      "historia": [
        {
          "era": "Início no NXT",
          "periodo": "2021–2023",
          "paragrafos": [
            "Fallon Henley, nome de ringue de Theresa Schuessler, ingressou na WWE e começou a competir no NXT em 2021. Participou de histórias individuais e de duplas e formou alianças com outros nomes do elenco.",
            "A cronologia de suas alianças e os resultados de títulos de duplas precisam ser verificados nas fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Fatal Influence e roster local",
          "periodo": "2024–2026",
          "paragrafos": [
            "Henley assumiu papel de liderança na facção Fatal Influence no NXT. O roster local a lista no SmackDown em 2026, mas não confirma mudanças de marca nem títulos recentes.",
            "A passagem para o elenco principal e a formação atual do grupo precisam ser verificadas."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Thea Hail",
          "periodo": "2022–2023 [A CONFERIR]",
          "resumo": "Henley participou de histórias e combates com outras competidoras do NXT; verificar se os encontros formaram uma rivalidade contínua.",
          "lutasMarcantes": [
            "NXT — combate individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Roxanne Perez",
          "periodo": "2024–2025 [A CONFERIR]",
          "resumo": "Disputas por títulos e histórias de facções no NXT; adversárias e resultados precisam ser conferidos.",
          "lutasMarcantes": [
            "NXT — Women's Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Trio com Josh Briggs e Brooks Jensen",
          "membros": [
            "Josh Briggs",
            "Brooks Jensen"
          ],
          "periodo": "2021–2023 [A CONFERIR]",
          "status": "Aliança de história do NXT; período exato a validar",
          "revisaoPendente": true
        },
        {
          "nome": "Fatal Influence",
          "membros": [
            "Jacy Jayne",
            "Jazmyn Nyx [A CONFERIR]"
          ],
          "periodo": "2024–2026 [A CONFERIR]",
          "status": "Grupo atual segundo o contexto do NXT; roster local a lista no SmackDown",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Henley conquistou títulos de duplas no NXT; parceiras, período e contagem a validar.",
          "revisaoPendente": true
        },
        {
          "titulo": "Outros títulos",
          "reinados": null,
          "detalhes": "Nenhuma conquista individual adicional foi confirmada neste rascunho.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2021",
          "evento": "Ingressa na WWE e inicia carreira no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2022–2023",
          "evento": "Participa de histórias e parcerias de duplas no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Forma Fatal Influence com Jacy Jayne e outras integrantes; confirmar composição.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Theresa Schuessler [A CONFERIR]",
        "nomeDeRingue": "Fallon Henley",
        "dataNascimento": "27 de setembro de 1994 [A CONFERIR]",
        "cidadeNatal": "Wilmington, Carolina do Norte, Estados Unidos [A CONFERIR]",
        "altura": "1,65 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2021 [A CONFERIR]",
        "estreiaWWE": "2021 — NXT [A CONFERIR]",
        "finishers": [
          "Shining Wizard [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT Women's Tag Team Championship",
          "data": "2023–2025 [A CONFERIR]",
          "adversario": "Duplas da divisão feminina do NXT",
          "resultado": "Combate e resultado específicos precisam de consulta à linhagem.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Kiana James",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Estrategista competitiva do SmackDown.",
    "wiki": {
      "historia": [
        {
          "era": "NXT",
          "periodo": "2022–2024",
          "paragrafos": [
            "Kiana James, nome de ringue de Kayla Inlay, ingressou na WWE e estreou no NXT em 2022. Sua personagem foi apresentada como empresária e estrategista, passando depois a competir regularmente no ringue.",
            "No NXT, participou de histórias individuais e de equipes. A cronologia de lesões, retornos e conquistas deve ser confirmada em fontes oficiais."
          ],
          "revisaoPendente": true
        },
        {
          "era": "Elenco principal e cadastro do SmackDown",
          "periodo": "2024–2026",
          "paragrafos": [
            "James passou ao elenco principal e o roster local a lista no SmackDown em 2026 como estrategista competitiva. O cadastro não informa título atual nem rivalidades recentes."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "Roxanne Perez",
          "periodo": "2023 [A CONFERIR]",
          "resumo": "James participou de histórias do NXT e de confrontos envolvendo Perez; confirmar se houve rivalidade prolongada e identificar resultados.",
          "lutasMarcantes": [
            "NXT — combate individual [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Fallon Henley",
          "periodo": "2024 [A CONFERIR]",
          "resumo": "James e Henley podem ter se cruzado em histórias de duplas, mas não há rivalidade ou resultados confirmados nesta ficha.",
          "lutasMarcantes": [
            "NXT — combate de equipes [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "Parceria com Fallon Henley",
          "membros": [
            "Fallon Henley"
          ],
          "periodo": "2024 [A CONFERIR]",
          "status": "Parceria ou participação em equipe a confirmar",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "NXT Women's Tag Team Championship",
          "reinados": null,
          "detalhes": "Conquista em duplas não confirmada neste rascunho; verificar linhagem, parceira e datas.",
          "revisaoPendente": true
        },
        {
          "titulo": "Outras conquistas",
          "reinados": null,
          "detalhes": "Nenhum título individual foi confirmado neste rascunho; consultar fontes oficiais antes de concluir ausência.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2022",
          "evento": "Assina com a WWE e estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2023",
          "evento": "Passa a competir regularmente e participa de histórias com a divisão feminina do NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2024",
          "evento": "Transição ao elenco principal; confirmar a data e a marca de estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2026",
          "evento": "Roster local a lista no SmackDown.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Kayla Inlay [A CONFERIR]",
        "nomeDeRingue": "Kiana James",
        "dataNascimento": "[A CONFERIR]",
        "cidadeNatal": "Sioux City, Iowa, Estados Unidos [A CONFERIR]",
        "altura": "1,70 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2022 [A CONFERIR]",
        "estreiaWWE": "2022 — NXT [A CONFERIR]",
        "finishers": [
          "401K [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "NXT",
          "data": "2022–2024 [A CONFERIR]",
          "adversario": "Roxanne Perez / Fallon Henley",
          "resultado": "Combates e resultados específicos precisam de confirmação.",
          "revisaoPendente": true
        }
      ]
    }
  },
  {
    "name": "Paige",
    "brand": "smackdown",
    "division": "Feminino",
    "story": "Retornou aos ringues no SmackDown ao lado de Chelsea Green.",
    "wiki": {
      "historia": [
        {
          "era": "Família Knight e circuito britânico",
          "periodo": "2005–2011",
          "paragrafos": [
            "Paige, nome de ringue de Saraya-Jade Bevis, cresceu em uma família de lutadores e começou a competir no circuito britânico ainda jovem. Antes da WWE, atuou em promoções independentes sob outros nomes.",
            "Os detalhes de sua estreia, títulos britânicos e cronologia familiar devem ser verificados em fontes biográficas confiáveis."
          ],
          "revisaoPendente": true
        },
        {
          "era": "NXT, elenco principal e retorno informado pelo roster",
          "periodo": "2012–2026",
          "paragrafos": [
            "Paige assinou com a WWE em 2011, estreou no NXT e tornou-se a primeira NXT Women's Champion. No elenco principal conquistou o Divas Championship e foi figura importante na transição da divisão feminina.",
            "Após afastamento dos ringues, competiu em outra promoção e o roster local afirma que retornou ao SmackDown em 2026 ao lado de Chelsea Green. Esse retorno e o estado de sua carreira precisam ser confirmados externamente."
          ],
          "revisaoPendente": true
        }
      ],
      "rivalidades": [
        {
          "oponente": "AJ Lee",
          "periodo": "2014 [A CONFERIR]",
          "resumo": "Rivalidade pelo Divas Championship que incluiu a estreia de Paige no elenco principal; verificar datas e resultados.",
          "lutasMarcantes": [
            "Raw — Divas Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "The Bella Twins",
          "periodo": "2014–2015 [A CONFERIR]",
          "resumo": "Disputas na divisão feminina e pelo Divas Championship; confirmar adversárias e lutas principais.",
          "lutasMarcantes": [
            "WrestleMania 31 — Divas Championship [A CONFERIR]"
          ],
          "revisaoPendente": true
        },
        {
          "oponente": "Chelsea Green — cadastro local",
          "periodo": "2026",
          "resumo": "O roster relata retorno em parceria com Green, mas não descreve rivalidades ou combates realizados.",
          "lutasMarcantes": [
            "Combates em dupla não identificados [A CONFERIR]"
          ],
          "revisaoPendente": true
        }
      ],
      "aliancas": [
        {
          "nome": "The Anti-Divas / aliança com AJ Lee",
          "membros": [
            "AJ Lee"
          ],
          "periodo": "2014 [A CONFERIR]",
          "status": "Aliança de história que evoluiu para rivalidade",
          "revisaoPendente": true
        },
        {
          "nome": "Dupla com Chelsea Green",
          "membros": [
            "Chelsea Green"
          ],
          "periodo": "2026 — cadastro local",
          "status": "Parceria informada pelo roster; confirmação externa pendente",
          "revisaoPendente": true
        }
      ],
      "titulos": [
        {
          "titulo": "WWE Divas Championship",
          "reinados": 1,
          "detalhes": "Conquistado no elenco principal em 2014; duração e datas a confirmar.",
          "revisaoPendente": true
        },
        {
          "titulo": "NXT Women's Championship",
          "reinados": 1,
          "detalhes": "Primeira campeã do título feminino do NXT; confirmar a linhagem e duração.",
          "revisaoPendente": true
        },
        {
          "titulo": "WWE Women's Championship (cadastro local de 2026)",
          "reinados": null,
          "detalhes": "O roster informa retorno em 2026, mas não a identifica como campeã atual; verificar antes de atribuir reinado.",
          "revisaoPendente": true
        }
      ],
      "linhaDoTempo": [
        {
          "ano": "2005",
          "evento": "Início da carreira no circuito britânico; confirmar a idade e data exata da estreia.",
          "revisaoPendente": true
        },
        {
          "ano": "2011",
          "evento": "Assina com a WWE.",
          "revisaoPendente": true
        },
        {
          "ano": "2012",
          "evento": "Estreia no NXT.",
          "revisaoPendente": true
        },
        {
          "ano": "2014",
          "evento": "Conquista o NXT Women's Championship e estreia no elenco principal.",
          "revisaoPendente": true
        },
        {
          "ano": "2018–2022 [A CONFERIR]",
          "evento": "Afastamento dos ringues da WWE e atuação em outra promoção; confirmar datas.",
          "revisaoPendente": true
        },
        {
          "ano": "2026 — cadastro local",
          "evento": "Roster a lista no SmackDown ao lado de Chelsea Green; retorno precisa de validação externa.",
          "revisaoPendente": true
        }
      ],
      "fichaTecnica": {
        "nomeReal": "Saraya-Jade Bevis [A CONFERIR]",
        "nomeDeRingue": "Paige (também Saraya)",
        "dataNascimento": "17 de agosto de 1992 [A CONFERIR]",
        "cidadeNatal": "Norwich, Inglaterra [A CONFERIR]",
        "altura": "1,73 m [A CONFERIR]",
        "peso": "[A CONFERIR]",
        "estreiaWrestling": "2005 [A CONFERIR]",
        "estreiaWWE": "2012 — NXT [A CONFERIR]",
        "finishers": [
          "PTO — Paige Tap Out [A CONFERIR]"
        ],
        "musicaTema": "[A CONFERIR]",
        "brandAtual": "SmackDown — roster local",
        "revisaoPendente": true
      },
      "lutas": [
        {
          "evento": "WrestleMania 31",
          "data": "2015 [A CONFERIR]",
          "adversario": "Nikki Bella e Brie Bella",
          "resultado": "Combate pelo Divas Championship; confirmar participantes e resultado.",
          "revisaoPendente": true
        },
        {
          "evento": "Resultados cadastrados no projeto",
          "data": "Até dezembro de 2026",
          "adversario": "Chelsea Green — parceria descrita pelo roster",
          "resultado": "O projeto não registra lutas específicas após o retorno mencionado.",
          "revisaoPendente": true
        }
      ]
    }
  }
];

const WEEKLY_MATCHES = [
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "22/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Post-match"
    ],
    "losers": [
      "Becky down"
    ],
    "winnerLabel": "Post-match, Raquel hits the ring and",
    "loserLabel": "Becky down",
    "summary": "Post-match, Raquel hits the ring and beats Becky down! Exhorting Roxanne! to join the fray, grabbing her by the wrist and dragging her over but Lynch manages to bail. Perez looks up at Rodriguez, visibly upset, and Raquel spends a good minute cheesed off at Becky getting away before bothering to help her teammate out to the floor."
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "26/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Trick Williams",
      "Kevin Owens"
    ],
    "losers": [
      "Gunther",
      "Damian Priest",
      "Johnny Gargano",
      "Baron Corbin"
    ],
    "winnerLabel": "Rhodes, Kevin Owens, The Street Profits, Trick Williams, and Finn Balor",
    "loserLabel": "Johnny Gargano, Gunther, War Raiders, Baron Corbin, and Damian Priest",
    "summary": "Rhodes, Kevin Owens, The Street Profits, Trick Williams, and Finn Balor defeated Johnny Gargano, Gunther, War Raiders, Baron Corbin, and Damian Priest"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "26/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Paxley"
    ],
    "losers": [
      "Jax"
    ],
    "winnerLabel": "Paxley",
    "loserLabel": "Jax",
    "summary": "Paxley defeated Jax"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "26/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Danhausen"
    ],
    "losers": [
      "Ricky Saints"
    ],
    "winnerLabel": "Danhausen",
    "loserLabel": "Ricky Saints",
    "summary": "Danhausen defeated Ricky Saints"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "26/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Tatum Paxley"
    ],
    "losers": [
      "Nia Jax"
    ],
    "winnerLabel": "Tatum Paxley",
    "loserLabel": "Nia Jax",
    "summary": "Tatum Paxley Defeated Nia Jax"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "26/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "The Miz",
      "Kit Wilson"
    ],
    "losers": [
      "up the Minihausens"
    ],
    "winnerLabel": "The Miz and Kit Wilson rushed the ring and",
    "loserLabel": "up the Minihausens, only",
    "summary": "The Miz and Kit Wilson rushed the ring and beat up the Minihausens, only to be met with a holiday surprise. Otis, dressed as a snowman, and Tazawa, as a nutcracker, came to their aid. Saints grabbed a candy cane kendo stick to force them out of the ring, before Danhausen slipped back into the ring with the referee."
  }
];

const MATCH_HISTORY = [
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "19/12/2026",
    "stipulation": "Luta pelo Título",
    "winners": [
      "Damian Priest"
    ],
    "losers": [
      "Trick Williams"
    ],
    "winnerLabel": "Damian Priest",
    "loserLabel": "Trick Williams",
    "summary": "Damian Priest defeated Trick Williams to win the WWE United States Championship"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "19/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Tatum Paxley",
      "Charlotte Flair"
    ],
    "losers": [
      "Nia Jax",
      "Lash Legend"
    ],
    "winnerLabel": "Charlotte Flair and Tatum Paxley",
    "loserLabel": "Nia Jax and Lash Legend",
    "summary": "Charlotte Flair and Tatum Paxley defeated Nia Jax and Lash Legend to retain the WWE Women's Tag Team Titles"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "19/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Gunther"
    ],
    "losers": [
      "Nathan Frazer"
    ],
    "winnerLabel": "Gunther",
    "loserLabel": "Nathan Frazer",
    "summary": "Gunther defeated Nathan Frazer"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "19/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Chelsea Green"
    ],
    "losers": [
      "Blake Monroe"
    ],
    "winnerLabel": "Chelsea Green",
    "loserLabel": "Blake Monroe",
    "summary": "Chelsea Green defeated Blake Monroe"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "18/12/2026",
    "stipulation": "Luta pelo Título",
    "winners": [
      "Damian Priest"
    ],
    "losers": [
      "Trick Williams"
    ],
    "winnerLabel": "Damian Priest",
    "loserLabel": "Trick Williams",
    "summary": "Damian Priest defeated Trick Williams to win the WWE United States Championship"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "18/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Tatum Paxley",
      "Charlotte Flair"
    ],
    "losers": [
      "Nia Jax",
      "Lash Legend"
    ],
    "winnerLabel": "Charlotte Flair and Tatum Paxley",
    "loserLabel": "Nia Jax and Lash Legend",
    "summary": "Charlotte Flair and Tatum Paxley defeated Nia Jax and Lash Legend to retain the WWE Women's Tag Team Titles"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "18/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Gunther"
    ],
    "losers": [
      "Nathan Frazer"
    ],
    "winnerLabel": "Gunther",
    "loserLabel": "Nathan Frazer",
    "summary": "Gunther defeated Nathan Frazer"
  },
  {
    "show": "smackdown",
    "showName": "Friday Night SmackDown",
    "date": "18/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Chelsea Green"
    ],
    "losers": [
      "Blake Monroe"
    ],
    "winnerLabel": "Chelsea Green",
    "loserLabel": "Blake Monroe",
    "summary": "Chelsea Green defeated Blake Monroe"
  },
  {
    "show": "raw",
    "showName": "Monday Night Raw",
    "date": "21/12/2026",
    "stipulation": "Luta da Semana",
    "winners": [
      "Post-match"
    ],
    "losers": [
      "Becky down"
    ],
    "winnerLabel": "Post-match, Raquel hits the ring and",
    "loserLabel": "Becky down",
    "summary": "Post-match, Raquel hits the ring and beats Becky down! Exhorting Roxanne! to join the fray, grabbing her by the wrist and dragging her over but Lynch manages to bail. Perez looks up at Rodriguez, visibly upset, and Raquel spends a good minute cheesed off at Becky getting away before bothering to help her teammate out to the floor."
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
      "The Street Profits (Montez Ford"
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
      "Carmelo Hayes",
      "Cruz Montana"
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
    ],
    "image": "src/img/events/wrestlepalooza-2026.svg",
    "year": 2026,
    "timeBrt": "Evento realizado",
    "brand": "main"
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
    ],
    "image": "src/img/events/royal-rumble-2027.svg",
    "year": 2027,
    "timeBrt": "20:00 (Brasília)",
    "brand": "main"
  },
  {
    "id": "elimination-chamber-2027",
    "name": "WWE Elimination Chamber 2027",
    "status": "upcoming",
    "date": "27 de fevereiro de 2027",
    "dateIso": "2027-02-27",
    "location": "Prudential Center • Newark, Nova Jersey",
    "description": "Última parada antes da WrestleMania 43 dentro da estrutura de aço.",
    "matches": [],
    "image": "src/img/events/elimination-chamber-2027.svg",
    "year": 2027,
    "timeBrt": "21:00 (Brasília)",
    "brand": "main"
  },
  {
    "id": "wrestlemania-43",
    "name": "WrestleMania 43",
    "status": "upcoming",
    "date": "Abril de 2027",
    "revisaoPendente": true,
    "location": "Riade, Arábia Saudita",
    "description": "Primeira WrestleMania realizada fora da América do Norte.",
    "matches": [],
    "image": "src/img/events/wrestlemania-43.svg",
    "year": 2027,
    "timeBrt": "Horário a confirmar",
    "brand": "main"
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
    ],
    "image": "src/img/events/survivor-series-2026.svg",
    "year": 2026,
    "timeBrt": "Evento realizado",
    "brand": "main",
    "dateIso": "2026-11-28"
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
    ],
    "image": "src/img/events/crown-jewel-2026.svg",
    "year": 2026,
    "timeBrt": "Evento realizado",
    "brand": "main",
    "dateIso": "2026-11-07"
  }
];

const FEUDS = [
  {
    "title": "The 946 vs. Seth Rollins & The Bloodline",
    "brand": "raw",
    "intensity": "Guerra Aberta",
    "sideA": [
      "Seth Rollins",
      "Roman Reigns",
      "Jey Uso"
    ],
    "sideB": [
      "Carmelo Hayes",
      "Jaida Parker"
    ],
    "summary": "A facção The 946 invadiu o Raw, roubou o cinturão de Roman Reigns e atacou Seth Rollins repetidamente.",
    "origin": "Após perderem a WarGames Match para a Bloodline no Survivor Series (28/11), os integrantes da The 946 atacaram brutalmente Roman Reigns após o gongo.",
    "current": "No Raw de 7 de dezembro, Royce Keys seguiu exibindo o cinturão roubado enquanto o grupo deixou Seth Rollins caído e Carmelo Hayes atacou Dragon Lee nos bastidores.",
    "nextChapter": "Seth Rollins recrutou um parceiro misterioso para enfrentar Carmelo Hayes e Cruz Montana no Wrestlepalooza: Perth (12/12)."
  },
  {
    "title": "Sami Zayn vs. Kevin Owens",
    "brand": "smackdown",
    "intensity": "Pelo Título Mundial",
    "sideA": [
      "Sami Zayn"
    ],
    "sideB": [
      "Kevin Owens"
    ],
    "summary": "Irmãos de estrada e rivais eternos colidem pelo Undisputed WWE Championship em Perth.",
    "origin": "Sami Zayn conquistou o Undisputed WWE Championship em 11 de setembro de 2026 no SmackDown, enquanto Kevin Owens voltou ao topo após ser anunciado por John Cena no John Cena Classic.",
    "current": "No SmackDown de 4 de dezembro, Nick Aldis oficializou a defesa de título entre os dois amigos de longa data.",
    "nextChapter": "Disputa pelo Undisputed WWE Championship no Wrestlepalooza: Perth (12/12/2026)."
  },
  {
    "title": "Cody Rhodes vs. Baron Corbin & Tensão com CM Punk",
    "brand": "smackdown",
    "intensity": "Alta Tensão",
    "sideA": [
      "Cody Rhodes"
    ],
    "sideB": [
      "Baron Corbin",
      "CM Punk"
    ],
    "summary": "Baron Corbin sabotou Cody no Survivor Series, enquanto CM Punk questionou sua liderança.",
    "origin": "No Survivor Series (28/11), Baron Corbin interferiu na luta de eliminação e causou a derrota do Team USA.",
    "current": "No SmackDown de 4 de dezembro, CM Punk interrompeu Cody Rhodes e criticou sua liderança como capitão, gerando atrito também com Penta.",
    "nextChapter": "Cody busca vingança contra Baron Corbin enquanto lida com a tensão crescente com CM Punk."
  },
  {
    "title": "The Judgment Day vs. Stephanie Vaquer, Bayley & LA Knight",
    "brand": "raw",
    "intensity": "Rivalidade em Grupo",
    "sideA": [
      "Stephanie Vaquer",
      "Bayley",
      "LA Knight"
    ],
    "sideB": [
      "Liv Morgan",
      "Dominik Mysterio",
      "JD McDonagh"
    ],
    "summary": "O Judgment Day tenta controlar o Raw por meio de interferências, mas encontrou resistência em Bayley, Vaquer e LA Knight.",
    "origin": "Com Liv Morgan campeã mundial e Dominik Mysterio atuando ao lado de JD McDonagh, Raquel Rodriguez e Roxanne Perez, o grupo passou a dominar o Raw.",
    "current": "No Raw de 7 de dezembro, Bayley e Stephanie Vaquer derrotaram Raquel e Roxanne; Dominik venceu LA Knight com ajuda de McDonagh, mas Knight respondeu com um BFT.",
    "nextChapter": "A rivalidade segue intensa nas noites de segunda-feira."
  },
  {
    "title": "Tiffany Stratton vs. Chelsea Green",
    "brand": "smackdown",
    "intensity": "Revanche pelo Cinturão",
    "sideA": [
      "Tiffany Stratton"
    ],
    "sideB": [
      "Chelsea Green",
      "Paige"
    ],
    "summary": "Após perder o cinturão no cash-in do Crown Jewel, Chelsea Green se uniu a Paige para derrotar Tiffany no SmackDown.",
    "origin": "Em 7 de novembro no Crown Jewel, Tiffany Stratton descontou sua maleta do Money in the Bank sobre Chelsea Green segundos após ela vencer Liv Morgan.",
    "current": "No SmackDown de 4 de dezembro, Chelsea Green e Paige derrotaram Tiffany Stratton e Blake Monroe.",
    "nextChapter": "Revanche oficial pelo WWE Women's Championship no Wrestlepalooza: Perth (12/12/2026)."
  }
];

const TAG_TEAMS = [
  {
    "name": "Penta & Je'Von Evans",
    "brand": "raw",
    "members": [
      "Penta",
      "Je'Von Evans"
    ],
    "title": "World Tag Team Champions",
    "notes": "Campeões Mundiais de Duplas do Raw desde o Crown Jewel (07/11/2026)."
  },
  {
    "name": "The MFTs",
    "brand": "smackdown",
    "members": [
      "Tama Tonga",
      "Talla Tonga"
    ],
    "title": "WWE Tag Team Champions",
    "notes": "Campeões de Duplas do SmackDown desde 14 de agosto de 2026."
  },
  {
    "name": "Alexa Bliss & Tatum Paxley",
    "brand": "cross",
    "members": [
      "Alexa Bliss",
      "Tatum Paxley"
    ],
    "title": "WWE Women's Tag Team Champions",
    "notes": "Campeãs de Duplas Femininas desde 23/11/2026."
  },
  {
    "name": "The Usos",
    "brand": "raw",
    "members": [
      "Jey Uso",
      "Jimmy Uso"
    ],
    "notes": "Dupla histórica reunida novamente na Bloodline."
  },
  {
    "name": "The Judgment Day (Dupla Feminina)",
    "brand": "raw",
    "members": [
      "Raquel Rodriguez",
      "Roxanne Perez"
    ],
    "notes": "Representantes do Judgment Day nas duplas femininas do Raw."
  },
  {
    "name": "The Vision",
    "brand": "raw",
    "members": [
      "Bron Breakker",
      "Austin Theory"
    ],
    "notes": "Ex-campeões mundiais de duplas do Raw."
  },
  {
    "name": "Bayley & Stephanie Vaquer",
    "brand": "raw",
    "members": [
      "Bayley",
      "Stephanie Vaquer"
    ],
    "notes": "Parceria formada contra o Judgment Day."
  },
  {
    "name": "Fraxiom",
    "brand": "smackdown",
    "members": [
      "Axiom",
      "Nathan Frazer"
    ],
    "notes": "Dupla de alta velocidade no SmackDown."
  },
  {
    "name": "The War Raiders",
    "brand": "smackdown",
    "members": [
      "Erik",
      "Ivar"
    ],
    "notes": "Dupla viking veterana do SmackDown."
  },
  {
    "name": "Pretty Deadly",
    "brand": "smackdown",
    "members": [
      "Elton Prince",
      "Kit Wilson"
    ],
    "notes": "Dupla britânica do SmackDown."
  },
  {
    "name": "Los Garza",
    "brand": "smackdown",
    "members": [
      "Angel",
      "Berto"
    ],
    "notes": "Dupla mexicana da brand azul."
  },
  {
    "name": "Paige & Chelsea Green",
    "brand": "smackdown",
    "members": [
      "Paige",
      "Chelsea Green"
    ],
    "notes": "Aliança que venceu Tiffany Stratton & Blake Monroe no SmackDown."
  }
];

const GROUPS = [
  {
    "name": "The Bloodline",
    "brand": "cross",
    "leader": "Roman Reigns",
    "members": [
      "Roman Reigns",
      "Jey Uso",
      "Jimmy Uso",
      "Solo Sikoa",
      "Jacob Fatu"
    ],
    "description": "A dinastia samoana mais dominante da WWE. Venceram o WarGames 2026 contra a The 946."
  },
  {
    "name": "The 946",
    "brand": "raw",
    "leader": "Royce Keys & Carmelo Hayes",
    "members": [
      "Carmelo Hayes",
      "Jaida Parker"
    ],
    "extraMembers": "Royce Keys, Bronco Nima, Lucien Price & Cruz Montana",
    "description": "Facção invasora que tomou o Raw de assalto e roubou o cinturão de Roman Reigns."
  },
  {
    "name": "The Judgment Day",
    "brand": "raw",
    "leader": "Liv Morgan & Dominik Mysterio",
    "members": [
      "Liv Morgan",
      "Dominik Mysterio",
      "Raquel Rodriguez",
      "Roxanne Perez",
      "JD McDonagh"
    ],
    "description": "Grupo heel dominante do Raw."
  },
  {
    "name": "The MFTs",
    "brand": "smackdown",
    "leader": "Tama Tonga",
    "members": [
      "Tama Tonga",
      "Talla Tonga"
    ],
    "description": "Facção da família Tonga no SmackDown e campeões de duplas."
  },
  {
    "name": "Fatal Influence",
    "brand": "smackdown",
    "leader": "Jacy Jayne",
    "members": [
      "Jacy Jayne",
      "Fallon Henley"
    ],
    "extraMembers": "Lainey Reid",
    "description": "Trio feminino liderado por Jacy Jayne."
  },
  {
    "name": "Alpha Academy",
    "brand": "raw",
    "leader": "Chad Gable",
    "members": [
      "Chad Gable",
      "Otis",
      "Akira Tozawa",
      "Maxxine Dupri"
    ],
    "description": "Equipe técnica do Raw liderada por Chad Gable."
  },
  {
    "name": "Latino World Order (LWO)",
    "brand": "raw",
    "leader": "Rey Mysterio",
    "members": [
      "Rey Mysterio",
      "Dragon Lee"
    ],
    "description": "Grupo tradicional liderado por Rey Mysterio."
  }
];
