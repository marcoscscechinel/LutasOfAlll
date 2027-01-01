((app) => {
  /* ============================================================
     Golpes atuais dos lutadores (finishers e signatures)
     - name: nome do golpe em inglês, como é conhecido na WWE.
     - alsoKnownAs: outros nomes que o golpe já teve na história.
     - animType: categoria do golpe, usada como chave do GIF em media-gifs.js.
     - history: explicação em português (PT-BR).
     ============================================================ */

  const M = (name, alsoKnownAs, animType, history) => ({ name, alsoKnownAs, animType, history });

  const WRESTLER_MOVES = {
    "Roman Reigns": {
      finishers: [
        M("Spear", "Ooooaaaah Spear; Running Spear", "spear", "Investida em alta velocidade com o ombro no abdômen, precedida pelo grito de guerra 'Ooooaaaah!' no canto do ringue."),
        M("Guillotine Choke", "Guillotine Submission; Standing Guillotine", "choke", "Chave de estrangulamento frontal que Roman passou a usar como finalização por submissão na fase Tribal Chief.")
      ],
      signatures: [
        M("Superman Punch", "Jumping Forearm; Super Punch", "punch", "Soco voador com o antebraço após engatilhar o punho, usado para derrubar o rival antes do Spear."),
        M("Drive-By", "Running Crossbody", "splash", "Crossbody em corrida contra o adversário apoiado nas cordas.")
      ]
    },
    "Ethan Page": {
      finishers: [
        M("Ego's Edge", "Twisting Death Valley Driver; Ego Edge", "driver", "Driver giratório aplicado com o adversário apoiado nos ombros, finalizando após a virada de corpo.")
      ],
      signatures: [
        M("Ego Driver", "Lifting Inverted DDT", "driver", "DDT invertido erguendo o rival para preparar o Ego's Edge."),
        M("Springboard Cutter", "All Ego Cutter", "cutter", "Cutter saltando das cordas usando o impulso para surpreender o oponente.")
      ]
    },
    "Penta": {
      finishers: [
        M("Fear Factor", "Package Piledriver; Fear Factor Piledriver", "driver", "Piledriver empacotado em que Penta ergue o adversário de cabeça para baixo e o projeta sentado contra a lona."),
        M("Penta Driver", "Sitout Inverted Double Underhook Driver", "driver", "Driver com os braços do rival travados, aplicado com impacto seco no centro do ringue.")
      ],
      signatures: [
        M("Sling Blade", "Running Sling Blade", "strike", "Corrida segurando o braço do oponente e girando-o no ar antes de derrubá-lo."),
        M("Made in Japan", "Sitout Piledriver", "driver", "Piledriver sentado clássico usado para castigar o pescoço do adversário.")
      ]
    },
    "Je'Von Evans": {
      finishers: [
        M("OG Cutter", "Springboard Cutter; Evans Cutter", "cutter", "Cutter acrobático saltando das cordas, marca registrada do estilo aéreo de Je'Von Evans.")
      ],
      signatures: [
        M("Springboard Tornado DDT", "Tornado DDT", "ddt", "DDT giratório emendado após o impulso nas cordas."),
        M("Standing Shooting Star Press", "Shooting Star Press", "senton", "Salto mortal para trás executado de pé, caindo de peito sobre o adversário.")
      ]
    },
    "Seth Rollins": {
      finishers: [
        M("Stomp", "Curb Stomp (nome anterior); Blackout (nome anterior); Peace of Mind (nome anterior)", "stomp", "Pisoteio na nuca do oponente contra a lona. Já se chamou Curb Stomp, Blackout e Peace of Mind antes de ser simplificado para Stomp."),
        M("Pedigree", "Double Underhook Facebuster", "slam", "Facebuster com os braços do rival presos, herdado de Triple H e usado por Rollins em momentos decisivos.")
      ],
      signatures: [
        M("Falcon Arrow", "Superplex into Falcon Arrow", "slam", "Superplex da terceira corda emendado diretamente em um Falcon Arrow."),
        M("Sling Blade", "Running Sling Blade", "strike", "Giro com o braço do oponente para derrubá-lo de costas na lona."),
        M("Suicide Dive", "Tope Suicida", "splash", "Salto por cima das cordas para fora do ringue contra os adversários parados ao lado do apron.")
      ]
    },
    "Jey Uso": {
      finishers: [
        M("Uso Splash", "Top Rope Frog Splash; Splash", "splash", "Salto da terceira corda com o corpo estendido, finalizando a maioria das lutas de Jey."),
        M("Spear", "Yeet Spear", "spear", "Spear incorporado na fase solo Main Event Jey Uso para complementar o Uso Splash.")
      ],
      signatures: [
        M("Superkick", "Thrust Kick; Uso Kick", "kick", "Chute rápido no queixo, marca registrada dos Usos."),
        M("Running Hip Attack", "Yeet Attack", "strike", "Ataque de quadril em corrida contra o rival no canto do ringue.")
      ]
    },
    "Jimmy Uso": {
      finishers: [
        M("Uso Splash", "Top Rope Frog Splash; Splash", "splash", "Salto da terceira corda com o corpo estendido, finalização clássica da família Uso.")
      ],
      signatures: [
        M("Superkick", "Thrust Kick; Uso Kick", "kick", "Chute rápido no queixo, executado sozinho ou em sequência com Jey Uso."),
        M("Samoan Drop", "Falling Samoan Drop", "slam", "Queda apoiando o rival nos ombros e tombando para trás com impacto."),
        M("Uso Splash Dive", "Diving Splash", "aerial", "Salto para fora do ringue atingindo os adversários no apron.")
      ]
    },
    "LA Knight": {
      finishers: [
        M("BFT", "Blunt Force Trauma; Snapmare Driver; Gravy Train (fora da WWE)", "cutter", "Pegada rápida em snapmare que puxa a cabeça do adversário contra a lona. Ficou conhecido como Gravy Train fora da WWE."),
        M("Jumping Elbow Drop", "Knight Elbow; People's Elbow", "aerial", "Cotovelada saltando após corrida nas cordas, homenageando o estilo de The Rock.")
      ],
      signatures: [
        M("Jumping Neckbreaker", "Neckbreaker", "cutter", "Neckbreaker em salto para interromper a corrida do oponente."),
        M("Superplex", "Superplex from the Top Rope", "suplex", "Suplex executado do alto da terceira corda."),
        M("DDT", "Snap DDT", "ddt", "DDT rápido para derrubar o rival de rosto na lona.")
      ]
    },
    "Bron Breakker": {
      finishers: [
        M("Spear", "Breakker Spear; Running Spear", "spear", "Spear explosivo herdado do legado Steiner, com o ombro cravado no abdômen do adversário."),
        M("Steiner Recliner", "Steiner Recliner Submission", "choke", "Chave de estrangulamento pelas costas que homenageia o movimento de Scott Steiner.")
      ],
      signatures: [
        M("Military Press Slam", "Military Press", "slam", "Ergue o oponente acima da cabeça com um desenvolvimento militar e o arremessa na lona."),
        M("Frankensteiner", "Springboard Frankensteiner", "aerial", "Tesoura voadora que gira o adversário de cabeça para baixo."),
        M("Steinerline", "Clothesline", "strike", "Clothesline em corrida com toda a força dos ombros.")
      ]
    },
    "Oba Femi": {
      finishers: [
        M("Fall from Grace", "Crucifix Powerbomb; Sitout Powerbomb", "powerbomb", "Powerbomb de alto impacto que ergue o adversário e o projeta de costas na lona."),
        M("Diving Body Splash", "Top Rope Splash", "splash", "Salto da terceira corda usando o peso do corpo para esmagar o rival caído.")
      ],
      signatures: [
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida que derruba o oponente com facilidade."),
        M("North/South Choke", "Crossface Choke", "choke", "Estrangulamento aplicado de bruços sobre o adversário no solo."),
        M("Powerbomb", "Sitout Powerbomb", "powerbomb", "Powerbomb tradicional usado para desgastar oponentes maiores.")
      ]
    },
    "Jacob Fatu": {
      finishers: [
        M("Moonsault", "Top Rope Moonsault; Fatu Moonsault", "moonsault", "Mortal para trás da terceira corda, executado com agilidade impressionante para o tamanho de Jacob Fatu.")
      ],
      signatures: [
        M("Samoan Splash", "Superfly Splash", "splash", "Salto da terceira corda com o corpo estendido, homenagem à tradição da família Anoa'i."),
        M("Running Hip Attack", "Samoan Wrecking Ball", "strike", "Baque de quadril em corrida contra o adversário encostado nas cordas."),
        M("Spin Kick", "Savate Kick", "kick", "Chute girado para acertar o queixo do oponente em pé.")
      ]
    },
    "Logan Paul": {
      finishers: [
        M("Buckshot Lariat", "Springboard Lariat; Somersault Lariat", "strike", "Lariat em corrida após dar um mortal para frente, acertando o adversário em pé com o braço estendido.")
      ],
      signatures: [
        M("Springboard Moonsault", "Top Rope Moonsault", "moonsault", "Mortal saltando das cordas para atingir o rival caído."),
        M("KO Punch", "One Punch; Knockout Punch", "punch", "Soco único com a mão fechada para nocaquear o adversário de pé."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando da terceira corda.")
      ]
    },
    "Rey Mysterio": {
      finishers: [
        M("619", "Six One Nine; Tiger Feint Kick", "kick", "Chute giratório nas costas do adversário preso nas cordas, seguido normalmente de um golpe aéreo."),
        M("West Coast Pop", "Springboard Hurricanrana", "aerial", "Hurricanrana saltando das cordas para finalizar rivais em pé."),
        M("Frog Splash", "Top Rope Splash", "splash", "Salto da terceira corda com o corpo estendido para completar o 619.")
      ],
      signatures: [
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira o adversário e o derruba de costas."),
        M("Seated Senton", "619 Senton", "splash", "Senton sentado sobre o oponente caído após a sequência do 619."),
        M("Tornado DDT", "Tilt-a-Whirl Headscissors DDT", "ddt", "DDT giratório emendado a partir da tesoura de cabeça.")
      ]
    },
    "Dominik Mysterio": {
      finishers: [
        M("Frog Splash", "Top Rope Splash", "splash", "Salto da terceira corda com o corpo estendido, adotado como herança do pai Rey Mysterio."),
        M("619", "Six One Nine; Tiger Feint Kick", "kick", "Chute giratório nas costas do rival apoiado nas cordas.")
      ],
      signatures: [
        M("Three Amigos", "Triple Vertical Suplex", "suplex", "Três suplex verticais seguidos com pausa dramática entre cada um, homenagem a Eddie Guerrero."),
        M("Slingshot Senton", "Springboard Senton", "senton", "Senton executado com o impulso das cordas sobre o oponente caído.")
      ]
    },
    "Dragon Lee": {
      finishers: [
        M("Operation Dragon", "Dragon Driver; Inverted Sitout Piledriver", "driver", "Driver invertido em que Dragon Lee ergue o adversário e o projeta de cabeça contra a lona.")
      ],
      signatures: [
        M("Running Shooting Star Press", "Shooting Star Press", "senton", "Mortal para trás em corrida, caindo de peito sobre o oponente."),
        M("Desnucadora", "Sitout Powerbomb", "slam", "Queda de costas de alto impacto usada para preparar a finalização."),
        M("Springboard Hurricanrana", "Hurricanrana", "aerial", "Tesoura voadora saltando das cordas.")
      ]
    },
    "Chad Gable": {
      finishers: [
        M("Ankle Lock", "Ankle Lock Submission; Grapevine Ankle Lock", "submission", "Chave de tornozelo aplicada no solo; Gable a executa com variações para impedir a fuga do rival."),
        M("Chaos Theory", "Rolling German Suplex; Rolling Chaos Theory", "suplex", "Suplex alemão em pé que gira o adversário e termina com uma ponte para a contagem.")
      ],
      signatures: [
        M("German Suplex", "Bridging German Suplex", "suplex", "Suplex alemão com ponte, uma das especialidades técnicas de Gable."),
        M("Diving Headbutt", "Top Rope Headbutt", "aerial", "Cabeçada saltando da terceira corda."),
        M("Belly-to-Belly Suplex", "Overhead Belly-to-Belly", "suplex", "Suplex barriga contra barriga que arremessa o rival por cima do corpo.")
      ]
    },
    "Austin Theory": {
      finishers: [
        M("A-Town Down", "A-Town Down DDT; Lifting DDT", "cutter", "Finalizador em que Theory ergue o oponente e o gira para derrubá-lo de rosto na lona."),
        M("ATL", "Austin Theory Launcher", "aerial", "Salto aéreo com impulso nas cordas para surpreender o adversário de pé.")
      ],
      signatures: [
        M("Springboard Spanish Fly", "Spanish Fly", "aerial", "Suplex em pé com impulso das cordas, girando o oponente no ar."),
        M("Superkick", "Thrust Kick", "kick", "Chute rápido no queixo para interromper a investida do rival."),
        M("Roll-Up", "Rolling Roll-Up", "slam", "Rolamento técnico usado como contra-ataque para tentar a contagem."),
        M("DDT", "Snap DDT", "ddt", "DDT rápido para desacelerar o ritmo do combate.")
      ]
    },
    "Joe Hendry": {
      finishers: [
        M("Standing Ovation", "Lifting DDT; Hendry's Ovation", "ddt", "Finalizador em que Hendry ergue o adversário e o derruba em DDT, celebrado pela plateia."),
        M("Freestyle Slam", "Belly-to-Belly Slam", "slam", "Queda de força que aproveita o apoio do público antes do golpe final.")
      ],
      signatures: [
        M("Dropkick", "Running Dropkick", "kick", "Dropkick em corrida para derrubar o oponente no canto."),
        M("Belly-to-Belly Suplex", "Overhead Belly-to-Belly", "suplex", "Suplex que arremessa o rival de costas no centro do ringue."),
        M("Falling Clothesline", "Clothesline", "strike", "Clothesline em corrida com queda para os dois lados.")
      ]
    },
    "Bronson Reed": {
      finishers: [
        M("Tsunami", "Diving Splash; Top Rope Splash", "splash", "Salto da terceira corda com o corpo inteiro do peso de Bronson Reed caindo sobre o adversário.")
      ],
      signatures: [
        M("Sitout Powerbomb", "Powerbomb", "powerbomb", "Powerbomb sentada que dobra o rival ao meio."),
        M("Death Valley Driver", "Spinning Death Valley Driver", "driver", "Driver em que Bronson gira o oponente antes de derrubá-lo de costas."),
        M("Running Senton", "Senton Splash", "splash", "Salto de costas em corrida esmagando o adversário no chão.")
      ]
    },
    "Rusev": {
      finishers: [
        M("Accolade", "The Accolade; Camel Clutch", "submission", "Chave de camelo aplicada nas costas do adversário, forçando a desistência ou a lesão."),
        M("Machka Kick", "Matchka Kick; Superkick", "kick", "Chute alto no rosto do rival em corrida, marca registrada de Rusev.")
      ],
      signatures: [
        M("Belly-to-Belly Suplex", "Overhead Belly-to-Belly", "suplex", "Suplex de força que arremessa o adversário de costas."),
        M("Big Splash", "Splash", "splash", "Salto de corpo inteiro sobre o rival caído no canto."),
        M("Powerslam", "Fallaway Slam", "slam", "Queda de força que ergue o oponente e o projeta para trás.")
      ]
    },
    "Otis": {
      finishers: [
        M("Caterpillar", "Caterpillar Elbow Drop", "aerial", "Cotovelada saltando após a 'caminhada da lagarta' pelo ringue, imitando o gesto de Hulk Hogan e Randy Savage."),
        M("World's Strongest Slam", "Big Man Slam; Standing Powerslam", "slam", "Queda de força em que Otis ergue o oponente e o esmaga contra a lona.")
      ],
      signatures: [
        M("Running Body Splash", "Splash", "splash", "Salto de barriga em corrida contra o adversário no canto."),
        M("Double Chop", "Double Hand Chop", "strike", "Dois golpes com as mãos abertas no peito do rival."),
        M("Powerslam", "Military Press Slam", "slam", "Ergue o oponente e o projeta de costas na lona.")
      ]
    },
    "Akira Tozawa": {
      finishers: [
        M("Top Rope Senton", "Diving Senton", "aerial", "Salto de costas da terceira corda para esmagar o adversário caído.")
      ],
      signatures: [
        M("Shining Wizard", "High Knee Strike", "kick", "Joelhada em corrida contra a cabeça do rival apoiado em um joelho."),
        M("German Suplex", "Deadlift German Suplex", "suplex", "Suplex alemão erguendo o oponente pela cintura."),
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira o adversário no ar.")
      ]
    },
    "JD McDonagh": {
      finishers: [
        M("Devlin Side", "Lifting Inverted DDT; Devlin's Side", "driver", "Finalizador em que JD ergue o adversário de cabeça para baixo e o projeta em DDT invertido.")
      ],
      signatures: [
        M("Moonsault", "Top Rope Moonsault", "moonsault", "Mortal para trás da terceira corda com a precisão técnica de JD."),
        M("Corkscrew Senton", "Twisting Senton", "senton", "Senton com giro no ar para dificultar a esquiva."),
        M("Surfboard", "Romero Surfboard", "submission", "Chave nas costas que puxa os braços e as pernas do rival ao mesmo tempo.")
      ]
    },
    "Liv Morgan": {
      finishers: [
        M("ObLIVion", "Springboard Flatliner; Flatliner", "cutter", "Liv apoia os pés nas cordas e puxa a cabeça da adversária contra a lona em um flatliner acrobático."),
        M("Codebreaker", "Double Knee Facebreaker", "strike", "Joelhada dupla no rosto aplicada como contra-ataque.")
      ],
      signatures: [
        M("Sunset Flip Powerbomb", "Sunset Flip", "slam", "Rolamento de pôr do sol que termina com um powerbomb."),
        M("Springboard Moonsault", "Top Rope Moonsault", "moonsault", "Mortal saltando das cordas sobre a adversária caída."),
        M("Running Knee Strike", "Knee Strike", "kick", "Joelhada em corrida no canto do ringue.")
      ]
    },
    "Iyo Sky": {
      finishers: [
        M("Over the Moonsault", "Moonsault; Top Rope Moonsault", "moonsault", "Mortal para trás da terceira corda com a marca registrada de Iyo Sky na WWE.")
      ],
      signatures: [
        M("Meteora", "Diving Double Knee Drop", "aerial", "Joelhadas duplas saltando sobre a adversária apoiada nas cordas."),
        M("Shooting Star Press", "Shooting Star", "senton", "Mortal para trás de pé, caindo de peito sobre o rival."),
        M("German Suplex", "Bridging German Suplex", "suplex", "Suplex alemão com ponte para tentar a contagem."),
        M("Corkscrew Moonsault", "Moonsault", "moonsault", "Mortal com giro extra para surpreender a defensora.")
      ]
    },
    "Rhea Ripley": {
      finishers: [
        M("Riptide", "Pumphandle Powerbomb; Pumphandle Slam", "powerbomb", "Powerbomb com pegada pumphandle que ergue a oponente bem acima da linha do ombro antes do impacto."),
        M("Prism Trap", "Inverted Cloverleaf; Prism Lock", "submission", "Chave de perna e lombar em pé usada para forçar desistências.")
      ],
      signatures: [
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida para derrubar a adversária."),
        M("Northern Lights Suplex", "Bridging Northern Lights Suplex", "suplex", "Suplex com ponte para tentar a contagem."),
        M("Headbutt", "Ripley Headbutt", "strike", "Cabeçada para atordoar a rival antes da finalização."),
        M("Riptide Suplex", "German Suplex", "suplex", "Suplex alemão usando a força para preparar o Riptide.")
      ]
    },
    "Bianca Belair": {
      finishers: [
        M("KOD", "Kiss of Death; Argentine Facebuster", "slam", "Belair ergue a oponente em rack nos ombros e a gira em um facebuster explosivo.")
      ],
      signatures: [
        M("450 Splash", "Top Rope 450; Springboard 450", "aerial", "Salto com giro de 450 graus antes do impacto sobre a adversária."),
        M("Spear", "Running Spear", "spear", "Spear em corrida no centro do ringue."),
        M("Glam Slam", "Sitout Powerbomb", "powerbomb", "Powerbomb sentada para preparar o KOD."),
        M("Hair Whip", "Hair Pull Whip; Hair Toss", "strike", "Golpe com a trança para desequilibrar a oponente.")
      ]
    },
    "Becky Lynch": {
      finishers: [
        M("Dis-arm-her", "Armbar; Fujiwara Armbar", "submission", "Chave de braço em pé ou no solo que força a desistência da adversária."),
        M("Manhandle Slam", "Rock Bottom; Urinagi", "slam", "Queda de costas em que Becky ergue a rival e a projeta com força contra a lona.")
      ],
      signatures: [
        M("Bexploder Suplex", "Exploder Suplex", "suplex", "Suplex explosivo que arremessa a adversária de costas."),
        M("Thesz Press", "Flying Thesz Press", "strike", "Salto com socos contra a adversária após corrida nas cordas."),
        M("Springboard Leg Drop", "Leg Drop", "aerial", "Salto com perna estendida da terceira corda.")
      ]
    },
    "Bayley": {
      finishers: [
        M("Rose Plant", "Lifting Inverted DDT; Rose Plant DDT", "ddt", "Finalizador em que Bayley ergue a adversária de cabeça para baixo e a derruba em DDT."),
        M("Bayley-to-Belly", "Belly-to-Belly Suplex; Hug-Plex", "suplex", "Suplex barriga contra barriga que se tornou símbolo da fase Hugger de Bayley.")
      ],
      signatures: [
        M("Meteora", "Diving Double Knee Drop", "aerial", "Joelhadas duplas saltando sobre a adversária nas cordas."),
        M("Diving Elbow Drop", "Top Rope Elbow Drop", "aerial", "Cotovelada saltando da terceira corda."),
        M("Corner Stomp", "Running Stomp", "stomp", "Pisada em corrida contra a adversária no canto do ringue.")
      ]
    },
    "AJ Lee": {
      finishers: [
        M("Black Widow", "Octopus Hold; Black Widow Submission", "submission", "Chave de polvo aplicada em pé, torcendo o pescoço e os braços da adversária."),
        M("Shining Wizard", "High Knee Strike", "kick", "Joelhada em corrida contra a cabeça da rival apoiada em um joelho.")
      ],
      signatures: [
        M("Octopus Stretch", "Octopus Hold", "submission", "Variação de submissão que puxa o braço e a perna da adversária."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Tornado DDT", "Tilt-a-Whirl DDT", "ddt", "DDT giratório executado com o impulso do corpo.")
      ]
    },
    "Stephanie Vaquer": {
      finishers: [
        M("Dragon Suplex", "Bridging Dragon Suplex", "suplex", "Suplex alemão com ponte e pegada de dragão, uma das finalizações mais técnicas do elenco."),
        M("Metamorphosis", "Modified STF; Vaquer Clutch", "submission", "Submissão que prende o pescoço e o tronco da adversária no solo.")
      ],
      signatures: [
        M("Gory Special", "Gory Especial", "submission", "Chave em que a adversária é erguida de costas e dobrada sobre os ombros."),
        M("Diving Moonsault", "Top Rope Moonsault", "moonsault", "Mortal da terceira corda para atingir a adversária caída."),
        M("Headscissors Takedown", "Hurricanrana", "aerial", "Tesoura de cabeça que derruba a oponente com giro.")
      ]
    },
    "Raquel Rodriguez": {
      finishers: [
        M("Tejana Bomb", "One-Handed Powerbomb; Tejana Powerbomb", "powerbomb", "Powerbomb erguendo a adversária com um braço e projetando-a de costas na lona."),
        M("Chingona Bomb", "Running Powerbomb", "powerbomb", "Powerbomb em corrida contra a adversária no canto.")
      ],
      signatures: [
        M("Fallaway Slam", "Backward Slam; Fallaway Throw", "slam", "Queda de força que ergue a rival e a atira para trás."),
        M("Running Boot", "Big Boot", "kick", "Chute em corrida para derrubar a oponente."),
        M("Chokeslam", "One-Handed Chokeslam", "slam", "Chokeslam aplicado com uma mão só."),
        M("Tejana Suplex", "Belly-to-Belly Suplex", "suplex", "Suplex de força para preparar a Tejana Bomb.")
      ]
    },
    "Roxanne Perez": {
      finishers: [
        M("Pop Rox", "Pop Rox Cutter", "cutter", "Finalizador em que Roxanne salta e puxa a cabeça da adversária contra a lona."),
        M("Code Red", "Sunset Flip Powerbomb", "slam", "Rolamento de pôr do sol que termina com um powerbomb.")
      ],
      signatures: [
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Russian Leg Sweep", "Russian Legsweep; Side Russian Leg Sweep", "strike", "Varrida que derruba a adversária de costas."),
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira a oponente no ar.")
      ]
    },
    "Lyra Valkyria": {
      finishers: [
        M("Nightwing", "Bridging Northern Lights Suplex; Nightwing Suplex", "suplex", "Suplex com ponte que mantém a adversária imobilizada para a contagem."),
        M("Corkscrew Moonsault", "Top Rope Moonsault", "moonsault", "Mortal com giro da terceira corda.")
      ],
      signatures: [
        M("Diving Moonsault", "Moonsault", "moonsault", "Mortal para trás saltando das cordas."),
        M("Northern Lights Suplex", "Bridging Suplex", "suplex", "Suplex com ponte para tentar a contagem.")
      ]
    },
    "Asuka": {
      finishers: [
        M("Asuka Lock", "Crossface Chickenwing; Body Scissored Chickenwing", "submission", "Submissão que prende o rosto e o braço da adversária, forçando a desistência."),
        M("Empress Impact", "Roundhouse Kick; Spin Kick", "kick", "Chute giratório de alta velocidade na cabeça da rival.")
      ],
      signatures: [
        M("Shining Wizard", "High Knee Strike", "kick", "Joelhada em corrida contra a cabeça da oponente."),
        M("German Suplex", "Release German Suplex", "suplex", "Suplex alemão que arremessa a adversária de costas."),
        M("Running Hip Attack", "Hip Attack", "strike", "Ataque de quadril em corrida contra a adversária nas cordas."),
        M("Flying Armbar", "Diving Armbar", "submission", "Chave de braço voadora aplicada diretamente das cordas.")
      ]
    },
    "Naomi": {
      finishers: [
        M("Rear View", "Running Hip Attack; Rear View Hip Attack", "strike", "Golpe de quadril em corrida contra a adversária que vem na direção contrária."),
        M("Feel the Glow", "Split-Legged Moonsault; Springboard Moonsault", "moonsault", "Mortal saltando das cordas com as pernas abertas, marca registrada de Naomi.")
      ],
      signatures: [
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Headscissors Takedown", "Hurricanrana", "aerial", "Tesoura de cabeça que derruba a oponente com giro."),
        M("Springboard Leg Drop", "Leg Drop", "aerial", "Salto com perna estendida da terceira corda.")
      ]
    },
    "Lola Vice": {
      finishers: [
        M("Spinning Backfist", "Spinning Back Fist; Lola Vice Backfist", "punch", "Golpe giratório com as costas da mão que nocaqueia a adversária de pé."),
        M("Rear Naked Choke", "Lola Vice Choke", "choke", "Estrangulamento pelas costas que força a desistência.")
      ],
      signatures: [
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira a oponente no ar."),
        M("Roundhouse Kick", "Head Kick", "kick", "Chute giratório alto na cabeça da rival."),
        M("Armbar", "Flying Armbar", "submission", "Chave de braço aplicada no solo.")
      ]
    },
    "Ivy Nile": {
      finishers: [
        M("Nile Rear Naked Choke", "Rear Naked Choke; RNC", "choke", "Estrangulamento pelas costas com o corpo travado ao redor da adversária."),
        M("Diving Headbutt", "Top Rope Headbutt", "aerial", "Cabeçada saltando da terceira corda.")
      ],
      signatures: [
        M("German Suplex", "Bridging German Suplex", "suplex", "Suplex alemão com ponte para tentar a contagem."),
        M("Powerbomb", "Sitout Powerbomb", "powerbomb", "Powerbomb usada para preparar a submissão final."),
        M("Dragon Suplex", "Dragonscrew Suplex", "suplex", "Suplex técnico que mantém o controle das costas da adversária.")
      ]
    },
    "Maxxine Dupri": {
      finishers: [
        M("Alabama Slam", "Double Leg Slam; Double Leg Drop", "slam", "Queda em que Maxxine ergue a adversária pelas pernas e a bate de costas na lona.")
      ],
      signatures: [
        M("Dropkick", "Running Dropkick", "kick", "Dropkick em corrida contra a adversária."),
        M("Bridging Suplex", "Northern Lights Suplex", "suplex", "Suplex com ponte para tentar a contagem."),
        M("Rolling Senton", "Senton", "splash", "Salto de costas sobre a oponente caída.")
      ]
    },
    "Natalya": {
      finishers: [
        M("Sharpshooter", "Scorpion Deathlock; Scorpion Hold", "submission", "Chave em formato de escorpião que puxa as pernas e a lombar da adversária."),
        M("Hart Attack", "Hart Attack Clothesline", "strike", "Clothesline em corrida que homenageia a dupla Hart Foundation.")
      ],
      signatures: [
        M("Swinging Neckbreaker", "Spinning Neckbreaker; Swing Neckbreaker", "cutter", "Neckbreaker giratório que puxa a cabeça da adversária e a derruba de costas."),
        M("German Suplex", "Bridging German Suplex", "suplex", "Suplex alemão com ponte para tentar a contagem."),
        M("Discus Clothesline", "Spinning Discus Clothesline; Discus Lariat", "strike", "Clothesline com giro de 360 graus."),
        M("Double Underhook Suplex", "Butterfly Suplex", "suplex", "Suplex com os braços da adversária presos.")
      ]
    },
    "Sami Zayn": {
      finishers: [
        M("Helluva Kick", "Running Big Boot; Corner Kick", "kick", "Chute em velocidade máxima com o oponente encurralado no canto do ringue."),
        M("Blue Thunder Bomb", "Spinning Sitout Powerbomb", "powerbomb", "Powerbomb giratória sentada que costuma arrancar contagens dramáticas.")
      ],
      signatures: [
        M("Exploder Suplex", "Corner Exploder; Tornado Exploder", "suplex", "Suplex explosivo que arremessa o rival contra os protetores do canto para preparar o Helluva Kick."),
        M("Tornado DDT", "Hurricane DDT; Twisting DDT", "ddt", "DDT giratório executado com o impulso das cordas."),
        M("Sunset Flip Powerbomb", "Sunset Flip", "slam", "Rolamento de pôr do sol que termina em powerbomb.")
      ]
    },
    "Trick Williams": {
      finishers: [
        M("Trick Shot", "High Knee Strike; Trick Shot Knee", "kick", "Joelhada em corrida no queixo do adversário, marca registrada de Trick Williams.")
      ],
      signatures: [
        M("Running Knee Strike", "Shining Wizard", "kick", "Joelhada em corrida contra a cabeça do rival."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Spinning Neckbreaker", "Neckbreaker", "cutter", "Neckbreaker giratório para interromper o oponente.")
      ]
    },
    "Tama Tonga": {
      finishers: [
        M("Gun Stun", "Jumping Cutter; Gun Stun Cutter", "cutter", "Cutter em salto que surpreende o adversário em qualquer posição do ringue.")
      ],
      signatures: [
        M("Diving Headbutt", "Top Rope Headbutt", "aerial", "Cabeçada saltando da terceira corda."),
        M("Stinger Splash", "Running Splash", "splash", "Salto de corpo inteiro contra o adversário no canto."),
        M("Supreme Flow", "Diving Splash", "aerial", "Salto para fora do ringue atingindo os rivais no apron.")
      ]
    },
    "Talla Tonga": {
      finishers: [
        M("Samoan Splash", "Top Rope Splash; Big Splash", "splash", "Salto da terceira corda com o corpo inteiro sobre o adversário caído."),
        M("Gun Stun", "Jumping Cutter", "cutter", "Cutter em salto que derruba o oponente de rosto na lona.")
      ],
      signatures: [
        M("Headbutt", "Samoan Headbutt", "strike", "Cabeçada para atordoar o rival antes do golpe final."),
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida para derrubar o adversário."),
        M("Chokeslam", "One-Handed Chokeslam", "slam", "Chokeslam de força que ergue o oponente pelo pescoço.")
      ]
    },
    "Cody Rhodes": {
      finishers: [
        M("Cross Rhodes", "Rolling Cutter; The Finale", "cutter", "Golpe principal de Cody desde sua primeira passagem pela WWE: segura o oponente em inverted facelock e gira 180° derrubando-o de rosto na lona. Em lutas grandes, costuma aplicar três seguidos.")
      ],
      signatures: [
        M("Disaster Kick", "Beautiful Disaster", "kick", "Chute giratório após impulso na segunda corda; recebeu o nome Beautiful Disaster nos tempos de 'Dashing' Cody Rhodes."),
        M("Bionic Elbow", "Dusty Rhodes Bionic Elbow", "strike", "Homenagem direta ao pai, Dusty Rhodes, precedida por jabs rápidos."),
        M("Cody Cutter", "Springboard Cutter", "cutter", "Cutter aéreo que prepara o Cross Rhodes.")
      ]
    },
    "CM Punk": {
      finishers: [
        M("GTS (Go To Sleep)", "Go To Sleep; originalmente criado por KENTA", "kick", "Punk ergue o oponente nos ombros em fireman's carry e o solta acertando uma joelhada no rosto na descida."),
        M("Anaconda Vise", "Anaconda Vice", "submission", "Chave de braço e pescoço aplicada no solo, muito usada em finais por desistência.")
      ],
      signatures: [
        M("Running Knee Strike + Bulldog", "Corner Knee / Bulldog", "strike", "Sequência clássica de joelhada no canto seguida de bulldog no centro do ringue."),
        M("Arm Drag", "Arm Drag Takeover", "slam", "Queda técnica que puxa o braço do oponente e o derruba de costas."),
        M("Diving Elbow Drop", "Top Rope Elbow Drop", "aerial", "Cotovelada saltando da terceira corda, inspirada em Bret Hart e Randy Savage.")
      ]
    },
    "Randy Orton": {
      finishers: [
        M("RKO", "Jumping Cutter; derivado do Diamond Cutter", "cutter", "Um dos finishers mais icônicos da história da WWE, aplicado 'out of nowhere' em qualquer ângulo ou como contra-ataque aéreo."),
        M("Punt Kick", "Running Punt Kick", "kick", "Chute em corrida direto na cabeça do adversário ajoelhado.")
      ],
      signatures: [
        M("Elevated DDT", "Rope-Hung DDT; Vintage Orton", "ddt", "DDT com as pernas do adversário presas na segunda corda, preparando o terreno para o RKO."),
        M("Scoop Powerslam", "Snap Powerslam", "slam", "Queda de costas executada após passar por baixo do oponente."),
        M("RKO Outta Nowhere", "Jumping Cutter", "cutter", "RKO aplicado como contra-ataque aéreo.")
      ]
    },
    "Gunther": {
      finishers: [
        M("Powerbomb", "The Last Symphony; Golden Bomb", "powerbomb", "Powerbomb seca e de alto impacto aplicada após desgastar o adversário com chops."),
        M("Sleeper Hold", "Rear Naked Choke; Gunther Sleeper", "choke", "Estrangulamento aplicado até o oponente perder a consciência ou desistir.")
      ],
      signatures: [
        M("Knife-Edge Chop", "Ring General Chop", "strike", "Golpes abertos no peito que ecoam pela arena e minam a resistência do rival."),
        M("Diving Splash", "Top Rope Splash", "splash", "Salto da terceira corda usando todo o peso corporal."),
        M("Dropkick", "Running Dropkick", "kick", "Dropkick em corrida para derrubar o adversário."),
        M("Boston Crab", "Single Leg Boston Crab", "submission", "Chave nas costas e na perna do oponente para preparar o Sleeper Hold.")
      ]
    },
    "Kevin Owens": {
      finishers: [
        M("Stunner", "Stone Cold Stunner", "strike", "Stunner de Kevin Owens, adotado após sua rivalidade com Stone Cold Steve Austin."),
        M("Pop-up Powerbomb", "Pop-Up Sitout Powerbomb; Pop-Up Bomb", "powerbomb", "Powerbomb em que Owens lança o rival para cima e o recebe de volta com o golpe."),
        M("Package Piledriver", "Sitout Piledriver; Package Driver", "driver", "Piledriver empacotado usado em momentos especiais.")
      ],
      signatures: [
        M("Frog Splash", "Top Rope Frog Splash", "splash", "Salto da terceira corda com o corpo estendido."),
        M("Moonsault", "Top Rope Moonsault", "moonsault", "Mortal para trás da terceira corda."),
        M("Cannonball", "Running Senton", "splash", "Salto de corpo inteiro contra o rival no canto."),
        M("Superkick", "Thrust Kick", "kick", "Chute rápido no queixo para preparar o Stunner.")
      ]
    },
    "Drew McIntyre": {
      finishers: [
        M("Claymore Kick", "Claymore; Running Single-Leg Dropkick", "kick", "Chute frontal em corrida com uma perna estendida; surgiu de um acidente bem-sucedido em combate e virou sua marca registrada."),
        M("Future Shock DDT", "Double Underhook DDT (The Chosen One)", "ddt", "Seu primeiro finisher na WWE durante a fase 'The Chosen One'.")
      ],
      signatures: [
        M("Glasgow Kiss", "Running Headbutt", "strike", "Cabeçada em velocidade para atordoar o rival antes da contagem para o Claymore.")
      ]
    },
    "Finn Bálor": {
      finishers: [
        M("Coup de Grâce", "Top Rope Stomp; Double Foot Stomp", "stomp", "Pisada com os dois pés saltando da terceira corda sobre o adversário caído."),
        M("1916", "Reverse Bloody Sunday; Lifting Reverse DDT", "ddt", "DDT invertido em que Finn ergue o rival de cabeça para baixo e o derruba."),
        M("Bloody Sunday", "Lifting Single Underhook DDT", "ddt", "DDT com gancho no braço, usado como finalização na fase Demon.")
      ],
      signatures: [
        M("Sling Blade", "Running Sling Blade", "strike", "Giro com o braço do oponente para derrubá-lo de costas."),
        M("Shotgun Dropkick", "Dropkick", "kick", "Dropkick com os dois pés contra o peito do rival no canto.")
      ]
    },
    "Damian Priest": {
      finishers: [
        M("South of Heaven", "Rolling Cutter; Reckoning", "cutter", "Cutter giratório em salto que surpreende o oponente de qualquer ângulo."),
        M("Razor's Edge", "Crucifix Powerbomb; Crucifix Bomb", "slam", "Queda em que Priest ergue o rival de bruços acima dos ombros e o projeta para trás.")
      ],
      signatures: [
        M("Broken Arrow", "Sitout Suplex Slam", "slam", "Suplex em salto que termina com o oponente sentado na lona."),
        M("Roundhouse Kick", "Spin Kick", "kick", "Chute giratório alto na cabeça do rival."),
        M("Falcon Arrow", "Superplex into Falcon Arrow", "slam", "Superplex emendado com Falcon Arrow.")
      ]
    },
    "Carmelo Hayes": {
      finishers: [
        M("Nothing But Net", "Top Rope Leg Drop; Diving Leg Drop", "aerial", "Salto da terceira corda com a perna estendida sobre a cabeça do adversário."),
        M("Fade Away", "Jumping Cutter; Fade Away Cutter", "cutter", "Cutter em salto que puxa a cabeça do rival contra a lona.")
      ],
      signatures: [
        M("Springboard DDT", "Springboard Tornado DDT", "ddt", "DDT giratório emendado após o impulso nas cordas."),
        M("Springboard Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Tornado DDT", "Tilt-a-Whirl DDT", "ddt", "DDT giratório que prepara o Nothing But Net.")
      ]
    },
    "Shinsuke Nakamura": {
      finishers: [
        M("Kinshasa", "Boma Ye; Bomaye; Running Knee Strike", "kick", "Joelhada em corrida que acerta em cheio o rosto do adversário, conhecida antes como Boma Ye."),
        M("Landslide", "Modified Fisherman's Suplex", "suplex", "Suplex em queda lateral usado como finalização alternativa.")
      ],
      signatures: [
        M("Reverse Exploder", "Reverse Exploder Suplex", "suplex", "Suplex explosivo invertido que arremessa o rival de costas."),
        M("Shining Wizard", "High Knee Strike", "kick", "Joelhada em corrida contra a cabeça do oponente."),
        M("Good Vibrations", "Corner Boot", "strike", "Chute no peito do adversário no canto, provocando a plateia.")
      ]
    },
    "The Miz": {
      finishers: [
        M("Skull-Crushing Finale", "Full Nelson Facebuster", "slam", "Facebuster com o pescoço do adversário preso por trás, finalização clássica de The Miz."),
        M("Figure Four Leglock", "Figure-Four Leglock", "submission", "Chave em quatro nas pernas que força a desistência.")
      ],
      signatures: [
        M("Awesome Clothesline", "Corner Clothesline", "strike", "Clothesline em corrida no canto do ringue."),
        M("Yes Kicks", "Daniel Bryan Kicks", "kick", "Sequência de chutes no peito do adversário, homenagem a Daniel Bryan."),
        M("Diving Double Axe Handle", "Top Rope Double Axe Handle", "aerial", "Golpe com os dois punhos saltando da terceira corda.")
      ]
    },
    "Rey Fénix": {
      finishers: [
        M("Fire Driver", "Inverted Sitout Suplex Driver", "driver", "Driver acrobático em que Fénix ergue o rival de cabeça para baixo e o projeta sentado.")
      ],
      signatures: [
        M("Black Arrow", "Springboard Moonsault", "moonsault", "Mortal para trás saltando das cordas com precisão aérea."),
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira o adversário no ar."),
        M("Springboard Senton", "Springboard Senton Bomb", "senton", "Senton saltando das cordas sobre o rival caído."),
        M("619", "Tiger Feint Kick", "kick", "Chute giratório nas costas do adversário preso nas cordas.")
      ]
    },
    "Axiom": {
      finishers: [
        M("Golden Ratio", "Bridging Octopus Stretch; Axiom Submission", "submission", "Submissão técnica que dobra o corpo do adversário e puxa braços e pernas ao mesmo tempo.")
      ],
      signatures: [
        M("Spanish Fly", "Standing Moonsault Suplex", "aerial", "Suplex em pé com mortal para frente, girando o oponente no ar."),
        M("Superkick", "Thrust Kick", "kick", "Chute rápido no queixo do adversário."),
        M("Standing Shooting Star Press", "Shooting Star Press", "senton", "Mortal para trás de pé sobre o oponente caído.")
      ]
    },
    "Nathan Frazer": {
      finishers: [
        M("Phoenix Splash", "Top Rope Phoenix Splash", "moonsault", "Mortal com giro de 450 graus e meio da terceira corda, um dos saltos mais difíceis do wrestling.")
      ],
      signatures: [
        M("Springboard Cutter", "Slingshot Cutter; Rope-Assisted Cutter", "cutter", "Cutter saltando das cordas para surpreender o rival."),
        M("Standing Shooting Star Press", "Shooting Star Press", "senton", "Mortal para trás executado de pé."),
        M("Superkick", "Thrust Kick", "kick", "Chute rápido no queixo para preparar o Phoenix Splash.")
      ]
    },
    "Erik": {
      finishers: [
        M("Viking Experience", "Powerbomb Splash Combo; Viking Powerbomb", "slam", "Finalização em dupla dos Viking Raiders: Erik ergue e projeta o oponente enquanto Ivar salta com um splash.")
      ],
      signatures: [
        M("Diving Headbutt", "Top Rope Headbutt", "aerial", "Cabeçada saltando da terceira corda."),
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida para derrubar o adversário."),
        M("Double Axe Handle", "Diving Double Axe Handle", "aerial", "Golpe com os dois punhos saltando das cordas.")
      ]
    },
    "Ivar": {
      finishers: [
        M("Viking Experience", "Powerbomb Splash Combo; Viking Powerbomb", "slam", "Finalização em dupla dos Viking Raiders: Ivar salta com um splash enquanto Erik projeta o oponente.")
      ],
      signatures: [
        M("Diving Headbutt", "Top Rope Headbutt", "aerial", "Cabeçada saltando da terceira corda."),
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida para derrubar o adversário."),
        M("Double Axe Handle", "Diving Double Axe Handle", "aerial", "Golpe com os dois punhos saltando das cordas."),
        M("Splash", "Running Splash", "splash", "Salto de corpo inteiro contra o rival no canto.")
      ]
    },
    "Elton Prince": {
      finishers: [
        M("Spilt Milk", "Springboard Leg Drop; Pretty Deadly Combo", "aerial", "Finalização em dupla do Pretty Deadly: Elton salta das cordas com um leg drop enquanto Kit segura o oponente.")
      ],
      signatures: [
        M("Springboard Clothesline", "Slingshot Clothesline; Rope-Assisted Clothesline", "strike", "Clothesline saltando das cordas."),
        M("Dropkick", "Running Dropkick", "kick", "Dropkick em corrida contra o adversário."),
        M("Double Axe Handle", "Top Rope Double Axe Handle", "aerial", "Golpe com os dois punhos saltando das cordas.")
      ]
    },
    "Kit Wilson": {
      finishers: [
        M("Spilt Milk", "Springboard Leg Drop; Pretty Deadly Combo", "aerial", "Finalização em dupla do Pretty Deadly: Kit segura o oponente enquanto Elton salta com o leg drop.")
      ],
      signatures: [
        M("Springboard Clothesline", "Slingshot Clothesline; Rope-Assisted Clothesline", "strike", "Clothesline saltando das cordas."),
        M("Dropkick", "Running Dropkick", "kick", "Dropkick em corrida contra o adversário."),
        M("Double Axe Handle", "Top Rope Double Axe Handle", "aerial", "Golpe com os dois punhos saltando das cordas.")
      ]
    },
    "Johnny Gargano": {
      finishers: [
        M("One Final Beat", "Slingshot DDT; One Final Beat DDT", "ddt", "DDT em que Johnny segura a cabeça do rival e cai para trás com força total."),
        M("Garga-No Escape", "Gargano Escape; Crossface Chickenwing", "submission", "Submissão que prende o braço e o rosto do adversário no solo.")
      ],
      signatures: [
        M("La Mistica", "La Mística; La Mistica Takedown", "slam", "Queda técnica em que Gargano gira o oponente e o derruba de costas."),
        M("Slingshot Spear", "Springboard Spear; Rope-Assisted Spear", "spear", "Spear executado com o impulso das cordas."),
        M("Superkick", "Thrust Kick", "kick", "Chute rápido no queixo do adversário.")
      ]
    },
    "R-Truth": {
      finishers: [
        M("Truth or Consequences", "Jumping Reverse STO; Reverse STO", "cutter", "Golpe em que R-Truth salta e puxa a cabeça do adversário para trás, derrubando-o de costas."),
        M("Five Knuckle Shuffle", "Five-Knuckle Shuffle; Knuckle Shuffle", "strike", "Soco no ar seguido de queda da mão fechada sobre o rosto do rival caído, homenagem a John Cena.")
      ],
      signatures: [
        M("Scissors Kick", "Scissor Kick; Split-Legged High Kick", "kick", "Chute em tesoura na parte de trás da cabeça do adversário curvado."),
        M("Suplex", "Vertical Suplex", "suplex", "Suplex vertical clássico usado para castigar o pescoço e preparar o golpe final."),
        M("What's Up?", "Diving Headbutt", "aerial", "Cabeçada saltando das cordas após o tradicional grito 'What's up?'.")
      ]
    },
    "Baron Corbin": {
      finishers: [
        M("End of Days", "Twisting STO; Spinning STO", "slam", "Queda em que Corbin segura o braço do adversário, gira o corpo e o bate de costas na lona."),
        M("Deep Six", "Deep Six Slam; Spinning Body Slam", "slam", "Queda giratória em que Corbin gira o oponente pela cabeça e o projeta de costas.")
      ],
      signatures: [
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida para derrubar o adversário."),
        M("Clothesline", "Running Clothesline", "strike", "Clothesline em corrida no centro do ringue."),
        M("Chokeslam", "One-Handed Chokeslam", "slam", "Chokeslam que ergue o rival pelo pescoço.")
      ]
    },
    "Angel": {
      finishers: [
        M("Wing Clipper", "Double Underhook Facebuster; Butterfly Facebuster", "slam", "Facebuster em que Angel prende os dois braços do rival e o derruba de rosto na lona."),
        M("Double Dropkick", "Dual Dropkick", "kick", "Dropkick em dupla com Berto para derrubar o adversário.")
      ],
      signatures: [
        M("Superkick", "Thrust Kick", "kick", "Chute rápido no queixo do adversário."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Double Knee Strike", "Double Knee", "kick", "Joelhadas duplas contra o rival no canto.")
      ]
    },
    "Berto": {
      finishers: [
        M("Wing Clipper", "Double Underhook Facebuster; Butterfly Facebuster", "slam", "Facebuster em que Berto prende os dois braços do rival e o derruba de rosto na lona."),
        M("Double Dropkick", "Dual Dropkick", "kick", "Dropkick em dupla com Angel para derrubar o adversário.")
      ],
      signatures: [
        M("Superkick", "Thrust Kick", "kick", "Chute rápido no queixo do adversário."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Double Knee Strike", "Double Knee", "kick", "Joelhadas duplas contra o rival no canto.")
      ]
    },
    "Tiffany Stratton": {
      finishers: [
        M("Prettiest Moonsault Ever", "Triple Jump Moonsault; PME", "moonsault", "Moonsault acrobático em três tempos saltando das cordas com precisão."),
        M("Alabama Slam", "Double Leg Slam", "slam", "Queda de costas de alto impacto para preparar o Moonsault.")
      ],
      signatures: [
        M("Handspring Elbow", "Handspring Elbow Strike", "strike", "Cotovelada após estrela no canto do ringue."),
        M("Corkscrew Moonsault", "Top Rope Moonsault", "moonsault", "Mortal com giro extra da terceira corda.")
      ]
    },
    "Jacy Jayne": {
      finishers: [
        M("Kiss the Ring", "Discus Forearm; Spinning Forearm Smash", "strike", "Golpe giratório com o antebraço que acerta o queixo da adversária em cheio.")
      ],
      signatures: [
        M("Running Boot", "Big Boot", "kick", "Chute alto em corrida contra a adversária."),
        M("Neckbreaker", "Swinging Neckbreaker", "cutter", "Neckbreaker giratório para derrubar a oponente de costas."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas.")
      ]
    },
    "Alexa Bliss": {
      finishers: [
        M("Twisted Bliss", "Springboard Moonsault; Sparkle Splash", "moonsault", "Mortal saltando das cordas com as pernas abertas, finalização mais conhecida de Alexa Bliss."),
        M("Sister Abigail", "Kiss of Death; Swinging STO", "slam", "Queda em que Alexa segura a cabeça da adversária e a derruba de rosto na lona.")
      ],
      signatures: [
        M("Insult to Injury", "Running Senton", "splash", "Salto de costas após provocar a adversária caída."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("DDT", "Snap DDT", "ddt", "DDT rápido para preparar o Twisted Bliss."),
        M("Code Red", "Sunset Flip Powerbomb", "slam", "Rolamento de pôr do sol que termina em powerbomb.")
      ]
    },
    "Tatum Paxley": {
      finishers: [
        M("Diving Moonsault", "Top Rope Moonsault; Paxley Moonsault", "moonsault", "Mortal da terceira corda com a marca acrobática de Tatum Paxley."),
        M("Paxley Cutter", "Jumping Cutter", "cutter", "Cutter em salto para surpreender a adversária.")
      ],
      signatures: [
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira a oponente no ar."),
        M("Dropkick", "Running Dropkick", "kick", "Dropkick em corrida contra a adversária."),
        M("Headscissors Takedown", "Headscissors", "aerial", "Tesoura de cabeça que derruba a oponente com giro.")
      ]
    },
    "Charlotte Flair": {
      finishers: [
        M("Figure Eight", "Figure-Eight Leglock; Elevated Figure Four", "submission", "Variação elevada do Figure Four Leglock que aumenta a pressão nas pernas e na lombar."),
        M("Natural Selection", "Forward Roll into a DDT; Rolling DDT", "ddt", "Rolamento para frente emendado em DDT, derrubando a adversária de rosto na lona.")
      ],
      signatures: [
        M("Figure Four Leglock", "Figure-Four Leglock", "submission", "Chave em quatro nas pernas para forçar a desistência."),
        M("Queen's Boot", "Big Boot", "kick", "Chute alto em corrida depois de um giro, marca registrada de Charlotte."),
        M("Spear", "Running Spear", "spear", "Spear em corrida no centro do ringue."),
        M("Moonsault", "Top Rope Moonsault", "moonsault", "Mortal para trás da terceira corda.")
      ]
    },
    "Jade Cargill": {
      finishers: [
        M("Jaded", "Sitout Inverted Driver; Jaded Driver", "driver", "Driver invertido que ergue a adversária e a projeta de cabeça contra a lona."),
        M("Pump Kick", "Running Pump Kick", "kick", "Chute em corrida com a perna estendida no peito ou no rosto da adversária.")
      ],
      signatures: [
        M("Storm", "Spinning Side Slam", "slam", "Queda giratória que projeta a oponente de costas na lona."),
        M("Tilt-a-Whirl Slam", "Tilt-a-Whirl Side Slam", "slam", "Giro com a adversária nos braços antes de derrubá-la."),
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida contra a oponente.")
      ]
    },
    "Nia Jax": {
      finishers: [
        M("Annihilator", "Sitout Senton; Diving Senton", "splash", "Salto de costas da terceira corda com todo o peso de Nia Jax sobre a adversária."),
        M("Samoan Drop", "Falling Samoan Drop", "slam", "Queda apoiando a rival nos ombros e tombando para trás com impacto.")
      ],
      signatures: [
        M("Running Splash", "Body Splash", "splash", "Salto de barriga em corrida contra a adversária no canto."),
        M("Leg Drop", "Running Leg Drop", "aerial", "Perna estendida em corrida sobre a adversária caída."),
        M("Headbutt", "Samoan Headbutt", "strike", "Cabeçada para atordoar a oponente antes do Annihilator.")
      ]
    },
    "Chelsea Green": {
      finishers: [
        M("Unprettier", "Reverse Twist of Fate; Inverted Facebuster", "slam", "Queda em que Chelsea prende os braços da adversária e a derruba de rosto na lona.")
      ],
      signatures: [
        M("Canadian Destroyer", "Flip Piledriver", "driver", "Piledriver com mortal para frente, executado com grande impacto."),
        M("Diving Senton", "Top Rope Senton", "senton", "Salto de costas da terceira corda sobre a adversária."),
        M("Figure Four Leglock", "Figure-Four Leglock", "submission", "Chave em quatro nas pernas para forçar a desistência.")
      ]
    },
    "Giulia": {
      finishers: [
        M("Northern Lights Bomb", "Sitout Northern Lights Suplex; Northern Lights Suplex Bomb", "slam", "Suplex Northern Lights sentado que dobra a adversária ao meio com impacto."),
        M("Glittering Wizard", "Modified Shining Wizard", "kick", "Joelhada em corrida contra a cabeça da adversária apoiada em um joelho.")
      ],
      signatures: [
        M("Diving Headbutt", "Top Rope Headbutt", "aerial", "Cabeçada saltando da terceira corda."),
        M("Tornado DDT", "Tilt-a-Whirl DDT", "ddt", "DDT giratório executado com o impulso das cordas."),
        M("Bridging Northern Lights Suplex", "Northern Lights Suplex", "suplex", "Suplex com ponte para tentar a contagem."),
        M("Bicycle Knee Strike", "Running Knee", "kick", "Joelhada em corrida para preparar o Northern Lights Bomb.")
      ]
    },
    "Jordynne Grace": {
      finishers: [
        M("Juggernaut Driver", "Sitout Piledriver; Grace Driver", "driver", "Piledriver sentado que ergue a adversária de cabeça para baixo e a projeta com força."),
        M("Muscle Buster", "Kinniku Buster; Muscle Buster Slam", "slam", "Suplex em que Jordynne ergue a adversária e cai sentada com ela, dobrando-a ao meio.")
      ],
      signatures: [
        M("Juggernaut Jackhammer", "Jackhammer", "slam", "Queda de força em que Jordynne ergue a adversária e a bate de costas na lona."),
        M("Vader Bomb", "Corner Splash", "splash", "Salto da segunda corda com o corpo inteiro sobre a oponente caída."),
        M("Running Back Elbow", "Back Elbow", "strike", "Cotovelada em corrida contra a adversária nas cordas.")
      ]
    },
    "Lash Legend": {
      finishers: [
        M("Big Boot", "Running Big Boot", "kick", "Chute alto em corrida que derruba a adversária com facilidade."),
        M("Pumphandle Slam", "Pumphandle Drop; Pumphandle Powerslam", "slam", "Queda erguendo a adversária por trás e batendo-a de costas na lona.")
      ],
      signatures: [
        M("Powerbomb", "Sitout Powerbomb", "powerbomb", "Powerbomb sentada para preparar o Big Boot."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Pump Kick", "Running Pump Kick", "kick", "Chute em corrida com a perna estendida.")
      ]
    },
    "Candice LeRae": {
      finishers: [
        M("Wicked Stepsister", "Swinging Neckbreaker; Spinning Neckbreaker", "slam", "Neckbreaker giratório em que Candice controla a adversária pelas costas."),
        M("Code Red", "Sunset Flip Powerbomb", "slam", "Rolamento de pôr do sol que termina em powerbomb.")
      ],
      signatures: [
        M("Springboard Moonsault", "Top Rope Moonsault", "moonsault", "Mortal saltando das cordas sobre a adversária caída."),
        M("Bridging German Suplex", "German Suplex", "suplex", "Suplex alemão com ponte para tentar a contagem."),
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira a oponente no ar."),
        M("Running Senton", "Senton", "splash", "Salto de costas sobre a adversária caída.")
      ]
    },
    "Michin": {
      finishers: [
        M("Eat Defeat", "Modified Russian Leg Sweep; Springboard Russian Leg Sweep", "strike", "Golpe em que Michin prende a cabeça da adversária e a derruba de costas com o corpo."),
        M("Sitout Suplex Slam", "Sitout Falcon Arrow; Falcon Arrow Slam", "slam", "Suplex em salto que termina com a adversária sentada na lona.")
      ],
      signatures: [
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Hurricanrana", "Frankensteiner", "aerial", "Tesoura voadora que gira a oponente no ar."),
        M("Running Knee Strike", "Knee Strike", "kick", "Joelhada em corrida contra a adversária no canto.")
      ]
    },
    "B-Fab": {
      finishers: [
        M("B-Fab Kick", "Running Big Boot; Big Boot Kick", "kick", "Chute alto em corrida que derruba a adversária."),
        M("Flatliner", "Jumping Flatliner", "cutter", "Flatliner em salto que puxa a adversária de rosto contra a lona.")
      ],
      signatures: [
        M("Clothesline", "Running Clothesline", "strike", "Clothesline em corrida no centro do ringue."),
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Dropkick", "Running Dropkick", "kick", "Dropkick em corrida contra a adversária.")
      ]
    },
    "Piper Niven": {
      finishers: [
        M("Piper Driver", "Sitout Piledriver", "driver", "Piledriver sentado que ergue a adversária de cabeça para baixo e a projeta na lona.")
      ],
      signatures: [
        M("Viper Drop", "Running Senton", "splash", "Salto de costas em corrida sobre a adversária caída."),
        M("Big Splash", "Running Splash", "splash", "Salto de corpo inteiro contra a adversária no canto."),
        M("Michinoku Driver", "Sitout Scoop Slam", "driver", "Queda em que Piper ergue a adversária e senta com ela na lona.")
      ]
    },
    "Fallon Henley": {
      finishers: [
        M("Shining Wizard", "High Knee Strike", "kick", "Joelhada em corrida contra a cabeça da adversária apoiada em um joelho."),
        M("Faceplant", "Running Faceplant", "slam", "Queda em que Fallon prende a cabeça da adversária e a bate de rosto na lona.")
      ],
      signatures: [
        M("Diving Crossbody", "Crossbody", "aerial", "Crossbody saltando das cordas."),
        M("Pump Kick", "Running Pump Kick", "kick", "Chute em corrida com a perna estendida."),
        M("Running Knee", "Knee Strike", "kick", "Joelhada em corrida contra a adversária no canto.")
      ]
    },
    "Kiana James": {
      finishers: [
        M("401K", "Modified Half Crab; 401K Submission", "submission", "Submissão que prende a perna e a lombar da adversária no solo, forçando a desistência."),
        M("Running Boot", "Running Big Boot", "kick", "Chute alto em corrida contra a adversária.")
      ],
      signatures: [
        M("Diving Leg Drop", "Top Rope Leg Drop", "aerial", "Salto da terceira corda com a perna estendida."),
        M("Suplex", "Vertical Suplex", "suplex", "Suplex vertical clássico para preparar o 401K."),
        M("Neckbreaker", "Swinging Neckbreaker", "cutter", "Neckbreaker giratório para derrubar a adversária de costas.")
      ]
    },
    "Paige": {
      finishers: [
        M("PTO — Paige Tap Out", "PTO; Paige Tap Out", "submission", "Submissão em que Paige prende o braço e a cabeça da adversária entre as pernas, forçando a desistência."),
        M("Paige Turner", "Rampaige; Sitout Cutter", "cutter", "Cutter sentado que puxa a adversária de rosto contra a lona.")
      ],
      signatures: [
        M("Ram-Paige", "Somersault Senton", "senton", "Salto mortal para frente da terceira corda sobre a adversária caída."),
        M("Kick", "Running Big Boot", "kick", "Chute em corrida contra a adversária no canto."),
        M("Headscissors Takedown", "Hurricanrana", "aerial", "Tesoura de cabeça que derruba a oponente com giro.")
      ]
    }
  };

  const ANIM_TYPES = [
    "spear", "cutter", "stomp", "kick", "punch", "strike", "aerial", "moonsault",
    "splash", "senton", "slam", "powerbomb", "driver", "ddt", "suplex", "submission", "choke"
  ];

  function inferAnimType(moveName) {
    const m = String(moveName || "").toLowerCase();
    if (/spear|gore/.test(m)) return "spear";
    if (/stomp|curb|gr[aâ]ce/.test(m)) return "stomp";
    if (/moonsault/.test(m)) return "moonsault";
    if (/senton|shooting star|450|phoenix|swanton|frog splash|splash|elbow drop/.test(m)) return "splash";
    if (/suplex|belly-to-belly/.test(m)) return "suplex";
    if (/powerbomb|bomb|alabama slam|razor/.test(m)) return "powerbomb";
    if (/driver|piledriver/.test(m)) return "driver";
    if (/ddt|1916|bloody sunday|one final beat/.test(m)) return "ddt";
    if (/choke|vise|vice|lock|trap|clutch|hold|submission|armbar|cloverleaf|crab|accolade|escape|pto|stretch/.test(m)) return "submission";
    if (/cutter|rko|cross rhodes|oblivion|bft|stunner|flatliner|facebuster|unprettier/.test(m)) return "cutter";
    if (/punch|backfist|chop|forearm|clothesline|lariat/.test(m)) return "strike";
    if (/kick|gts|claymore|superkick|enzuigiri|boot|knee|shining|kinshasa/.test(m)) return "kick";
    if (/moonsault|splash|senton|diving|crossbody|frog|450|aerial|hurricanrana/.test(m)) return "aerial";
    return "slam";
  }

  function normalizeMove(raw) {
    if (raw && typeof raw === "object") {
      return {
        name: String(raw.name || "").trim(),
        alsoKnownAs: String(raw.alsoKnownAs || "").trim(),
        animType: ANIM_TYPES.includes(raw.animType) ? raw.animType : inferAnimType(raw.name),
        history: String(raw.history || "").trim()
      };
    }
    const name = String(raw || "").trim();
    return {
      name,
      alsoKnownAs: "",
      animType: inferAnimType(name),
      history: `Golpe registrado na ficha técnica de ${name} na WWE.`
    };
  }

  function getWrestlerMoves(name, fallbackFinishers = []) {
    const key = String(name || "").trim();
    if (WRESTLER_MOVES[key]) {
      const entry = WRESTLER_MOVES[key];
      return {
        finishers: entry.finishers.map(normalizeMove),
        signatures: (entry.signatures || []).map(normalizeMove)
      };
    }
    const cleanFinishers = (fallbackFinishers || []).filter(
      (item) => item && !/não consta|verificar|a conferir/i.test(item)
    );
    return {
      finishers: cleanFinishers.map(normalizeMove),
      signatures: []
    };
  }

  function listWrestlersWithMoves() {
    return Object.keys(WRESTLER_MOVES);
  }

  app.MOVE_ANIM_TYPES = ANIM_TYPES.slice();
  app.WRESTLER_MOVES = WRESTLER_MOVES;
  app.inferAnimType = inferAnimType;
  app.getWrestlerMoves = getWrestlerMoves;
  app.listWrestlersWithMoves = listWrestlersWithMoves;
})(window.WWEApp);
