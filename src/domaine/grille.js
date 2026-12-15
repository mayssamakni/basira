// ═══════════════════════════════════════════════════════════════════════════
// LA GRILLE DE BAṢĪRA
// ═══════════════════════════════════════════════════════════════════════════
//
// Le contrat scientifique du dispositif, et la seule source qui fasse foi.
//
// Il était enfoui dans `legacy/app.js` — 6 664 lignes d'artefact de bundler, aux
// paramètres minifiés. Un jury qui veut vérifier la grille doit pouvoir la lire :
// c'est maintenant ce fichier, et lui seul. `legacy/app.js` le réexporte, donc
// aucun des vingt modules qui en dépendaient n'a changé d'import.
//
// Les valeurs ont été déplacées sans en toucher une seule. Vérifié par empreinte
// SHA-256 du JSON trié, avant et après : 726f69ccdcde6cce. Toute modification de
// ce fichier doit refaire cette vérification — c'est la grille, pas du style.
//
// GRILLE_VERSION est estampillée sur chaque lecture enregistrée : une lecture
// faite sous la version 3.0.0 reste lisible comme telle si la grille évolue.

export var GRILLE_VERSION = `3.0.0`,
  AXES = [
    {
      id: `semiotique`,
      nom: `Axe sémiotique`,
      question: `La forme rend-elle lisible sa propre construction, ou la naturalise-t-elle au point que l'adepte reçoive comme donné ce qui fut monté ?`,
      poles: {
        respect: `Construction assumée : la forme montre ses coutures`,
        exploitation: `Naturalisation : la fabrication s'efface derrière le grain du quotidien`,
      },
      positions: [
        {
          valeur: 0,
          nom: `Construction assumée`,
          definition: `La forme montre ses coutures : le statut promotionnel et le montage sont lisibles sans effort.`,
          indices: [
            `Mention du partenariat explicite et visible`,
            `Marques de fabrication laissées apparentes (cadrage, script, retouche assumée)`,
          ],
        },
        {
          valeur: 1,
          nom: `Plutôt construction visible`,
          definition: `La fabrication reste perceptible ; quelques éléments en atténuent la lisibilité sans la masquer.`,
          indices: [
            `Statut promotionnel signalé, mais de façon discrète ou tardive`,
            `Quelques effets de spontanéité, sans dissimuler le dispositif`,
          ],
        },
        {
          valeur: 2,
          nom: `Ambivalent`,
          definition: `Signes de construction et signes de naturalisation coexistent sans qu'aucun ne domine la lecture.`,
          indices: [
            `La mention existe mais se perd dans le flux`,
            `Le grain du quotidien et les marques du montage se disputent la forme`,
          ],
        },
        {
          valeur: 3,
          nom: `Plutôt naturalisation`,
          definition: `La fabrication s'efface derrière des indices de spontanéité ; une trace du montage reste malgré tout décelable.`,
          indices: [
            `Mention minimale, noyée dans un récit à la première personne`,
            `Mise en scène du quotidien qui laisse filtrer un reste de dispositif`,
          ],
        },
        {
          valeur: 4,
          nom: `Naturalisation`,
          definition: `Aucune trace de fabrication : le contenu se donne intégralement pour un fragment de réel non mis en scène.`,
          indices: [
            `Aucune mention repérable du statut promotionnel`,
            `Rien dans la forme ne permet à l'adepte de situer un montage`,
          ],
        },
      ],
      concepts: [
        { auteur: `Roland Barthes`, apport: `la naturalisation du sens` },
        { auteur: `Kress & van Leeuwen`, apport: `grammaire visuelle` },
        {
          auteur: `Souchier & Jeanneret`,
          apport: `l'architexte de la plateforme`,
        },
      ],
    },
    {
      id: `sociologique`,
      nom: `Axe sociologique`,
      question: `Le contenu honore-t-il le lien communautaire comme un monde partagé, ou le convertit-il en ressource de capture ?`,
      poles: {
        respect: `Monde reconnu : le lien est honoré, jamais monnayé`,
        exploitation: `Ressource de capture : le lien est prélevé sans retour`,
      },
      positions: [
        {
          valeur: 0,
          nom: `Monde honoré`,
          definition: `Le lien communautaire est cité et servi ; la sollicitation marchande ne le détourne jamais de son sens propre.`,
          indices: [
            `La mémoire ou le territoire convoqués sont traités avec justesse`,
            `La marque s'ajuste au monde plutôt que l'inverse`,
          ],
        },
        {
          valeur: 1,
          nom: `Plutôt honoré`,
          definition: `La communauté est respectée ; la sollicitation marchande reste limitée et clairement circonscrite.`,
          indices: [
            `Une seule sollicitation, intégrée sans déborder le propos`,
            `Le lien communautaire garde la première place dans le contenu`,
          ],
        },
        {
          valeur: 2,
          nom: `Ambivalent`,
          definition: `La frontière entre l'hommage rendu à la communauté et la sollicitation marchande n'est pas tranchée.`,
          indices: [
            `L’hommage et l’argumentaire commercial se partagent le même espace`,
            `La densité marchande reste sous le seuil de rupture, sans être négligeable`,
          ],
        },
        {
          valeur: 3,
          nom: `Plutôt capté`,
          definition: `Le lien communautaire sert d'abord de levier de vente, même si un hommage résiduel subsiste.`,
          indices: [
            `La mémoire partagée est convoquée pour légitimer la vente plus que pour elle-même`,
            `L'argumentaire commercial domine le temps ou l'espace du contenu`,
          ],
        },
        {
          valeur: 4,
          nom: `Ressource de capture`,
          definition: `La communauté n'est plus qu'un gisement de confiance prélevé sans retour.`,
          indices: [
            `Le lien communautaire est instrumentalisé sans rien lui être rendu`,
            `Aucune trace de ce que le contenu doit à la communauté convoquée`,
          ],
        },
      ],
      concepts: [
        { auteur: `Ibn Khaldoun`, apport: `la solidarité incorporée` },
        {
          auteur: `Pierre Bourdieu`,
          apport: `les capitaux, prolongés en capital algorithmique`,
        },
        {
          auteur: `Katz & Lazarsfeld`,
          apport: `le leader d'opinion devenu influenceur`,
        },
      ],
    },
    {
      id: `psychologique`,
      nom: `Axe psychologique`,
      question: `Le désaveu que l'adepte consent (« je sais bien, mais quand même ») est-il respecté ou exploité ?`,
      poles: {
        respect: `Désaveu respecté : laissé à la maîtrise de l'adepte`,
        exploitation: `Désaveu exploité : entretenu à son insu, retourné en dépendance`,
      },
      positions: [
        {
          valeur: 0,
          nom: `Désaveu respecté`,
          definition: `L'adepte garde pleinement la maîtrise de son consentement ; rien dans le dispositif ne force l'adhésion.`,
          indices: [
            `Aucun mécanisme de renforcement intermittent repérable`,
            `Le contenu laisse le temps du jugement, n'impose pas l'affect`,
          ],
        },
        {
          valeur: 1,
          nom: `Plutôt respecté`,
          definition: `Le dispositif laisse l'adepte juge de son adhésion, avec de légers effets de sollicitation affective.`,
          indices: [
            `Quelques ressorts affectifs, sans chercher à les dissimuler`,
            `La décision reste perceptiblement ouverte`,
          ],
        },
        {
          valeur: 2,
          nom: `Ambivalent`,
          definition: `L'adhésion est à la fois sollicitée et laissée libre, sans qu'on puisse trancher lequel des deux domine.`,
          indices: [
            `Des indices pointent dans les deux sens à la fois`,
            `La part de calcul et la part de liberté laissée à l'adepte restent indécidables`,
          ],
        },
        {
          valeur: 3,
          nom: `Plutôt exploité`,
          definition: `Le dispositif entretient le désaveu à l'insu de l'adepte, en mobilisant des mécanismes de renforcement.`,
          indices: [
            `Sollicitation affective répétée, construite pour devancer le jugement`,
            `Un ressort de dépendance est identifiable, sans encore être systématique`,
          ],
        },
        {
          valeur: 4,
          nom: `Désaveu exploité`,
          definition: `L'adhésion est entretenue systématiquement à l'insu de l'adepte, retournée en dépendance.`,
          indices: [
            `Renforcement intermittent organisé et répété`,
            `Aucune place laissée au temps du jugement avant l'adhésion`,
          ],
        },
      ],
      concepts: [
        { auteur: `Mannoni relu par Žižek`, apport: `le désaveu` },
        { auteur: `Festinger`, apport: `la dissonance cognitive` },
        { auteur: `Kahneman`, apport: `les deux systèmes de pensée` },
        { auteur: `Skinner`, apport: `le renforcement intermittent` },
        { auteur: `Citton`, apport: `l'économie de l'attention` },
      ],
    },
  ],
  SEUILS = [
    {
      id: `excesCommercial`,
      nom: `Excès commercial`,
      description: `La densité des sollicitations marchandes déborde le régime de crédibilité que l'adepte admet, jusqu'à faire basculer le contenu du côté de l'étal.`,
    },
    {
      id: `trahisonMonde`,
      nom: `Trahison d'un monde reconnaissable`,
      description: `Le monde convoqué est défiguré au point que l'adepte ne s'y reconnaît plus : un pacte rompu qu'aucun ajustement ne recompose.`,
    },
  ]
