import type { CourseModule } from "@/types/modules";

export const modules: CourseModule[] = [
  {
    slug: "tendance",
    title: "Comprendre la tendance",
    shortTitle: "Tendance",
    description:
      "Identifier si le marché pousse plutôt vers le haut, vers le bas, ou s'il hésite en range.",
    status: "available",
    order: 1,
    content: {
      intro:
        "La tendance donne le contexte. Elle ne prédit pas le futur, mais elle aide à éviter de lire chaque bougie comme un événement isolé.",
      duration: "12 min",
      level: "Débutant technique",
      chart: "trend",
      learningGoals: [
        "Distinguer tendance haussière, tendance baissière et range.",
        "Comprendre le rôle d'une EMA.",
        "Lire EMA 50 et EMA 200 comme un contexte, pas comme un ordre d'achat."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi une tendance ?",
          body:
            "Une tendance décrit la direction dominante du prix sur une période. En tendance haussière, le marché construit souvent des creux et des sommets plus hauts. En tendance baissière, il construit plutôt des creux et des sommets plus bas. En range, le prix oscille sans direction claire.",
          bullets: [
            "Haussière : les acheteurs défendent des zones de plus en plus hautes.",
            "Baissière : les vendeurs reprennent souvent la main sur les rebonds.",
            "Range : le prix alterne entre une zone basse et une zone haute."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "Un builder ne cherche pas un signal magique. Il cherche d'abord le régime du marché. La tendance sert à filtrer les idées : un setup long n'a pas le même sens dans un contexte haussier, baissier ou sans direction.",
          bullets: [
            "Elle donne un cadre avant de regarder les signaux plus fins.",
            "Elle aide à éviter les trades pris uniquement parce que le prix bouge vite.",
            "Elle permet de comparer plusieurs actifs avec une même grille de lecture."
          ]
        },
        {
          id: "ema",
          kind: "concept",
          title: "Comment on l'observe avec les EMA ?",
          body:
            "Une EMA, ou moyenne mobile exponentielle, lisse le prix en donnant plus de poids aux données récentes. L'EMA 50 réagit plus vite. L'EMA 200 est plus lente et sert souvent de repère de contexte long.",
          bullets: [
            "Prix au-dessus de l'EMA 200 : contexte plutôt haussier.",
            "Prix sous l'EMA 200 : contexte plutôt baissier.",
            "EMA 50 au-dessus de l'EMA 200 : momentum souvent plus constructif."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si BTC reste au-dessus de son EMA 200 et que l'EMA 50 accompagne le mouvement, le marché montre une structure plus favorable aux scénarios haussiers. Cela ne veut pas dire acheter directement. Cela veut dire que ton système peut privilégier les confirmations alignées avec ce contexte.",
          bullets: [
            "Le contexte peut filtrer les idées faibles.",
            "Une cassure sous EMA 200 peut signaler que le régime change.",
            "Le même signal court terme vaut moins si le contexte long terme le contredit."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "En range, les EMA peuvent couper le prix dans tous les sens. Le marché donne alors beaucoup de faux signaux : le prix passe au-dessus, puis repasse dessous, sans vraie tendance exploitable.",
          bullets: [
            "Une EMA n'est pas un bouton acheter ou vendre.",
            "Les croisements d'EMA arrivent souvent trop tard après un mouvement.",
            "Un marché latéral peut transformer un bon indicateur de tendance en machine à bruit."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine BTC qui sort d'une zone de range, reprend l'EMA 200, puis garde des clôtures au-dessus pendant plusieurs semaines. Ce n'est pas une promesse de hausse. C'est un changement de contexte que tu peux tester dans un plan simple : attendre un pullback, vérifier le volume, définir un risque, puis seulement décider si le setup existe."
        }
      ],
      quiz: [
        {
          id: "ema-role",
          question: "Une EMA sert à quoi ?",
          options: [
            "À lisser le prix pour mieux lire une direction dominante.",
            "À garantir le prochain mouvement du marché.",
            "À remplacer la gestion du risque."
          ],
          correctAnswer: 0,
          explanation:
            "Une EMA lisse le prix. Elle aide à lire le contexte, mais elle ne garantit rien."
        },
        {
          id: "ema-200-buy",
          question:
            "Le prix au-dessus de l'EMA 200 signifie-t-il qu'il faut acheter directement ?",
          options: [
            "Non, cela indique seulement un contexte plutôt haussier.",
            "Oui, c'est un signal d'achat automatique.",
            "Oui, mais uniquement sur BTC."
          ],
          correctAnswer: 0,
          explanation:
            "Au-dessus de l'EMA 200, le contexte peut être plus constructif. Il faut encore un setup, un invalidation et un risque défini."
        },
        {
          id: "range-trap",
          question: "Pourquoi les ranges peuvent piéger les EMA ?",
          options: [
            "Parce que le prix coupe souvent les moyennes sans vraie direction.",
            "Parce que les EMA disparaissent en marché latéral.",
            "Parce que les ranges rendent le volume inutile."
          ],
          correctAnswer: 0,
          explanation:
            "En range, le prix alterne au-dessus et dessous des moyennes. Cela crée des faux départs fréquents."
        }
      ]
    }
  },
  {
    slug: "volatilite",
    title: "Lire la volatilité",
    shortTitle: "Volatilité",
    description:
      "Comprendre quand le marché accélère, compresse, ou devient trop instable pour un setup simple.",
    status: "available",
    order: 2,
    content: {
      intro:
        "La volatilité mesure l'amplitude des mouvements. Elle ne dit pas si le marché va monter ou baisser, mais elle dit si le prix bouge peu, beaucoup, ou de façon instable.",
      duration: "10 min",
      level: "Débutant technique",
      chart: "volatility",
      learningGoals: [
        "Distinguer direction et amplitude.",
        "Reconnaître une compression et une expansion.",
        "Adapter un setup quand le marché devient trop nerveux."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi la volatilité ?",
          body:
            "La volatilité décrit à quel point le prix bouge fort sur une période. Deux marchés peuvent avoir la même direction, mais pas le même niveau de risque : l'un avance calmement, l'autre fait de grandes bougies et de longues mèches.",
          bullets: [
            "Faible volatilité : bougies serrées, amplitude réduite.",
            "Forte volatilité : grandes bougies, mèches larges, mouvements rapides.",
            "La volatilité parle de taille du mouvement, pas de direction."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "La volatilité aide à savoir si un setup est tradable avec un risque clair. Un signal peut sembler propre, mais devenir mauvais si le prix bouge trop vite pour placer une invalidation raisonnable.",
          bullets: [
            "Elle aide à calibrer la taille du stop.",
            "Elle évite de traiter une bougie violente comme une tendance durable.",
            "Elle indique quand il vaut mieux attendre que le marché se calme."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on l'observe ?",
          body:
            "Le plus simple est de regarder la taille des bougies et des mèches. Une série de petites bougies montre une compression. Une bougie large qui casse cette zone montre une expansion. Plus tard, on pourra ajouter des indicateurs comme l'ATR, mais l'observation visuelle suffit pour le MVP.",
          bullets: [
            "Bougies petites et proches : compression.",
            "Bougie large après compression : expansion.",
            "Mèches longues des deux côtés : marché instable."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Une compression peut préparer un mouvement plus large, mais elle ne donne pas la direction à l'avance. Une expansion confirme surtout que le marché vient de changer de rythme. Le builder doit ensuite regarder le contexte, le volume et le risque avant d'en faire une hypothèse.",
          bullets: [
            "Compression : le marché accumule de l'énergie, sans direction garantie.",
            "Expansion : le prix bouge plus fort, mais peut être déjà trop loin.",
            "Volatilité élevée : le risque d'entrée tardive augmente."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Une forte volatilité attire l'attention, mais elle peut aussi piéger. Acheter une grande bougie verte après le mouvement revient souvent à payer le prix fort. En crypto, les cassures peuvent aussi être reprises très vite.",
          bullets: [
            "Volatilité forte ne veut pas dire opportunité facile.",
            "Une cassure de range peut être un faux départ.",
            "Plus le prix bouge vite, plus l'invalidation doit être claire avant l'entrée."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine BTC qui reste plusieurs jours dans des petites bougies, puis sort avec une grande bougie verte. Le mouvement est intéressant, mais ce n'est pas un ordre d'achat. Tu peux d'abord demander : le breakout tient-il ? Le volume confirme-t-il ? Où est le risque si le prix revient dans le range ?"
        }
      ],
      quiz: [
        {
          id: "volatility-measure",
          question: "La volatilité mesure quoi ?",
          options: [
            "L'amplitude des mouvements du prix.",
            "La direction certaine du prochain mouvement.",
            "Le nombre exact d'acheteurs sur le marché."
          ],
          correctAnswer: 0,
          explanation:
            "La volatilité parle de taille et de vitesse des mouvements, pas de direction garantie."
        },
        {
          id: "volatile-bullish",
          question: "Un marché très volatil est-il forcément haussier ?",
          options: [
            "Non, il peut monter ou baisser avec de fortes amplitudes.",
            "Oui, les grandes bougies signifient toujours que les acheteurs gagnent.",
            "Oui, mais seulement quand il s'agit de BTC."
          ],
          correctAnswer: 0,
          explanation:
            "La volatilité ne donne pas le sens. Elle indique seulement que le marché bouge fort."
        },
        {
          id: "compression-trap",
          question: "Pourquoi une compression peut-elle piéger ?",
          options: [
            "Parce que la sortie peut être un faux départ ou partir dans l'autre sens.",
            "Parce qu'une compression supprime le risque.",
            "Parce qu'elle rend tous les indicateurs inutilisables."
          ],
          correctAnswer: 0,
          explanation:
            "Une compression prépare parfois un mouvement, mais la direction et la qualité de la cassure doivent être confirmées."
        }
      ]
    }
  },
  {
    slug: "volume",
    title: "Comprendre le volume",
    shortTitle: "Volume",
    description:
      "Voir si un mouvement est accompagné par de l'activité ou s'il repose sur peu de participation.",
    status: "available",
    order: 3,
    content: {
      intro:
        "Le volume montre l'activité derrière les bougies. Il aide à distinguer un mouvement suivi par beaucoup de participants d'un mouvement qui avance avec peu de conviction.",
      duration: "11 min",
      level: "Débutant technique",
      chart: "volume",
      learningGoals: [
        "Comprendre ce que le volume mesure.",
        "Comparer prix et volume sans chercher un signal magique.",
        "Repérer les pièges des cassures sans participation."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi le volume ?",
          body:
            "Le volume représente la quantité échangée sur une période. Sur un graphique, il apparaît souvent sous forme de barres sous les bougies. Une barre haute signifie que beaucoup d'échanges ont eu lieu pendant cette bougie.",
          bullets: [
            "Bougie + volume élevé : beaucoup d'activité sur la période.",
            "Bougie + volume faible : mouvement avec participation limitée.",
            "Le volume confirme l'activité, pas la direction future."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "Le prix dit ce qui s'est passé. Le volume aide à savoir si ce mouvement a attiré de la participation. Un breakout avec volume peut être plus crédible qu'un breakout discret, mais il faut toujours vérifier le contexte.",
          bullets: [
            "Il aide à juger la qualité d'un mouvement.",
            "Il peut montrer si une cassure attire vraiment le marché.",
            "Il complète tendance et volatilité au lieu de les remplacer."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on l'observe ?",
          body:
            "On compare le volume actuel au volume récent. Une barre isolée très haute attire l'attention. Une hausse régulière du volume pendant un mouvement peut montrer que la participation augmente. À l'inverse, un prix qui monte avec un volume qui baisse mérite de la prudence.",
          bullets: [
            "Compare toujours au passé proche, pas à une valeur absolue.",
            "Regarde si le volume accompagne la bougie de cassure.",
            "Observe aussi ce qui se passe après la cassure."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si BTC casse une zone importante avec une grande bougie et un volume supérieur aux bougies précédentes, le mouvement montre plus de participation. Cela ne veut pas dire acheter directement. Cela veut dire que l'hypothèse mérite peut-être d'être surveillée ou testée.",
          bullets: [
            "Volume en hausse : participation plus visible.",
            "Cassure sans volume : risque de mouvement fragile.",
            "Volume extrême : attention au mouvement déjà avancé."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Un gros volume peut apparaître au début d'un mouvement, mais aussi à la fin, quand beaucoup de traders arrivent trop tard. Le volume ne dit pas qui gagne durablement. Il montre seulement que beaucoup d'échanges ont eu lieu.",
          bullets: [
            "Gros volume ne veut pas dire continuation garantie.",
            "Sur certains exchanges, le volume ne représente qu'une partie du marché.",
            "Un pic de volume peut aussi signaler une prise de profits ou une liquidation."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine ETH qui casse une résistance après plusieurs tentatives. Si la bougie de cassure arrive avec un volume nettement supérieur aux jours précédents, le breakout est plus intéressant à analyser. Mais si le prix revient vite sous la résistance, le volume n'a pas empêché le faux signal."
        }
      ],
      quiz: [
        {
          id: "volume-measure",
          question: "Le volume mesure quoi ?",
          options: [
            "La quantité échangée pendant une période.",
            "La probabilité exacte que le prix monte.",
            "Le niveau où placer automatiquement un stop."
          ],
          correctAnswer: 0,
          explanation:
            "Le volume mesure l'activité échangée. Il ne prédit pas directement le prochain mouvement."
        },
        {
          id: "breakout-volume",
          question:
            "Une cassure avec volume élevé signifie-t-elle qu'il faut acheter directement ?",
          options: [
            "Non, cela rend le mouvement plus intéressant à analyser, pas automatique.",
            "Oui, le volume élevé garantit la continuation.",
            "Oui, sauf si la bougie est rouge."
          ],
          correctAnswer: 0,
          explanation:
            "Le volume peut renforcer une hypothèse, mais il faut encore un contexte, une invalidation et une gestion du risque."
        },
        {
          id: "volume-trap",
          question: "Pourquoi un gros volume peut-il piéger ?",
          options: [
            "Parce qu'il peut apparaître après un mouvement déjà avancé.",
            "Parce qu'il rend les bougies invisibles.",
            "Parce qu'il annule la volatilité."
          ],
          correctAnswer: 0,
          explanation:
            "Un pic de volume peut signaler de la participation, mais aussi une arrivée tardive, des prises de profits ou des liquidations."
        }
      ]
    }
  },
  {
    slug: "supports-resistances",
    title: "Supports / résistances",
    shortTitle: "Supports / résistances",
    description:
      "Repérer les zones où le marché réagit souvent, sans les traiter comme des murs parfaits.",
    status: "available",
    order: 4,
    content: {
      intro:
        "Un support ou une résistance est une zone où le prix a déjà réagi. Ce n'est pas un mur, c'est un endroit où le marché peut hésiter, rejeter, casser ou attirer de la liquidité.",
      duration: "12 min",
      level: "Débutant technique",
      chart: "support-resistance",
      learningGoals: [
        "Lire les supports et résistances comme des zones.",
        "Comprendre pourquoi une cassure doit être confirmée.",
        "Éviter de tracer trop de niveaux inutiles."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi un support ou une résistance ?",
          body:
            "Un support est une zone où le prix a souvent rebondi. Une résistance est une zone où le prix a souvent bloqué. Le mot important est zone : le marché ne réagit presque jamais au dollar près.",
          bullets: [
            "Support : zone où les acheteurs ont déjà défendu le prix.",
            "Résistance : zone où les vendeurs ont déjà repris la main.",
            "Une zone devient plus intéressante si le prix y réagit plusieurs fois."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "Ces zones aident à organiser une hypothèse. Elles donnent des endroits à surveiller pour une réaction, une cassure, un rejet ou un retour dans le range. Elles ne disent pas seules quoi faire.",
          bullets: [
            "Elles aident à préparer un scénario avant que le prix arrive.",
            "Elles servent à placer une invalidation plus concrète.",
            "Elles donnent du contexte aux signaux de tendance, volume et volatilité."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on les observe ?",
          body:
            "On cherche les zones où plusieurs bougies ont rejeté, rebondi ou bloqué. Plus le niveau est évident pour tout le monde, plus il peut attirer des ordres, mais aussi des pièges.",
          bullets: [
            "Regarde les réactions répétées, pas une seule mèche isolée.",
            "Trace une zone plutôt qu'une ligne ultra précise.",
            "Observe ce qui se passe après la cassure, pas seulement la cassure."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si BTC revient sur un support et réagit avec volume, tu peux construire une hypothèse de rebond. Si BTC casse une résistance puis la transforme en support, tu peux étudier une continuation. Dans les deux cas, le niveau ne suffit pas : il faut le contexte.",
          bullets: [
            "Réaction sur support : possible défense des acheteurs.",
            "Rejet sous résistance : possible prise de contrôle des vendeurs.",
            "Cassure + retest : scénario plus propre qu'une entrée impulsive."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Le piège classique est de croire qu'un support doit forcément tenir ou qu'une résistance doit forcément rejeter. Les niveaux évidents peuvent être percés rapidement pour déclencher des stops avant de repartir dans l'autre sens.",
          bullets: [
            "Un support peut casser sans prévenir.",
            "Une cassure peut être un faux breakout.",
            "Trop de niveaux rendent le graphique illisible et peu actionnable."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine BTC bloqué plusieurs fois vers 70 000. Si le prix casse cette zone avec volume, puis revient la tester sans repasser dessous, la résistance peut devenir support. Ce n'est pas une promesse de hausse, mais un scénario clair à tester."
        }
      ],
      quiz: [
        {
          id: "zone-not-line",
          question: "Pourquoi parle-t-on plutôt de zone que de ligne ?",
          options: [
            "Parce que le marché réagit rarement au prix exact.",
            "Parce qu'une ligne empêche le prix de passer.",
            "Parce que les supports n'existent que sur BTC."
          ],
          correctAnswer: 0,
          explanation:
            "Une zone accepte l'imprécision du marché. Une ligne trop exacte donne souvent une fausse sensation de certitude."
        },
        {
          id: "support-buy",
          question: "Un prix qui arrive sur support signifie-t-il qu'il faut acheter ?",
          options: [
            "Non, il faut attendre une réaction et définir le risque.",
            "Oui, un support tient toujours.",
            "Oui, mais seulement si l'EMA 200 est visible."
          ],
          correctAnswer: 0,
          explanation:
            "Un support est un endroit à surveiller, pas un ordre d'achat automatique."
        },
        {
          id: "false-breakout",
          question: "Quel est le piège d'une cassure de résistance ?",
          options: [
            "La cassure peut échouer et réintégrer la zone.",
            "La résistance disparaît définitivement.",
            "Le volume devient impossible à lire."
          ],
          correctAnswer: 0,
          explanation:
            "Une cassure doit être confirmée. Si le prix revient vite sous la zone, le breakout peut être un piège."
        }
      ]
    }
  },
  {
    slug: "funding",
    title: "Funding",
    shortTitle: "Funding",
    description:
      "Lire le coût payé entre longs et shorts sur les contrats perpétuels.",
    status: "available",
    order: 5,
    content: {
      intro:
        "Le funding est un paiement périodique entre traders long et short sur les contrats perpétuels. Il aide à lire si le marché dérivé est trop chargé d'un côté.",
      duration: "11 min",
      level: "Débutant technique",
      chart: "funding",
      learningGoals: [
        "Comprendre le principe du funding.",
        "Lire funding positif et funding négatif.",
        "Éviter de confondre sentiment extrême et signal immédiat."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi le funding ?",
          body:
            "Sur un perpétuel, il n'y a pas de date d'expiration. Le funding sert à rapprocher le prix du perp du prix spot. Selon le contexte, les longs paient les shorts ou les shorts paient les longs.",
          bullets: [
            "Funding positif : les longs paient généralement les shorts.",
            "Funding négatif : les shorts paient généralement les longs.",
            "Le funding est lié aux perps, pas au spot simple."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "Le funding donne une idée du positionnement sur les dérivés. Un funding très positif peut montrer que beaucoup de traders sont déjà longs. Un funding très négatif peut montrer l'inverse.",
          bullets: [
            "Il aide à repérer un marché potentiellement surchargé.",
            "Il complète la lecture du prix et de l'open interest.",
            "Il peut signaler un risque de squeeze, mais jamais seul."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on l'observe ?",
          body:
            "On regarde si le funding est proche de zéro, durablement positif, durablement négatif, ou extrême. Le plus important est la combinaison avec le prix : un prix qui monte avec funding qui explose n'a pas le même message qu'un prix stable avec funding neutre.",
          bullets: [
            "Funding proche de zéro : sentiment dérivé moins déséquilibré.",
            "Funding très positif : longs potentiellement nombreux.",
            "Funding très négatif : shorts potentiellement nombreux."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si BTC monte vite et que le funding devient très positif, le marché peut être euphorique. Ce n'est pas un short automatique, mais un signal de prudence : beaucoup de traders paient pour rester longs.",
          bullets: [
            "Funding élevé + hausse rapide : risque de longs en retard.",
            "Funding négatif + prix solide : shorts potentiellement sous pression.",
            "Funding neutre : le signal de sentiment est moins fort."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Un funding extrême peut durer longtemps. Shorter juste parce que le funding est positif peut être dangereux en tendance forte. Le funding décrit un déséquilibre, pas le timing exact du retournement.",
          bullets: [
            "Funding positif ne veut pas dire baisse immédiate.",
            "Funding négatif ne veut pas dire hausse immédiate.",
            "Un extrême peut rester extrême plus longtemps que prévu."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine BTC qui enchaîne les grandes bougies vertes pendant que le funding devient très positif. Le mouvement peut continuer, mais le risque d'acheter très tard augmente. Un builder peut attendre une respiration ou vérifier si le volume confirme encore."
        }
      ],
      quiz: [
        {
          id: "funding-positive",
          question: "Un funding positif indique généralement quoi ?",
          options: [
            "Les longs paient les shorts.",
            "Les shorts paient toujours les longs.",
            "Le spot est fermé."
          ],
          correctAnswer: 0,
          explanation:
            "En funding positif, les longs paient généralement les shorts pour maintenir l'équilibre du perp."
        },
        {
          id: "funding-signal",
          question: "Un funding très positif est-il un signal de short automatique ?",
          options: [
            "Non, c'est un signal de déséquilibre, pas un timing parfait.",
            "Oui, le marché baisse forcément.",
            "Oui, mais uniquement sur les altcoins."
          ],
          correctAnswer: 0,
          explanation:
            "Un funding extrême peut durer. Il doit être lu avec le prix, le volume et l'open interest."
        },
        {
          id: "funding-use",
          question: "Pourquoi le funding est utile pour un builder ?",
          options: [
            "Pour lire le sentiment des dérivés et les excès possibles.",
            "Pour connaître le futur exact du prix.",
            "Pour remplacer les stops."
          ],
          correctAnswer: 0,
          explanation:
            "Le funding aide à repérer les déséquilibres de positionnement, mais ne remplace pas un système."
        }
      ]
    }
  },
  {
    slug: "open-interest",
    title: "Open Interest",
    shortTitle: "Open Interest",
    description:
      "Comprendre quand de nouvelles positions entrent dans le marché.",
    status: "available",
    order: 6,
    content: {
      intro:
        "L'open interest mesure le nombre de contrats dérivés ouverts. Il aide à voir si un mouvement attire de nouvelles positions ou si le marché se vide.",
      duration: "12 min",
      level: "Débutant technique",
      chart: "open-interest",
      learningGoals: [
        "Comprendre ce que mesure l'open interest.",
        "Lire prix + open interest ensemble.",
        "Repérer les situations où le levier augmente."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi l'open interest ?",
          body:
            "L'open interest, souvent appelé OI, représente les positions dérivées encore ouvertes. Si l'OI monte, de nouvelles positions entrent ou grossissent. Si l'OI baisse, des positions se ferment ou sont liquidées.",
          bullets: [
            "OI en hausse : plus de positions ouvertes.",
            "OI en baisse : positions qui se ferment.",
            "L'OI ne dit pas seul si ce sont des longs ou des shorts."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "L'OI aide à comprendre si un mouvement est alimenté par de nouvelles positions à levier. Prix et OI ensemble donnent plus d'information que le prix seul.",
          bullets: [
            "Prix en hausse + OI en hausse : nouvelles positions entrent.",
            "Prix en hausse + OI en baisse : shorts qui se ferment possible.",
            "OI très élevé : marché potentiellement plus fragile aux liquidations."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on l'observe ?",
          body:
            "On compare la trajectoire de l'OI à celle du prix. Le signal vient de la relation entre les deux : un prix qui stagne pendant que l'OI monte peut montrer une accumulation de levier sans direction claire.",
          bullets: [
            "Regarde la pente de l'OI, pas seulement sa valeur.",
            "Compare l'OI au prix sur la même période.",
            "Cherche les accélérations soudaines d'OI."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si BTC monte avec OI qui monte, le mouvement peut être porté par de nouvelles positions. Si le prix chute pendant que l'OI baisse fortement, des positions ont probablement été fermées ou liquidées.",
          bullets: [
            "OI en hausse : plus de levier potentiel dans le système.",
            "OI en baisse rapide : nettoyage de positions possible.",
            "Prix plat + OI qui monte : tension qui s'accumule."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "L'OI ne dit pas directement si les nouveaux contrats sont longs ou shorts. Il faut le lire avec le prix, le funding, le volume et les zones techniques. Sinon, on peut surinterpréter un simple changement de participation.",
          bullets: [
            "OI en hausse ne veut pas dire hausse garantie.",
            "OI élevé peut accompagner une tendance ou préparer une liquidation.",
            "Sans contexte, l'OI reste une donnée incomplète."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine BTC bloqué sous une résistance pendant que l'OI monte fortement. Beaucoup de positions s'empilent. Si le prix casse, le mouvement peut accélérer. S'il rejette, une partie de ces positions peut être forcée de sortir."
        }
      ],
      quiz: [
        {
          id: "oi-measure",
          question: "L'open interest mesure quoi ?",
          options: [
            "Le nombre de contrats dérivés ouverts.",
            "Le volume spot exact sur tous les exchanges.",
            "La certitude qu'un breakout va réussir."
          ],
          correctAnswer: 0,
          explanation:
            "L'OI mesure les positions dérivées ouvertes. Il ne donne pas seul la direction future."
        },
        {
          id: "oi-direction",
          question: "L'OI en hausse dit-il automatiquement que le marché va monter ?",
          options: [
            "Non, il indique surtout que plus de positions sont ouvertes.",
            "Oui, c'est toujours haussier.",
            "Oui, sauf si le funding est visible."
          ],
          correctAnswer: 0,
          explanation:
            "Une hausse d'OI montre plus de positions, mais pas leur direction nette ni leur qualité."
        },
        {
          id: "oi-price-flat",
          question: "Prix plat + OI qui monte peut signaler quoi ?",
          options: [
            "Une accumulation de levier sans direction claire.",
            "Un marché sans aucun risque.",
            "Une absence totale de participation."
          ],
          correctAnswer: 0,
          explanation:
            "Quand le prix ne bouge pas mais que l'OI monte, des positions s'accumulent et la tension peut augmenter."
        }
      ]
    }
  },
  {
    slug: "liquidations",
    title: "Liquidations",
    shortTitle: "Liquidations",
    description:
      "Identifier les zones où les positions forcées peuvent amplifier un mouvement.",
    status: "available",
    order: 7,
    content: {
      intro:
        "Les liquidations montrent les sorties forcées de traders à levier. Elles n'expliquent pas tout le marché, mais elles aident à comprendre pourquoi certains mouvements crypto accélèrent brutalement.",
      duration: "11 min",
      level: "Débutant technique",
      chart: "liquidations",
      learningGoals: [
        "Comprendre ce qu'est une liquidation.",
        "Lire la différence entre liquidations de longs et de shorts.",
        "Éviter de confondre cluster de liquidations et signal magique."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi une liquidation ?",
          body:
            "Une liquidation arrive quand une position à levier n'a plus assez de marge pour rester ouverte. L'exchange ferme alors la position de force. Sur les perps crypto, cela peut créer des mouvements rapides, surtout quand beaucoup de positions sont groupées au même endroit.",
          bullets: [
            "Long liquidé : le prix baisse assez pour forcer la fermeture du long.",
            "Short liquidé : le prix monte assez pour forcer la fermeture du short.",
            "Plus le levier est élevé, plus la marge d'erreur est faible."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "Les liquidations aident à lire les zones où le marché peut accélérer. Elles montrent aussi quand un mouvement est alimenté par des sorties forcées plutôt que par une demande ou une offre durable.",
          bullets: [
            "Elles expliquent certaines bougies très rapides.",
            "Elles complètent la lecture du funding et de l'open interest.",
            "Elles aident à éviter d'entrer juste après un mouvement forcé."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on les observe ?",
          body:
            "On regarde les pics de liquidations autour des grandes bougies. Un pic de liquidations de longs arrive souvent pendant une baisse rapide. Un pic de liquidations de shorts arrive souvent pendant une hausse rapide.",
          bullets: [
            "Pic de longs liquidés : pression vendeuse forcée.",
            "Pic de shorts liquidés : pression acheteuse forcée.",
            "Le contexte reste essentiel : une liquidation isolée ne suffit pas."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si BTC casse un support avec un gros pic de liquidations de longs, une partie de la baisse peut venir d'un nettoyage de levier. Cela peut signaler une capitulation locale, mais pas forcément un point bas.",
          bullets: [
            "Un flush de longs peut nettoyer l'excès de levier haussier.",
            "Un squeeze de shorts peut amplifier une cassure haussière.",
            "Après un gros pic, le marché peut respirer ou continuer : il faut vérifier la réaction."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Le piège est de croire qu'un gros pic de liquidations donne le sens du prochain trade. En réalité, il décrit ce qui vient d'être forcé. Le timing et la suite dépendent encore du prix, du volume, des zones et du risque.",
          bullets: [
            "Une liquidation n'est pas une invitation automatique à entrer.",
            "Les données de liquidation varient selon les sources.",
            "Un mouvement forcé peut continuer plus loin que prévu."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine BTC sous support avec beaucoup de longs à levier. Si le support casse, les liquidations peuvent pousser le prix plus bas très vite. Un builder peut noter l'événement, puis attendre une structure propre au lieu de courir après la bougie."
        }
      ],
      quiz: [
        {
          id: "liquidation-definition",
          question: "Une liquidation correspond à quoi ?",
          options: [
            "La fermeture forcée d'une position à levier.",
            "Un achat garanti par une baleine.",
            "Une moyenne mobile plus rapide."
          ],
          correctAnswer: 0,
          explanation:
            "Une liquidation ferme une position quand la marge ne suffit plus. C'est un effet du levier, pas un signal magique."
        },
        {
          id: "short-liquidation",
          question: "Un pic de liquidations de shorts arrive souvent quand ?",
          options: [
            "Quand le prix monte vite et force des shorts à sortir.",
            "Quand le prix reste parfaitement plat.",
            "Quand les EMA disparaissent du graphique."
          ],
          correctAnswer: 0,
          explanation:
            "Quand le prix monte contre les shorts à levier, certains sont forcés de racheter pour fermer."
        },
        {
          id: "liquidation-trap",
          question: "Pourquoi un gros pic de liquidations peut-il piéger ?",
          options: [
            "Parce qu'il décrit un événement passé, pas la suite garantie.",
            "Parce qu'il supprime le besoin de stop.",
            "Parce qu'il donne toujours le prix exact du retournement."
          ],
          correctAnswer: 0,
          explanation:
            "Le pic montre un nettoyage ou un squeeze. Il faut encore observer la réaction du marché."
        }
      ]
    }
  },
  {
    slug: "risk-management",
    title: "Risk management",
    shortTitle: "Risk management",
    description:
      "Dimensionner une idée de trade avant de penser au gain potentiel.",
    status: "available",
    order: 8,
    content: {
      intro:
        "Le risk management transforme une idée vague en scénario testable. Avant de parler de gain, il force à définir combien tu acceptes de perdre si l'hypothèse est fausse.",
      duration: "13 min",
      level: "Débutant technique",
      chart: "risk-management",
      learningGoals: [
        "Définir entrée, invalidation, stop et objectif.",
        "Comprendre le ratio risque/rendement.",
        "Penser en scénarios plutôt qu'en certitudes."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi le risk management ?",
          body:
            "Le risk management consiste à limiter l'impact d'une mauvaise hypothèse. Un trade peut être bien préparé et perdre quand même. L'objectif est que cette perte reste prévue, mesurée et supportable.",
          bullets: [
            "Entrée : le prix où le scénario devient actif.",
            "Invalidation : le niveau où l'idée n'est plus valable.",
            "Risque : la perte acceptée si le scénario échoue."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "Sans risque défini, un indicateur peut devenir une excuse pour improviser. Le risk management aide à construire un système qui survit aux erreurs, aux faux signaux et aux périodes difficiles.",
          bullets: [
            "Il évite de risquer trop sur une seule idée.",
            "Il rend les résultats comparables d'un trade à l'autre.",
            "Il force à préparer la sortie avant l'entrée."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on l'observe ?",
          body:
            "Sur un graphique, on place trois repères simples : le prix d'entrée, le stop si l'hypothèse échoue, et l'objectif si elle fonctionne. Ensuite, on vérifie si le gain potentiel justifie le risque pris.",
          bullets: [
            "Un stop doit venir d'une invalidation logique, pas d'un chiffre au hasard.",
            "Un objectif doit tenir compte des zones visibles du marché.",
            "Le ratio risque/rendement aide à comparer les scénarios."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si ton stop est très loin et ton objectif proche, le trade peut être mauvais même avec une bonne lecture de tendance. À l'inverse, un scénario clair avec une perte limitée peut être testable sans promettre de résultat.",
          bullets: [
            "Le bon contexte ne compense pas un risque mal défini.",
            "Un ratio propre ne garantit pas la réussite.",
            "La taille de position dépend du risque accepté, pas de la conviction."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Le piège classique est de déplacer le stop quand le marché va contre toi. Cela transforme un trade prévu en pari émotionnel. Un autre piège est de calculer la taille de position après coup, quand l'envie d'entrer est déjà forte.",
          bullets: [
            "Déplacer un stop invalide souvent le plan.",
            "Risque faible ne veut pas dire absence de risque.",
            "Chercher le gain avant l'invalidation rend le scénario fragile."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine ETH qui reteste une ancienne résistance devenue support. Ton plan peut être : entrée sur réaction, stop sous la zone, objectif vers le précédent sommet. Si le stop est trop large par rapport à ton compte, le setup n'est pas tradable tel quel."
        }
      ],
      quiz: [
        {
          id: "risk-first",
          question: "Le risk management sert d'abord à quoi ?",
          options: [
            "Définir ce qu'on accepte de perdre si l'idée est fausse.",
            "Garantir que le trade sera gagnant.",
            "Remplacer l'analyse du marché."
          ],
          correctAnswer: 0,
          explanation:
            "Le risk management ne prédit pas le résultat. Il limite l'impact d'un scénario qui échoue."
        },
        {
          id: "stop-role",
          question: "Un stop doit représenter quoi ?",
          options: [
            "Une invalidation logique du scénario.",
            "Un prix choisi au hasard pour rassurer.",
            "Un niveau qu'on déplace toujours plus bas."
          ],
          correctAnswer: 0,
          explanation:
            "Le stop marque l'endroit où l'idée n'est plus valide. Le déplacer sans raison casse le plan."
        },
        {
          id: "position-size",
          question: "La taille de position devrait dépendre de quoi ?",
          options: [
            "Du risque accepté et de la distance au stop.",
            "Du niveau d'enthousiasme sur le trade.",
            "Du nombre d'indicateurs affichés."
          ],
          correctAnswer: 0,
          explanation:
            "La taille de position se calcule depuis le risque accepté. La conviction seule ne suffit pas."
        }
      ]
    }
  },
  {
    slug: "backtest",
    title: "Backtest",
    shortTitle: "Backtest",
    description:
      "Tester une règle sur le passé sans confondre simulation et vérité future.",
    status: "available",
    order: 9,
    content: {
      intro:
        "Un backtest sert à tester une règle sur des données passées. Il ne prédit pas le futur, mais il aide à vérifier si une idée mérite d'être étudiée plus sérieusement.",
      duration: "13 min",
      level: "Débutant technique",
      chart: "backtest",
      learningGoals: [
        "Comprendre ce qu'un backtest peut et ne peut pas prouver.",
        "Lire une courbe de capital et un drawdown simplement.",
        "Éviter les simulations trop belles pour être utiles."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi un backtest ?",
          body:
            "Un backtest applique une règle de trading à des données historiques. Exemple : acheter quand le prix reprend l'EMA 200, sortir si le prix repasse dessous, puis mesurer ce que cette règle aurait donné.",
          bullets: [
            "Il teste une règle précise, pas une intuition floue.",
            "Il produit des métriques : gain, pertes, drawdown, taux de réussite.",
            "Il reste une simulation du passé, pas une garantie."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile ?",
          body:
            "Le backtest aide un builder à séparer une idée intéressante d'une impression visuelle. Il permet aussi de repérer si une règle perd beaucoup dans certains régimes de marché.",
          bullets: [
            "Il force à écrire des règles claires.",
            "Il révèle les périodes où la stratégie souffre.",
            "Il donne une base pour comparer plusieurs variantes."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on l'observe ?",
          body:
            "On regarde la courbe de capital, les séries de pertes, le drawdown, le nombre de trades et les frais. Une belle courbe avec très peu de trades ou sans frais peut être trompeuse.",
          bullets: [
            "Courbe de capital : évolution du résultat simulé.",
            "Drawdown : baisse depuis un sommet de capital.",
            "Frais et slippage : coûts réels à intégrer."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si une règle gagne surtout dans les tendances et perd en range, tu as appris quelque chose d'utile : elle dépend du régime de marché. Le backtest sert alors à améliorer les filtres, pas à chercher une certitude.",
          bullets: [
            "Une règle peut être utile dans un contexte précis.",
            "Un drawdown élevé peut rendre une stratégie impraticable.",
            "Un backtest propre donne des hypothèses à vérifier en forward test."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Le piège est d'optimiser la règle jusqu'à ce qu'elle colle parfaitement au passé. Plus tu ajustes de paramètres, plus tu risques de capturer du bruit. Il faut aussi inclure frais, slippage et périodes difficiles.",
          bullets: [
            "Un backtest trop parfait est suspect.",
            "Tester trop de variantes augmente le risque d'overfit.",
            "Une simulation sans frais peut changer complètement le résultat."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine une règle BTC : suivre la tendance au-dessus EMA 200 et rester hors marché dessous. Le backtest peut montrer moins de trades en bear market, mais aussi des sorties tardives. Ce n'est pas une stratégie finale, c'est une base à mesurer."
        }
      ],
      quiz: [
        {
          id: "backtest-role",
          question: "Un backtest sert à quoi ?",
          options: [
            "Tester une règle sur des données passées.",
            "Garantir les performances futures.",
            "Remplacer les frais de trading."
          ],
          correctAnswer: 0,
          explanation:
            "Un backtest teste le passé. Il donne des indices, pas une preuve du futur."
        },
        {
          id: "drawdown",
          question: "Le drawdown mesure quoi ?",
          options: [
            "La baisse depuis un sommet de capital simulé.",
            "Le nombre exact de bougies vertes.",
            "Le prix futur du BTC."
          ],
          correctAnswer: 0,
          explanation:
            "Le drawdown indique la profondeur d'une période de perte depuis un pic de capital."
        },
        {
          id: "backtest-trap",
          question: "Pourquoi un backtest trop optimisé peut-il piéger ?",
          options: [
            "Parce qu'il peut coller au bruit du passé au lieu d'une vraie logique.",
            "Parce qu'il supprime toutes les pertes futures.",
            "Parce qu'il empêche de définir une règle."
          ],
          correctAnswer: 0,
          explanation:
            "Optimiser trop de paramètres peut créer une stratégie qui marche seulement sur l'historique choisi."
        }
      ]
    }
  },
  {
    slug: "bot-overfit",
    title: "Construire un bot sans tomber dans l'overfit",
    shortTitle: "Bot sans overfit",
    description:
      "Construire un système testable avec l'IA sans optimiser le bruit.",
    status: "available",
    order: 10,
    content: {
      intro:
        "Construire un bot ne commence pas par automatiser des achats. Ça commence par écrire une règle simple, testable et falsifiable. L'IA peut aider à coder, mais elle peut aussi accélérer les mauvaises idées.",
      duration: "14 min",
      level: "Débutant technique",
      chart: "overfit",
      learningGoals: [
        "Comprendre l'overfit dans un système de trading.",
        "Distinguer backtest, test hors échantillon et forward test.",
        "Construire plus simple avant d'automatiser."
      ],
      sections: [
        {
          id: "definition",
          kind: "concept",
          title: "C'est quoi l'overfit ?",
          body:
            "L'overfit arrive quand une stratégie est trop adaptée aux données passées. Elle semble excellente dans le backtest, mais elle capture surtout les particularités de l'historique au lieu d'une logique robuste.",
          bullets: [
            "Trop de paramètres rendent la règle fragile.",
            "Une performance parfaite sur le passé peut être un mauvais signe.",
            "Le vrai test commence quand la règle voit des données nouvelles."
          ]
        },
        {
          id: "why",
          kind: "concept",
          title: "Pourquoi c'est utile à comprendre ?",
          body:
            "Un builder peut générer beaucoup de stratégies avec l'IA. Sans garde-fous, il peut sélectionner celle qui a l'air la meilleure uniquement parce qu'elle a été optimisée sur le bruit.",
          bullets: [
            "L'IA rend l'expérimentation plus rapide, pas automatiquement plus fiable.",
            "Plus tu testes de variantes, plus tu peux trouver un faux gagnant.",
            "Un bot mauvais mais automatisé reste un mauvais système."
          ]
        },
        {
          id: "observe",
          kind: "concept",
          title: "Comment on l'observe ?",
          body:
            "On compare la performance en backtest avec une période hors échantillon et, plus tard, avec un forward test en conditions réelles ou simulées. Si la courbe décroche dès que les données changent, la règle était probablement trop ajustée.",
          bullets: [
            "Backtest : période utilisée pour créer ou calibrer la règle.",
            "Hors échantillon : période gardée de côté pour vérifier.",
            "Forward test : suivi de la règle après sa création."
          ]
        },
        {
          id: "deductions",
          kind: "deduction",
          title: "Ce que ça permet de déduire",
          body:
            "Si une stratégie performe bien sur le backtest mais mal hors échantillon, le problème n'est pas forcément le code. C'est peut-être l'idée elle-même qui n'est pas robuste.",
          bullets: [
            "Une règle simple qui tient plusieurs périodes vaut mieux qu'une règle brillante sur une seule période.",
            "La stabilité compte autant que la performance maximale.",
            "Un bot doit d'abord être observable, testable et stoppable."
          ]
        },
        {
          id: "traps",
          kind: "trap",
          title: "Les pièges",
          body:
            "Le piège est de demander à l'IA d'ajouter encore un filtre, puis encore un paramètre, jusqu'à ce que la courbe soit belle. Chaque ajout peut réduire la capacité du système à généraliser.",
          bullets: [
            "Trop de filtres peuvent cacher l'absence de logique.",
            "Optimiser sur une seule période de bull market est dangereux.",
            "Automatiser sans limite de risque amplifie les erreurs."
          ]
        },
        {
          id: "crypto-example",
          kind: "example",
          title: "Exemple crypto concret",
          body:
            "Imagine un bot qui achète BTC quand EMA 50 croise EMA 200, mais seulement certains jours, avec un RSI précis et un filtre de volume réglé au millimètre. Si ces paramètres viennent surtout d'un backtest trop optimisé, le bot peut échouer dès que le marché change."
        }
      ],
      quiz: [
        {
          id: "overfit-definition",
          question: "L'overfit signifie quoi ?",
          options: [
            "Une stratégie trop ajustée au passé et fragile sur de nouvelles données.",
            "Une stratégie qui refuse tous les indicateurs.",
            "Un bot qui ne peut jamais perdre."
          ],
          correctAnswer: 0,
          explanation:
            "L'overfit donne souvent une belle simulation passée, mais une mauvaise robustesse."
        },
        {
          id: "out-of-sample",
          question: "Pourquoi garder une période hors échantillon ?",
          options: [
            "Pour tester la règle sur des données non utilisées pour l'ajuster.",
            "Pour augmenter artificiellement le nombre de trades.",
            "Pour éviter d'écrire une règle claire."
          ],
          correctAnswer: 0,
          explanation:
            "Le hors échantillon vérifie si la logique tient quand elle n'a pas été calibrée sur ces données."
        },
        {
          id: "ai-bot-trap",
          question: "Quel est le piège principal avec l'IA et les bots ?",
          options: [
            "Générer trop vite des variantes qui optimisent le bruit.",
            "Être obligé d'utiliser uniquement des données temps réel.",
            "Ne jamais pouvoir coder de règles simples."
          ],
          correctAnswer: 0,
          explanation:
            "L'IA accélère la création. Il faut donc être encore plus strict sur les tests et la simplicité."
        }
      ]
    }
  }
];

export function getModuleBySlug(slug: string) {
  return modules.find((module) => module.slug === slug);
}
