((app) => {
  const WRESTLER_MOVES = {
    "Cody Rhodes": {
      finishers: [
        {
          name: "Cross Rhodes",
          alsoKnownAs: "Rolling Cutter / The Finale",
          animType: "cutter",
          history: "Golpe principal de Cody desde sua primeira passagem pela WWE (2008). Consiste em segurar o oponente em inverted facelock e girar 180° derrubando-o de rosto na lona. Em lutas grandes, costuma aplicar três seguidos."
        }
      ],
      signatures: [
        {
          name: "Cody Cutter",
          alsoKnownAs: "Springboard Cutter",
          animType: "cutter",
          history: "Cutter saltando das cordas, usado para virar o ritmo de combates equilibrados."
        },
        {
          name: "Disaster Kick",
          alsoKnownAs: "Beautiful Disaster",
          animType: "kick",
          history: "Chute giratório após impulso na segunda corda; recebeu o nome Beautiful Disaster nos tempos de 'Dashing' Cody Rhodes."
        },
        {
          name: "Bionic Elbow",
          alsoKnownAs: "Dusty Rhodes Bionic Elbow",
          animType: "strike",
          history: "Homenagem direta ao seu pai, Dusty Rhodes, precedida por jabs rápidos."
        }
      ]
    },
    "Roman Reigns": {
      finishers: [
        {
          name: "Spear",
          alsoKnownAs: "Ooooaaaah Spear",
          animType: "spear",
          history: "Atinge o oponente em alta velocidade com o ombro no abdômen após o grito de guerra no canto do ringue."
        },
        {
          name: "Guillotine Choke",
          alsoKnownAs: "Guillotine Submission",
          animType: "submission",
          history: "Chave de estrangulamento frontal incorporada durante a fase Tribal Chief para finalizar adversários por submissão."
        }
      ],
      signatures: [
        {
          name: "Superman Punch",
          alsoKnownAs: "Jumping Forearm / Superman Punch",
          animType: "strike",
          history: "Soco voador após engatilhar o punho, usado para preparar o Spear."
        }
      ]
    },
    "CM Punk": {
      finishers: [
        {
          name: "GTS (Go To Sleep)",
          alsoKnownAs: "Go To Sleep (originalmente de KENTA)",
          animType: "kick",
          history: "Punk ergue o oponente nos ombros (fireman's carry) e o solta acertando uma joelhada no rosto na descida."
        },
        {
          name: "Anaconda Vise",
          alsoKnownAs: "Anaconda Vice",
          animType: "submission",
          history: "Chave de braço e pescoço aplicada no solo, muito usada em finais por desistência."
        }
      ],
      signatures: [
        {
          name: "Running Knee Strike + Bulldog",
          alsoKnownAs: "Corner Knee / Bulldog",
          animType: "strike",
          history: "Sequência clássica de joelhada no córner seguida de bulldog no centro do ringue."
        }
      ]
    },
    "Seth Rollins": {
      finishers: [
        {
          name: "Stomp",
          alsoKnownAs: "Curb Stomp / Blackout / Peace of Mind",
          animType: "stomp",
          history: "Pisoteio na nuca do oponente em direção à lona. Já se chamou Blackout no início na WWE e Curb Stomp antes de ser simplificado para Stomp."
        },
        {
          name: "Pedigree",
          alsoKnownAs: "Double Underhook Facebuster",
          animType: "slam",
          history: "Golpe herdado de Triple H, usado por Rollins em momentos decisivos desde 2015."
        }
      ],
      signatures: [
        {
          name: "Falcon Arrow",
          alsoKnownAs: "Superplex into Falcon Arrow",
          animType: "slam",
          history: "Sequência atlética em que Rollins aplica um superplex da terceira corda e emenda direto no Falcon Arrow."
        }
      ]
    },
    "Rhea Ripley": {
      finishers: [
        {
          name: "Riptide",
          alsoKnownAs: "Pumphandle Powerbomb",
          animType: "slam",
          history: "Powerbomb com pegada pumphandle que ergue a oponente bem acima da linha do ombro antes do impacto."
        },
        {
          name: "Prism Trap",
          alsoKnownAs: "Inverted Cloverleaf",
          animType: "submission",
          history: "Chave de perna e lombar em pé usada para forçar desistências."
        }
      ],
      signatures: [
        {
          name: "Big Boot / Headbutt",
          alsoKnownAs: "Running Big Boot",
          animType: "kick",
          history: "Ataques de força bruta para dominar o ritmo da luta."
        }
      ]
    },
    "Gunther": {
      finishers: [
        {
          name: "Powerbomb",
          alsoKnownAs: "The Last Symphony / Golden Bomb",
          animType: "slam",
          history: "Powerbomb seca e de alto impacto aplicada após desgastar o adversário com chops."
        },
        {
          name: "Sleeper Hold",
          alsoKnownAs: "Rear Naked Choke",
          animType: "submission",
          history: "Estrangulamento aplicado até o oponente perder a consciência ou desistir."
        }
      ],
      signatures: [
        {
          name: "Knife-Edge Chop",
          alsoKnownAs: "Ring General Chop",
          animType: "strike",
          history: "Golpes abertos no peito que ecoam pela arena e minam a resistência do rival."
        },
        {
          name: "Diving Splash",
          alsoKnownAs: "Top Rope Splash",
          animType: "aerial",
          history: "Salto da terceira corda usando todo o peso corporal."
        }
      ]
    },
    "Randy Orton": {
      finishers: [
        {
          name: "RKO",
          alsoKnownAs: "Jumping Cutter (derivado do Diamond Cutter)",
          animType: "cutter",
          history: "Um dos finishers mais icônicos da história da WWE, aplicado 'out of nowhere' em qualquer ângulo ou contra-ataque aéreo."
        }
      ],
      signatures: [
        {
          name: "Elevated DDT",
          alsoKnownAs: "Rope-Hung DDT / Vintage Orton",
          animType: "slam",
          history: "DDT com as pernas do adversário presas na segunda corda, preparando o terreno para o RKO."
        }
      ]
    },
    "Liv Morgan": {
      finishers: [
        {
          name: "ObLIVion",
          alsoKnownAs: "Springboard Flatliner",
          animType: "cutter",
          history: "Morgan apoia os pés nas cordas e puxa a cabeça da adversária de rosto contra a lona."
        }
      ],
      signatures: [
        {
          name: "Codebreaker",
          alsoKnownAs: "Double Knee Facebreaker",
          animType: "strike",
          history: "Joelhada dupla no rosto aplicada tanto no ringue quanto em contra-ataques."
        }
      ]
    },
    "Tiffany Stratton": {
      finishers: [
        {
          name: "Prettiest Moonsault Ever",
          alsoKnownAs: "Triple Jump Moonsault",
          animType: "aerial",
          history: "Moonsault acrobático em três tempos saltando das cordas com precisão."
        }
      ],
      signatures: [
        {
          name: "Alabama Slam",
          alsoKnownAs: "Double Leg Slam",
          animType: "slam",
          history: "Queda de costas de alto impacto para preparar o Moonsault."
        }
      ]
    },
    "Bianca Belair": {
      finishers: [
        {
          name: "KOD (Kiss of Death)",
          alsoKnownAs: "Argentine Facebuster",
          animType: "slam",
          history: "Belair ergue a oponente nos ombros em rack e a gira em um facebuster explosivo."
        }
      ],
      signatures: [
        {
          name: "450 Splash",
          alsoKnownAs: "Springboard / Top Rope 450",
          animType: "aerial",
          history: "Giro completo no ar antes do impacto."
        }
      ]
    },
    "LA Knight": {
      finishers: [
        {
          name: "BFT (Blunt Force Trauma)",
          alsoKnownAs: "Snapmare Driver / Gravy Train (fora da WWE)",
          animType: "cutter",
          history: "Pegada rápida em snapmare que derruba o oponente de rosto na lona."
        }
      ],
      signatures: [
        {
          name: "Jumping Elbow Drop",
          alsoKnownAs: "People's / Knight Elbow",
          animType: "aerial",
          history: "Cotovelada saltando com corrida prévia às cordas."
        }
      ]
    },
    "Drew McIntyre": {
      finishers: [
        {
          name: "Claymore Kick",
          alsoKnownAs: "Running Single-Leg Dropkick",
          animType: "kick",
          history: "Chute frontal em corrida com uma perna estendida; surgiu de um acidente bem-sucedido em combate e virou sua marca registrada."
        },
        {
          name: "Future Shock DDT",
          alsoKnownAs: "Double Underhook DDT (The Chosen One)",
          animType: "slam",
          history: "Seu primeiro finisher na WWE durante a fase 'The Chosen One'."
        }
      ],
      signatures: [
        {
          name: "Glasgow Kiss",
          alsoKnownAs: "Running Headbutt",
          animType: "strike",
          history: "Cabeçada em velocidade para atordoar o rival antes da contagem para o Claymore."
        }
      ]
    },
    "Jey Uso": {
      finishers: [
        {
          name: "Uso Splash",
          alsoKnownAs: "Top Rope Frog Splash",
          animType: "aerial",
          history: "Salto da terceira corda finalizado com o corpo estendido sobre o oponente."
        },
        {
          name: "Spear",
          alsoKnownAs: "Yeet Spear",
          animType: "spear",
          history: "Incorporado na fase solo Main Event Jey Uso."
        }
      ],
      signatures: [
        {
          name: "Superkick",
          alsoKnownAs: "Thrust Kick",
          animType: "kick",
          history: "Chute rápido no queixo, marca registrada dos Usos."
        }
      ]
    },
    "Sami Zayn": {
      finishers: [
        {
          name: "Helluva Kick",
          alsoKnownAs: "Running Big Boot no córner",
          animType: "kick",
          history: "Chute em velocidade máxima com o oponente encurralado no córner."
        },
        {
          name: "Blue Thunder Bomb",
          alsoKnownAs: "Spinning Sitout Powerbomb",
          animType: "slam",
          history: "Powerbomb giratória que muitas vezes encerra combates ou gera quase-contagens dramáticas."
        }
      ],
      signatures: [
        {
          name: "Exploder Suplex",
          alsoKnownAs: "Corner Exploder",
          animType: "slam",
          history: "Suplex que arremessa o rival contra os protetores do córner para preparar o Helluva Kick."
        }
      ]
    }
  };

  function inferAnimType(moveName) {
    const m = String(moveName || "").toLowerCase();
    if (/spear|gore/.test(m)) return "spear";
    if (/stomp|curb/.test(m)) return "stomp";
    if (/kick|gts|claymore|superkick|enzuigiri|boot/.test(m)) return "kick";
    if (/cutter|rko|cross rhodes|oblivion|bft|stunner|ddt/.test(m)) return "cutter";
    if (/lock|choke|vise|vice|trap|stf|clutch|hold|submission|armbar|cloverleaf/.test(m)) return "submission";
    if (/moonsault|splash|swanton|elbow|450|frog|diving|phoenix|senton/.test(m)) return "aerial";
    if (/punch|chop|forearm|clothesline|lariat|strike/.test(m)) return "strike";
    return "slam";
  }

  function getWrestlerMoves(name, fallbackFinishers = []) {
    if (WRESTLER_MOVES[name]) return WRESTLER_MOVES[name];
    const cleanFinishers = (fallbackFinishers || []).filter(
      (item) => item && !/não consta|verificar/i.test(item)
    );
    return {
      finishers: cleanFinishers.map((moveName) => ({
        name: moveName,
        alsoKnownAs: "",
        animType: inferAnimType(moveName),
        history: "Golpe de finalização registrado na ficha técnica do lutador na WWE."
      })),
      signatures: []
    };
  }

  app.getWrestlerMoves = getWrestlerMoves;
})(window.WWEApp);
