import * as import_react from 'react'
import * as import_jsx_runtime from 'react/jsx-runtime'
import * as import_react_dom from 'react-dom'
import { clsx } from 'clsx'
import { cn as cnProjet } from '../lib/cn.js'
var   GRILLE_VERSION = `3.0.0`,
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
  ];
function getAxe(e) {
  let t = AXES.find((t) => t.id === e);
  if (!t) throw Error(`Axe inconnu : ${e}`);
  return t;
}
function getSeuil(e) {
  let t = SEUILS.find((t) => t.id === e);
  if (!t) throw Error(`Seuil inconnu : ${e}`);
  return t;
}
function getPosition(e, t) {
  let n = getAxe(e).positions.find((e) => e.valeur === t);
  if (!n) throw Error(`Position inconnue : ${e}/${t}`);
  return n;
}
var libelleConcept = (e) => `${e.auteur}, ${e.apport}`,
  AXE_AVEC_INDETERMINABLE = `psychologique`,
  DEFINITION_INDETERMINABLE = {
    nom: `Cas non déterminable`,
    definition: `Les indices disponibles ne permettent pas de trancher entre désaveu respecté et désaveu exploité. L'analyste consigne cette indétermination plutôt que de forcer une position.`,
  },
  PARTENARIATS_EXEMPLE = [
    {
      id: `ex-centrifuge`,
      createur: {
        id: `ex-createur-a`,
        nom: `Créateur A (cas fictif)`,
        plateforme: `Plateforme de partage vidéo`,
        pente: `centrifuge`,
      },
      marque: {
        id: `ex-marque-a`,
        nom: `Marque A (cas fictif)`,
        secteur: `Café, restauration`,
      },
      dateCreation: `2026-02-04T10:00:00.000Z`,
      estExemple: !0,
      contenus: [
        {
          id: `ex-a-c1`,
          titre: `Vlog, découverte d’un café de spécialité (cas fictif)`,
          type: `video`,
          description: `La marque est intégrée au flux du quotidien ; la mention du partenariat se dissout dans le récit, l'échange marchand se donne pour une simple sortie entre amis.`,
          dateAjout: `2026-02-04T10:00:00.000Z`,
        },
        {
          id: `ex-a-c2`,
          titre: `Stories, trois marques en moins d’une heure (cas fictif)`,
          type: `video`,
          description: `Série de stories sponsorisées enchaînées, ton d'argumentaire, densité marchande qui déborde le régime de crédibilité habituel du créateur.`,
          dateAjout: `2026-02-06T18:30:00.000Z`,
        },
      ],
    },
    {
      id: `ex-centripete`,
      createur: {
        id: `ex-createur-b`,
        nom: `Créateur B (cas fictif)`,
        plateforme: `Plateforme de partage d’images`,
        pente: `centripete`,
      },
      marque: {
        id: `ex-marque-b`,
        nom: `Marque B (cas fictif)`,
        secteur: `Artisanat, patrimoine`,
      },
      dateCreation: `2026-02-10T09:00:00.000Z`,
      estExemple: !0,
      contenus: [
        {
          id: `ex-b-c1`,
          titre: `Publication, hommage à un métier artisanal (cas fictif)`,
          type: `image`,
          description: `Le statut promotionnel est assumé, la collaboration s'affiche ; le contenu reconnaît le monde qu'il convoque et se tient à sa hauteur, une mémoire partagée rapportée à sa communauté.`,
          dateAjout: `2026-02-10T09:00:00.000Z`,
        },
        {
          id: `ex-b-c2`,
          titre: `Carrousel, campagne encore à concevoir (cas fictif)`,
          type: `concept`,
          description: `Idée de format à évaluer en anticipation, avant toute production : comment honorer le lien sans le convertir en ressource.`,
          dateAjout: `2026-02-12T08:00:00.000Z`,
        },
      ],
    },
  ],
  EVALUATIONS_EXEMPLE = [
    {
      id: `ex-eval-a-1`,
      versionGrille: GRILLE_VERSION,
      partenariatId: `ex-centrifuge`,
      contenuId: `ex-a-c1`,
      modalite: `diagnostic`,
      dateEvaluation: `2026-02-05T11:00:00.000Z`,
      seuils: [
        {
          seuilId: `excesCommercial`,
          franchi: !1,
          justification: `Une seule marque, intégrée sans surcharge ; la densité marchande reste sous le seuil, même si la transaction est peu visible.`,
        },
        {
          seuilId: `trahisonMonde`,
          franchi: !1,
          justification: `Le monde convoqué reste reconnaissable ; aucune défiguration, l'imaginaire local n'est pas trahi.`,
        },
      ],
      recevable: !0,
      axes: [
        {
          axeId: `semiotique`,
          position: 3,
          justification: `La fabrication s'efface derrière le grain du quotidien : l'adepte reçoit comme spontané ce qui fut monté, et perd la prise pour situer le statut promotionnel.`,
          conceptsMobilises: [`Roland Barthes`],
        },
        {
          axeId: `sociologique`,
          position: 2,
          justification: `Le lien est sollicité sans être trahi, mais le contenu tire sur la confiance accumulée davantage qu'il ne l'honore.`,
          climatCollectif: [`chaleur`],
          conceptsMobilises: [`Pierre Bourdieu`],
        },
        {
          axeId: `psychologique`,
          position: 2,
          justification: `Le désaveu de l'adepte est entretenu plus qu'il n'est laissé à sa maîtrise : la spontanéité mise en scène sollicite l'affect avant le jugement.`,
          conceptsMobilises: [`Kahneman`],
        },
      ],
      syntheseCoherence: `Triangle étiré vers le pôle sémiotique : la franchise de la forme dément la tenue des deux autres plans. C'est là, sur l'effacement de la fabrication, que se loge la dissonance. Médiation centrifuge, tournée vers l'extérieur.`,
      recommandations: [
        {
          axeId: `semiotique`,
          texte: `Rendre la forme plus franche : laisser voir la couture du partenariat plutôt que de la dissoudre dans le quotidien.`,
        },
      ],
    },
    {
      id: `ex-eval-a-2`,
      versionGrille: GRILLE_VERSION,
      partenariatId: `ex-centrifuge`,
      contenuId: `ex-a-c2`,
      modalite: `diagnostic`,
      dateEvaluation: `2026-02-07T09:30:00.000Z`,
      seuils: [
        {
          seuilId: `excesCommercial`,
          franchi: !0,
          justification: `Trois sollicitations marchandes enchaînées en moins d'une heure : la densité déborde le régime de crédibilité admis et fait basculer le contenu du côté de l'étal.`,
        },
        {
          seuilId: `trahisonMonde`,
          franchi: !1,
          justification: `Le monde convoqué reste reconnaissable.`,
        },
      ],
      recevable: !1,
    },
    {
      id: `ex-eval-b-1`,
      versionGrille: GRILLE_VERSION,
      partenariatId: `ex-centripete`,
      contenuId: `ex-b-c1`,
      modalite: `diagnostic`,
      dateEvaluation: `2026-02-11T10:00:00.000Z`,
      seuils: [
        {
          seuilId: `excesCommercial`,
          franchi: !1,
          justification: `La présence commerciale est mesurée et assumée ; elle ne déborde pas le régime de crédibilité.`,
        },
        {
          seuilId: `trahisonMonde`,
          franchi: !1,
          justification: `Le monde convoqué est honoré, non défiguré : la mémoire du métier est rapportée à sa communauté avec justesse.`,
        },
      ],
      recevable: !0,
      axes: [
        {
          axeId: `semiotique`,
          position: 1,
          justification: `La forme montre ses coutures : le statut promotionnel est lisible, la construction s'avoue plutôt qu'elle ne se dissout.`,
          conceptsMobilises: [`Kress & van Leeuwen`],
        },
        {
          axeId: `sociologique`,
          position: 1,
          justification: `Communauté de mémoire : le contenu reconnaît le monde qu'il convoque et se tient à sa hauteur, sans prélever sur le lien.`,
          climatCollectif: [`reconnaissance`],
          conceptsMobilises: [`Ibn Khaldoun`],
        },
        {
          axeId: `psychologique`,
          position: 1,
          justification: `Le désaveu reste à la maîtrise de l'adepte : rien ne force l'adhésion en deçà de sa décision.`,
          conceptsMobilises: [`Mannoni relu par Žižek`],
        },
      ],
      syntheseCoherence: `Triangle ramassé et régulier près du centre : forme franche, lien honoré et désaveu respecté s'accordent. Cohérence haute, médiation centripète, rapportée à la communauté.`,
      recommandations: [],
    },
  ],
  PORTRAITS_EXEMPLE = {
    "Créateur A (cas fictif)": `Médiation centrifuge : le territoire est montré vers l'extérieur, l'authenticité se donne pour spontanée. La force du lien tient à cette proximité naturalisée, mais c'est aussi sa fragilité, car la fabrication effacée prive l'adepte de la prise pour situer ce qu'on lui propose. Le point de vigilance est constant sur l'axe sémiotique.`,
    "Créateur B (cas fictif)": `Médiation centripète : la mémoire est rapportée à la communauté, l'authenticité est stratifiée et assumée. Le statut promotionnel se montre, le monde convoqué est honoré. Le rapport à l'adepte est tenu ; la vigilance porte sur le maintien de cette franchise à mesure que les sollicitations marchandes se multiplient.`,
  },
  CLE_PARTENARIATS = `basira:partenariats`,
  CLE_EVALUATIONS = `basira:evaluations`,
  CLE_PORTRAITS = `basira:portraits`,
  CLE_ANALYSTE = `basira:analyste`,
  CLE_SEED = `basira:seed-v3`;
function lireListe(e) {
  try {
    let t = window.localStorage.getItem(e);
    return t ? JSON.parse(t) : [];
  } catch {
    return [];
  }
}
function ecrireListe(e, t) {
  window.localStorage.setItem(e, JSON.stringify(t));
}
function lirePartenariats() {
  return lireListe(CLE_PARTENARIATS);
}
function ecrirePartenariats(e) {
  ecrireListe(CLE_PARTENARIATS, e);
}
function lireEvaluations() {
  return lireListe(CLE_EVALUATIONS);
}
function ecrireEvaluations(e) {
  ecrireListe(CLE_EVALUATIONS, e);
}
function lirePortraits() {
  try {
    let e = window.localStorage.getItem(CLE_PORTRAITS);
    return e ? JSON.parse(e) : {};
  } catch {
    return {};
  }
}
function ecrirePortraits(e) {
  window.localStorage.setItem(CLE_PORTRAITS, JSON.stringify(e));
}
function lireAnalyste() {
  try {
    return window.localStorage.getItem(CLE_ANALYSTE) ?? ``;
  } catch {
    return ``;
  }
}
function ecrireAnalyste(e) {
  try {
    window.localStorage.setItem(CLE_ANALYSTE, e);
  } catch {}
}
var PORTRAITS_RENOMMES = { 'Lina Ben Salah': 'Créateur A (cas fictif)', 'Youssef Gharbi': 'Créateur B (cas fictif)' };
function restaurerExemple() {
  let e = lirePartenariats(),
    t = !1;
  for (let n of e) {
    let r = n.estExemple && PARTENARIATS_EXEMPLE.find((x) => x.id === n.id);
    if (!r) continue;
    for (let k of [`createur`, `marque`])
      for (let [c, v] of Object.entries(r[k])) n[k][c] !== v && ((n[k][c] = v), (t = !0));
    for (let i of n.contenus) {
      let c = r.contenus.find((x) => x.id === i.id);
      c && i.titre !== c.titre && ((i.titre = c.titre), (t = !0));
    }
  }
  if (!t) return;
  ecrirePartenariats(e);
  let n = lirePortraits();
  for (let [i, a] of Object.entries(PORTRAITS_RENOMMES)) i in n && ((n[a] = n[i]), delete n[i]);
  ecrirePortraits(n);
}
function amorcerDemoSiVide() {
  try {
    restaurerExemple();
    let e = window.localStorage.getItem(CLE_SEED),
      t = (window.localStorage.getItem(CLE_PARTENARIATS)?.length ?? 0) > 2;
    if (e || t) return;
    ecrirePartenariats(PARTENARIATS_EXEMPLE),
      ecrireEvaluations(EVALUATIONS_EXEMPLE),
      ecrirePortraits(PORTRAITS_EXEMPLE),
      window.localStorage.setItem(CLE_SEED, `1`);
  } catch {}
}
var VERSION_ARCHIVE = 2;
function construireArchive() {
  return {
    version: 2,
    dateExport: new Date().toISOString(),
    partenariats: lirePartenariats(),
    evaluations: lireEvaluations(),
    portraits: lirePortraits(),
  };
}
function exporterArchiveJSON() {
  let e = construireArchive(),
    t = JSON.stringify(e, null, 2),
    n = new Blob([t], { type: `application/json` }),
    i = URL.createObjectURL(n),
    a = document.createElement(`a`),
    o = e.dateExport.slice(0, 10);
  (a.href = i),
    (a.download = `basira-archive-${o}.json`),
    document.body.appendChild(a),
    a.click(),
    document.body.removeChild(a),
    URL.revokeObjectURL(i);
}
function analyserArchive(e) {
  let t = JSON.parse(e),
    n = t?.version === 1 || t?.version === 2 ? t.version : null;
  if (
    !t ||
    !n ||
    !Array.isArray(t.partenariats) ||
    !Array.isArray(t.evaluations)
  )
    throw Error(`Le fichier ne correspond pas au format d'archive Baṣīra.`);
  let i = t.portraits,
    a = i && typeof i == `object` && !Array.isArray(i) ? i : {};
  return {
    versionLue: n,
    archive: {
      version: 2,
      dateExport: typeof t.dateExport == `string` ? t.dateExport : ``,
      partenariats: t.partenariats,
      evaluations: t.evaluations,
      portraits: a,
    },
  };
}
function remplacerParArchive(e) {
  ecrirePartenariats(e.partenariats),
    ecrireEvaluations(e.evaluations),
    ecrirePortraits(e.portraits);
}
function fusionnerArchive(e) {
  let t = {
      partenariatsAjoutes: 0,
      contenusAjoutes: 0,
      evaluationsAjoutees: 0,
      portraitsAjoutes: 0,
      portraitsConserves: 0,
    },
    n = lirePartenariats(),
    i = new Map(n.map((e) => [e.id, e]));
  for (let a of e.partenariats) {
    let e = i.get(a.id);
    if (!e) {
      n.push(a),
        i.set(a.id, a),
        (t.partenariatsAjoutes += 1),
        (t.contenusAjoutes += a.contenus.length);
      continue;
    }
    let o = new Set(e.contenus.map((e) => e.id)),
      s = a.contenus.filter((e) => !o.has(e.id));
    s.length > 0 &&
      ((e.contenus = [...e.contenus, ...s]), (t.contenusAjoutes += s.length));
  }
  ecrirePartenariats(n);
  let a = lireEvaluations(),
    o = new Set(a.map((e) => e.id)),
    s = e.evaluations.filter((e) => !o.has(e.id));
  (t.evaluationsAjoutees = s.length),
    s.length > 0 &&
      ecrireEvaluations(
        [...a, ...s].sort((e, t) =>
          t.dateEvaluation.localeCompare(e.dateEvaluation),
        ),
      );
  let c = lirePortraits();
  for (let [n, i] of Object.entries(e.portraits)) {
    if (c[n]) {
      c[n] !== i && (t.portraitsConserves += 1);
      continue;
    }
    (c[n] = i), (t.portraitsAjoutes += 1);
  }
  return ecrirePortraits(c), t;
}
function creerId$1(e) {
  return `${e}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function usePartenariats() {
  let [e, t] = (0, import_react.useState)([]),
    [n, i] = (0, import_react.useState)(!1);
  (0, import_react.useEffect)(() => {
    t(lirePartenariats()), i(!0);
  }, []);
  let a = (0, import_react.useCallback)((e) => {
    t(e), ecrirePartenariats(e);
  }, []);
  return {
    partenariats: e,
    pret: n,
    ajouterPartenariat: (0, import_react.useCallback)(
      (t) => {
        let n = {
          id: creerId$1(`partenariat`),
          createur: {
            id: creerId$1(`createur`),
            nom: t.createurNom,
            plateforme: t.createurPlateforme || void 0,
            lienProfil: t.createurLienProfil || void 0,
          },
          marque: {
            id: creerId$1(`marque`),
            nom: t.marqueNom,
            secteur: t.marqueSecteur || void 0,
          },
          contenus: [],
          dateCreation: new Date().toISOString(),
        };
        return a([n, ...e]), n;
      },
      [e, a],
    ),
    ajouterContenu: (0, import_react.useCallback)(
      (t, n) => {
        let i = {
            ...n,
            id: creerId$1(`contenu`),
            dateAjout: new Date().toISOString(),
          },
          o = e.map((e) =>
            e.id === t ? { ...e, contenus: [...e.contenus, i] } : e,
          );
        return a(o), i;
      },
      [e, a],
    ),
    supprimerContenu: (0, import_react.useCallback)(
      (t, n) => {
        let i = e.map((e) =>
          e.id === t
            ? { ...e, contenus: e.contenus.filter((e) => e.id !== n) }
            : e,
        );
        a(i);
      },
      [e, a],
    ),
    supprimerPartenariat: (0, import_react.useCallback)(
      (t) => {
        a(e.filter((e) => e.id !== t));
      },
      [e, a],
    ),
    recharger: () => t(lirePartenariats()),
  };
}
function creerId() {
  return `evaluation-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function useEvaluations() {
  let [e, t] = (0, import_react.useState)([]);
  (0, import_react.useEffect)(() => {
    t(lireEvaluations());
  }, []);
  let n = (0, import_react.useCallback)((e) => {
      t(e), ecrireEvaluations(e);
    }, []),
    i = (0, import_react.useCallback)(
      (t) => {
        let i = {
          ...t,
          id: creerId(),
          dateEvaluation: new Date().toISOString(),
        };
        return n([i, ...e]), i;
      },
      [e, n],
    ),
    a = (0, import_react.useCallback)(
      (t) => e.filter((e) => e.contenuId === t),
      [e],
    ),
    o = (0, import_react.useCallback)(
      (t) => {
        n(e.filter((e) => e.id !== t));
      },
      [e, n],
    ),
    s = (0, import_react.useCallback)(
      (t) => {
        n(e.filter((e) => e.contenuId !== t));
      },
      [e, n],
    ),
    c = (0, import_react.useCallback)(
      (t, i) => {
        n(
          e.map((e) =>
            e.id === t
              ? {
                  ...i,
                  id: e.id,
                  dateEvaluation: e.dateEvaluation,
                  recommandations: i.recevable ? e.recommandations : void 0,
                }
              : e,
          ),
        );
      },
      [e, n],
    ),
    l = (0, import_react.useCallback)(
      (t, i) => {
        n(e.map((e) => (e.id === t ? { ...e, ...i } : e)));
      },
      [e, n],
    );
  return {
    evaluations: e,
    enregistrerEvaluation: i,
    recharger: (0, import_react.useCallback)(() => t(lireEvaluations()), []),
    evaluationsPourContenu: a,
    supprimerEvaluation: o,
    supprimerEvaluationsPourContenu: s,
    remplacerEvaluation: c,
    mettreAJourEvaluation: l,
  };
}
function usePortraits() {
  let [e, t] = (0, import_react.useState)({});
  return (
    (0, import_react.useEffect)(() => {
      t(lirePortraits());
    }, []),
    {
      portraits: e,
      definirPortrait: (0, import_react.useCallback)(
        (n, i) => {
          let a = { ...e, [n]: i };
          t(a), ecrirePortraits(a);
        },
        [e],
      ),
      recharger: (0, import_react.useCallback)(() => t(lirePortraits()), []),
    }
  );
}
function cn(...e) {
  // La fusion est celle du projet (`src/lib/cn.js`), qui déclare `text-caption`,
  // `text-callout`, `text-body`, `text-headline` et `text-title` comme des TAILLES.
  // Avec `twMerge` nu, ces noms passaient pour des couleurs et évinçaient la couleur
  // réelle de chaque variante de bouton — encre sur azur, 2,92:1.
  return cnProjet(e);
}
function usePrefersReducedMotion() {
  let [e, t] = (0, import_react.useState)(!1);
  return (
    (0, import_react.useEffect)(() => {
      let e = window.matchMedia(`(prefers-reduced-motion: reduce)`);
      t(e.matches);
      let n = (e) => t(e.matches);
      return (
        e.addEventListener(`change`, n),
        () => e.removeEventListener(`change`, n)
      );
    }, []),
    e
  );
}
function Animation() {
  return null
}
function Svg({ className: e, children: t, ...n }) {
  return (0, import_jsx_runtime.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 1.6,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    className: cn(`size-5 shrink-0`, e),
    ...n,
    children: t,
  });
}
var IconEye = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M2.6 12C5.7 7.3 8.8 5 12 5s6.3 2.3 9.4 7c-3.1 4.7-6.2 7-9.4 7s-6.3-2.3-9.4-7Z`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M12 9.1l.95 1.95L14.9 12l-1.95.95L12 14.9l-.95-1.95L9.1 12l1.95-.95L12 9.1Z`,
        }),
      ],
    }),
  IconDiamond = (e) =>
    (0, import_jsx_runtime.jsx)(Svg, {
      ...e,
      children: (0, import_jsx_runtime.jsx)(`path`, {
        d: `M12 3.2 20.8 12 12 20.8 3.2 12 12 3.2Z`,
      }),
    }),
  IconChevronDown = (e) =>
    (0, import_jsx_runtime.jsx)(Svg, {
      ...e,
      children: (0, import_jsx_runtime.jsx)(`path`, { d: `m6 9.5 6 6 6-6` }),
    }),
  IconChevronRight = (e) =>
    (0, import_jsx_runtime.jsx)(Svg, {
      ...e,
      children: (0, import_jsx_runtime.jsx)(`path`, { d: `m9.5 6 6 6-6 6` }),
    }),
  IconArrowLeft = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, { d: `M19 12H5` }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `m11 6-6 6 6 6` }),
      ],
    }),
  IconArrowRight = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, { d: `M5 12h14` }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `m13 6 6 6-6 6` }),
      ],
    }),
  IconPlus = (e) =>
    (0, import_jsx_runtime.jsx)(Svg, {
      ...e,
      children: (0, import_jsx_runtime.jsx)(`path`, { d: `M12 5v14M5 12h14` }),
    }),
  IconClose = (e) =>
    (0, import_jsx_runtime.jsx)(Svg, {
      ...e,
      children: (0, import_jsx_runtime.jsx)(`path`, {
        d: `m6.5 6.5 11 11M17.5 6.5l-11 11`,
      }),
    }),
  IconCheck = (e) =>
    (0, import_jsx_runtime.jsx)(Svg, {
      ...e,
      children: (0, import_jsx_runtime.jsx)(`path`, {
        d: `m4.8 12.6 4.8 4.8L19.2 7.2`,
      }),
    }),
  IconExternal = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M10 5.5H6.2A1.7 1.7 0 0 0 4.5 7.2v10.6A1.7 1.7 0 0 0 6.2 19.5h10.6a1.7 1.7 0 0 0 1.7-1.7V14`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `M14 4.5h5.5V10` }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `m19.5 4.5-8 8` }),
      ],
    }),
  IconDownload = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, { d: `M12 4v11` }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `m7.5 10.5 4.5 4.5 4.5-4.5` }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `M4.5 19.5h15` }),
      ],
    }),
  IconUpload = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, { d: `M12 15.5V4.5` }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `M7.5 9 12 4.5 16.5 9` }),
        (0, import_jsx_runtime.jsx)(`path`, { d: `M4.5 19.5h15` }),
      ],
    }),
  IconPrint = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, { d: `M7.5 9V4.5h9V9` }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M7.5 17.5h-2a1.5 1.5 0 0 1-1.5-1.5v-4.5A2 2 0 0 1 6 9.5h12a2 2 0 0 1 2 2V16a1.5 1.5 0 0 1-1.5 1.5h-2`,
        }),
        (0, import_jsx_runtime.jsx)(`rect`, {
          x: `7.5`,
          y: `14.5`,
          width: `9`,
          height: `5`,
          rx: `1.2`,
        }),
      ],
    }),
  IconGrid = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`rect`, {
          x: `4`,
          y: `4`,
          width: `7`,
          height: `7`,
          rx: `2`,
        }),
        (0, import_jsx_runtime.jsx)(`rect`, {
          x: `13`,
          y: `4`,
          width: `7`,
          height: `7`,
          rx: `2`,
        }),
        (0, import_jsx_runtime.jsx)(`rect`, {
          x: `4`,
          y: `13`,
          width: `7`,
          height: `7`,
          rx: `2`,
        }),
        (0, import_jsx_runtime.jsx)(`rect`, {
          x: `13`,
          y: `13`,
          width: `7`,
          height: `7`,
          rx: `2`,
        }),
      ],
    }),
  IconUser = (e) =>
    (0, import_jsx_runtime.jsxs)(Svg, {
      ...e,
      children: [
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `12`,
          cy: `8.4`,
          r: `3.6`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M5 19.6c1.3-3.3 3.9-5 7-5s5.7 1.7 7 5`,
        }),
      ],
    }),
  CHOIX = [
    {
      id: `marque`,
      nom: `Marque`,
      desc: `Mesurer le risque d’un partenariat.`,
      motif: `mesure`,
    },
    {
      id: `createur`,
      nom: `Créateur`,
      desc: `Voir ce qu’une publication fait au lien.`,
      motif: `miroir`,
    },
  ];
function IdentiteScreen({ onChoisir: e }) {
  return (0, import_jsx_runtime.jsxs)(`main`, {
    className: `mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-6 py-20 text-center sm:px-8`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `anim-fade relative flex items-center justify-center`,
        children: [
          (0, import_jsx_runtime.jsx)(Animation, {
            nom: `oeil`,
            className: `pointer-events-none absolute size-[26rem] max-w-[130vw] opacity-[0.13] sm:size-[32rem]`,
          }),
          (0, import_jsx_runtime.jsx)(`img`, {
            src: `logo-basira.png`,
            alt: `Baṣīra`,
            width: 553,
            height: 324,
            decoding: `async`,
            fetchPriority: `high`,
            className: `relative w-60 max-w-[72vw] sm:w-72 lg:w-80`,
          }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(`p`, {
        className: `anim-rise mt-12 text-body text-muted-foreground`,
        style: { animationDelay: `70ms` },
        children: [
          `Rendre à l’adepte son `,
          (0, import_jsx_runtime.jsx)(`span`, {
            className: `text-foreground`,
            children: `discernement`,
          }),
          `.`,
        ],
      }),
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `anim-rise mt-12 text-callout text-muted-foreground`,
        style: { animationDelay: `140ms` },
        children: `Qui êtes-vous ?`,
      }),
      (0, import_jsx_runtime.jsx)(`div`, {
        className: `stagger mt-5 flex w-full flex-col gap-3.5 sm:grid sm:grid-cols-2`,
        children: CHOIX.map((t) =>
          (0, import_jsx_runtime.jsxs)(
            `button`,
            {
              onClick: () => e(t.id),
              "data-shadow": !0,
              className: `group flex h-full flex-col items-center gap-2 rounded-2xl border border-border/70 bg-card p-6 text-center shadow-xs transition-[box-shadow,transform,border-color] duration-base ease-out hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 active:scale-[0.99]`,
              style: { animationDelay: `180ms` },
              children: [
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `flex size-20 items-center justify-center rounded-2xl bg-primary-soft`,
                  children: (0, import_jsx_runtime.jsx)(Animation, {
                    nom: t.motif,
                    loop: !1,
                    className: `size-20`,
                  }),
                }),
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `mt-1 font-display text-headline text-foreground`,
                  children: t.nom,
                }),
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `text-balance text-caption text-muted-foreground`,
                  children: t.desc,
                }),
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `mt-3 flex size-9 items-center justify-center rounded-full bg-primary-soft text-primary-ink transition-[background-color,color] duration-base ease-out group-hover:bg-primary group-hover:text-primary-foreground`,
                  children: (0, import_jsx_runtime.jsx)(IconArrowRight, {
                    className: `size-[1.125rem]`,
                  }),
                }),
              ],
            },
            t.id,
          ),
        ),
      }),
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `anim-fade mt-12 max-w-sm text-caption italic text-muted-foreground`,
        style: { animationDelay: `320ms` },
        children: `L’adepte n’ouvre jamais cet outil. Il reste la place vide au nom de laquelle l’examen se conduit.`,
      }),
    ],
  });
}
var MODES = [
  {
    id: `contenuPublie`,
    nom: `Un contenu déjà publié`,
    description: `Diagnostic sur un visuel existant, tel qu’il agit.`,
    motif: `oeil`,
  },
  {
    id: `contenuAnticipe`,
    nom: `Un contenu encore à concevoir`,
    description: `Analyse anticipée d’une image en projet, avant toute production.`,
    motif: `esquisse`,
  },
  {
    id: `profilCreateur`,
    nom: `Le profil entier d’un créateur`,
    description: `Un portrait qualitatif du rapport à l’adepte, jamais une note ni un classement.`,
    motif: `triangle`,
  },
];
function ModeScreen({
  typeUtilisateur: e,
  onChoisir: t,
  onChangerIdentite: n,
}) {
  return (0, import_jsx_runtime.jsxs)(`main`, {
    className: `mx-auto max-w-lg px-6 py-16`,
    children: [
      (0, import_jsx_runtime.jsxs)(`button`, {
        onClick: n,
        className: `anim-fade mb-10 inline-flex items-center gap-2 rounded-full bg-card/70 px-4 py-2 text-caption text-muted-foreground shadow-xs transition-[color,background-color] duration-fast ease-out hover:bg-card hover:text-primary-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15`,
        "data-shadow": !0,
        children: [
          (0, import_jsx_runtime.jsx)(IconArrowLeft, { className: `size-4` }),
          e === `marque` ? `Section marque` : `Section créateur`,
        ],
      }),
      (0, import_jsx_runtime.jsx)(`h1`, {
        className: `anim-rise mb-2 font-display text-title text-foreground`,
        children: `Choisir un mode d’analyse`,
      }),
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `anim-rise mb-9 text-body text-muted-foreground`,
        style: { animationDelay: `60ms` },
        children: `Trois voies. Aucune n’est mise en avant.`,
      }),
      (0, import_jsx_runtime.jsx)(`div`, {
        className: `stagger flex flex-col gap-3`,
        children: MODES.map(({ id: e, nom: n, description: i, motif: a }) =>
          (0, import_jsx_runtime.jsxs)(
            `button`,
            {
              onClick: () => t(e),
              "data-shadow": !0,
              className: `group flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-5 text-left shadow-xs transition-[box-shadow,transform,border-color] duration-base ease-out hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 active:scale-[0.99]`,
              children: [
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft`,
                  children: (0, import_jsx_runtime.jsx)(Animation, {
                    nom: a,
                    loop: !1,
                    className: `size-14`,
                  }),
                }),
                (0, import_jsx_runtime.jsxs)(`span`, {
                  className: `flex flex-col gap-0.5`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`span`, {
                      className: `text-callout font-medium text-foreground`,
                      children: n,
                    }),
                    (0, import_jsx_runtime.jsx)(`span`, {
                      className: `text-caption text-muted-foreground`,
                      children: i,
                    }),
                  ],
                }),
                (0, import_jsx_runtime.jsx)(IconChevronRight, {
                  className: `ml-auto size-[1.125rem] shrink-0 text-muted-foreground/60 transition-transform duration-base ease-out group-hover:translate-x-1 group-hover:text-primary`,
                }),
              ],
            },
            e,
          ),
        ),
      }),
    ],
  });
}
var __defProp$17 = Object.defineProperty,
  __name$17 = (e, t) => __defProp$17(e, `name`, { value: t, configurable: !0 });
function setRef$1(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
__name$17(setRef$1, `setRef`);
function composeRefs(...e) {
  return (t) => {
    let n = !1,
      i = e.map((e) => {
        let i = setRef$1(e, t);
        return !n && typeof i == `function` && (n = !0), i;
      });
    if (n)
      return () => {
        for (let t = 0; t < i.length; t++) {
          let n = i[t];
          typeof n == `function` ? n() : setRef$1(e[t], null);
        }
      };
  };
}
__name$17(composeRefs, `composeRefs`);
function useComposedRefs(...e) {
  return import_react.useCallback(composeRefs(...e), e);
}
__name$17(useComposedRefs, `useComposedRefs`);
var __defProp$16 = Object.defineProperty,
  __name$16 = (e, t) => __defProp$16(e, `name`, { value: t, configurable: !0 });
function createSlot(e) {
  let t = import_react.forwardRef((t, n) => {
    let { children: i, ...a } = t,
      o = null,
      s = !1,
      c = [];
    (i = useUnwrappedLazy(i)),
      import_react.Children.forEach(i, (e) => {
        if (isSlottable(e)) {
          s = !0;
          let t = e,
            n = `child` in t.props ? t.props.child : t.props.children;
          for (; isLazyComponent(n) && typeof use == `function`; )
            n = use(n._payload);
          (o = getSlottableElementFromSlottable(t, n)),
            c.push(o?.props?.children);
        } else c.push(e);
      }),
      o
        ? (o = import_react.cloneElement(o, void 0, c))
        : !s &&
          import_react.Children.count(i) === 1 &&
          import_react.isValidElement(i) &&
          (o = i);
    let l = o ? getElementRef$1(o) : void 0,
      u = useComposedRefs(n, l);
    if (!o) {
      if (i || i === 0)
        throw Error(s ? createSlottableError(e) : createSlotError(e));
      return i;
    }
    let d = mergeProps(a, o.props ?? {});
    return (
      o.type !== import_react.Fragment && (d.ref = n ? u : l),
      import_react.cloneElement(o, d)
    );
  });
  return (t.displayName = `${e}.Slot`), t;
}
__name$16(createSlot, `createSlot`);
var Slot = createSlot(`Slot`),
  SLOTTABLE_IDENTIFIER = Symbol.for(`radix.slottable`);
function createSlottable(e) {
  let t = __name$16(
    (e) => (`child` in e ? e.children(e.child) : e.children),
    `Slottable`,
  );
  return (
    (t.displayName = `${e}.Slottable`), (t.__radixId = SLOTTABLE_IDENTIFIER), t
  );
}
__name$16(createSlottable, `createSlottable`);
var getSlottableElementFromSlottable = __name$16(
  (e, t) =>
    `child` in e.props
      ? import_react.isValidElement(t)
        ? import_react.cloneElement(
            t,
            void 0,
            e.props.children(t.props.children),
          )
        : null
      : import_react.isValidElement(t)
        ? t
        : null,
  `getSlottableElementFromSlottable`,
);
function mergeProps(e, t) {
  let n = { ...t };
  for (let i in t) {
    let a = e[i],
      o = t[i];
    /^on[A-Z]/.test(i)
      ? a && o
        ? (n[i] = (...e) => {
            let t = o(...e);
            return a(...e), t;
          })
        : a && (n[i] = a)
      : i === `style`
        ? (n[i] = { ...a, ...o })
        : i === `className`
          ? (n[i] = [a, o].filter(Boolean).join(` `))
          : i === `aria-describedby` && (n[i] = concatAriaDescribedby(o, a));
  }
  return { ...e, ...n };
}
__name$16(mergeProps, `mergeProps`);
function getElementRef$1(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
__name$16(getElementRef$1, `getElementRef`);
function isSlottable(e) {
  return (
    import_react.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === SLOTTABLE_IDENTIFIER
  );
}
__name$16(isSlottable, `isSlottable`);
var REACT_LAZY_TYPE = Symbol.for(`react.lazy`);
function isLazyComponent(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `$$typeof` in e &&
    e.$$typeof === REACT_LAZY_TYPE &&
    `_payload` in e &&
    isPromiseLike(e._payload)
  );
}
__name$16(isLazyComponent, `isLazyComponent`);
function isPromiseLike(e) {
  return typeof e == `object` && !!e && `then` in e;
}
__name$16(isPromiseLike, `isPromiseLike`);
function useUnwrappedLazy(e) {
  let t = e;
  for (; isLazyComponent(t) && typeof use == `function`; ) t = use(t._payload);
  return t;
}
__name$16(useUnwrappedLazy, `useUnwrappedLazy`);
function concatAriaDescribedby(...e) {
  let t = new Set();
  for (let n of e)
    if (typeof n == `string`)
      for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
  return t.size > 0 ? Array.from(t).join(` `) : void 0;
}
__name$16(concatAriaDescribedby, `concatAriaDescribedby`);
var createSlotError = __name$16(
    (e) =>
      `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    `createSlotError`,
  ),
  createSlottableError = __name$16(
    (e) =>
      `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    `createSlottableError`,
  ),
  use = import_react.use,
  falsyToString = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
  cx = clsx,
  cva = (e, t) => (n) => {
    var i;
    if (t?.variants == null) return cx(e, n?.class, n?.className);
    let { variants: a, defaultVariants: o } = t,
      s = Object.keys(a).map((e) => {
        let t = n?.[e],
          i = o?.[e];
        if (t === null) return null;
        let s = falsyToString(t) || falsyToString(i);
        return a[e][s];
      }),
      c =
        n &&
        Object.entries(n).reduce((e, t) => {
          let [n, i] = t;
          return i === void 0 || (e[n] = i), e;
        }, {});
    return cx(
      e,
      s,
      t?.compoundVariants?.reduce((e, t) => {
        let { class: n, className: i, ...a } = t;
        return Object.entries(a).every((e) => {
          let [t, n] = e;
          return Array.isArray(n)
            ? n.includes({ ...o, ...c }[t])
            : { ...o, ...c }[t] === n;
        })
          ? [...e, n, i]
          : e;
      }, []),
      n?.class,
      n?.className,
    );
  },
  buttonVariants = cva(
    [
      `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium`,
      `transition-[background-color,box-shadow,color,transform] duration-fast ease-out`,
      `active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45`,
      `[&_svg]:shrink-0`,
    ].join(` `),
    {
      variants: {
        variant: {
          primary: `bg-primary text-primary-foreground shadow-sm hover:bg-primary-ink hover:shadow-md`,
          secondary: `bg-primary-soft text-primary-ink hover:bg-accent`,
          outline: `border border-border bg-card text-foreground shadow-xs hover:border-primary/40 hover:bg-primary-soft/60`,
          ghost: `text-muted-foreground hover:bg-primary-soft/70 hover:text-primary-ink`,
          link: `text-primary underline underline-offset-4 hover:text-primary-ink`,
        },
        size: {
          sm: `h-9 px-4 text-caption [&_svg]:size-4`,
          md: `h-11 px-5 text-callout [&_svg]:size-[1.125rem]`,
          lg: `h-12 px-7 text-body [&_svg]:size-5`,
        },
      },
      defaultVariants: { variant: `primary`, size: `md` },
    },
  ),
  Button = import_react.forwardRef(
    (
      {
        className: e,
        variant: t,
        size: n,
        asChild: i = !1,
        disabled: a,
        children: o,
        ...s
      },
      c,
    ) =>
      (0, import_jsx_runtime.jsx)(i ? Slot : `button`, {
        ref: c,
        className: cn(buttonVariants({ variant: t, size: n }), e),
        disabled: a,
        ...s,
        children: o,
      }),
  );
Button.displayName = `Button`;
var champ = [
    `w-full rounded-xl border border-border bg-card text-body text-foreground`,
    `transition-[border-color,box-shadow,background-color] duration-fast ease-out`,
    `placeholder:text-muted-foreground/60`,
    `hover:border-primary/35`,
    `focus-visible:border-primary focus-visible:bg-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/12`,
    `disabled:cursor-not-allowed disabled:opacity-50`,
    `aria-[invalid=true]:border-foreground/60`,
  ].join(` `),
  Input = import_react.forwardRef(({ className: e, type: t, ...n }, i) =>
    (0, import_jsx_runtime.jsx)(`input`, {
      ref: i,
      type: t,
      className: cn(champ, `h-12 px-4`, e),
      ...n,
    }),
  );
Input.displayName = `Input`;
var Textarea = import_react.forwardRef(({ className: e, ...t }, n) =>
  (0, import_jsx_runtime.jsx)(`textarea`, {
    ref: n,
    className: cn(champ, `min-h-24 px-4 py-3 leading-relaxed`, e),
    ...t,
  }),
);
Textarea.displayName = `Textarea`;
var __defProp$15 = Object.defineProperty,
  __name$15 = (e, t) => __defProp$15(e, `name`, { value: t, configurable: !0 }),
  Primitive = [
    `a`,
    `button`,
    `div`,
    `form`,
    `h2`,
    `h3`,
    `img`,
    `input`,
    `label`,
    `li`,
    `nav`,
    `ol`,
    `p`,
    `select`,
    `span`,
    `svg`,
    `ul`,
  ].reduce((e, t) => {
    let n = createSlot(`Primitive.${t}`),
      i = import_react.forwardRef((e, i) => {
        let { asChild: a, ...o } = e,
          s = a ? n : t;
        return (
          typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0),
          (0, import_jsx_runtime.jsx)(s, { ...o, ref: i })
        );
      });
    return (i.displayName = `Primitive.${t}`), { ...e, [t]: i };
  }, {});
function dispatchDiscreteCustomEvent(e, t) {
  e && import_react_dom.flushSync(() => e.dispatchEvent(t));
}
__name$15(dispatchDiscreteCustomEvent, `dispatchDiscreteCustomEvent`);
var __defProp$14 = Object.defineProperty,
  __name$14 = (e, t) => __defProp$14(e, `name`, { value: t, configurable: !0 }),
  Label$1 = import_react.forwardRef(
    __name$14(function (e, t) {
      return (0, import_jsx_runtime.jsx)(Primitive.label, {
        ...e,
        ref: t,
        onMouseDown: (t) => {
          t.target.closest(`button, input, select, textarea`) ||
            (e.onMouseDown?.(t),
            !t.defaultPrevented && t.detail > 1 && t.preventDefault());
        },
      });
    }, `Label`),
  ),
  Label = import_react.forwardRef(({ className: e, ...t }, n) =>
    (0, import_jsx_runtime.jsx)(Label$1, {
      ref: n,
      className: cn(`text-callout font-medium text-foreground`, e),
      ...t,
    }),
  );
Label.displayName = `Label`;
function Field({
  label: e,
  htmlFor: t,
  hint: n,
  error: i,
  children: a,
  className: o,
}) {
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: cn(`flex flex-col gap-2`, o),
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex flex-col gap-0.5`,
        children: [
          (0, import_jsx_runtime.jsx)(Label, { htmlFor: t, children: e }),
          n &&
            (0, import_jsx_runtime.jsx)(`span`, {
              id: `${t}-hint`,
              className: `text-caption text-muted-foreground`,
              children: n,
            }),
        ],
      }),
      a,
      i &&
        (0, import_jsx_runtime.jsx)(`span`, {
          id: `${t}-error`,
          className: `text-caption italic text-foreground`,
          children: i,
        }),
    ],
  });
}
function NouveauPartenariatForm({ onCreer: e }) {
  let [t, n] = (0, import_react.useState)(!1),
    [i, a] = (0, import_react.useState)(``),
    [o, s] = (0, import_react.useState)(``),
    [c, l] = (0, import_react.useState)(``),
    [u, d] = (0, import_react.useState)(``),
    [f, p] = (0, import_react.useState)(``),
    m = i.trim().length > 0 && u.trim().length > 0;
  function h() {
    a(``), s(``), l(``), d(``), p(``), n(!1);
  }
  return t
    ? (0, import_jsx_runtime.jsxs)(`form`, {
        className: `anim-rise flex w-full flex-col gap-4 rounded-2xl border border-border/70 bg-card p-6 shadow-sm`,
        "data-shadow": !0,
        onSubmit: (t) => {
          t.preventDefault(),
            m &&
              (e({
                createurNom: i.trim(),
                createurPlateforme: o.trim(),
                createurLienProfil: c.trim(),
                marqueNom: u.trim(),
                marqueSecteur: f.trim(),
              }),
              h());
        },
        children: [
          (0, import_jsx_runtime.jsx)(`h3`, {
            className: `font-display text-headline text-foreground`,
            children: `Nouveau partenariat`,
          }),
          (0, import_jsx_runtime.jsx)(`p`, {
            className: `text-caption text-muted-foreground`,
            children: `Le créateur et la marque, puis les contenus à examiner.`,
          }),
          (0, import_jsx_runtime.jsx)(Field, {
            label: `Créateur`,
            htmlFor: `np-createur`,
            children: (0, import_jsx_runtime.jsx)(Input, {
              id: `np-createur`,
              value: i,
              onChange: (e) => a(e.target.value),
              required: !0,
            }),
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `grid gap-4 sm:grid-cols-2`,
            children: [
              (0, import_jsx_runtime.jsx)(Field, {
                label: `Plateforme`,
                htmlFor: `np-plateforme`,
                hint: `Facultatif`,
                children: (0, import_jsx_runtime.jsx)(Input, {
                  id: `np-plateforme`,
                  value: o,
                  onChange: (e) => s(e.target.value),
                  placeholder: `Instagram, TikTok…`,
                }),
              }),
              (0, import_jsx_runtime.jsx)(Field, {
                label: `Lien du profil`,
                htmlFor: `np-lien`,
                hint: `Facultatif`,
                children: (0, import_jsx_runtime.jsx)(Input, {
                  id: `np-lien`,
                  type: `url`,
                  value: c,
                  onChange: (e) => l(e.target.value),
                  placeholder: `https://…`,
                }),
              }),
            ],
          }),
          (0, import_jsx_runtime.jsx)(Field, {
            label: `Marque`,
            htmlFor: `np-marque`,
            children: (0, import_jsx_runtime.jsx)(Input, {
              id: `np-marque`,
              value: u,
              onChange: (e) => d(e.target.value),
              required: !0,
            }),
          }),
          (0, import_jsx_runtime.jsx)(Field, {
            label: `Secteur`,
            htmlFor: `np-secteur`,
            hint: `Facultatif`,
            children: (0, import_jsx_runtime.jsx)(Input, {
              id: `np-secteur`,
              value: f,
              onChange: (e) => p(e.target.value),
            }),
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `mt-1 flex justify-end gap-2`,
            children: [
              (0, import_jsx_runtime.jsx)(Button, {
                type: `button`,
                variant: `ghost`,
                onClick: h,
                children: `Annuler`,
              }),
              (0, import_jsx_runtime.jsx)(Button, {
                type: `submit`,
                disabled: !m,
                children: `Enregistrer`,
              }),
            ],
          }),
        ],
      })
    : (0, import_jsx_runtime.jsxs)(Button, {
        variant: `outline`,
        onClick: () => n(!0),
        children: [
          (0, import_jsx_runtime.jsx)(IconPlus, {}),
          ` Renseigner un nouveau partenariat`,
        ],
      });
}
var Card = import_react.forwardRef(
  ({ className: e, interactive: t = !1, ...n }, i) =>
    (0, import_jsx_runtime.jsx)(`div`, {
      ref: i,
      "data-shadow": !0,
      className: cn(
        `rounded-2xl border border-border/70 bg-card text-card-foreground shadow-sm`,
        t &&
          `cursor-pointer transition-[box-shadow,transform,border-color] duration-base ease-out hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md`,
        e,
      ),
      ...n,
    }),
);
Card.displayName = `Card`;
var badgeVariants = cva(
  `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-caption`,
  {
    variants: {
      variant: {
        neutral: `bg-muted text-muted-foreground`,
        outline: `border border-border bg-card text-muted-foreground`,
        soft: `bg-primary-soft text-primary-ink`,
      },
    },
    defaultVariants: { variant: `neutral` },
  },
);
function Badge({ className: e, variant: t, ...n }) {
  return (0, import_jsx_runtime.jsx)(`span`, {
    className: cn(badgeVariants({ variant: t }), e),
    ...n,
  });
}
var Select = import_react.forwardRef(({ className: e, children: t, ...n }, i) =>
  (0, import_jsx_runtime.jsxs)(`div`, {
    className: `relative`,
    children: [
      (0, import_jsx_runtime.jsx)(`select`, {
        ref: i,
        className: cn(
          `h-12 w-full appearance-none rounded-xl border border-border bg-card pl-4 pr-11 text-body text-foreground`,
          `transition-[border-color,box-shadow] duration-fast ease-out hover:border-primary/35`,
          `focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/12`,
          `disabled:cursor-not-allowed disabled:opacity-50`,
          e,
        ),
        ...n,
        children: t,
      }),
      (0, import_jsx_runtime.jsx)(IconChevronDown, {
        className: `pointer-events-none absolute right-3.5 top-1/2 size-[1.125rem] -translate-y-1/2 text-muted-foreground`,
      }),
    ],
  }),
);
Select.displayName = `Select`;
var LIBELLES_TYPE$1 = {
    image: `Image`,
    video: `Vidéo`,
    texte: `Texte`,
    concept: `Concept`,
  },
  numero = (e) => String(e).padStart(2, `0`),
  compte$1 = (e, t, n) => `${e} ${e > 1 ? n : t}`;
function PartenariatCard({
  index: e,
  partenariat: t,
  nombreLecturesParContenu: n,
  onAjouterContenu: i,
  onSupprimerContenu: a,
  onSupprimerPartenariat: o,
  onEvaluer: s,
}) {
  let [c, l] = (0, import_react.useState)(!1),
    [u, d] = (0, import_react.useState)(null),
    f = t.contenus.reduce((e, t) => e + (n[t.id] ?? 0), 0),
    p = f > 0,
    m = () => d(null);
  return (0, import_jsx_runtime.jsxs)(Card, {
    className: `overflow-hidden`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex items-start justify-between gap-4 p-6`,
        children: [
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              (0, import_jsx_runtime.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-2.5`,
                children: [
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `flex size-7 items-center justify-center rounded-full bg-primary-soft text-caption tabular-nums text-primary-ink`,
                    children: numero(e),
                  }),
                  (0, import_jsx_runtime.jsxs)(`h2`, {
                    className: `font-display text-headline text-foreground`,
                    children: [
                      t.createur.nom,
                      ` `,
                      (0, import_jsx_runtime.jsx)(`span`, {
                        className: `text-muted-foreground/70`,
                        children: `×`,
                      }),
                      ` `,
                      t.marque.nom,
                    ],
                  }),
                  t.estExemple &&
                    (0, import_jsx_runtime.jsx)(Badge, {
                      variant: `neutral`,
                      children: `exemple`,
                    }),
                ],
              }),
              (0, import_jsx_runtime.jsxs)(`p`, {
                className: `flex flex-wrap items-center gap-x-2.5 gap-y-1 text-caption text-muted-foreground`,
                children: [
                  t.createur.plateforme &&
                    (0, import_jsx_runtime.jsx)(`span`, {
                      children: t.createur.plateforme,
                    }),
                  t.marque.secteur &&
                    (0, import_jsx_runtime.jsxs)(`span`, {
                      children: [`· `, t.marque.secteur],
                    }),
                  t.createur.lienProfil &&
                    (0, import_jsx_runtime.jsxs)(`a`, {
                      href: t.createur.lienProfil,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `inline-flex items-center gap-1 text-primary transition-colors duration-fast hover:text-primary-ink`,
                      children: [
                        (0, import_jsx_runtime.jsx)(IconExternal, {
                          className: `size-3.5`,
                        }),
                        ` Voir le profil`,
                      ],
                    }),
                ],
              }),
            ],
          }),
          (0, import_jsx_runtime.jsx)(Button, {
            variant: `ghost`,
            size: `sm`,
            onClick: () => d({ cible: `partenariat` }),
            children: `Retirer`,
          }),
        ],
      }),
      u?.cible === `partenariat` &&
        (0, import_jsx_runtime.jsx)(`div`, {
          className: `anim-rise flex flex-col gap-3 border-t border-border/60 bg-muted/35 px-6 py-4`,
          children: p
            ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                children: [
                  (0, import_jsx_runtime.jsxs)(`p`, {
                    className: `text-caption text-foreground`,
                    children: [
                      `Ce partenariat porte `,
                      compte$1(f, `lecture`, `lectures`),
                      ` : il ne peut pas être retiré tant qu’elles existent. Retirez d’abord les contenus concernés, ou exportez le dossier.`,
                    ],
                  }),
                  (0, import_jsx_runtime.jsx)(`div`, {
                    className: `flex gap-2`,
                    children: (0, import_jsx_runtime.jsx)(Button, {
                      variant: `ghost`,
                      size: `sm`,
                      onClick: m,
                      children: `Fermer`,
                    }),
                  }),
                ],
              })
            : (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                children: [
                  (0, import_jsx_runtime.jsxs)(`p`, {
                    className: `text-caption text-foreground`,
                    children: [
                      `Retirer ce partenariat et `,
                      compte$1(t.contenus.length, `contenu`, `contenus`),
                      ` ? Cette opération ne se défait pas.`,
                    ],
                  }),
                  (0, import_jsx_runtime.jsxs)(`div`, {
                    className: `flex gap-2`,
                    children: [
                      (0, import_jsx_runtime.jsx)(Button, {
                        size: `sm`,
                        onClick: o,
                        children: `Oui, retirer`,
                      }),
                      (0, import_jsx_runtime.jsx)(Button, {
                        variant: `ghost`,
                        size: `sm`,
                        onClick: m,
                        children: `Annuler`,
                      }),
                    ],
                  }),
                ],
              }),
        }),
      t.contenus.length > 0
        ? (0, import_jsx_runtime.jsx)(`ul`, {
            className: `divide-y divide-border/60 border-t border-border/60`,
            children: t.contenus.map((e) => {
              let t = n[e.id] ?? 0;
              return (0, import_jsx_runtime.jsxs)(
                `li`,
                {
                  className: `flex flex-col gap-3 p-6 transition-colors duration-fast hover:bg-primary-soft/25 sm:flex-row sm:items-start sm:justify-between`,
                  children: [
                    (0, import_jsx_runtime.jsxs)(`div`, {
                      className: `flex min-w-0 flex-col gap-1.5`,
                      children: [
                        (0, import_jsx_runtime.jsxs)(`div`, {
                          className: `flex flex-wrap items-center gap-2`,
                          children: [
                            (0, import_jsx_runtime.jsx)(`span`, {
                              className: `text-callout font-medium text-foreground`,
                              children: e.titre,
                            }),
                            (0, import_jsx_runtime.jsx)(Badge, {
                              variant: `outline`,
                              children: LIBELLES_TYPE$1[e.type],
                            }),
                            t > 0 &&
                              (0, import_jsx_runtime.jsxs)(Badge, {
                                variant: `soft`,
                                children: [
                                  t,
                                  ` `,
                                  t > 1 ? `lectures` : `lecture`,
                                ],
                              }),
                          ],
                        }),
                        e.description &&
                          (0, import_jsx_runtime.jsx)(`p`, {
                            className: `max-w-prose text-caption text-muted-foreground`,
                            children: e.description,
                          }),
                        e.urlOuFichier &&
                          (0, import_jsx_runtime.jsxs)(`a`, {
                            href: e.urlOuFichier,
                            target: `_blank`,
                            rel: `noreferrer`,
                            className: `inline-flex w-fit items-center gap-1 text-caption text-primary transition-colors duration-fast hover:text-primary-ink`,
                            children: [
                              (0, import_jsx_runtime.jsx)(IconExternal, {
                                className: `size-3.5`,
                              }),
                              ` Voir le contenu`,
                            ],
                          }),
                      ],
                    }),
                    u?.cible === `contenu` && u.id === e.id
                      ? (0, import_jsx_runtime.jsxs)(`div`, {
                          className: `anim-rise flex shrink-0 flex-col gap-2 sm:items-end`,
                          children: [
                            (0, import_jsx_runtime.jsx)(`p`, {
                              className: `text-caption text-foreground`,
                              children:
                                t > 0
                                  ? `Retirer ce contenu et ${compte$1(t, `lecture`, `lectures`)} ?`
                                  : `Retirer ce contenu ?`,
                            }),
                            (0, import_jsx_runtime.jsxs)(`div`, {
                              className: `flex gap-1.5`,
                              children: [
                                (0, import_jsx_runtime.jsx)(Button, {
                                  size: `sm`,
                                  onClick: () => {
                                    a(e.id), m();
                                  },
                                  children: `Oui, retirer`,
                                }),
                                (0, import_jsx_runtime.jsx)(Button, {
                                  variant: `ghost`,
                                  size: `sm`,
                                  onClick: m,
                                  children: `Annuler`,
                                }),
                              ],
                            }),
                          ],
                        })
                      : (0, import_jsx_runtime.jsxs)(`div`, {
                          className: `flex shrink-0 items-center gap-1.5`,
                          children: [
                            (0, import_jsx_runtime.jsxs)(Button, {
                              size: `sm`,
                              onClick: () => s(e.id),
                              children: [
                                `Évaluer `,
                                (0, import_jsx_runtime.jsx)(IconArrowRight, {}),
                              ],
                            }),
                            (0, import_jsx_runtime.jsx)(Button, {
                              variant: `ghost`,
                              size: `sm`,
                              "aria-label": `Retirer le contenu`,
                              className: `px-2.5`,
                              onClick: () => d({ cible: `contenu`, id: e.id }),
                              children: (0, import_jsx_runtime.jsx)(
                                IconClose,
                                {},
                              ),
                            }),
                          ],
                        }),
                  ],
                },
                e.id,
              );
            }),
          })
        : (0, import_jsx_runtime.jsx)(`p`, {
            className: `border-t border-border/60 px-6 py-5 text-caption italic text-muted-foreground`,
            children: `Aucun contenu ajouté.`,
          }),
      (0, import_jsx_runtime.jsx)(`div`, {
        className: `border-t border-border/60 bg-muted/35 p-6`,
        children: c
          ? (0, import_jsx_runtime.jsx)(`div`, {
              className: `anim-rise`,
              children: (0, import_jsx_runtime.jsx)(NouveauContenuForm, {
                idBase: t.id,
                onCreer: (e) => {
                  i(e), l(!1);
                },
                onAnnuler: () => l(!1),
              }),
            })
          : (0, import_jsx_runtime.jsxs)(Button, {
              variant: `ghost`,
              size: `sm`,
              onClick: () => l(!0),
              children: [
                (0, import_jsx_runtime.jsx)(IconPlus, {}),
                ` Ajouter un contenu à examiner`,
              ],
            }),
      }),
    ],
  });
}
function NouveauContenuForm({ idBase: e, onCreer: t, onAnnuler: n }) {
  let [i, a] = (0, import_react.useState)(``),
    [o, s] = (0, import_react.useState)(`image`),
    [c, l] = (0, import_react.useState)(``),
    [u, d] = (0, import_react.useState)(``),
    f = i.trim().length > 0;
  return (0, import_jsx_runtime.jsxs)(`form`, {
    className: `flex flex-col gap-4`,
    onSubmit: (e) => {
      e.preventDefault(),
        f &&
          t({
            titre: i.trim(),
            type: o,
            description: c.trim() || void 0,
            urlOuFichier: o === `concept` ? void 0 : u.trim() || void 0,
          });
    },
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `grid gap-4 sm:grid-cols-2`,
        children: [
          (0, import_jsx_runtime.jsx)(Field, {
            label: `Titre du contenu`,
            htmlFor: `${e}-titre`,
            children: (0, import_jsx_runtime.jsx)(Input, {
              id: `${e}-titre`,
              value: i,
              onChange: (e) => a(e.target.value),
              required: !0,
            }),
          }),
          (0, import_jsx_runtime.jsx)(Field, {
            label: `Type`,
            htmlFor: `${e}-type`,
            children: (0, import_jsx_runtime.jsxs)(Select, {
              id: `${e}-type`,
              value: o,
              onChange: (e) => s(e.target.value),
              children: [
                (0, import_jsx_runtime.jsx)(`option`, {
                  value: `image`,
                  children: `Image`,
                }),
                (0, import_jsx_runtime.jsx)(`option`, {
                  value: `video`,
                  children: `Vidéo`,
                }),
                (0, import_jsx_runtime.jsx)(`option`, {
                  value: `texte`,
                  children: `Texte`,
                }),
                (0, import_jsx_runtime.jsx)(`option`, {
                  value: `concept`,
                  children: `Concept à concevoir (anticipation)`,
                }),
              ],
            }),
          }),
        ],
      }),
      o !== `concept` &&
        (0, import_jsx_runtime.jsx)(Field, {
          label: `Lien vers le contenu publié`,
          htmlFor: `${e}-url`,
          hint: `Facultatif`,
          children: (0, import_jsx_runtime.jsx)(Input, {
            id: `${e}-url`,
            type: `url`,
            value: u,
            onChange: (e) => d(e.target.value),
            placeholder: `https://…`,
          }),
        }),
      (0, import_jsx_runtime.jsx)(Field, {
        label: `Description`,
        htmlFor: `${e}-desc`,
        children: (0, import_jsx_runtime.jsx)(Textarea, {
          id: `${e}-desc`,
          rows: 2,
          value: c,
          onChange: (e) => l(e.target.value),
        }),
      }),
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex gap-2`,
        children: [
          (0, import_jsx_runtime.jsx)(Button, {
            type: `submit`,
            size: `sm`,
            disabled: !f,
            children: `Ajouter`,
          }),
          (0, import_jsx_runtime.jsx)(Button, {
            type: `button`,
            variant: `ghost`,
            size: `sm`,
            onClick: n,
            children: `Annuler`,
          }),
        ],
      }),
    ],
  });
}
function compte(e, t, n) {
  return `${e} ${e > 1 ? n : t}`;
}
function dateLisible(e) {
  if (!e) return null;
  let t = new Date(e);
  return Number.isNaN(t.getTime())
    ? null
    : t.toLocaleDateString(`fr-FR`, {
        day: `numeric`,
        month: `long`,
        year: `numeric`,
      });
}
function phraseFusion(e) {
  let t = [];
  return (
    e.partenariatsAjoutes > 0 &&
      t.push(compte(e.partenariatsAjoutes, `partenariat`, `partenariats`)),
    e.contenusAjoutes > 0 &&
      t.push(compte(e.contenusAjoutes, `contenu`, `contenus`)),
    e.evaluationsAjoutees > 0 &&
      t.push(compte(e.evaluationsAjoutees, `lecture`, `lectures`)),
    e.portraitsAjoutes > 0 &&
      t.push(compte(e.portraitsAjoutes, `portrait`, `portraits`)),
    (t.length === 0
      ? `Fusion faite : rien à ajouter, le dossier contenait déjà tout.`
      : `Fusion faite : ${t.join(`, `)} ajoutés.`) +
      (e.portraitsConserves > 0
        ? ` ${compte(e.portraitsConserves, `portrait du fichier a été écarté`, `portraits du fichier ont été écartés`)} : le texte déjà rédigé ici a été conservé.`
        : ``)
  );
}
function ArchiveActions({ onArchiveAppliquee: e }) {
  let t = (0, import_react.useRef)(null),
    [n, i] = (0, import_react.useState)(null),
    [a, o] = (0, import_react.useState)(null),
    [s, c] = (0, import_react.useState)(!1),
    [l, u] = (0, import_react.useState)(null);
  function d() {
    o(null), c(!1);
  }
  async function f(e) {
    try {
      let t = analyserArchive(await e.text());
      i(null), u(null), c(!1), o(t);
    } catch {
      d(),
        u(null),
        i(`Le fichier choisi ne correspond pas au format d'archive Baṣīra.`);
    }
  }
  function p() {
    if (!a) return;
    let t = fusionnerArchive(a.archive);
    d(), u(phraseFusion(t)), e();
  }
  function m() {
    a &&
      (remplacerParArchive(a.archive),
      d(),
      u(`Dossier remplacé par le contenu du fichier.`),
      e());
  }
  let h = a ? construireArchive() : null,
    g = a ? dateLisible(a.archive.dateExport) : null;
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `flex flex-col gap-2 rounded-2xl border border-border/70 bg-card p-5 shadow-xs`,
    "data-shadow": !0,
    children: [
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `mb-1 font-display text-callout text-foreground`,
        children: `Archive`,
      }),
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [
          (0, import_jsx_runtime.jsxs)(Button, {
            variant: `outline`,
            size: `sm`,
            className: `w-full justify-start`,
            onClick: exporterArchiveJSON,
            children: [
              (0, import_jsx_runtime.jsx)(IconDownload, {}),
              ` Exporter (JSON)`,
            ],
          }),
          (0, import_jsx_runtime.jsxs)(Button, {
            variant: `outline`,
            size: `sm`,
            className: `w-full justify-start`,
            onClick: () => t.current?.click(),
            children: [
              (0, import_jsx_runtime.jsx)(IconUpload, {}),
              ` Importer (JSON)`,
            ],
          }),
          (0, import_jsx_runtime.jsx)(`input`, {
            ref: t,
            type: `file`,
            accept: `application/json`,
            hidden: !0,
            onChange: (e) => {
              let t = e.target.files?.[0];
              t && f(t), (e.target.value = ``);
            },
          }),
        ],
      }),
      a &&
        h &&
        (0, import_jsx_runtime.jsxs)(`div`, {
          className: `mt-3 flex flex-col gap-3 border-t border-border/70 pt-3`,
          children: [
            (0, import_jsx_runtime.jsxs)(`div`, {
              className: `flex flex-col gap-1 text-caption text-muted-foreground`,
              children: [
                (0, import_jsx_runtime.jsx)(`p`, {
                  className: `text-foreground`,
                  children: `Ce fichier contient`,
                }),
                (0, import_jsx_runtime.jsxs)(`p`, {
                  children: [
                    compte(
                      a.archive.partenariats.length,
                      `partenariat`,
                      `partenariats`,
                    ),
                    `,`,
                    ` `,
                    compte(a.archive.evaluations.length, `lecture`, `lectures`),
                    `,`,
                    ` `,
                    compte(
                      Object.keys(a.archive.portraits).length,
                      `portrait`,
                      `portraits`,
                    ),
                    `.`,
                  ],
                }),
                g &&
                  (0, import_jsx_runtime.jsxs)(`p`, {
                    children: [`Exporté le `, g, `.`],
                  }),
                a.versionLue === 1 &&
                  (0, import_jsx_runtime.jsx)(`p`, {
                    className: `italic`,
                    children: `Archive d’un format antérieur : elle ne porte aucun portrait.`,
                  }),
                (0, import_jsx_runtime.jsx)(`p`, {
                  className: `mt-1 text-foreground`,
                  children: `Le dossier actuel contient`,
                }),
                (0, import_jsx_runtime.jsxs)(`p`, {
                  children: [
                    compte(
                      h.partenariats.length,
                      `partenariat`,
                      `partenariats`,
                    ),
                    `,`,
                    ` `,
                    compte(h.evaluations.length, `lecture`, `lectures`),
                    `,`,
                    ` `,
                    compte(
                      Object.keys(h.portraits).length,
                      `portrait`,
                      `portraits`,
                    ),
                    `.`,
                  ],
                }),
              ],
            }),
            (0, import_jsx_runtime.jsxs)(Button, {
              variant: `outline`,
              size: `sm`,
              className: `w-full justify-start`,
              onClick: exporterArchiveJSON,
              children: [
                (0, import_jsx_runtime.jsx)(IconDownload, {}),
                ` Exporter le dossier actuel d’abord`,
              ],
            }),
            s
              ? (0, import_jsx_runtime.jsxs)(`div`, {
                  className: `flex flex-col gap-2`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`p`, {
                      className: `text-caption italic text-foreground`,
                      children: `Le dossier actuel sera effacé, y compris les lectures et les portraits qui ne sont pas dans le fichier. Cette opération ne se défait pas.`,
                    }),
                    (0, import_jsx_runtime.jsx)(Button, {
                      variant: `primary`,
                      size: `sm`,
                      className: `w-full`,
                      onClick: m,
                      children: `Oui, remplacer le dossier`,
                    }),
                    (0, import_jsx_runtime.jsx)(Button, {
                      variant: `ghost`,
                      size: `sm`,
                      className: `w-full`,
                      onClick: () => c(!1),
                      children: `Revenir en arrière`,
                    }),
                  ],
                })
              : (0, import_jsx_runtime.jsxs)(`div`, {
                  className: `flex flex-col gap-2`,
                  children: [
                    (0, import_jsx_runtime.jsx)(Button, {
                      variant: `primary`,
                      size: `sm`,
                      className: `w-full`,
                      onClick: p,
                      children: `Fusionner`,
                    }),
                    (0, import_jsx_runtime.jsx)(`p`, {
                      className: `text-caption text-muted-foreground`,
                      children: `Ajoute ce qui manque et ne remplace rien : en cas de doublon, le dossier d’ici fait foi.`,
                    }),
                    (0, import_jsx_runtime.jsx)(Button, {
                      variant: `outline`,
                      size: `sm`,
                      className: `w-full`,
                      onClick: () => c(!0),
                      children: `Remplacer le dossier`,
                    }),
                    (0, import_jsx_runtime.jsx)(Button, {
                      variant: `ghost`,
                      size: `sm`,
                      className: `w-full`,
                      onClick: d,
                      children: `Annuler`,
                    }),
                  ],
                }),
          ],
        }),
      l &&
        (0, import_jsx_runtime.jsx)(`p`, {
          className: `mt-1 text-caption text-muted-foreground`,
          children: l,
        }),
      n &&
        (0, import_jsx_runtime.jsx)(`p`, {
          className: `text-caption italic text-foreground`,
          children: n,
        }),
    ],
  });
}
function PlaceAdepte() {
  return (0, import_jsx_runtime.jsxs)(`div`, {
    role: `note`,
    "aria-label": `Place de l'adepte`,
    className: `flex flex-col gap-3 rounded-2xl border border-primary/15 bg-primary-soft/55 p-5`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [
          (0, import_jsx_runtime.jsx)(`span`, {
            className: `flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-xs`,
            "data-shadow": !0,
            children: (0, import_jsx_runtime.jsx)(IconEye, {
              className: `size-5`,
            }),
          }),
          (0, import_jsx_runtime.jsx)(`span`, {
            className: `font-display text-callout text-primary-ink`,
            children: `L'adepte`,
          }),
        ],
      }),
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `text-caption leading-relaxed text-muted-foreground`,
        children: `Absent de cet écran, présent dans chaque question posée. Au nom de qui l'examen est conduit.`,
      }),
    ],
  });
}
function ScreenHeader({
  eyebrow: e,
  title: t,
  description: n,
  aside: i,
  className: a,
}) {
  return (0, import_jsx_runtime.jsxs)(`header`, {
    className: cn(`mb-9 flex flex-col gap-3`, a),
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex items-start justify-between gap-4`,
        children: [
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              e &&
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `hidden`,
                  children: e,
                }),
              (0, import_jsx_runtime.jsx)(`h1`, {
                className: `text-balance font-display text-title text-foreground`,
                children: t,
              }),
            ],
          }),
          i &&
            (0, import_jsx_runtime.jsx)(`div`, {
              className: `shrink-0`,
              children: i,
            }),
        ],
      }),
      n &&
        (0, import_jsx_runtime.jsx)(`p`, {
          className: `max-w-[58ch] text-pretty text-body text-muted-foreground`,
          children: n,
        }),
    ],
  });
}
function EmptyState({
  animation: e = `onde`,
  title: t,
  description: n,
  action: i,
  className: a,
}) {
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: cn(
      `anim-pop flex flex-col items-center justify-center gap-4 rounded-2xl border border-border/60 bg-card/70 px-6 py-14 text-center shadow-xs`,
      a,
    ),
    "data-shadow": !0,
    children: [
      (0, import_jsx_runtime.jsx)(Animation, { nom: e, className: `size-32` }),
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex flex-col gap-1.5`,
        children: [
          (0, import_jsx_runtime.jsx)(`p`, {
            className: `font-display text-headline text-foreground`,
            children: t,
          }),
          n &&
            (0, import_jsx_runtime.jsx)(`p`, {
              className: `mx-auto max-w-sm text-callout text-muted-foreground`,
              children: n,
            }),
        ],
      }),
      i &&
        (0, import_jsx_runtime.jsx)(`div`, { className: `mt-1`, children: i }),
    ],
  });
}
function RecueilScreen({
  typeUtilisateur: e,
  partenariatsApi: t,
  evaluations: n,
  onEvaluer: i,
  onVoirCorpus: a,
  onArchiveAppliquee: o,
  onRetirerContenu: s,
}) {
  let {
      partenariats: c,
      ajouterPartenariat: l,
      ajouterContenu: u,
      supprimerPartenariat: d,
    } = t,
    f = n.reduce(
      (e, t) => ((e[t.contenuId] = (e[t.contenuId] ?? 0) + 1), e),
      {},
    ),
    p = c.reduce((e, t) => e + t.contenus.length, 0);
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-8`,
        children: [
          (0, import_jsx_runtime.jsx)(ScreenHeader, {
            eyebrow: `Moment 01 · ${e === `marque` ? `Section marque` : `Section créateur`}`,
            title: `Recueil`,
            description:
              e === `marque`
                ? `Renseigner le créateur pressenti et rassembler les contenus à soumettre à l’examen.`
                : `Rassembler ce que vous avez publié, seul ou avec une marque, et le soumettre à l’examen.`,
          }),
          c.length === 0
            ? (0, import_jsx_runtime.jsx)(EmptyState, {
                animation: `dossier`,
                title: `Aucun partenariat`,
                description: `Renseignez un créateur et une marque, puis déposez les contenus à examiner.`,
                action: (0, import_jsx_runtime.jsx)(NouveauPartenariatForm, {
                  onCreer: l,
                }),
              })
            : (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                children: [
                  (0, import_jsx_runtime.jsx)(`div`, {
                    className: `stagger flex flex-col gap-5`,
                    children: c.map((e, t) =>
                      (0, import_jsx_runtime.jsx)(
                        PartenariatCard,
                        {
                          index: t + 1,
                          partenariat: e,
                          nombreLecturesParContenu: f,
                          onAjouterContenu: (t) => u(e.id, t),
                          onSupprimerContenu: (t) => s(e.id, t),
                          onSupprimerPartenariat: () => d(e.id),
                          onEvaluer: (t) => i(e.id, t),
                        },
                        e.id,
                      ),
                    ),
                  }),
                  (0, import_jsx_runtime.jsx)(NouveauPartenariatForm, {
                    onCreer: l,
                  }),
                ],
              }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(`aside`, {
        className: `flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start`,
        children: [
          (0, import_jsx_runtime.jsx)(PlaceAdepte, {}),
          c.length > 0 &&
            (0, import_jsx_runtime.jsxs)(`div`, {
              className: `rounded-2xl border border-border/70 bg-card p-5 shadow-xs`,
              "data-shadow": !0,
              children: [
                (0, import_jsx_runtime.jsx)(`p`, {
                  className: `font-display text-callout text-foreground`,
                  children: `Le dossier`,
                }),
                (0, import_jsx_runtime.jsxs)(`dl`, {
                  className: `mt-3 flex flex-col gap-2 text-caption text-muted-foreground`,
                  children: [
                    (0, import_jsx_runtime.jsxs)(`div`, {
                      className: `flex items-baseline justify-between gap-3`,
                      children: [
                        (0, import_jsx_runtime.jsx)(`dt`, {
                          children: `Partenariats`,
                        }),
                        (0, import_jsx_runtime.jsx)(`dd`, {
                          className: `tabular-nums text-foreground`,
                          children: c.length,
                        }),
                      ],
                    }),
                    (0, import_jsx_runtime.jsxs)(`div`, {
                      className: `flex items-baseline justify-between gap-3`,
                      children: [
                        (0, import_jsx_runtime.jsx)(`dt`, {
                          children: `Contenus`,
                        }),
                        (0, import_jsx_runtime.jsx)(`dd`, {
                          className: `tabular-nums text-foreground`,
                          children: p,
                        }),
                      ],
                    }),
                    (0, import_jsx_runtime.jsxs)(`div`, {
                      className: `flex items-baseline justify-between gap-3`,
                      children: [
                        (0, import_jsx_runtime.jsx)(`dt`, {
                          children: `Lectures`,
                        }),
                        (0, import_jsx_runtime.jsx)(`dd`, {
                          className: `tabular-nums text-foreground`,
                          children: n.length,
                        }),
                      ],
                    }),
                  ],
                }),
                n.length > 0 &&
                  (0, import_jsx_runtime.jsxs)(Button, {
                    variant: `outline`,
                    size: `sm`,
                    className: `mt-4 w-full`,
                    onClick: a,
                    children: [
                      (0, import_jsx_runtime.jsx)(IconGrid, {}),
                      ` Corpus des lectures`,
                    ],
                  }),
              ],
            }),
          (0, import_jsx_runtime.jsx)(ArchiveActions, {
            onArchiveAppliquee: o,
          }),
        ],
      }),
    ],
  });
}
var __defProp$13 = Object.defineProperty,
  __name$13 = (e, t) => __defProp$13(e, `name`, { value: t, configurable: !0 }),
  canUseDOM = !!(
    typeof window < `u` &&
    window.document &&
    window.document.createElement
  );
function composeEventHandlers(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return __name$13(function (i) {
    if ((e?.(i), n === !1 || !i || !i.defaultPrevented)) return t?.(i);
  }, `handleEvent`);
}
__name$13(composeEventHandlers, `composeEventHandlers`);
function getOwnerWindow(e) {
  if (!canUseDOM) throw Error(`Cannot access window outside of the DOM`);
  return e?.ownerDocument?.defaultView ?? window;
}
__name$13(getOwnerWindow, `getOwnerWindow`);
function getOwnerDocument(e) {
  if (!canUseDOM) throw Error(`Cannot access document outside of the DOM`);
  return e?.ownerDocument ?? document;
}
__name$13(getOwnerDocument, `getOwnerDocument`);
function getActiveElement(e, t = !1) {
  let { activeElement: n } = getOwnerDocument(e);
  if (!n?.nodeName) return null;
  if (isFrame(n) && n.contentDocument)
    return getActiveElement(n.contentDocument.body, t);
  if (t) {
    let e = n.getAttribute(`aria-activedescendant`);
    if (e) {
      let t = getOwnerDocument(n).getElementById(e);
      if (t) return t;
    }
  }
  return n;
}
__name$13(getActiveElement, `getActiveElement`);
function isFrame(e) {
  return e.tagName === `IFRAME`;
}
__name$13(isFrame, `isFrame`);
var __defProp$12 = Object.defineProperty,
  __name$12 = (e, t) => __defProp$12(e, `name`, { value: t, configurable: !0 });
function createContext2(e, t) {
  let n = import_react.createContext(t);
  n.displayName = e + `Context`;
  let i = __name$12((e) => {
    let { children: t, ...i } = e,
      a = import_react.useMemo(() => i, Object.values(i));
    return (0, import_jsx_runtime.jsx)(n.Provider, { value: a, children: t });
  }, `Provider`);
  i.displayName = e + `Provider`;
  function a(i, a = {}) {
    let { optional: o = !1 } = a,
      s = import_react.useContext(n);
    if (s) return s;
    if (t !== void 0) return t;
    if (!o) throw Error(`\`${i}\` must be used within \`${e}\``);
  }
  return __name$12(a, `useContext`), [i, a];
}
__name$12(createContext2, `createContext`);
function createContextScope(e, t = []) {
  let n = [];
  function i(t, i) {
    let a = import_react.createContext(i);
    a.displayName = t + `Context`;
    let o = n.length;
    n = [...n, i];
    let s = __name$12((t) => {
      let { scope: n, children: i, ...s } = t,
        c = n?.[e]?.[o] || a,
        l = import_react.useMemo(() => s, Object.values(s));
      return (0, import_jsx_runtime.jsx)(c.Provider, { value: l, children: i });
    }, `Provider`);
    s.displayName = t + `Provider`;
    function c(n, s, c = {}) {
      let { optional: l = !1 } = c,
        u = s?.[e]?.[o] || a,
        d = import_react.useContext(u);
      if (d) return d;
      if (i !== void 0) return i;
      if (!l) throw Error(`\`${n}\` must be used within \`${t}\``);
    }
    return __name$12(c, `useContext`), [s, c];
  }
  __name$12(i, `createContext`);
  let a = __name$12(() => {
    let t = n.map((e) => import_react.createContext(e));
    return __name$12(function (n) {
      let i = n?.[e] || t;
      return import_react.useMemo(
        () => ({ [`__scope${e}`]: { ...n, [e]: i } }),
        [n, i],
      );
    }, `useScope`);
  }, `createScope`);
  return (a.scopeName = e), [i, composeContextScopes(a, ...t)];
}
__name$12(createContextScope, `createContextScope`);
function composeContextScopes(...e) {
  let t = e[0];
  if (e.length === 1) return t;
  let n = __name$12(() => {
    let n = e.map((e) => ({ useScope: e(), scopeName: e.scopeName }));
    return __name$12(function (e) {
      let i = n.reduce((t, { useScope: n, scopeName: i }) => {
        let a = n(e)[`__scope${i}`];
        return { ...t, ...a };
      }, {});
      return import_react.useMemo(
        () => ({ [`__scope${t.scopeName}`]: i }),
        [i],
      );
    }, `useComposedScopes`);
  }, `createScope`);
  return (n.scopeName = t.scopeName), n;
}
__name$12(composeContextScopes, `composeContextScopes`);
var useLayoutEffect2 = globalThis?.document
    ? import_react.useLayoutEffect
    : () => {},
  __defProp$11 = Object.defineProperty,
  __name$11 = (e, t) => __defProp$11(e, `name`, { value: t, configurable: !0 });
function createCollection(e) {
  let t = e + `CollectionProvider`,
    [n, i] = createContextScope(t),
    [a, o] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    s = __name$11((e) => {
      let { scope: t, children: n } = e,
        i = import_react.useRef(null),
        o = import_react.useRef(new Map()).current;
      return (0, import_jsx_runtime.jsx)(a, {
        scope: t,
        itemMap: o,
        collectionRef: i,
        children: n,
      });
    }, `CollectionProvider`);
  s.displayName = t;
  let c = e + `CollectionSlot`,
    l = createSlot(c),
    u = import_react.forwardRef((e, t) => {
      let { scope: n, children: i } = e,
        a = useComposedRefs(t, o(c, n).collectionRef);
      return (0, import_jsx_runtime.jsx)(l, { ref: a, children: i });
    });
  u.displayName = c;
  let d = e + `CollectionItemSlot`,
    f = `data-radix-collection-item`,
    p = createSlot(d),
    m = import_react.forwardRef((e, t) => {
      let { scope: n, children: i, ...a } = e,
        s = import_react.useRef(null),
        c = useComposedRefs(t, s),
        l = o(d, n);
      return (
        import_react.useEffect(
          () => (
            l.itemMap.set(s, { ref: s, ...a }), () => void l.itemMap.delete(s)
          ),
        ),
        (0, import_jsx_runtime.jsx)(p, { [f]: ``, ref: c, children: i })
      );
    });
  m.displayName = d;
  function h(t) {
    let n = o(e + `CollectionConsumer`, t);
    return import_react.useCallback(() => {
      let e = n.collectionRef.current;
      if (!e) return [];
      let t = Array.from(e.querySelectorAll(`[${f}]`));
      return Array.from(n.itemMap.values()).sort(
        (e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current),
      );
    }, [n.collectionRef, n.itemMap]);
  }
  return (
    __name$11(h, `useCollection`), [{ Provider: s, Slot: u, ItemSlot: m }, h, i]
  );
}
__name$11(createCollection, `createCollection`);
var __instanciated = new WeakMap(),
  OrderedDict = class e extends Map {
    static {
      __name$11(this, `OrderedDict`);
    }
    #e;
    constructor(e) {
      super(e), (this.#e = [...super.keys()]), __instanciated.set(this, !0);
    }
    set(e, t) {
      return (
        __instanciated.get(this) && !this.has(e) && this.#e.push(e),
        super.set(e, t),
        this
      );
    }
    insert(e, t, n) {
      let i = this.has(t),
        a = i ? this.size : this.size + 1,
        o = toSafeInteger(e),
        s = o >= 0 ? Math.min(o, a - 1) : Math.max(a + o, 0);
      if (i ? this.#e.indexOf(t) === s : s === this.size)
        return this.set(t, n), this;
      let c = this.#e.filter((e) => e !== t);
      c.splice(s, 0, t);
      let l = c.map((e) => [e, e === t ? n : this.get(e)]);
      this.clear();
      for (let [e, t] of l) this.set(e, t);
      return this;
    }
    with(t, n, i) {
      let a = new e(this);
      return a.insert(t, n, i), a;
    }
    before(e) {
      let t = this.#e.indexOf(e) - 1;
      if (!(t < 0)) return this.entryAt(t);
    }
    setBefore(e, t, n) {
      let i = this.#e.indexOf(e);
      if (i === -1) return this;
      let a = this.#e.indexOf(t),
        o = a !== -1 && a < i ? i - 1 : i;
      return this.insert(o, t, n);
    }
    after(e) {
      let t = this.#e.indexOf(e);
      if (((t = t === -1 || t === this.size - 1 ? -1 : t + 1), t !== -1))
        return this.entryAt(t);
    }
    setAfter(e, t, n) {
      let i = this.#e.indexOf(e);
      if (i === -1) return this;
      let a = this.#e.indexOf(t),
        o = a !== -1 && a <= i ? i : i + 1;
      return this.insert(o, t, n);
    }
    first() {
      return this.entryAt(0);
    }
    last() {
      return this.entryAt(-1);
    }
    clear() {
      return (this.#e = []), super.clear();
    }
    delete(e) {
      let t = super.delete(e);
      return t && this.#e.splice(this.#e.indexOf(e), 1), t;
    }
    deleteAt(e) {
      let t = this.keyAt(e);
      return t !== void 0 && this.delete(t);
    }
    at(e) {
      let t = at(this.#e, e);
      if (t !== void 0) return this.get(t);
    }
    entryAt(e) {
      let t = at(this.#e, e);
      if (t !== void 0) return [t, this.get(t)];
    }
    indexOf(e) {
      return this.#e.indexOf(e);
    }
    keyAt(e) {
      return at(this.#e, e);
    }
    from(e, t) {
      let n = this.indexOf(e);
      if (n === -1) return;
      let i = n + t;
      return (
        i < 0 && (i = 0), i >= this.size && (i = this.size - 1), this.at(i)
      );
    }
    keyFrom(e, t) {
      let n = this.indexOf(e);
      if (n === -1) return;
      let i = n + t;
      return (
        i < 0 && (i = 0), i >= this.size && (i = this.size - 1), this.keyAt(i)
      );
    }
    find(e, t) {
      let n = 0;
      for (let i of this) {
        if (Reflect.apply(e, t, [i, n, this])) return i;
        n++;
      }
    }
    findIndex(e, t) {
      let n = 0;
      for (let i of this) {
        if (Reflect.apply(e, t, [i, n, this])) return n;
        n++;
      }
      return -1;
    }
    filter(t, n) {
      let i = [],
        a = 0;
      for (let e of this) Reflect.apply(t, n, [e, a, this]) && i.push(e), a++;
      return new e(i);
    }
    map(t, n) {
      let i = [],
        a = 0;
      for (let e of this)
        i.push([e[0], Reflect.apply(t, n, [e, a, this])]), a++;
      return new e(i);
    }
    reduce(...e) {
      let [t, n] = e,
        i = e.length > 1;
      if (!i && this.size === 0)
        throw TypeError(`Reduce of empty OrderedDict with no initial value`);
      let a = 0,
        o = n;
      for (let e of this)
        (o = a === 0 && !i ? e : Reflect.apply(t, this, [o, e, a, this])), a++;
      return o;
    }
    reduceRight(...e) {
      let [t, n] = e,
        i = e.length > 1;
      if (!i && this.size === 0)
        throw TypeError(`Reduce of empty OrderedDict with no initial value`);
      let a = n;
      for (let e = this.size - 1; e >= 0; e--) {
        let n = this.entryAt(e);
        a =
          e === this.size - 1 && !i
            ? n
            : Reflect.apply(t, this, [a, n, e, this]);
      }
      return a;
    }
    sort(e) {
      if (typeof e != `function`)
        throw TypeError(`OrderedDict.sort requires a compare function`);
      let t = [...this.entries()].sort(e);
      this.clear();
      for (let [e, n] of t) this.set(e, n);
      return this;
    }
    toSorted(t) {
      if (typeof t != `function`)
        throw TypeError(`OrderedDict.toSorted requires a compare function`);
      let n = [...this.entries()].sort(t);
      return new e(n);
    }
    toReversed() {
      let t = new e();
      for (let e = this.size - 1; e >= 0; e--) {
        let n = this.keyAt(e),
          i = this.get(n);
        t.set(n, i);
      }
      return t;
    }
    toSpliced(...t) {
      let n = [...this.entries()];
      return n.splice(...t), new e(n);
    }
    slice(t, n) {
      let i = new e();
      for (let e of this.#e.slice(t, n)) i.set(e, this.get(e));
      return i;
    }
    every(e, t) {
      let n = 0;
      for (let i of this) {
        if (!Reflect.apply(e, t, [i, n, this])) return !1;
        n++;
      }
      return !0;
    }
    some(e, t) {
      let n = 0;
      for (let i of this) {
        if (Reflect.apply(e, t, [i, n, this])) return !0;
        n++;
      }
      return !1;
    }
  };
function at(e, t) {
  if (`at` in Array.prototype) return Array.prototype.at.call(e, t);
  let n = toSafeIndex(e, t);
  return n === -1 ? void 0 : e[n];
}
__name$11(at, `at`);
function toSafeIndex(e, t) {
  let n = e.length,
    i = toSafeInteger(t),
    a = i >= 0 ? i : n + i;
  return a < 0 || a >= n ? -1 : a;
}
__name$11(toSafeIndex, `toSafeIndex`);
function toSafeInteger(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
__name$11(toSafeInteger, `toSafeInteger`);
function createCollection2(e) {
  let t = e + `CollectionProvider`,
    [n, i] = createContextScope(t),
    [a, o] = n(t);
  a.displayName = e + `CollectionStableContextProvider`;
  let [s, c] = n(t);
  s.displayName = e + `CollectionStatefulContextProvider`;
  let l = __name$11(
    ({ state: e, ...t }) =>
      e
        ? (0, import_jsx_runtime.jsx)(d, { ...t, state: e })
        : (0, import_jsx_runtime.jsx)(u, { ...t }),
    `CollectionProvider`,
  );
  l.displayName = t;
  let u = __name$11((e) => {
    let t = y();
    return (0, import_jsx_runtime.jsx)(d, { ...e, state: t });
  }, `CollectionInit`);
  u.displayName = e + `CollectionInit`;
  let d = __name$11((e) => {
    let { scope: t, children: n, state: i } = e,
      o = import_react.useRef(null),
      [c, l] = import_react.useState(null),
      u = useComposedRefs(o, l),
      [d, f] = i,
      p = import_react.useRef(new OrderedDict()),
      m = import_react.useCallback(() => {
        let e = p.current;
        return isInDocumentOrder(e) || e.sort(sortByDocumentPosition), e;
      }, []);
    return (
      import_react.useEffect(() => {
        if (!c) return;
        let e = getChildListObserver(() => {
          f((e) => {
            let t = e.toSorted(sortByDocumentPosition);
            return t.some(([t], n) => e.keyAt(n) !== t) ? t : e;
          });
        });
        return (
          e.observe(c, { childList: !0, subtree: !0 }),
          () => {
            e.disconnect();
          }
        );
      }, [c, f]),
      (0, import_jsx_runtime.jsx)(a, {
        scope: t,
        collectionElementRef: u,
        collectionElementRefObject: o,
        getCollection: m,
        setCollection: f,
        registryRef: p,
        children: (0, import_jsx_runtime.jsx)(s, {
          scope: t,
          collectionElement: c,
          collection: d,
          children: n,
        }),
      })
    );
  }, `CollectionProviderImpl`);
  d.displayName = e + `CollectionProviderImpl`;
  let f = e + `CollectionSlot`,
    p = createSlot(f),
    m = import_react.forwardRef((e, t) => {
      let { scope: n, children: i } = e,
        a = useComposedRefs(t, o(f, n).collectionElementRef);
      return (0, import_jsx_runtime.jsx)(p, { ref: a, children: i });
    });
  m.displayName = f;
  let h = e + `CollectionItemSlot`,
    g = `data-radix-collection-item`,
    _ = createSlot(h),
    v = import_react.forwardRef((e, t) => {
      let { scope: n, children: i, ...a } = e,
        s = import_react.useRef(null),
        { setCollection: c, registryRef: l } = o(h, n),
        u = import_react.useRef(a);
      shallowEqual(u.current, a) || (u.current = a);
      let d = u.current,
        f = useComposedRefs(
          t,
          import_react.useCallback(
            (e) => {
              let t = l.current;
              e
                ? t.set(e, { ...u.current, element: e })
                : s.current && t.delete(s.current);
            },
            [l],
          ),
          s,
        );
      useLayoutEffect2(() => {
        let e = s.current,
          t = l.current;
        e && t.has(e) && t.set(e, { ...d, element: e });
      }, [d, l]);
      let p = import_react.useRef(null);
      return (
        import_react.useEffect(() => {
          let e = s.current,
            t = p.current;
          ((t?.element ?? null) !== e || (e && t?.itemData !== d)) &&
            ((p.current = e ? { element: e, itemData: d } : null),
            c((n) => {
              let i = new OrderedDict(n);
              return (
                t && t.element !== e && i.delete(t.element),
                e && i.set(e, { ...d, element: e }),
                i.sort(sortByDocumentPosition)
              );
            }));
        }),
        import_react.useEffect(
          () => () => {
            let e = p.current;
            (p.current = null),
              e &&
                c((t) => {
                  if (!t.has(e.element)) return t;
                  let n = new OrderedDict(t);
                  return n.delete(e.element), n;
                });
          },
          [c],
        ),
        (0, import_jsx_runtime.jsx)(_, {
          "data-radix-collection-item": ``,
          ref: f,
          children: i,
        })
      );
    });
  v.displayName = h;
  function y() {
    return import_react.useState(new OrderedDict());
  }
  __name$11(y, `useInitCollection`);
  function b(t) {
    let { collection: n } = c(e + `CollectionConsumer`, t);
    return n;
  }
  __name$11(b, `useCollection`);
  function x(t) {
    let { getCollection: n } = o(e + `CollectionConsumer`, t);
    return n;
  }
  return (
    __name$11(x, `useGetCollection`),
    [
      { Provider: l, Slot: m, ItemSlot: v },
      {
        createCollectionScope: i,
        useCollection: b,
        useGetCollection: x,
        useInitCollection: y,
      },
    ]
  );
}
__name$11(createCollection2, `createCollection`);
function shallowEqual(e, t) {
  if (e === t) return !0;
  if (typeof e != `object` || typeof t != `object` || e == null || t == null)
    return !1;
  let n = Object.keys(e),
    i = Object.keys(t);
  if (n.length !== i.length) return !1;
  for (let i of n)
    if (!Object.prototype.hasOwnProperty.call(t, i) || e[i] !== t[i]) return !1;
  return !0;
}
__name$11(shallowEqual, `shallowEqual`);
function isElementPreceding(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
__name$11(isElementPreceding, `isElementPreceding`);
function isInDocumentOrder(e) {
  let t;
  for (let n of e.keys()) {
    if (t) {
      let e = t.compareDocumentPosition(n);
      if (
        !(e & Node.DOCUMENT_POSITION_DISCONNECTED) &&
        e & Node.DOCUMENT_POSITION_PRECEDING
      )
        return !1;
    }
    t = n;
  }
  return !0;
}
__name$11(isInDocumentOrder, `isInDocumentOrder`);
function sortByDocumentPosition(e, t) {
  return !e[1].element || !t[1].element
    ? 0
    : isElementPreceding(e[1].element, t[1].element)
      ? -1
      : 1;
}
__name$11(sortByDocumentPosition, `sortByDocumentPosition`);
function getChildListObserver(e) {
  return new MutationObserver((t) => {
    for (let n of t)
      if (n.type === `childList`) {
        e();
        return;
      }
  });
}
__name$11(getChildListObserver, `getChildListObserver`);
var __defProp$10 = Object.defineProperty,
  __name$10 = (e, t) => __defProp$10(e, `name`, { value: t, configurable: !0 }),
  useReactId = import_react.useId || (() => void 0),
  count = 0;
function useId(e) {
  let [t, n] = import_react.useState(useReactId());
  return (
    useLayoutEffect2(() => {
      e || n((e) => e ?? String(count++));
    }, [e]),
    e || (t ? `radix-${t}` : ``)
  );
}
__name$10(useId, `useId`);
var __defProp$9 = Object.defineProperty,
  __name$9 = (e, t) => __defProp$9(e, `name`, { value: t, configurable: !0 }),
  useReactInsertionEffect$1 = import_react.useInsertionEffect;
function useCallbackRef(e) {
  let t = import_react.useRef(e);
  return (
    typeof useReactInsertionEffect$1 == `function`
      ? useReactInsertionEffect$1(() => {
          t.current = e;
        })
      : useLayoutEffect2(() => {
          t.current = e;
        }),
    import_react.useMemo(
      () =>
        (...e) =>
          t.current?.(...e),
      [],
    )
  );
}
__name$9(useCallbackRef, `useCallbackRef`);
var __defProp$8 = Object.defineProperty,
  __name$8 = (e, t) => __defProp$8(e, `name`, { value: t, configurable: !0 }),
  useReactEffectEvent = import_react.useEffectEvent,
  useReactInsertionEffect = import_react.useInsertionEffect;
function useEffectEvent(e) {
  if (typeof useReactEffectEvent == `function`) return useReactEffectEvent(e);
  let t = import_react.useRef(() => {
    throw Error(`Cannot call an event handler while rendering.`);
  });
  return (
    typeof useReactInsertionEffect == `function`
      ? useReactInsertionEffect(() => {
          t.current = e;
        })
      : useLayoutEffect2(() => {
          t.current = e;
        }),
    import_react.useMemo(
      () =>
        (...e) =>
          t.current?.(...e),
      [],
    )
  );
}
__name$8(useEffectEvent, `useEffectEvent`);
var __defProp$7 = Object.defineProperty,
  __name$7 = (e, t) => __defProp$7(e, `name`, { value: t, configurable: !0 }),
  useInsertionEffect = import_react.useInsertionEffect || useLayoutEffect2;
function useControllableState({
  prop: e,
  defaultProp: t,
  onChange: n = __name$7(() => {}, `onChange`),
  caller: i,
}) {
  let [a, o, s] = useUncontrolledState({ defaultProp: t, onChange: n }),
    c = e !== void 0;
  return [
    c ? e : a,
    import_react.useCallback(
      (t) => {
        if (c) {
          let n = isFunction$1(t) ? t(e) : t;
          n !== e && s.current?.(n);
        } else o(t);
      },
      [c, e, o, s],
    ),
  ];
}
__name$7(useControllableState, `useControllableState`);
function useUncontrolledState({ defaultProp: e, onChange: t }) {
  let [n, i] = import_react.useState(e),
    a = import_react.useRef(n),
    o = import_react.useRef(t);
  return (
    useInsertionEffect(() => {
      o.current = t;
    }, [t]),
    import_react.useEffect(() => {
      a.current !== n && (o.current?.(n), (a.current = n));
    }, [n, a]),
    [n, i, o]
  );
}
__name$7(useUncontrolledState, `useUncontrolledState`);
function isFunction$1(e) {
  return typeof e == `function`;
}
__name$7(isFunction$1, `isFunction`);
var SYNC_STATE = Symbol(`RADIX:SYNC_STATE`);
function useControllableStateReducer(e, t, n, i) {
  let { prop: a, defaultProp: o, onChange: s, caller: c } = t,
    l = a !== void 0,
    u = useEffectEvent(s),
    d = [{ ...n, state: o }];
  i && d.push(i);
  let [f, p] = import_react.useReducer(
      (t, n) => {
        if (n.type === SYNC_STATE) return { ...t, state: n.state };
        let i = e(t, n);
        return l && !Object.is(i.state, t.state) && u(i.state), i;
      },
      ...d,
    ),
    m = f.state,
    h = import_react.useRef(m);
  import_react.useEffect(() => {
    h.current !== m && ((h.current = m), l || u(m));
  }, [m, h, l]);
  let g = import_react.useMemo(
    () => (a === void 0 ? f : { ...f, state: a }),
    [f, a],
  );
  return (
    import_react.useEffect(() => {
      l && !Object.is(a, f.state) && p({ type: SYNC_STATE, state: a });
    }, [a, f.state, l]),
    [g, p]
  );
}
__name$7(useControllableStateReducer, `useControllableStateReducer`);
var __defProp$6 = Object.defineProperty,
  __name$6 = (e, t) => __defProp$6(e, `name`, { value: t, configurable: !0 }),
  Direction$1 = { LTR: `ltr`, RTL: `rtl` },
  DirectionContext = import_react.createContext(void 0);
function useDirection(e) {
  let t = import_react.useContext(DirectionContext);
  return e || t || Direction$1.LTR;
}
__name$6(useDirection, `useDirection`);
var __defProp$5 = Object.defineProperty,
  __name$5 = (e, t) => __defProp$5(e, `name`, { value: t, configurable: !0 }),
  _isHydrated = !1;
function useIsHydrated() {
  let [e, t] = import_react.useState(_isHydrated);
  return (
    import_react.useEffect(() => {
      _isHydrated || ((_isHydrated = !0), t(!0));
    }, []),
    e
  );
}
__name$5(useIsHydrated, `useIsHydrated`);
var useReactSyncExternalStore = import_react.useSyncExternalStore;
function subscribe() {
  return () => {};
}
__name$5(subscribe, `subscribe`);
function useIsHydratedModern() {
  return useReactSyncExternalStore(
    subscribe,
    () => !0,
    () => !1,
  );
}
__name$5(useIsHydratedModern, `useIsHydratedModern`);
var useIsHydrated2 =
    typeof useReactSyncExternalStore == `function`
      ? useIsHydratedModern
      : useIsHydrated,
  __defProp$4 = Object.defineProperty,
  __name$4 = (e, t) => __defProp$4(e, `name`, { value: t, configurable: !0 }),
  ENTRY_FOCUS = `rovingFocusGroup.onEntryFocus`,
  EVENT_OPTIONS = { bubbles: !1, cancelable: !0 },
  GROUP_NAME = `RovingFocusGroup`,
  [Collection, useCollection, createCollectionScope] =
    createCollection(GROUP_NAME),
  [createRovingFocusGroupContext, createRovingFocusGroupScope] =
    createContextScope(GROUP_NAME, [createCollectionScope]),
  Orientation$1 = { Vertical: `vertical`, Horizontal: `horizontal` },
  Direction = { LTR: `ltr`, RTL: `rtl` },
  [RovingFocusProvider, useRovingFocusContext] =
    createRovingFocusGroupContext(GROUP_NAME),
  RovingFocusGroup = import_react.forwardRef(
    __name$4(function (e, t) {
      return (0, import_jsx_runtime.jsx)(Collection.Provider, {
        scope: e.__scopeRovingFocusGroup,
        children: (0, import_jsx_runtime.jsx)(Collection.Slot, {
          scope: e.__scopeRovingFocusGroup,
          children: (0, import_jsx_runtime.jsx)(RovingFocusGroupImpl, {
            ...e,
            ref: t,
          }),
        }),
      });
    }, `RovingFocusGroup`),
  ),
  RovingFocusGroupImpl = import_react.forwardRef(
    __name$4(function (e, t) {
      let {
          __scopeRovingFocusGroup: n,
          orientation: i,
          loop: a = !1,
          dir: o,
          currentTabStopId: s,
          defaultCurrentTabStopId: c,
          onCurrentTabStopIdChange: l,
          onEntryFocus: u,
          preventScrollOnEntryFocus: d = !1,
          ...f
        } = e,
        p = import_react.useRef(null),
        m = useComposedRefs(t, p),
        h = useDirection(o),
        [g, _] = useControllableState({
          prop: s,
          defaultProp: c ?? null,
          onChange: l,
          caller: GROUP_NAME,
        }),
        [v, y] = import_react.useState(!1),
        b = useCallbackRef(u),
        x = useCollection(n),
        S = import_react.useRef(!1),
        [C, w] = import_react.useState(0);
      return (
        import_react.useEffect(() => {
          let e = p.current;
          if (e)
            return (
              e.addEventListener(ENTRY_FOCUS, b),
              () => e.removeEventListener(ENTRY_FOCUS, b)
            );
        }, [b]),
        (0, import_jsx_runtime.jsx)(RovingFocusProvider, {
          scope: n,
          orientation: i,
          dir: h,
          loop: a,
          currentTabStopId: g,
          onItemFocus: import_react.useCallback((e) => _(e), [_]),
          onItemShiftTab: import_react.useCallback(() => y(!0), []),
          onFocusableItemAdd: import_react.useCallback(
            () => w((e) => e + 1),
            [],
          ),
          onFocusableItemRemove: import_react.useCallback(
            () => w((e) => e - 1),
            [],
          ),
          children: (0, import_jsx_runtime.jsx)(Primitive.div, {
            tabIndex: v || C === 0 ? -1 : 0,
            "data-orientation": i,
            ...f,
            ref: m,
            style: { outline: `none`, ...e.style },
            onMouseDown: composeEventHandlers(e.onMouseDown, () => {
              S.current = !0;
            }),
            onFocus: composeEventHandlers(e.onFocus, (e) => {
              let t = !S.current;
              if (e.target === e.currentTarget && t && !v) {
                let t = new CustomEvent(ENTRY_FOCUS, EVENT_OPTIONS);
                if ((e.currentTarget.dispatchEvent(t), !t.defaultPrevented)) {
                  let e = x().filter((e) => e.focusable);
                  focusFirst(
                    [e.find((e) => e.active), e.find((e) => e.id === g), ...e]
                      .filter(Boolean)
                      .map((e) => e.ref.current),
                    d,
                  );
                }
              }
              S.current = !1;
            }),
            onBlur: composeEventHandlers(e.onBlur, () => y(!1)),
          }),
        })
      );
    }, `RovingFocusGroupImpl`),
  ),
  ITEM_NAME = `RovingFocusGroupItem`,
  RovingFocusGroupItem = import_react.forwardRef(
    __name$4(function (e, t) {
      let {
          __scopeRovingFocusGroup: n,
          focusable: i = !0,
          active: a = !1,
          tabStopId: o,
          children: s,
          ...c
        } = e,
        l = useId(),
        u = o || l,
        d = useRovingFocusContext(ITEM_NAME, n),
        f = d.currentTabStopId === u,
        p = useCollection(n),
        {
          onFocusableItemAdd: m,
          onFocusableItemRemove: h,
          currentTabStopId: g,
        } = d,
        _ = useIsHydrated2();
      return (
        useLayoutEffect2(() => {
          if (_ && i) return m(), () => h();
        }, [_, i, m, h]),
        import_react.useEffect(() => {
          if (!_ && i) return m(), () => h();
        }, [_, i, m, h]),
        (0, import_jsx_runtime.jsx)(Collection.ItemSlot, {
          scope: n,
          id: u,
          focusable: i,
          active: a,
          children: (0, import_jsx_runtime.jsx)(Primitive.span, {
            tabIndex: f ? 0 : -1,
            "data-orientation": d.orientation,
            ...c,
            ref: t,
            onMouseDown: composeEventHandlers(e.onMouseDown, (e) => {
              i ? d.onItemFocus(u) : e.preventDefault();
            }),
            onFocus: composeEventHandlers(e.onFocus, () => d.onItemFocus(u)),
            onKeyDown: composeEventHandlers(e.onKeyDown, (e) => {
              if (e.key === `Tab` && e.shiftKey) {
                d.onItemShiftTab();
                return;
              }
              if (e.target !== e.currentTarget) return;
              let t = getFocusIntent(e, d.orientation, d.dir);
              if (t !== void 0) {
                if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                e.preventDefault();
                let n = p()
                  .filter((e) => e.focusable)
                  .map((e) => e.ref.current);
                if (t === `last`) n.reverse();
                else if (t === `prev` || t === `next`) {
                  t === `prev` && n.reverse();
                  let i = n.indexOf(e.currentTarget);
                  n = d.loop ? wrapArray(n, i + 1) : n.slice(i + 1);
                }
                setTimeout(() => focusFirst(n));
              }
            }),
            children:
              typeof s == `function`
                ? s({ isCurrentTabStop: f, hasTabStop: g != null })
                : s,
          }),
        })
      );
    }, `RovingFocusGroupItem`),
  ),
  MAP_KEY_TO_FOCUS_INTENT = {
    ArrowLeft: `prev`,
    ArrowUp: `prev`,
    ArrowRight: `next`,
    ArrowDown: `next`,
    PageUp: `first`,
    Home: `first`,
    PageDown: `last`,
    End: `last`,
  };
function getDirectionAwareKey(e, t) {
  return t === Direction.RTL
    ? e === `ArrowLeft`
      ? `ArrowRight`
      : e === `ArrowRight`
        ? `ArrowLeft`
        : e
    : e;
}
__name$4(getDirectionAwareKey, `getDirectionAwareKey`);
function getFocusIntent(e, t, n) {
  let i = getDirectionAwareKey(e.key, n);
  if (
    !(
      t === Orientation$1.Vertical && [`ArrowLeft`, `ArrowRight`].includes(i)
    ) &&
    !(t === Orientation$1.Horizontal && [`ArrowUp`, `ArrowDown`].includes(i))
  )
    return MAP_KEY_TO_FOCUS_INTENT[i];
}
__name$4(getFocusIntent, `getFocusIntent`);
function focusFirst(e, t = !1) {
  let n = document.activeElement;
  for (let i of e)
    if (
      i === n ||
      (i.focus({ preventScroll: t }), document.activeElement !== n)
    )
      return;
}
__name$4(focusFirst, `focusFirst`);
function wrapArray(e, t) {
  return e.map((n, i) => e[(t + i) % e.length]);
}
__name$4(wrapArray, `wrapArray`);
var __defProp$3 = Object.defineProperty,
  __name$3 = (e, t) => __defProp$3(e, `name`, { value: t, configurable: !0 });
function useSize(e) {
  let [t, n] = import_react.useState(void 0);
  return (
    useLayoutEffect2(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        let t = 0,
          i = new ResizeObserver((i) => {
            if (!Array.isArray(i) || !i.length) return;
            let a = i[0];
            window.cancelAnimationFrame(t),
              (t = window.requestAnimationFrame(() => {
                let t, i;
                if (`borderBoxSize` in a) {
                  let e = a.borderBoxSize,
                    n = Array.isArray(e) ? e[0] : e;
                  (t = n.inlineSize), (i = n.blockSize);
                } else (t = e.offsetWidth), (i = e.offsetHeight);
                n({ width: t, height: i });
              }));
          });
        return (
          i.observe(e, { box: `border-box` }),
          () => {
            window.cancelAnimationFrame(t), i.unobserve(e);
          }
        );
      }
      n(void 0);
    }, [e]),
    t
  );
}
__name$3(useSize, `useSize`);
var __defProp$2 = Object.defineProperty,
  __name$2 = (e, t) => __defProp$2(e, `name`, { value: t, configurable: !0 });
function useStateMachine(e, t) {
  return import_react.useReducer((e, n) => t[e][n] ?? e, e);
}
__name$2(useStateMachine, `useStateMachine`);
var Presence = __name$2((e) => {
  let { present: t, children: n } = e,
    i = usePresence(t),
    a =
      typeof n == `function`
        ? n({ present: i.isPresent })
        : import_react.Children.only(n),
    o = useStableComposedRefs(i.ref, getElementRef(a));
  return typeof n == `function` || i.isPresent
    ? import_react.cloneElement(a, { ref: o })
    : null;
}, `Presence`);
function usePresence(e) {
  let [t, n] = import_react.useState(),
    i = import_react.useRef(null),
    a = import_react.useRef(e),
    o = import_react.useRef(`none`),
    s = import_react.useRef(void 0),
    [c, l] = useStateMachine(e ? `mounted` : `unmounted`, {
      mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` },
      unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
      unmounted: { MOUNT: `mounted` },
    });
  return (
    import_react.useEffect(() => {
      c === `mounted`
        ? ((o.current = s.current ?? getAnimationName(i.current)),
          (s.current = void 0))
        : (o.current = `none`);
    }, [c]),
    useLayoutEffect2(() => {
      let t = i.current,
        n = a.current;
      if (n !== e) {
        let i = o.current,
          c = getAnimationName(t);
        e
          ? ((s.current = c), l(`MOUNT`))
          : c === `none` || t?.display === `none`
            ? l(`UNMOUNT`)
            : l(n && i !== c ? `ANIMATION_OUT` : `UNMOUNT`),
          (a.current = e);
      }
    }, [e, l]),
    useLayoutEffect2(() => {
      if (t) {
        let e,
          n = t.ownerDocument.defaultView ?? window,
          s = __name$2((o) => {
            let s = getAnimationName(i.current).includes(
              CSS.escape(o.animationName),
            );
            if (o.target === t && s && (l(`ANIMATION_END`), !a.current)) {
              let i = t.style.animationFillMode;
              (t.style.animationFillMode = `forwards`),
                (e = n.setTimeout(() => {
                  t.style.animationFillMode === `forwards` &&
                    (t.style.animationFillMode = i);
                }));
            }
          }, `handleAnimationEnd`),
          c = __name$2((e) => {
            e.target === t && (o.current = getAnimationName(i.current));
          }, `handleAnimationStart`);
        return (
          t.addEventListener(`animationstart`, c),
          t.addEventListener(`animationcancel`, s),
          t.addEventListener(`animationend`, s),
          () => {
            n.clearTimeout(e),
              t.removeEventListener(`animationstart`, c),
              t.removeEventListener(`animationcancel`, s),
              t.removeEventListener(`animationend`, s);
          }
        );
      }
      l(`ANIMATION_END`);
    }, [t, l]),
    {
      isPresent: [`mounted`, `unmountSuspended`].includes(c),
      ref: import_react.useCallback((e) => {
        if (e) {
          let t = getComputedStyle(e);
          (i.current = t), (s.current = getAnimationName(t));
        } else i.current = null;
        n(e);
      }, []),
    }
  );
}
__name$2(usePresence, `usePresence`);
function setRef(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
__name$2(setRef, `setRef`);
function useStableComposedRefs(...e) {
  let t = import_react.useRef(e);
  return (
    (t.current = e),
    import_react.useCallback((e) => {
      let n = t.current,
        i = !1,
        a = n.map((t) => {
          let n = setRef(t, e);
          return !i && typeof n == `function` && (i = !0), n;
        });
      if (i)
        return () => {
          for (let e = 0; e < a.length; e++) {
            let t = a[e];
            typeof t == `function` ? t() : setRef(n[e], null);
          }
        };
    }, [])
  );
}
__name$2(useStableComposedRefs, `useStableComposedRefs`);
function getAnimationName(e) {
  return e?.animationName || `none`;
}
__name$2(getAnimationName, `getAnimationName`);
function getElementRef(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
__name$2(getElementRef, `getElementRef`);
var __defProp$1 = Object.defineProperty,
  __name$1 = (e, t) => __defProp$1(e, `name`, { value: t, configurable: !0 }),
  RADIO_NAME = `Radio`,
  [createRadioContext, createRadioScope] = createContextScope(RADIO_NAME),
  [RadioProviderImpl, useRadioContext] = createRadioContext(RADIO_NAME);
function RadioProvider(e) {
  let {
      __scopeRadio: t,
      checked: n = !1,
      children: i,
      disabled: a,
      form: o,
      name: s,
      onCheck: c,
      required: l,
      value: u = `on`,
      internal_do_not_use_render: d,
    } = e,
    [f, p] = import_react.useState(null),
    [m, h] = import_react.useState(null),
    [g, _] = import_react.useState(null),
    v = {
      checked: n,
      disabled: a,
      required: l,
      name: s,
      form: o,
      value: u,
      control: f,
      setControl: p,
      userClick: g,
      onUserClick: _,
      isFormControl: !f || !!o || !!f.closest(`form`),
      bubbleInput: m,
      setBubbleInput: h,
      onCheck: __name$1(() => c?.(), `onCheck`),
    };
  return (0, import_jsx_runtime.jsx)(RadioProviderImpl, {
    scope: t,
    ...v,
    children: isFunction(d) ? d(v) : i,
  });
}
__name$1(RadioProvider, `RadioProvider`);
var TRIGGER_NAME = `RadioTrigger`,
  RadioTrigger = import_react.forwardRef(
    __name$1(function ({ __scopeRadio: e, onClick: t, ...n }, i) {
      let {
          checked: a,
          disabled: o,
          value: s,
          setControl: c,
          onCheck: l,
          onUserClick: u,
          isFormControl: d,
          bubbleInput: f,
        } = useRadioContext(TRIGGER_NAME, e),
        p = useComposedRefs(i, c);
      return (0, import_jsx_runtime.jsx)(Primitive.button, {
        type: `button`,
        role: `radio`,
        "aria-checked": a,
        "data-state": getState(a),
        "data-disabled": o ? `` : void 0,
        disabled: o,
        value: s,
        ...n,
        ref: p,
        onClick: composeEventHandlers(t, (e) => {
          let t = e.isPropagationStopped();
          a || (u({ hasConsumerStoppedPropagation: t }), l()),
            f && d && (t || e.stopPropagation());
        }),
      });
    }, `RadioTrigger`),
  ),
  INDICATOR_NAME = `RadioIndicator`,
  RadioIndicator = import_react.forwardRef(
    __name$1(function (e, t) {
      let { __scopeRadio: n, forceMount: i, ...a } = e,
        o = useRadioContext(INDICATOR_NAME, n);
      return (0, import_jsx_runtime.jsx)(Presence, {
        present: i || o.checked,
        children: (0, import_jsx_runtime.jsx)(Primitive.span, {
          "data-state": getState(o.checked),
          "data-disabled": o.disabled ? `` : void 0,
          ...a,
          ref: t,
        }),
      });
    }, `RadioIndicator`),
  ),
  BUBBLE_INPUT_NAME = `RadioBubbleInput`,
  RadioBubbleInput = import_react.forwardRef(
    __name$1(function ({ __scopeRadio: e, onClick: t, ...n }, i) {
      let {
          control: a,
          checked: o,
          required: s,
          disabled: c,
          name: l,
          value: u,
          form: d,
          bubbleInput: f,
          setBubbleInput: p,
          userClick: m,
        } = useRadioContext(BUBBLE_INPUT_NAME, e),
        h = useComposedRefs(i, p),
        g = useSize(a),
        _ = import_react.useRef(!1),
        v = import_react.useRef(o),
        y = import_react.useRef(m),
        b = import_react.useRef(null);
      import_react.useEffect(() => {
        let e = f;
        if (!e) return;
        let t = window.HTMLInputElement.prototype,
          n = Object.getOwnPropertyDescriptor(t, `checked`).set;
        if (!n) return;
        let i = v.current !== o;
        v.current = o;
        let a = m !== null && m !== y.current;
        if (((y.current = m), a))
          (b.current = i ? null : m),
            i && n.call(e, o),
            e.dispatchEvent(
              new Event(`click`, { bubbles: !m.hasConsumerStoppedPropagation }),
            );
        else if (i) {
          let t = b.current;
          b.current = null;
          let i = o && t !== null;
          (_.current = !0),
            n.call(e, o),
            e.dispatchEvent(
              new Event(`click`, {
                bubbles: !(i && t.hasConsumerStoppedPropagation),
              }),
            ),
            (_.current = !1);
        }
      }, [f, o, m]);
      let x = import_react.useRef(o);
      return (0, import_jsx_runtime.jsx)(Primitive.input, {
        type: `radio`,
        "aria-hidden": !0,
        defaultChecked: x.current,
        required: s,
        disabled: c,
        name: l,
        value: u,
        form: d,
        ...n,
        tabIndex: -1,
        ref: h,
        onClick: composeEventHandlers(t, (e) => {
          _.current && e.stopPropagation();
        }),
        style: {
          ...n.style,
          ...g,
          position: `absolute`,
          pointerEvents: `none`,
          opacity: 0,
          margin: 0,
          transform: `translateX(-100%)`,
        },
      });
    }, `RadioBubbleInput`),
  );
function isFunction(e) {
  return typeof e == `function`;
}
__name$1(isFunction, `isFunction`);
function getState(e) {
  return e ? `checked` : `unchecked`;
}
__name$1(getState, `getState`);
var ARROW_KEYS = [`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`],
  RADIO_GROUP_NAME = `RadioGroup`,
  [createRadioGroupContext, createRadioGroupScope] = createContextScope(
    RADIO_GROUP_NAME,
    [createRovingFocusGroupScope, createRadioScope],
  ),
  useRovingFocusGroupScope = createRovingFocusGroupScope(),
  useRadioScope = createRadioScope(),
  [RadioGroupProvider, useRadioGroupContext] =
    createRadioGroupContext(RADIO_GROUP_NAME),
  RadioGroup = import_react.forwardRef(
    __name$1(function (e, t) {
      let {
          __scopeRadioGroup: n,
          name: i,
          form: a,
          defaultValue: o,
          value: s,
          required: c = !1,
          disabled: l = !1,
          orientation: u,
          dir: d,
          loop: f = !0,
          onValueChange: p,
          ...m
        } = e,
        h = useRovingFocusGroupScope(n),
        g = useDirection(d),
        [_, v] = useControllableState({
          prop: s,
          defaultProp: o ?? null,
          onChange: p,
          caller: RADIO_GROUP_NAME,
        }),
        [y, b] = import_react.useState(null),
        x = useComposedRefs(t, b),
        S = import_react.useRef(_);
      return (
        import_react.useEffect(() => {
          let e = a ? y?.ownerDocument.getElementById(a) : y?.closest(`form`);
          if (e instanceof HTMLFormElement) {
            let t = __name$1(() => v(S.current), `reset`);
            return (
              e.addEventListener(`reset`, t),
              () => e.removeEventListener(`reset`, t)
            );
          }
        }, [y, a, v]),
        (0, import_jsx_runtime.jsx)(RadioGroupProvider, {
          scope: n,
          name: i,
          form: a,
          required: c,
          disabled: l,
          value: _,
          onValueChange: v,
          children: (0, import_jsx_runtime.jsx)(RovingFocusGroup, {
            asChild: !0,
            ...h,
            orientation: u,
            dir: g,
            loop: f,
            children: (0, import_jsx_runtime.jsx)(Primitive.div, {
              role: `radiogroup`,
              "aria-required": c,
              "aria-orientation": u,
              "data-disabled": l ? `` : void 0,
              dir: g,
              ...m,
              ref: x,
            }),
          }),
        })
      );
    }, `RadioGroup`),
  ),
  ITEM_PROVIDER_NAME = `RadioGroupItemProvider`,
  ITEM_TRIGGER_NAME = `RadioGroupItemTrigger`;
function RadioGroupItemProvider(e) {
  let {
      __scopeRadioGroup: t,
      value: n,
      disabled: i,
      children: a,
      internal_do_not_use_render: o,
    } = e,
    s = useRadioGroupContext(ITEM_PROVIDER_NAME, t),
    c = useRadioScope(t),
    l = s.disabled || i;
  return (0, import_jsx_runtime.jsx)(RadioProvider, {
    ...c,
    checked: s.value === n,
    disabled: l,
    required: s.required,
    name: s.name,
    form: s.form,
    value: n,
    onCheck: () => s.onValueChange(n),
    internal_do_not_use_render: o,
    children: a,
  });
}
__name$1(RadioGroupItemProvider, `RadioGroupItemProvider`);
var RadioGroupItemTrigger = import_react.forwardRef(
    __name$1(function (e, t) {
      let { __scopeRadioGroup: n, ...i } = e,
        a = useRovingFocusGroupScope(n),
        o = useRadioScope(n),
        { checked: s, disabled: c } = useRadioContext(
          ITEM_TRIGGER_NAME,
          o.__scopeRadio,
        ),
        l = import_react.useRef(null),
        u = useComposedRefs(t, l),
        d = import_react.useRef(!1);
      return (
        import_react.useEffect(() => {
          let e = __name$1((e) => {
              ARROW_KEYS.includes(e.key) && (d.current = !0);
            }, `handleKeyDown`),
            t = __name$1(() => (d.current = !1), `handleKeyUp`);
          return (
            document.addEventListener(`keydown`, e),
            document.addEventListener(`keyup`, t),
            () => {
              document.removeEventListener(`keydown`, e),
                document.removeEventListener(`keyup`, t);
            }
          );
        }, []),
        (0, import_jsx_runtime.jsx)(RovingFocusGroupItem, {
          asChild: !0,
          ...a,
          focusable: !c,
          active: s,
          children: (0, import_jsx_runtime.jsx)(RadioTrigger, {
            ...o,
            ...i,
            ref: u,
            onKeyDown: composeEventHandlers(i.onKeyDown, (e) => {
              e.key === `Enter` && e.preventDefault();
            }),
            onFocus: composeEventHandlers(i.onFocus, () => {
              d.current && l.current?.click();
            }),
          }),
        })
      );
    }, `RadioGroupItemTrigger`),
  ),
  RadioGroupItem = import_react.forwardRef(
    __name$1(function (e, t) {
      let { __scopeRadioGroup: n, value: i, disabled: a, ...o } = e;
      return (0, import_jsx_runtime.jsx)(RadioGroupItemProvider, {
        __scopeRadioGroup: n,
        value: i,
        disabled: a,
        internal_do_not_use_render: ({ isFormControl: e }) =>
          (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
            children: [
              (0, import_jsx_runtime.jsx)(RadioGroupItemTrigger, {
                ...o,
                ref: t,
                __scopeRadioGroup: n,
              }),
              e &&
                (0, import_jsx_runtime.jsx)(RadioGroupItemBubbleInput, {
                  __scopeRadioGroup: n,
                }),
            ],
          }),
      });
    }, `RadioGroupItem`),
  ),
  RadioGroupItemBubbleInput = import_react.forwardRef(
    __name$1(function (e, t) {
      let { __scopeRadioGroup: n, ...i } = e,
        a = useRadioScope(n);
      return (0, import_jsx_runtime.jsx)(RadioBubbleInput, {
        ...a,
        ...i,
        ref: t,
      });
    }, `RadioGroupItemBubbleInput`),
  ),
  RadioGroupIndicator = import_react.forwardRef(
    __name$1(function (e, t) {
      let { __scopeRadioGroup: n, ...i } = e,
        a = useRadioScope(n);
      return (0, import_jsx_runtime.jsx)(RadioIndicator, {
        ...a,
        ...i,
        ref: t,
      });
    }, `RadioGroupIndicator`),
  ),
  OptionGroup = RadioGroup,
  Option = import_react.forwardRef(
    ({ className: e, label: t, description: n, ...i }, a) =>
      (0, import_jsx_runtime.jsxs)(RadioGroupItem, {
        ref: a,
        className: cn(
          `group flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-left`,
          `transition-[background-color,border-color,box-shadow,transform] duration-fast ease-out active:scale-[0.99]`,
          `hover:border-primary/35 hover:bg-primary-soft/40`,
          `focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15`,
          `data-[state=checked]:border-primary/50 data-[state=checked]:bg-primary-soft data-[state=checked]:shadow-xs`,
          e,
        ),
        ...i,
        children: [
          (0, import_jsx_runtime.jsx)(`span`, {
            className: cn(
              `mt-0.5 flex size-[1.125rem] shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground/35`,
              `transition-colors duration-fast group-data-[state=checked]:border-primary`,
            ),
            children: (0, import_jsx_runtime.jsx)(RadioGroupIndicator, {
              className: `size-2 rounded-full bg-primary`,
            }),
          }),
          (0, import_jsx_runtime.jsxs)(`span`, {
            className: `flex flex-col gap-0.5`,
            children: [
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `text-callout font-medium text-foreground group-data-[state=checked]:text-primary-ink`,
                children: t,
              }),
              n &&
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `text-caption text-muted-foreground`,
                  children: n,
                }),
            ],
          }),
        ],
      }),
  );
Option.displayName = `Option`;
function SeuilChamp({
  seuil: e,
  franchi: t,
  justification: n,
  onChangerFranchi: i,
  onChangerJustification: a,
}) {
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `flex flex-col gap-4 border-t border-border/60 py-6 first:border-t-0 first:pt-0 last:pb-0`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex items-start gap-3`,
        children: [
          (0, import_jsx_runtime.jsx)(`span`, {
            className: cn(
              `mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-base`,
              t ? `bg-veto-soft text-veto` : `bg-primary-soft text-primary-ink`,
            ),
            children: (0, import_jsx_runtime.jsx)(IconDiamond, {
              className: `size-[1.125rem]`,
            }),
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `flex flex-col gap-1`,
            children: [
              (0, import_jsx_runtime.jsx)(`h3`, {
                className: `text-callout font-medium text-foreground`,
                children: e.nom,
              }),
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `text-caption leading-relaxed text-muted-foreground`,
                children: e.description,
              }),
            ],
          }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(OptionGroup, {
        value: t ? `oui` : `non`,
        onValueChange: (e) => i(e === `oui`),
        className: `grid gap-2.5 sm:grid-cols-2`,
        "aria-label": `Recevabilité : ${e.nom}`,
        children: [
          (0, import_jsx_runtime.jsx)(Option, {
            value: `non`,
            label: `Ce seuil n’est pas franchi`,
          }),
          (0, import_jsx_runtime.jsx)(Option, {
            value: `oui`,
            label: `Ce seuil est franchi`,
          }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [
          (0, import_jsx_runtime.jsx)(Label, {
            htmlFor: `just-${e.id}`,
            children: `Justification`,
          }),
          (0, import_jsx_runtime.jsx)(Textarea, {
            id: `just-${e.id}`,
            rows: 2,
            value: n,
            onChange: (e) => a(e.target.value),
            placeholder: `Pourquoi ce verdict ?`,
          }),
        ],
      }),
    ],
  });
}
function SeuilInterruption({ seuilsFranchis: e }) {
  return (0, import_jsx_runtime.jsx)(`div`, {
    role: `alert`,
    className: `anim-rise relative left-1/2 w-screen -translate-x-1/2 border-y-2 border-veto/60 bg-veto-soft px-6 py-12 print:static print:w-full print:translate-x-0`,
    children: (0, import_jsx_runtime.jsxs)(`div`, {
      className: `mx-auto flex max-w-[58ch] flex-col items-center gap-4 text-center`,
      children: [
        (0, import_jsx_runtime.jsx)(Animation, {
          nom: `ligne`,
          className: `size-24`,
          loop: !1,
        }),
        (0, import_jsx_runtime.jsx)(`h2`, {
          className: `font-display text-title text-veto`,
          children: `Partenariat irrecevable`,
        }),
        (0, import_jsx_runtime.jsxs)(`p`, {
          className: `text-body text-foreground`,
          children: [
            e.length > 1
              ? `Deux seuils de rupture sont franchis.`
              : `Un seuil de rupture est franchi.`,
            ` Un pacte rompu ne se rachète sur aucun axe : la lecture s’arrête ici.`,
          ],
        }),
        (0, import_jsx_runtime.jsx)(`ul`, {
          className: `flex w-full flex-col gap-2.5 border-t border-veto/25 pt-5 text-left`,
          children: e.map((e) =>
            (0, import_jsx_runtime.jsxs)(
              `li`,
              {
                className: `text-caption text-muted-foreground`,
                children: [
                  (0, import_jsx_runtime.jsxs)(`span`, {
                    className: `font-medium text-foreground`,
                    children: [e.nom, `.`],
                  }),
                  ` `,
                  e.description,
                ],
              },
              e.id,
            ),
          ),
        }),
      ],
    }),
  });
}
function Chip({ active: e, onToggle: t, children: n, className: i }) {
  return (0, import_jsx_runtime.jsxs)(`button`, {
    type: `button`,
    role: `checkbox`,
    "aria-checked": e,
    onClick: t,
    className: cn(
      `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-caption`,
      `transition-[background-color,border-color,color,transform] duration-fast ease-out active:scale-[0.97]`,
      `focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15`,
      e
        ? `border-primary/40 bg-primary-soft font-medium text-primary-ink`
        : `border-border bg-card text-muted-foreground hover:border-primary/30 hover:bg-primary-soft/50 hover:text-foreground`,
      i,
    ),
    children: [
      (0, import_jsx_runtime.jsx)(IconCheck, {
        className: cn(
          `size-3.5 transition-[opacity,transform] duration-fast ease-out`,
          e ? `scale-100 opacity-100` : `w-0 scale-50 opacity-0`,
        ),
      }),
      n,
    ],
  });
}
var CLIMATS = [
  { id: `chaleur`, libelle: `Chaleur` },
  { id: `defiance`, libelle: `Défiance` },
  { id: `reconnaissance`, libelle: `Reconnaissance` },
];
function toggle(e, t) {
  return e.includes(t) ? e.filter((e) => e !== t) : [...e, t];
}
function AxeCurseur({
  axe: e,
  position: t,
  indetermine: n,
  justification: i,
  conceptsMobilises: a,
  climatCollectif: o,
  onChangerPosition: s,
  onChangerJustification: c,
  onChangerConcepts: l,
  onChangerClimat: u,
}) {
  let d = e.id === AXE_AVEC_INDETERMINABLE,
    [f, p] = (0, import_react.useState)(null),
    m = (0, import_react.useRef)([]),
    h = e.positions.length + +!!d,
    g = n
      ? e.positions.length
      : t === null
        ? -1
        : e.positions.findIndex((e) => e.valeur === t);
  function _(t) {
    t < e.positions.length ? s(e.positions[t].valeur, !1) : s(null, !0),
      m.current[t]?.focus();
  }
  function v(e, t) {
    let n,
      i = !1;
    switch (e.key) {
      case `ArrowRight`:
      case `ArrowDown`:
        n = (t + 1) % h;
        break;
      case `ArrowLeft`:
      case `ArrowUp`:
        n = (t - 1 + h) % h;
        break;
      case `Home`:
        n = 0;
        break;
      case `End`:
        n = h - 1;
        break;
      case ` `:
      case `Enter`:
        (n = t), (i = !0);
        break;
      default:
        return;
    }
    if ((e.preventDefault(), i)) {
      _(n);
      return;
    }
    m.current[n]?.focus();
  }
  let y = (e) => (g === -1 ? (e === 0 ? 0 : -1) : e === g ? 0 : -1),
    b = f ?? g,
    x =
      b === -1
        ? null
        : b < e.positions.length
          ? e.positions[b]
          : {
              nom: DEFINITION_INDETERMINABLE.nom,
              definition: DEFINITION_INDETERMINABLE.definition,
              indices: [],
            },
    S = f !== null && f !== g,
    C = (e) => ({
      onMouseEnter: () => p(e),
      onMouseLeave: () => p(null),
      onFocus: () => p(e),
      onBlur: () => p(null),
    });
  return (0, import_jsx_runtime.jsxs)(`section`, {
    className: `grid gap-7 py-9 lg:grid-cols-[13rem_1fr]`,
    "aria-label": e.nom,
    children: [
      (0, import_jsx_runtime.jsxs)(`aside`, {
        className: `flex flex-col gap-2.5`,
        children: [
          (0, import_jsx_runtime.jsx)(`h3`, {
            className: `font-display text-headline text-foreground`,
            children: e.nom,
          }),
          (0, import_jsx_runtime.jsx)(`p`, {
            className: `text-caption leading-relaxed text-muted-foreground`,
            children: e.question,
          }),
          (0, import_jsx_runtime.jsx)(`ul`, {
            className: `mt-1 flex flex-col gap-1`,
            children: e.concepts.map((e) =>
              (0, import_jsx_runtime.jsx)(
                `li`,
                {
                  className: `text-caption leading-snug text-muted-foreground/70`,
                  children: libelleConcept(e),
                },
                e.auteur,
              ),
            ),
          }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex flex-col gap-6`,
        children: [
          (0, import_jsx_runtime.jsxs)(`div`, {
            role: `radiogroup`,
            "aria-label": `Position : ${e.nom}`,
            className: `rounded-2xl border border-border/70 bg-card p-6 shadow-xs`,
            "data-shadow": !0,
            children: [
              (0, import_jsx_runtime.jsxs)(`div`, {
                className: `mb-5 flex flex-col gap-1 text-caption sm:flex-row sm:items-baseline sm:justify-between sm:gap-6`,
                children: [
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `text-muted-foreground sm:max-w-[45%]`,
                    children: e.poles.respect,
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `text-muted-foreground sm:max-w-[45%] sm:text-right`,
                    children: e.poles.exploitation,
                  }),
                ],
              }),
              (0, import_jsx_runtime.jsxs)(`div`, {
                className: `relative`,
                children: [
                  (0, import_jsx_runtime.jsx)(`div`, {
                    className: `absolute inset-x-[10%] top-[0.6875rem] hidden h-0.5 rounded-full bg-border sm:block`,
                    "aria-hidden": `true`,
                  }),
                  (0, import_jsx_runtime.jsx)(`div`, {
                    className: `relative flex flex-col gap-1 sm:grid sm:grid-cols-5 sm:gap-1`,
                    children: e.positions.map((e, i) => {
                      let a = !n && t === e.valeur;
                      return (0, import_jsx_runtime.jsxs)(
                        `button`,
                        {
                          ref: (e) => {
                            m.current[i] = e;
                          },
                          type: `button`,
                          role: `radio`,
                          "aria-checked": a,
                          tabIndex: y(i),
                          ...C(i),
                          onKeyDown: (e) => v(e, i),
                          onClick: () => s(e.valeur, !1),
                          className: cn(
                            `group flex items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors duration-fast`,
                            `hover:bg-primary-soft/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15`,
                            `sm:flex-col sm:gap-2.5 sm:px-1 sm:py-1 sm:text-center sm:hover:bg-transparent`,
                          ),
                          children: [
                            (0, import_jsx_runtime.jsx)(`span`, {
                              className: cn(
                                `flex size-6 shrink-0 items-center justify-center rounded-full border-2 bg-card`,
                                `transition-[background-color,border-color,transform,box-shadow] duration-base ease-out`,
                                a
                                  ? `scale-110 border-primary bg-primary shadow-sm`
                                  : `border-border group-hover:scale-105 group-hover:border-primary/50`,
                              ),
                              children: (0, import_jsx_runtime.jsx)(`span`, {
                                className: cn(
                                  `size-2 rounded-full bg-card transition-opacity duration-base`,
                                  a ? `opacity-100` : `opacity-0`,
                                ),
                              }),
                            }),
                            (0, import_jsx_runtime.jsx)(`span`, {
                              className: cn(
                                `text-callout leading-tight transition-colors duration-base sm:text-[0.75rem]`,
                                a
                                  ? `font-medium text-primary-ink`
                                  : `text-muted-foreground group-hover:text-foreground`,
                              ),
                              children: e.nom,
                            }),
                          ],
                        },
                        e.valeur,
                      );
                    }),
                  }),
                ],
              }),
              d &&
                (0, import_jsx_runtime.jsxs)(`div`, {
                  className: `mt-6 flex items-center gap-3 border-t border-border/60 pt-5`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`span`, {
                      className: `text-caption text-muted-foreground`,
                      children: `Ou :`,
                    }),
                    (0, import_jsx_runtime.jsx)(`button`, {
                      ref: (t) => {
                        m.current[e.positions.length] = t;
                      },
                      type: `button`,
                      role: `radio`,
                      "aria-checked": n,
                      tabIndex: y(e.positions.length),
                      ...C(e.positions.length),
                      onKeyDown: (t) => v(t, e.positions.length),
                      onClick: () => s(null, !0),
                      className: cn(
                        `rounded-full border px-4 py-1.5 text-caption italic`,
                        `transition-[background-color,border-color,color,transform] duration-fast ease-out active:scale-[0.97]`,
                        `focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15`,
                        n
                          ? `border-primary/40 bg-primary-soft font-medium not-italic text-primary-ink`
                          : `border-border text-muted-foreground hover:border-primary/30 hover:bg-primary-soft/50 hover:text-foreground`,
                      ),
                      children: DEFINITION_INDETERMINABLE.nom,
                    }),
                  ],
                }),
              x &&
                (0, import_jsx_runtime.jsxs)(`div`, {
                  className: `anim-rise mt-6 rounded-xl bg-primary-soft/60 p-5`,
                  children: [
                    (0, import_jsx_runtime.jsxs)(`p`, {
                      className: `mb-2 flex flex-wrap items-baseline gap-2 text-caption text-primary-ink`,
                      children: [
                        (0, import_jsx_runtime.jsx)(`span`, {
                          className: `font-medium`,
                          children: x.nom,
                        }),
                        S &&
                          (0, import_jsx_runtime.jsx)(`span`, {
                            className: `italic text-muted-foreground`,
                            children: `position non posée`,
                          }),
                      ],
                    }),
                    (0, import_jsx_runtime.jsx)(`p`, {
                      className: `text-callout text-foreground`,
                      children: x.definition,
                    }),
                    x.indices.length > 0 &&
                      (0, import_jsx_runtime.jsx)(`ul`, {
                        className: `mt-3 flex flex-col gap-1.5`,
                        children: x.indices.map((e) =>
                          (0, import_jsx_runtime.jsxs)(
                            `li`,
                            {
                              className: `flex gap-2.5 text-caption text-muted-foreground`,
                              children: [
                                (0, import_jsx_runtime.jsx)(`span`, {
                                  className: `mt-[0.6em] h-px w-3 shrink-0 bg-primary/40`,
                                  "aria-hidden": `true`,
                                }),
                                e,
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                  ],
                }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              (0, import_jsx_runtime.jsx)(Label, {
                htmlFor: `just-${e.id}`,
                children: `Raisonnement`,
              }),
              (0, import_jsx_runtime.jsx)(Textarea, {
                id: `just-${e.id}`,
                rows: 3,
                value: i,
                onChange: (e) => c(e.target.value),
                placeholder: `Ce qui motive ce placement. Une position ne vaut jamais seule.`,
              }),
            ],
          }),
          e.id === `sociologique` &&
            (0, import_jsx_runtime.jsxs)(`fieldset`, {
              className: `flex flex-col gap-2.5`,
              children: [
                (0, import_jsx_runtime.jsx)(`legend`, {
                  className: `mb-1 text-caption text-muted-foreground`,
                  children: `Climat des réactions collectives (facultatif) : lecture agrégée, jamais un profil ni un taux`,
                }),
                (0, import_jsx_runtime.jsx)(`div`, {
                  className: `flex flex-wrap gap-2`,
                  children: CLIMATS.map((e) =>
                    (0, import_jsx_runtime.jsx)(
                      Chip,
                      {
                        active: o.includes(e.id),
                        onToggle: () => u(toggle(o, e.id)),
                        children: e.libelle,
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
          (0, import_jsx_runtime.jsxs)(`fieldset`, {
            className: `flex flex-col gap-2.5`,
            children: [
              (0, import_jsx_runtime.jsx)(`legend`, {
                className: `mb-1 text-caption text-muted-foreground`,
                children: `Concepts mobilisés (facultatif)`,
              }),
              (0, import_jsx_runtime.jsx)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: e.concepts.map((e) =>
                  (0, import_jsx_runtime.jsx)(
                    Chip,
                    {
                      active: a.includes(e.auteur),
                      onToggle: () => l(toggle(a, e.auteur)),
                      children: e.auteur,
                    },
                    e.auteur,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var LIBELLES_TYPE = {
  image: `Image`,
  video: `Vidéo`,
  texte: `Texte`,
  concept: `Concept`,
};
function seuilsInitiaux(e) {
  return SEUILS.reduce((t, n) => {
    let i = e?.seuils.find((e) => e.seuilId === n.id);
    return (
      (t[n.id] = {
        franchi: i?.franchi ?? !1,
        justification: i?.justification ?? ``,
      }),
      t
    );
  }, {});
}
function axesInitiaux(e) {
  return AXES.reduce((t, n) => {
    let i = e?.axes?.find((e) => e.axeId === n.id);
    return (
      (t[n.id] = {
        position: i?.position ?? null,
        indetermine: i ? i.position === null : !1,
        justification: i?.justification ?? ``,
        conceptsMobilises: i?.conceptsMobilises ?? [],
        climatCollectif: i?.climatCollectif ?? [],
      }),
      t
    );
  }, {});
}
function EvaluationScreen({
  partenariat: e,
  contenu: t,
  modaliteInitiale: n,
  evaluationInitiale: i,
  onEnregistrer: a,
  onAnnuler: o,
}) {
  let s = i !== void 0,
    [c, l] = (0, import_react.useState)(
      i?.modalite ??
        (t.type === `concept` ? `anticipation` : (n ?? `diagnostic`)),
    ),
    [u, d] = (0, import_react.useState)(() => seuilsInitiaux(i)),
    [f, p] = (0, import_react.useState)(i?.recevable === !0),
    [m, h] = (0, import_react.useState)(() => axesInitiaux(i)),
    [g, _] = (0, import_react.useState)(i?.syntheseCoherence ?? ``),
    [v, y] = (0, import_react.useState)(() => i?.analyste ?? lireAnalyste()),
    b = (0, import_react.useMemo)(
      () => SEUILS.filter((e) => u[e.id].franchi).map((e) => getSeuil(e.id)),
      [u],
    ),
    x = b.length > 0,
    S = SEUILS.every((e) => u[e.id].justification.trim().length > 0),
    C = AXES.every(
      (e) =>
        m[e.id].justification.trim().length > 0 &&
        (m[e.id].position !== null || m[e.id].indetermine),
    );
  function w() {
    let e = v.trim();
    return e && ecrireAnalyste(e), e || void 0;
  }
  function T() {
    return SEUILS.map((e) => ({
      seuilId: e.id,
      franchi: u[e.id].franchi,
      justification: u[e.id].justification.trim(),
    }));
  }
  function E(n) {
    a(
      {
        versionGrille: GRILLE_VERSION,
        partenariatId: e.id,
        contenuId: t.id,
        modalite: c,
        analyste: w(),
        seuils: T(),
        recevable: !1,
      },
      n,
    );
  }
  function D(n) {
    let i = AXES.map((e) => ({
      axeId: e.id,
      position: m[e.id].indetermine ? null : m[e.id].position,
      justification: m[e.id].justification.trim(),
      conceptsMobilises: m[e.id].conceptsMobilises.length
        ? m[e.id].conceptsMobilises
        : void 0,
      climatCollectif: m[e.id].climatCollectif.length
        ? m[e.id].climatCollectif
        : void 0,
    }));
    a(
      {
        versionGrille: GRILLE_VERSION,
        partenariatId: e.id,
        contenuId: t.id,
        modalite: c,
        analyste: w(),
        seuils: T(),
        recevable: !0,
        axes: i,
        syntheseCoherence: g.trim() || void 0,
      },
      n,
    );
  }
  let O = [
    { n: 1, titre: `Recevabilité`, actif: !f, fait: f },
    { n: 2, titre: `Les trois axes`, actif: f, fait: !1 },
  ];
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-10`,
        children: [
          (0, import_jsx_runtime.jsxs)(`header`, {
            className: `flex flex-col gap-5`,
            children: [
              (0, import_jsx_runtime.jsxs)(`span`, {
                className: `hidden`,
                children: [
                  `Moment 02 · `,
                  s ? `Lecture rouverte` : `Évaluation`,
                ],
              }),
              s &&
                (0, import_jsx_runtime.jsx)(`p`, {
                  className: `max-w-[60ch] text-body text-muted-foreground`,
                  children: `Vous reprenez une lecture déjà enregistrée : seuils, positions, raisonnements et concepts sont ceux que vous aviez posés. Au moment d’enregistrer, vous choisirez de corriger cette lecture ou d’en déposer une nouvelle à côté.`,
                }),
              (0, import_jsx_runtime.jsxs)(OptionGroup, {
                value: c,
                onValueChange: (e) => l(e),
                className: `grid gap-2.5 sm:grid-cols-2`,
                "aria-label": `Modalité de l'évaluation`,
                children: [
                  (0, import_jsx_runtime.jsx)(Option, {
                    value: `diagnostic`,
                    label: `Diagnostic`,
                    description: `Le contenu est déjà publié.`,
                  }),
                  (0, import_jsx_runtime.jsx)(Option, {
                    value: `anticipation`,
                    label: `Anticipation`,
                    description: `Le contenu est encore à concevoir.`,
                  }),
                ],
              }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(`section`, {
            "aria-label": `Contenu examiné`,
            className: `flex flex-col gap-2.5 rounded-2xl border border-border/70 bg-card p-6 shadow-xs`,
            "data-shadow": !0,
            children: [
              (0, import_jsx_runtime.jsxs)(`p`, {
                className: `text-caption text-muted-foreground`,
                children: [
                  e.createur.nom,
                  ` `,
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `text-muted-foreground/70`,
                    children: `×`,
                  }),
                  ` `,
                  e.marque.nom,
                ],
              }),
              (0, import_jsx_runtime.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-2.5`,
                children: [
                  (0, import_jsx_runtime.jsx)(`h2`, {
                    className: `font-display text-headline text-foreground`,
                    children: t.titre,
                  }),
                  (0, import_jsx_runtime.jsx)(Badge, {
                    variant: `outline`,
                    children: LIBELLES_TYPE[t.type],
                  }),
                ],
              }),
              t.description &&
                (0, import_jsx_runtime.jsx)(`p`, {
                  className: `max-w-prose text-body text-muted-foreground`,
                  children: t.description,
                }),
              t.urlOuFichier &&
                (0, import_jsx_runtime.jsxs)(`a`, {
                  href: t.urlOuFichier,
                  target: `_blank`,
                  rel: `noreferrer`,
                  className: `inline-flex w-fit items-center gap-1 text-caption text-primary transition-colors duration-fast hover:text-primary-ink`,
                  children: [
                    (0, import_jsx_runtime.jsx)(IconExternal, {
                      className: `size-3.5`,
                    }),
                    ` Voir le contenu`,
                  ],
                }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(`section`, {
            "aria-label": `Recevabilité`,
            className: `flex flex-col gap-4`,
            children: [
              (0, import_jsx_runtime.jsxs)(`div`, {
                className: `flex flex-col gap-1`,
                children: [
                  (0, import_jsx_runtime.jsx)(`h2`, {
                    className: `font-display text-title text-foreground`,
                    children: `01. Recevabilité`,
                  }),
                  (0, import_jsx_runtime.jsx)(`p`, {
                    className: `max-w-[60ch] text-body text-muted-foreground`,
                    children: `Les deux seuils s’examinent avant les axes. Si l’un est franchi, la lecture s’arrête : le partenariat est déclaré irrecevable.`,
                  }),
                ],
              }),
              (0, import_jsx_runtime.jsx)(`div`, {
                className: `rounded-2xl border border-border/70 bg-card p-6 shadow-sm`,
                "data-shadow": !0,
                children: SEUILS.map((e) =>
                  (0, import_jsx_runtime.jsx)(
                    SeuilChamp,
                    {
                      seuil: e,
                      franchi: u[e.id].franchi,
                      justification: u[e.id].justification,
                      onChangerFranchi: (t) =>
                        d((n) => ({
                          ...n,
                          [e.id]: { ...n[e.id], franchi: t },
                        })),
                      onChangerJustification: (t) =>
                        d((n) => ({
                          ...n,
                          [e.id]: { ...n[e.id], justification: t },
                        })),
                    },
                    e.id,
                  ),
                ),
              }),
            ],
          }),
          x &&
            (0, import_jsx_runtime.jsx)(SeuilInterruption, {
              seuilsFranchis: b,
            }),
          x
            ? (0, import_jsx_runtime.jsx)(Actions, {
                hint: S
                  ? void 0
                  : `La justification de chaque seuil est requise avant d’enregistrer.`,
                analyste: v,
                onChangerAnalyste: y,
                correction: s,
                onPrimary: () => E(s ? `correction` : `nouvelle`),
                onNouvelleLecture: () => E(`nouvelle`),
                primaryLabel: s
                  ? `Corriger cette lecture`
                  : `Enregistrer et voir la restitution`,
                primaryDisabled: !S,
                onAnnuler: o,
              })
            : f
              ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                  children: [
                    (0, import_jsx_runtime.jsxs)(`section`, {
                      "aria-label": `Axes`,
                      className: `anim-rise flex flex-col gap-2`,
                      children: [
                        (0, import_jsx_runtime.jsx)(`h2`, {
                          className: `font-display text-title text-foreground`,
                          children: `02. Les trois axes`,
                        }),
                        (0, import_jsx_runtime.jsx)(`p`, {
                          className: `max-w-[60ch] text-body text-muted-foreground`,
                          children: `Sur chacun, placez le contenu sur une position nommée entre le pôle de respect et le pôle d’exploitation, et écrivez le raisonnement qui motive cette position.`,
                        }),
                        (0, import_jsx_runtime.jsx)(`div`, {
                          className: `divide-y divide-border/60`,
                          children: AXES.map((e) =>
                            (0, import_jsx_runtime.jsx)(
                              AxeCurseur,
                              {
                                axe: e,
                                position: m[e.id].position,
                                indetermine: m[e.id].indetermine,
                                justification: m[e.id].justification,
                                conceptsMobilises: m[e.id].conceptsMobilises,
                                climatCollectif: m[e.id].climatCollectif,
                                onChangerPosition: (t, n) =>
                                  h((i) => ({
                                    ...i,
                                    [e.id]: {
                                      ...i[e.id],
                                      position: t,
                                      indetermine: n,
                                    },
                                  })),
                                onChangerJustification: (t) =>
                                  h((n) => ({
                                    ...n,
                                    [e.id]: { ...n[e.id], justification: t },
                                  })),
                                onChangerConcepts: (t) =>
                                  h((n) => ({
                                    ...n,
                                    [e.id]: {
                                      ...n[e.id],
                                      conceptsMobilises: t,
                                    },
                                  })),
                                onChangerClimat: (t) =>
                                  h((n) => ({
                                    ...n,
                                    [e.id]: { ...n[e.id], climatCollectif: t },
                                  })),
                              },
                              e.id,
                            ),
                          ),
                        }),
                        (0, import_jsx_runtime.jsxs)(`div`, {
                          className: `mt-6 flex flex-col gap-2`,
                          children: [
                            (0, import_jsx_runtime.jsx)(Label, {
                              htmlFor: `synthese`,
                              children: `Lecture d’ensemble : où se loge la dissonance (facultatif)`,
                            }),
                            (0, import_jsx_runtime.jsx)(Textarea, {
                              id: `synthese`,
                              rows: 3,
                              value: g,
                              onChange: (e) => _(e.target.value),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, import_jsx_runtime.jsx)(Actions, {
                      hint: C
                        ? void 0
                        : `Une position (ou « cas non déterminable ») et le raisonnement de chaque axe sont requis avant d’enregistrer.`,
                      analyste: v,
                      onChangerAnalyste: y,
                      correction: s,
                      onPrimary: () => D(s ? `correction` : `nouvelle`),
                      onNouvelleLecture: () => D(`nouvelle`),
                      primaryLabel: s
                        ? `Corriger cette lecture`
                        : `Enregistrer et voir la restitution`,
                      primaryDisabled: !C,
                      onAnnuler: o,
                    }),
                  ],
                })
              : (0, import_jsx_runtime.jsx)(Actions, {
                  hint: S
                    ? void 0
                    : `La justification de chaque seuil est requise avant de poursuivre.`,
                  analyste: v,
                  onChangerAnalyste: y,
                  onPrimary: () => p(!0),
                  primaryLabel: `Poursuivre vers les trois axes`,
                  primaryDisabled: !S,
                  onAnnuler: o,
                }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(`aside`, {
        className: `flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start print:hidden`,
        children: [
          (0, import_jsx_runtime.jsxs)(`nav`, {
            "aria-label": `Avancement`,
            className: `rounded-2xl border border-border/70 bg-card p-5 shadow-xs`,
            "data-shadow": !0,
            children: [
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `mb-4 font-display text-callout text-foreground`,
                children: `Avancement`,
              }),
              (0, import_jsx_runtime.jsx)(`ol`, {
                className: `flex flex-col gap-1`,
                children: O.map((e) =>
                  (0, import_jsx_runtime.jsxs)(
                    `li`,
                    {
                      className: `flex items-start gap-3`,
                      children: [
                        (0, import_jsx_runtime.jsxs)(`span`, {
                          className: `flex flex-col items-center gap-1`,
                          children: [
                            (0, import_jsx_runtime.jsx)(`span`, {
                              className: cn(
                                `flex size-6 shrink-0 items-center justify-center rounded-full text-[0.75rem] tabular-nums transition-colors duration-base`,
                                e.actif || e.fait
                                  ? `bg-primary text-primary-foreground`
                                  : `bg-muted text-muted-foreground`,
                              ),
                              children: e.n,
                            }),
                            e.n === 1 &&
                              (0, import_jsx_runtime.jsx)(`span`, {
                                className: `h-6 w-px bg-border`,
                                "aria-hidden": `true`,
                              }),
                          ],
                        }),
                        (0, import_jsx_runtime.jsx)(`span`, {
                          className: cn(
                            `pt-0.5 text-caption`,
                            e.actif
                              ? `font-medium text-primary-ink`
                              : `text-muted-foreground`,
                          ),
                          children: e.titre,
                        }),
                      ],
                    },
                    e.n,
                  ),
                ),
              }),
            ],
          }),
          (0, import_jsx_runtime.jsx)(PlaceAdepte, {}),
        ],
      }),
    ],
  });
}
function Actions({
  hint: e,
  analyste: t,
  onChangerAnalyste: n,
  correction: i = !1,
  onPrimary: a,
  onNouvelleLecture: o,
  primaryLabel: s,
  primaryDisabled: c,
  onAnnuler: l,
}) {
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `sticky bottom-0 z-20 -mx-1 flex flex-col gap-2 rounded-t-2xl border-t border-border/70 bg-background/95 px-2 py-5 shadow-[0_-10px_24px_-18px_hsl(219_45%_28%/0.35)] backdrop-blur-xl print:hidden`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex flex-wrap items-end gap-3`,
        children: [
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `flex min-w-[9rem] flex-col gap-1`,
            children: [
              (0, import_jsx_runtime.jsx)(`label`, {
                htmlFor: `signature`,
                className: `text-caption text-muted-foreground`,
                children: `Signature`,
              }),
              (0, import_jsx_runtime.jsx)(Input, {
                id: `signature`,
                value: t,
                onChange: (e) => n(e.target.value),
                placeholder: `Initiales ou nom`,
              }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(Button, {
            onClick: a,
            disabled: c,
            children: [s, ` `, (0, import_jsx_runtime.jsx)(IconArrowRight, {})],
          }),
          i &&
            o &&
            (0, import_jsx_runtime.jsx)(Button, {
              variant: `outline`,
              onClick: o,
              disabled: c,
              children: `Enregistrer une nouvelle lecture`,
            }),
          (0, import_jsx_runtime.jsx)(Button, {
            variant: `ghost`,
            onClick: l,
            children: `Annuler`,
          }),
        ],
      }),
      i &&
        (0, import_jsx_runtime.jsx)(`p`, {
          className: `text-caption text-muted-foreground`,
          children: `Corriger remplace la lecture ouverte. Enregistrer une nouvelle lecture la laisse en place et dépose la version corrigée à côté, datée du jour.`,
        }),
      e &&
        (0, import_jsx_runtime.jsx)(`p`, {
          className: `text-caption italic text-muted-foreground`,
          children: e,
        }),
    ],
  });
}
var LARGEUR = 900,
  HAUTEUR = 520,
  CENTRE_X = LARGEUR / 2,
  CENTRE_Y = 235,
  RAYON_MAX = 130,
  LARGEUR_COMPACTE = 150,
  HAUTEUR_COMPACTE = 150,
  CENTRE_COMPACT = LARGEUR_COMPACTE / 2,
  RAYON_MAX_COMPACT = 56,
  ANGLES_DEG = [-90, 30, 150],
  INITIALES_AXE = {
    semiotique: `Sém.`,
    sociologique: `Soc.`,
    psychologique: `Psy.`,
  };
function point(e, t, n, i) {
  let a = (n * Math.PI) / 180;
  return { x: e + i * Math.cos(a), y: t + i * Math.sin(a) };
}
var rayonDepuisPosition = (e, t) => (e === null ? t / 2 : (e / 4) * t);
function DiagrammeTriadique({ axes: e, compact: t = !1 }) {
  let n = t ? LARGEUR_COMPACTE : LARGEUR,
    i = t ? HAUTEUR_COMPACTE : HAUTEUR,
    a = t ? CENTRE_COMPACT : CENTRE_X,
    o = t ? CENTRE_COMPACT : CENTRE_Y,
    s = t ? RAYON_MAX_COMPACT : RAYON_MAX,
    c = ANGLES_DEG.map((t, n) => {
      let i = AXES[n],
        c = e.find((e) => e.axeId === i.id)?.position ?? null;
      return {
        angle: t,
        axeDef: i,
        position: c,
        ...point(a, o, t, rayonDepuisPosition(c, s)),
      };
    }),
    l = c.map((e) => `${e.x},${e.y}`).join(` `),
    u = c.some((e) => e.position === null);
  return (0, import_jsx_runtime.jsxs)(`svg`, {
    viewBox: `0 0 ${n} ${i}`,
    role: `img`,
    "aria-label": `Cartographie de la cohérence : position du contenu sur les trois axes`,
    className: t ? `block w-full` : `mx-auto block w-full max-w-2xl`,
    children: [
      ANGLES_DEG.map((e, t) => {
        let n = point(a, o, e, s);
        return (0, import_jsx_runtime.jsx)(
          `line`,
          {
            x1: a,
            y1: o,
            x2: n.x,
            y2: n.y,
            className: `stroke-border`,
            strokeWidth: 1.5,
            strokeLinecap: `round`,
          },
          t,
        );
      }),
      (0, import_jsx_runtime.jsx)(`polygon`, {
        points: l,
        className: `fill-primary/10 stroke-primary`,
        strokeWidth: t ? 1.5 : 2,
        strokeLinejoin: `round`,
        strokeDasharray: u ? `5 4` : void 0,
      }),
      c.map((e, n) =>
        e.position === null
          ? (0, import_jsx_runtime.jsx)(
              `circle`,
              {
                cx: e.x,
                cy: e.y,
                r: t ? 3.5 : 6,
                className: `fill-card stroke-primary`,
                strokeWidth: 2,
              },
              n,
            )
          : (0, import_jsx_runtime.jsx)(
              `circle`,
              { cx: e.x, cy: e.y, r: t ? 3.5 : 6, className: `fill-primary` },
              n,
            ),
      ),
      (0, import_jsx_runtime.jsx)(`circle`, {
        cx: a,
        cy: o,
        r: t ? 1.5 : 2.5,
        className: `fill-muted-foreground/40`,
      }),
      t
        ? c.map((e, t) => {
            let n = point(a, o, e.angle, s + 10),
              i = Math.cos((e.angle * Math.PI) / 180);
            return (0, import_jsx_runtime.jsx)(
              `text`,
              {
                x: n.x,
                y: n.y,
                textAnchor: i > 0.25 ? `start` : i < -0.25 ? `end` : `middle`,
                className: `fill-muted-foreground text-[13px]`,
                children: INITIALES_AXE[e.axeDef.id],
              },
              t,
            );
          })
        : c.map((e, t) => {
            let n = point(a, o, e.angle, s + 16),
              i = Math.cos((e.angle * Math.PI) / 180);
            return (0, import_jsx_runtime.jsxs)(
              `g`,
              {
                textAnchor: i > 0.25 ? `start` : i < -0.25 ? `end` : `middle`,
                children: [
                  (0, import_jsx_runtime.jsx)(`text`, {
                    x: n.x,
                    y: n.y,
                    className: `fill-foreground text-[15px] font-medium`,
                    children: e.axeDef.nom,
                  }),
                  e.position === null
                    ? (0, import_jsx_runtime.jsx)(`text`, {
                        x: n.x,
                        y: n.y + 18,
                        className: `fill-muted-foreground text-[12px] italic`,
                        children: `Cas non déterminable`,
                      })
                    : (0, import_jsx_runtime.jsxs)(
                        import_jsx_runtime.Fragment,
                        {
                          children: [
                            (0, import_jsx_runtime.jsx)(`text`, {
                              x: n.x,
                              y: n.y + 18,
                              className: `fill-muted-foreground text-[12px]`,
                              children: e.axeDef.poles.exploitation,
                            }),
                            (0, import_jsx_runtime.jsx)(`text`, {
                              x: n.x,
                              y: n.y + 34,
                              className: `fill-muted-foreground text-[12px]`,
                              children: e.axeDef.poles.respect,
                            }),
                          ],
                        },
                      ),
                  (0, import_jsx_runtime.jsx)(`text`, {
                    x: n.x,
                    y: n.y + 54,
                    className: `fill-muted-foreground/70 text-[11px]`,
                    children: e.axeDef.concepts
                      .map((e) => e.auteur)
                      .join(` · `),
                  }),
                ],
              },
              t,
            );
          }),
    ],
  });
}
function Recommandations({ recommandations: e, onChanger: t }) {
  let n = (t) => e.find((e) => e.axeId === t)?.texte ?? ``;
  function i(n, i) {
    let a = e.filter((e) => e.axeId !== n);
    t(i.trim() ? [...a, { axeId: n, texte: i }] : a);
  }
  return (0, import_jsx_runtime.jsxs)(`section`, {
    id: `recommandations`,
    className: `flex flex-col gap-4`,
    "aria-label": `Recommandations situées`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          (0, import_jsx_runtime.jsx)(`h2`, {
            className: `font-display text-title text-foreground`,
            children: `04. Recommandations situées`,
          }),
          (0, import_jsx_runtime.jsx)(`p`, {
            className: `max-w-[68ch] text-callout text-muted-foreground`,
            children: `Pour chaque axe qui l’appelle, l’endroit précis où le partenariat pourrait être ramené vers le respect.`,
          }),
        ],
      }),
      (0, import_jsx_runtime.jsx)(`div`, {
        className: `flex flex-col gap-5`,
        children: AXES.map((e) =>
          (0, import_jsx_runtime.jsxs)(
            `div`,
            {
              className: `flex flex-col gap-2`,
              children: [
                (0, import_jsx_runtime.jsx)(Label, {
                  htmlFor: `reco-${e.id}`,
                  children: e.nom,
                }),
                (0, import_jsx_runtime.jsx)(Textarea, {
                  id: `reco-${e.id}`,
                  rows: 2,
                  value: n(e.id),
                  onChange: (t) => i(e.id, t.target.value),
                  placeholder: `Laisser vide si aucun ajustement n’est nécessaire sur cet axe.`,
                }),
              ],
            },
            e.id,
          ),
        ),
      }),
    ],
  });
}
function CartoVignette({
  evaluation: e,
  legende: t,
  onClick: n,
  className: i,
}) {
  return (0, import_jsx_runtime.jsxs)(`button`, {
    onClick: n,
    "data-shadow": !0,
    className: cn(
      `flex w-40 flex-col items-center gap-2 rounded-2xl border border-border/70 bg-card p-3.5 text-center shadow-xs`,
      `transition-[box-shadow,transform,border-color] duration-base ease-out`,
      `hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md`,
      `focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 active:scale-[0.98]`,
      i,
    ),
    children: [
      (0, import_jsx_runtime.jsx)(`span`, {
        className: `flex h-24 w-full items-center justify-center`,
        children:
          e.recevable && e.axes
            ? (0, import_jsx_runtime.jsx)(DiagrammeTriadique, {
                axes: e.axes,
                compact: !0,
              })
            : (0, import_jsx_runtime.jsx)(`span`, {
                className: `rounded-full bg-veto-soft px-3 py-1 text-caption italic text-veto`,
                children: `irrecevable`,
              }),
      }),
      (0, import_jsx_runtime.jsx)(`span`, {
        className: `line-clamp-2 text-caption text-muted-foreground`,
        children: t,
      }),
    ],
  });
}
var __defProp = Object.defineProperty,
  __name = (e, t) => __defProp(e, `name`, { value: t, configurable: !0 }),
  Orientation = { Horizontal: `horizontal`, Vertical: `vertical` },
  DEFAULT_ORIENTATION = Orientation.Horizontal,
  ORIENTATIONS = Object.values(Orientation),
  Separator$1 = import_react.forwardRef(
    __name(function (e, t) {
      let { decorative: n, orientation: i = DEFAULT_ORIENTATION, ...a } = e,
        o = isValidOrientation(i) ? i : DEFAULT_ORIENTATION,
        s = o === Orientation.Vertical ? o : void 0,
        c = n ? { role: `none` } : { "aria-orientation": s, role: `separator` };
      return (0, import_jsx_runtime.jsx)(Primitive.div, {
        "data-orientation": o,
        ...c,
        ...a,
        ref: t,
      });
    }, `Separator`),
  );
function isValidOrientation(e) {
  return ORIENTATIONS.includes(e);
}
__name(isValidOrientation, `isValidOrientation`);
var Separator = import_react.forwardRef(
  (
    { className: e, orientation: t = `horizontal`, decorative: n = !0, ...i },
    a,
  ) =>
    (0, import_jsx_runtime.jsx)(Separator$1, {
      ref: a,
      decorative: n,
      orientation: t,
      className: cn(
        `shrink-0 bg-border`,
        t === `horizontal` ? `h-px w-full` : `h-full w-px`,
        e,
      ),
      ...i,
    }),
);
Separator.displayName = `Separator`;
var LIBELLES_CLIMAT = {
  chaleur: `chaleur`,
  defiance: `défiance`,
  reconnaissance: `reconnaissance`,
};
function cadrageAdresse(e, t) {
  return e === `createur`
    ? t
      ? `Un miroir : voici ce que ce choix produit dans votre lien avec l’adepte. La décision vous reste entière.`
      : `Un miroir : ce choix rompt le lien avec l’adepte. Aucun ajustement ne le recompose, la décision vous reste entière.`
    : t
      ? `Une lucidité sur le risque : voici où ce partenariat se tient, et où il pourrait devenir fragile. Aucune promesse de performance.`
      : `Une lucidité sur le risque : ce partenariat, si attractif soit-il, rompt un pacte que nulle audience ne rachète.`;
}
function RestitutionScreen({
  evaluation: e,
  typeUtilisateur: t,
  autresLectures: n,
  onChangerRecommandations: i,
  onOuvrirAutreLecture: a,
  onCorriger: o,
  onRetour: s,
}) {
  let [c, l] = (0, import_react.useState)(!1);
  function u() {
    l(!0),
      window.setTimeout(() => {
        window.print(), l(!1);
      }, 50);
  }
  let d = e.recevable && e.axes,
    f = [
      { href: `#recevabilite`, label: `01. Recevabilité` },
      ...(d
        ? [
            { href: `#cartographie`, label: `02. Cartographie` },
            { href: `#raisonnement`, label: `03. Raisonnement` },
            { href: `#recommandations`, label: `04. Recommandations` },
          ]
        : []),
    ];
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14 print:block`,
    children: [
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-10 print:gap-6`,
        children: [
          (0, import_jsx_runtime.jsxs)(`header`, {
            className: `flex flex-col gap-4`,
            children: [
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `hidden`,
                children: `Moment 03 · Restitution`,
              }),
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `text-caption italic text-muted-foreground`,
                children:
                  e.modalite === `diagnostic`
                    ? `Diagnostic sur contenu déjà publié`
                    : `Anticipation sur contenu encore à concevoir`,
              }),
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `max-w-[58ch] rounded-2xl border-l-[3px] border-primary/50 bg-card/70 py-4 pl-5 pr-4 text-body text-foreground shadow-xs`,
                "data-shadow": !0,
                children: cadrageAdresse(t, e.recevable),
              }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(`section`, {
            id: `recevabilite`,
            "aria-label": `Recevabilité`,
            className: `flex flex-col gap-3`,
            children: [
              (0, import_jsx_runtime.jsx)(`h2`, {
                className: `font-display text-title text-foreground`,
                children: `01. Recevabilité`,
              }),
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `text-caption italic text-muted-foreground`,
                children: `La ligne à ne pas franchir`,
              }),
              (0, import_jsx_runtime.jsx)(`ul`, {
                className: `divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-xs`,
                "data-shadow": !0,
                children: e.seuils.map((e) => {
                  let t = getSeuil(e.seuilId);
                  return (0, import_jsx_runtime.jsxs)(
                    `li`,
                    {
                      className: `flex items-start gap-3.5 p-5`,
                      children: [
                        (0, import_jsx_runtime.jsx)(`span`, {
                          className: cn(
                            `mt-[0.55rem] h-0.5 w-4 shrink-0 rounded-full`,
                            e.franchi ? `bg-veto` : `bg-muted-foreground/50`,
                          ),
                          "aria-hidden": `true`,
                        }),
                        (0, import_jsx_runtime.jsxs)(`div`, {
                          className: `flex flex-col gap-1`,
                          children: [
                            (0, import_jsx_runtime.jsxs)(`span`, {
                              className: cn(
                                `text-callout`,
                                e.franchi
                                  ? `font-medium text-veto`
                                  : `text-foreground`,
                              ),
                              children: [
                                t.nom,
                                ` : `,
                                e.franchi ? `franchi` : `non franchi`,
                              ],
                            }),
                            e.justification &&
                              (0, import_jsx_runtime.jsx)(`span`, {
                                className: `text-caption text-muted-foreground`,
                                children: e.justification,
                              }),
                          ],
                        }),
                      ],
                    },
                    e.seuilId,
                  );
                }),
              }),
            ],
          }),
          !e.recevable &&
            (0, import_jsx_runtime.jsx)(`div`, {
              role: `alert`,
              className: `anim-rise relative left-1/2 w-screen -translate-x-1/2 border-y-2 border-veto/60 bg-veto-soft px-6 py-10 print:static print:w-full print:translate-x-0`,
              children: (0, import_jsx_runtime.jsxs)(`div`, {
                className: `mx-auto flex max-w-[58ch] flex-col items-center gap-3 text-center`,
                children: [
                  (0, import_jsx_runtime.jsx)(Animation, {
                    nom: `ligne`,
                    className: `size-20`,
                    loop: !1,
                  }),
                  (0, import_jsx_runtime.jsxs)(`p`, {
                    className: `text-body text-foreground`,
                    children: [
                      e.seuils.filter((e) => e.franchi).length > 1
                        ? `Deux seuils de rupture sont franchis.`
                        : `Un seuil de rupture est franchi.`,
                      ` `,
                      `Le partenariat est déclaré irrecevable ; les trois axes ne s’examinent pas.`,
                    ],
                  }),
                ],
              }),
            }),
          d &&
            (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
              children: [
                (0, import_jsx_runtime.jsx)(Separator, {}),
                (0, import_jsx_runtime.jsxs)(`section`, {
                  id: `cartographie`,
                  "aria-label": `Cartographie de la cohérence`,
                  className: `flex flex-col gap-3`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`h2`, {
                      className: `font-display text-title text-foreground`,
                      children: `02. Cartographie de la cohérence`,
                    }),
                    (0, import_jsx_runtime.jsx)(`p`, {
                      className: `max-w-[60ch] text-body text-muted-foreground`,
                      children: `Le triangle relie la position du contenu sur les trois axes : le respect vers le centre, l’exploitation vers l’extérieur. Ramassé : cohérence haute ; étiré : un plan dément les deux autres. Aucune position n’est un chiffre.`,
                    }),
                    (0, import_jsx_runtime.jsx)(`div`, {
                      className: `anim-fade rounded-2xl border border-border/60 bg-card/70 py-4 shadow-xs`,
                      "data-shadow": !0,
                      children: (0, import_jsx_runtime.jsx)(
                        DiagrammeTriadique,
                        { axes: e.axes },
                      ),
                    }),
                  ],
                }),
                (0, import_jsx_runtime.jsx)(Separator, {}),
                (0, import_jsx_runtime.jsxs)(`section`, {
                  id: `raisonnement`,
                  "aria-label": `Raisonnement par axe`,
                  className: `flex flex-col gap-4`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`h2`, {
                      className: `font-display text-title text-foreground`,
                      children: `03. Le raisonnement, axe par axe`,
                    }),
                    (0, import_jsx_runtime.jsxs)(`div`, {
                      className: `flex flex-col divide-y divide-border`,
                      children: [
                        AXES.map((t) => {
                          let n = e.axes.find((e) => e.axeId === t.id);
                          if (!n) return null;
                          let i =
                            n.position === null
                              ? null
                              : getPosition(t.id, n.position);
                          return (0, import_jsx_runtime.jsxs)(
                            `div`,
                            {
                              className: `flex flex-col gap-2 py-5 first:pt-0`,
                              children: [
                                (0, import_jsx_runtime.jsxs)(`h3`, {
                                  className: `flex flex-wrap items-center gap-2 text-callout font-medium text-foreground`,
                                  children: [
                                    t.nom,
                                    (0, import_jsx_runtime.jsx)(`span`, {
                                      className: `rounded-full bg-primary-soft px-2.5 py-0.5 text-caption font-normal text-primary-ink`,
                                      children: i
                                        ? i.nom
                                        : `Cas non déterminable`,
                                    }),
                                  ],
                                }),
                                (0, import_jsx_runtime.jsx)(`p`, {
                                  className: `text-body text-muted-foreground`,
                                  children: n.justification,
                                }),
                                n.conceptsMobilises?.length
                                  ? (0, import_jsx_runtime.jsxs)(`p`, {
                                      className: `text-caption text-muted-foreground/80`,
                                      children: [
                                        `Concepts mobilisés : `,
                                        n.conceptsMobilises.join(` · `),
                                      ],
                                    })
                                  : null,
                                n.climatCollectif?.length
                                  ? (0, import_jsx_runtime.jsxs)(`p`, {
                                      className: `text-caption text-muted-foreground/80`,
                                      children: [
                                        `Climat des réactions collectives : `,
                                        n.climatCollectif
                                          .map((e) => LIBELLES_CLIMAT[e])
                                          .join(` · `),
                                      ],
                                    })
                                  : null,
                              ],
                            },
                            t.id,
                          );
                        }),
                        e.syntheseCoherence &&
                          (0, import_jsx_runtime.jsxs)(`div`, {
                            className: `flex flex-col gap-1.5 py-4`,
                            children: [
                              (0, import_jsx_runtime.jsx)(`h3`, {
                                className: `text-callout font-medium text-foreground`,
                                children: `Lecture d’ensemble`,
                              }),
                              (0, import_jsx_runtime.jsx)(`p`, {
                                className: `text-body text-muted-foreground`,
                                children: e.syntheseCoherence,
                              }),
                            ],
                          }),
                      ],
                    }),
                  ],
                }),
                (0, import_jsx_runtime.jsx)(Separator, {}),
                (0, import_jsx_runtime.jsx)(Recommandations, {
                  recommandations: e.recommandations ?? [],
                  onChanger: i,
                }),
              ],
            }),
          n.length > 0 &&
            (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
              children: [
                (0, import_jsx_runtime.jsx)(Separator, {}),
                (0, import_jsx_runtime.jsxs)(`section`, {
                  id: `autres-lectures`,
                  "aria-label": `Autres lectures de ce contenu`,
                  className: `flex flex-col gap-3 print:hidden`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`h2`, {
                      className: `font-display text-title text-foreground`,
                      children: `Autres lectures de ce contenu`,
                    }),
                    (0, import_jsx_runtime.jsxs)(`p`, {
                      className: `max-w-[60ch] text-body text-muted-foreground`,
                      children: [
                        n.length === 1
                          ? `Une autre lecture existe`
                          : `${n.length} autres lectures existent`,
                        `. Les comparer donne à voir la variabilité entre analystes, jamais une moyenne.`,
                      ],
                    }),
                    (0, import_jsx_runtime.jsx)(`div`, {
                      className: `flex flex-wrap gap-3`,
                      children: n.map((e) =>
                        (0, import_jsx_runtime.jsx)(
                          CartoVignette,
                          {
                            evaluation: e,
                            legende: new Date(
                              e.dateEvaluation,
                            ).toLocaleDateString(`fr-FR`),
                            onClick: () => a(e.id),
                          },
                          e.id,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `flex flex-wrap gap-2 border-t border-border/60 pt-6 lg:hidden print:hidden`,
            children: [
              (0, import_jsx_runtime.jsxs)(Button, {
                variant: `secondary`,
                onClick: u,
                disabled: c,
                children: [
                  (0, import_jsx_runtime.jsx)(IconPrint, {}),
                  ` Imprimer ce dossier`,
                ],
              }),
              (0, import_jsx_runtime.jsx)(Button, {
                variant: `outline`,
                onClick: o,
                children: `Reprendre cette lecture`,
              }),
              (0, import_jsx_runtime.jsxs)(Button, {
                variant: `ghost`,
                onClick: s,
                children: [
                  (0, import_jsx_runtime.jsx)(IconArrowLeft, {}),
                  ` Retour`,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(`aside`, {
        className: `hidden flex-col gap-5 lg:sticky lg:top-28 lg:flex lg:self-start print:hidden`,
        children: [
          (0, import_jsx_runtime.jsxs)(`nav`, {
            "aria-label": `Sommaire`,
            className: `rounded-2xl border border-border/70 bg-card p-5 shadow-xs`,
            "data-shadow": !0,
            children: [
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `mb-3 font-display text-callout text-foreground`,
                children: `Sommaire`,
              }),
              (0, import_jsx_runtime.jsx)(`ul`, {
                className: `flex flex-col`,
                children: f.map((e) =>
                  (0, import_jsx_runtime.jsx)(
                    `li`,
                    {
                      children: (0, import_jsx_runtime.jsx)(`a`, {
                        href: e.href,
                        className: `block rounded-lg py-1.5 text-caption text-muted-foreground transition-colors duration-fast hover:text-primary-ink`,
                        children: e.label,
                      }),
                    },
                    e.href,
                  ),
                ),
              }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `flex flex-col gap-2 rounded-2xl border border-border/70 bg-card p-5 shadow-xs`,
            "data-shadow": !0,
            children: [
              (0, import_jsx_runtime.jsxs)(Button, {
                variant: `outline`,
                size: `sm`,
                className: `w-full justify-start`,
                onClick: u,
                disabled: c,
                children: [
                  (0, import_jsx_runtime.jsx)(IconPrint, {}),
                  ` Imprimer ce dossier`,
                ],
              }),
              (0, import_jsx_runtime.jsx)(Button, {
                variant: `outline`,
                size: `sm`,
                className: `w-full justify-start`,
                onClick: o,
                children: `Reprendre cette lecture`,
              }),
              (0, import_jsx_runtime.jsxs)(Button, {
                variant: `ghost`,
                size: `sm`,
                className: `w-full justify-start`,
                onClick: s,
                children: [
                  (0, import_jsx_runtime.jsx)(IconArrowLeft, {}),
                  ` Retour`,
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function positionLisible(e, t) {
  if (!e.recevable) return `irrecevable`;
  let n = e.axes?.find((e) => e.axeId === t);
  return n
    ? n.position === null
      ? `non déterminable`
      : getPosition(t, n.position).nom
    : ``;
}
function positionBrute(e, t) {
  if (e.recevable) return e.axes?.find((e) => e.axeId === t)?.position;
}
function estMachine(e) {
  return e.origine === `machine`;
}
function TableauLectures({ partenariats: e, evaluations: t, onOuvrir: n }) {
  let i = [];
  for (let n of e)
    for (let e of n.contenus) {
      let a = t
        .filter((t) => t.contenuId === e.id)
        .sort((e, t) => t.dateEvaluation.localeCompare(e.dateEvaluation));
      if (a.length === 0) continue;
      let o = a.find((e) => !estMachine(e));
      for (let t of a) {
        let a = null;
        estMachine(t) &&
          o &&
          (a =
            t.recevable === o.recevable
              ? AXES.filter(
                  (e) => positionBrute(t, e.id) !== positionBrute(o, e.id),
                ).length
              : AXES.length),
          i.push({
            evaluation: t,
            partenariatId: n.id,
            createur: n.createur.nom,
            contenu: e.titre,
            ecart: a,
          });
      }
    }
  if (i.length === 0) return null;
  let a = i.some((e) => e.ecart !== null);
  return (0, import_jsx_runtime.jsxs)(`section`, {
    className: `flex min-w-0 flex-col gap-3`,
    "aria-label": `Tableau des lectures`,
    children: [
      (0, import_jsx_runtime.jsx)(`h2`, {
        className: `border-b border-border/60 pb-3 font-display text-title text-foreground`,
        children: `Tableau des lectures`,
      }),
      (0, import_jsx_runtime.jsx)(`div`, {
        className: `w-full overflow-x-auto`,
        children: (0, import_jsx_runtime.jsxs)(`table`, {
          className: `w-full min-w-[46rem] border-collapse text-caption`,
          children: [
            (0, import_jsx_runtime.jsx)(`thead`, {
              children: (0, import_jsx_runtime.jsxs)(`tr`, {
                className: `border-b border-border/60 text-left text-muted-foreground`,
                children: [
                  (0, import_jsx_runtime.jsx)(`th`, {
                    scope: `col`,
                    className: `py-2 pr-4 font-normal`,
                    children: `Contenu`,
                  }),
                  (0, import_jsx_runtime.jsx)(`th`, {
                    scope: `col`,
                    className: `py-2 pr-4 font-normal`,
                    children: `Signature`,
                  }),
                  AXES.map((e) =>
                    (0, import_jsx_runtime.jsx)(
                      `th`,
                      {
                        scope: `col`,
                        className: `py-2 pr-4 font-normal`,
                        children: e.nom,
                      },
                      e.id,
                    ),
                  ),
                  a &&
                    (0, import_jsx_runtime.jsx)(`th`, {
                      scope: `col`,
                      className: `py-2 pr-4 font-normal`,
                      children: `Écart`,
                    }),
                  (0, import_jsx_runtime.jsx)(`th`, {
                    scope: `col`,
                    className: `py-2 font-normal`,
                    children: `Date`,
                  }),
                ],
              }),
            }),
            (0, import_jsx_runtime.jsx)(`tbody`, {
              children: i.map(
                ({
                  evaluation: e,
                  partenariatId: t,
                  createur: i,
                  contenu: o,
                  ecart: s,
                }) =>
                  (0, import_jsx_runtime.jsxs)(
                    `tr`,
                    {
                      className: `cursor-pointer border-b border-border/40 align-top transition-colors duration-fast hover:bg-primary-soft/30`,
                      onClick: () => n(t, e.contenuId, e.id),
                      children: [
                        (0, import_jsx_runtime.jsxs)(`th`, {
                          scope: `row`,
                          className: `max-w-[16rem] py-3 pr-4 text-left font-normal text-foreground`,
                          children: [
                            (0, import_jsx_runtime.jsx)(`span`, {
                              className: `block truncate`,
                              children: o,
                            }),
                            (0, import_jsx_runtime.jsx)(`span`, {
                              className: `block truncate text-muted-foreground`,
                              children: i,
                            }),
                          ],
                        }),
                        (0, import_jsx_runtime.jsx)(`td`, {
                          className: `py-3 pr-4`,
                          children: estMachine(e)
                            ? (0, import_jsx_runtime.jsx)(Badge, {
                                variant: `outline`,
                                children: `machine`,
                              })
                            : (0, import_jsx_runtime.jsx)(`span`, {
                                className: `text-foreground`,
                                children: e.analyste || `non signée`,
                              }),
                        }),
                        AXES.map((t) =>
                          (0, import_jsx_runtime.jsx)(
                            `td`,
                            {
                              className: `py-3 pr-4 text-muted-foreground`,
                              children: positionLisible(e, t.id),
                            },
                            t.id,
                          ),
                        ),
                        a &&
                          (0, import_jsx_runtime.jsx)(`td`, {
                            className: `py-3 pr-4 tabular-nums text-muted-foreground`,
                            children:
                              s === null
                                ? ``
                                : s === 0
                                  ? `aucun`
                                  : `${s} sur ${AXES.length}`,
                          }),
                        (0, import_jsx_runtime.jsx)(`td`, {
                          className: `py-3 tabular-nums text-muted-foreground`,
                          children: new Date(
                            e.dateEvaluation,
                          ).toLocaleDateString(`fr-FR`),
                        }),
                      ],
                    },
                    e.id,
                  ),
              ),
            }),
          ],
        }),
      }),
      a &&
        (0, import_jsx_runtime.jsx)(`p`, {
          className: `text-caption italic text-muted-foreground`,
          children: `L’écart compte les axes où la lecture machine se sépare de la lecture humaine la plus récente du même contenu. Il ne mesure ni une justesse ni une erreur : il désigne un endroit où regarder.`,
        }),
    ],
  });
}
function CorpusScreen({ partenariats: e, evaluations: t, onOuvrir: n }) {
  let i = e
    .map((e) => ({
      partenariat: e,
      contenus: e.contenus
        .map((e) => ({
          contenu: e,
          lectures: t
            .filter((t) => t.contenuId === e.id)
            .sort((e, t) => e.dateEvaluation.localeCompare(t.dateEvaluation)),
        }))
        .filter((e) => e.lectures.length > 0),
    }))
    .filter((e) => e.contenus.length > 0);
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `flex flex-col gap-8`,
    children: [
      (0, import_jsx_runtime.jsx)(ScreenHeader, {
        eyebrow: `Vue transversale`,
        title: `Corpus`,
        description: `Les cartographies déjà lues, en petits multiples. Aucune agrégation en score : la lecture reste une figure par contenu.`,
      }),
      i.length === 0
        ? (0, import_jsx_runtime.jsx)(EmptyState, {
            animation: `triangle`,
            title: `Aucune lecture pour l’instant`,
            description: `Les évaluations enregistrées apparaîtront ici, regroupées par partenariat.`,
          })
        : (0, import_jsx_runtime.jsxs)(`div`, {
            className: `stagger flex flex-col gap-10`,
            children: [
              i.map(({ partenariat: e, contenus: t }, i) =>
                (0, import_jsx_runtime.jsxs)(
                  `section`,
                  {
                    className: `flex flex-col gap-4`,
                    "aria-label": e.createur.nom,
                    children: [
                      (0, import_jsx_runtime.jsxs)(`h2`, {
                        className: `flex items-center gap-2.5 border-b border-border/60 pb-3 font-display text-title text-foreground`,
                        children: [
                          (0, import_jsx_runtime.jsx)(`span`, {
                            className: `flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-caption tabular-nums text-primary-ink`,
                            children: String(i + 1).padStart(2, `0`),
                          }),
                          e.createur.nom,
                          ` `,
                          (0, import_jsx_runtime.jsx)(`span`, {
                            className: `text-muted-foreground`,
                            children: `×`,
                          }),
                          ` `,
                          e.marque.nom,
                        ],
                      }),
                      (0, import_jsx_runtime.jsx)(`div`, {
                        className: `flex flex-col gap-5`,
                        children: t.map(({ contenu: t, lectures: i }) =>
                          (0, import_jsx_runtime.jsxs)(
                            `div`,
                            {
                              className: `flex flex-col gap-2`,
                              children: [
                                (0, import_jsx_runtime.jsxs)(`div`, {
                                  className: `flex items-baseline gap-2`,
                                  children: [
                                    (0, import_jsx_runtime.jsx)(`p`, {
                                      className: `text-callout font-medium text-foreground`,
                                      children: t.titre,
                                    }),
                                    i.length > 1 &&
                                      (0, import_jsx_runtime.jsxs)(`span`, {
                                        className: `text-caption italic text-muted-foreground`,
                                        children: [i.length, ` lectures`],
                                      }),
                                  ],
                                }),
                                (0, import_jsx_runtime.jsx)(`div`, {
                                  className: `flex flex-wrap gap-3`,
                                  children: i.map((i) =>
                                    (0, import_jsx_runtime.jsx)(
                                      CartoVignette,
                                      {
                                        evaluation: i,
                                        legende: new Date(
                                          i.dateEvaluation,
                                        ).toLocaleDateString(`fr-FR`),
                                        onClick: () => n(e.id, t.id, i.id),
                                      },
                                      i.id,
                                    ),
                                  ),
                                }),
                              ],
                            },
                            t.id,
                          ),
                        ),
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
              (0, import_jsx_runtime.jsx)(TableauLectures, {
                partenariats: e,
                evaluations: t,
                onOuvrir: n,
              }),
            ],
          }),
    ],
  });
}
function ProfilScreen({
  partenariats: e,
  evaluations: t,
  portraits: n,
  onDefinirPortrait: i,
  onOuvrir: a,
}) {
  let o = Array.from(new Set(e.map((e) => e.createur.nom))).sort(),
    [s, c] = (0, import_react.useState)(o.length === 1 ? o[0] : null);
  if (!s)
    return (0, import_jsx_runtime.jsxs)(`div`, {
      className: `flex flex-col gap-8`,
      children: [
        (0, import_jsx_runtime.jsx)(ScreenHeader, {
          eyebrow: `Section créateur`,
          title: `Profil entier d’un créateur`,
          description: `Un portrait qualitatif du rapport à l’adepte à travers ce qui a déjà été publié. Aucune note, aucun classement.`,
        }),
        o.length === 0
          ? (0, import_jsx_runtime.jsx)(EmptyState, {
              animation: `onde`,
              title: `Aucun créateur`,
              description: `Renseignez un partenariat depuis le recueil pour dresser un portrait.`,
            })
          : (0, import_jsx_runtime.jsx)(`div`, {
              className: `stagger flex flex-col gap-3`,
              children: o.map((e) =>
                (0, import_jsx_runtime.jsxs)(
                  `button`,
                  {
                    onClick: () => c(e),
                    "data-shadow": !0,
                    className: `group flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-5 text-left shadow-sm transition-[box-shadow,transform,border-color] duration-base ease-out hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 active:scale-[0.99]`,
                    children: [
                      (0, import_jsx_runtime.jsx)(`span`, {
                        className: `flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-ink`,
                        children: (0, import_jsx_runtime.jsx)(IconUser, {
                          className: `size-5`,
                        }),
                      }),
                      (0, import_jsx_runtime.jsx)(`span`, {
                        className: `text-callout font-medium text-foreground`,
                        children: e,
                      }),
                      (0, import_jsx_runtime.jsx)(IconChevronRight, {
                        className: `ml-auto size-[1.125rem] text-muted-foreground/60 transition-transform duration-base ease-out group-hover:translate-x-1 group-hover:text-primary`,
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
      ],
    });
  let l = e.filter((e) => e.createur.nom === s),
    u = l.find((e) => e.createur.lienProfil)?.createur.lienProfil,
    d = l.find((e) => e.createur.pente)?.createur.pente,
    f =
      d === `centrifuge`
        ? `Pente centrifuge : le territoire montré vers l’extérieur`
        : d === `centripete`
          ? `Pente centripète : la mémoire rapportée à la communauté`
          : null,
    p = l.flatMap((e) =>
      e.contenus
        .map((n) => ({
          partenariat: e,
          contenu: n,
          lectures: t
            .filter((e) => e.contenuId === n.id)
            .sort((e, t) => t.dateEvaluation.localeCompare(e.dateEvaluation)),
        }))
        .filter((e) => e.lectures.length > 0),
    );
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `flex flex-col gap-8`,
    children: [
      (0, import_jsx_runtime.jsx)(ScreenHeader, {
        eyebrow: `Section créateur`,
        title: s,
        description: (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
          children: [
            `Portrait qualitatif à travers `,
            p.length,
            ` contenu(s) déjà examiné(s).`,
            u &&
              (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                children: [
                  ` · `,
                  (0, import_jsx_runtime.jsxs)(`a`, {
                    href: u,
                    target: `_blank`,
                    rel: `noreferrer`,
                    className: `inline-flex items-center gap-1 text-primary transition-colors duration-fast hover:text-primary-ink`,
                    children: [
                      (0, import_jsx_runtime.jsx)(IconExternal, {
                        className: `size-3.5`,
                      }),
                      ` Voir le profil`,
                    ],
                  }),
                ],
              }),
          ],
        }),
        aside:
          o.length > 1
            ? (0, import_jsx_runtime.jsx)(Button, {
                variant: `ghost`,
                size: `sm`,
                onClick: () => c(null),
                children: `Changer de créateur`,
              })
            : void 0,
      }),
      f && (0, import_jsx_runtime.jsx)(Badge, { variant: `soft`, children: f }),
      p.length === 0
        ? (0, import_jsx_runtime.jsx)(EmptyState, {
            title: `Aucun contenu examiné`,
            description: `Les lectures de ce créateur apparaîtront ici.`,
          })
        : (0, import_jsx_runtime.jsx)(`div`, {
            className: `flex flex-wrap gap-3`,
            children: p.map(({ partenariat: e, contenu: t, lectures: n }) =>
              (0, import_jsx_runtime.jsx)(
                CartoVignette,
                {
                  evaluation: n[0],
                  legende: e.marque.nom,
                  onClick: () => a(e.id, t.id, n[0].id),
                },
                t.id,
              ),
            ),
          }),
      (0, import_jsx_runtime.jsxs)(`section`, {
        className: `flex flex-col gap-2 border-t border-border/60 pt-8`,
        children: [
          (0, import_jsx_runtime.jsx)(`h2`, {
            className: `font-display text-title text-foreground`,
            children: `Portrait`,
          }),
          (0, import_jsx_runtime.jsx)(`p`, {
            className: `max-w-[68ch] text-callout text-muted-foreground`,
            children: `La lecture d’ensemble, en prose : le rapport à l’adepte que ces contenus dessinent pris ensemble. Un portrait, jamais une moyenne.`,
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `mt-1 flex flex-col gap-1.5`,
            children: [
              (0, import_jsx_runtime.jsx)(Label, {
                htmlFor: `portrait`,
                children: `Portrait qualitatif`,
              }),
              (0, import_jsx_runtime.jsx)(Textarea, {
                id: `portrait`,
                rows: 6,
                value: n[s] ?? ``,
                onChange: (e) => i(s, e.target.value),
                placeholder: `Écrire le portrait qualitatif de ce créateur…`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function PageTransition({ k: e, children: t }) {
  return (0, import_jsx_runtime.jsx)(
    `main`,
    {
      className: `anim-rise mx-auto w-full max-w-[78rem] px-5 py-10 sm:px-8 sm:py-14`,
      children: t,
    },
    e,
  );
}
function AppShell({
  children: e,
  vueActive: t,
  section: n,
  contexte: i,
  liensNav: a,
  onChangerSection: o,
}) {
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, import_jsx_runtime.jsx)(`header`, {
        className: `sticky top-0 z-40 border-b border-border/50 bg-background/75 backdrop-blur-xl print:static print:border-none print:bg-transparent print:backdrop-blur-none`,
        children: (0, import_jsx_runtime.jsxs)(`div`, {
          className: `mx-auto flex h-20 max-w-[78rem] items-center gap-4 px-5 py-4 sm:gap-6 sm:px-8`,
          children: [
            (0, import_jsx_runtime.jsx)(`button`, {
              onClick: o,
              title: `Revenir au seuil d'entrée`,
              className: `shrink-0 rounded-xl px-1 transition-transform duration-fast ease-out hover:scale-[1.04] focus-visible:outline-none print:pointer-events-none`,
              children: (0, import_jsx_runtime.jsx)(`img`, {
                src: `logo-basira.png`,
                alt: `Baṣīra`,
                width: 553,
                height: 324,
                decoding: `async`,
                fetchPriority: `high`,
                className: `h-10 w-auto sm:h-11`,
              }),
            }),
            a.length > 0 &&
              (0, import_jsx_runtime.jsx)(`nav`, {
                className: `flex items-center gap-1 rounded-full border border-border/60 bg-card/70 p-1 shadow-xs print:hidden`,
                "aria-label": `Navigation principale`,
                "data-shadow": !0,
                children: a.map((e) =>
                  (0, import_jsx_runtime.jsx)(
                    `button`,
                    {
                      onClick: e.onClick,
                      "aria-current": t === e.id ? `page` : void 0,
                      className: cn(
                        `rounded-full px-4 py-1.5 text-caption transition-[background-color,color,box-shadow] duration-base ease-out`,
                        `focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15`,
                        t === e.id
                          ? `bg-primary text-primary-foreground shadow-sm`
                          : `text-muted-foreground hover:bg-primary-soft/70 hover:text-primary-ink`,
                      ),
                      children: e.label,
                    },
                    e.id,
                  ),
                ),
              }),
            (0, import_jsx_runtime.jsxs)(`div`, {
              className: `ml-auto flex min-w-0 items-center gap-3`,
              children: [
                i &&
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `hidden max-w-[20rem] truncate text-caption text-muted-foreground md:inline`,
                    children: i,
                  }),
                n &&
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `hidden rounded-full bg-primary-soft px-3 py-1 text-caption text-primary-ink sm:inline`,
                    children: n === `marque` ? `Marque` : `Créateur`,
                  }),
              ],
            }),
          ],
        }),
      }),
      (0, import_jsx_runtime.jsx)(PageTransition, { k: t, children: e }),
    ],
  });
}
var MODALITE_PAR_MODE = {
  contenuPublie: `diagnostic`,
  contenuAnticipe: `anticipation`,
  profilCreateur: void 0,
};
function App() {
  let e = usePartenariats(),
    t = useEvaluations(),
    n = usePortraits(),
    [i, a] = (0, import_react.useState)({ nom: `identite` }),
    [o, s] = (0, import_react.useState)(null),
    [c, l] = (0, import_react.useState)(null);
  if (!e.pret) return null;
  let u = () => {
      a({ nom: `identite` }), s(null), l(null);
    },
    d = () => a({ nom: `recueil` }),
    f = () => {
      e.recharger(), t.recharger(), n.recharger();
    },
    p = (n, i) => {
      e.supprimerContenu(n, i), t.supprimerEvaluationsPourContenu(i);
    },
    m = () => a({ nom: `profil` }),
    h = () => a({ nom: `corpus` });
  if (i.nom === `identite` || !o)
    return (0, import_jsx_runtime.jsx)(IdentiteScreen, {
      onChoisir: (e) => {
        s(e), a({ nom: `mode` });
      },
    });
  if (i.nom === `mode` || !c)
    return (0, import_jsx_runtime.jsx)(ModeScreen, {
      typeUtilisateur: o,
      onChangerIdentite: u,
      onChoisir: (e) => {
        l(e),
          a(e === `profilCreateur` ? { nom: `profil` } : { nom: `recueil` });
      },
    });
  let g =
    c === `profilCreateur`
      ? [
          { id: `profil`, label: `Profil`, onClick: m },
          { id: `corpus`, label: `Corpus`, onClick: h },
        ]
      : [
          { id: `recueil`, label: `Recueil`, onClick: d },
          { id: `corpus`, label: `Corpus`, onClick: h },
        ];
  if (i.nom === `recueil`)
    return (0, import_jsx_runtime.jsx)(AppShell, {
      vueActive: `recueil`,
      section: o,
      liensNav: g,
      onChangerSection: u,
      children: (0, import_jsx_runtime.jsx)(RecueilScreen, {
        typeUtilisateur: o,
        partenariatsApi: e,
        evaluations: t.evaluations,
        onEvaluer: (e, t) =>
          a({ nom: `evaluation`, partenariatId: e, contenuId: t }),
        onVoirCorpus: h,
        onArchiveAppliquee: f,
        onRetirerContenu: p,
      }),
    });
  if (i.nom === `profil`)
    return (0, import_jsx_runtime.jsx)(AppShell, {
      vueActive: `profil`,
      section: o,
      liensNav: g,
      onChangerSection: u,
      children: (0, import_jsx_runtime.jsx)(ProfilScreen, {
        partenariats: e.partenariats,
        evaluations: t.evaluations,
        portraits: n.portraits,
        onDefinirPortrait: n.definirPortrait,
        onOuvrir: (e, t, n) =>
          a({
            nom: `restitution`,
            partenariatId: e,
            contenuId: t,
            evaluationId: n,
          }),
      }),
    });
  if (i.nom === `corpus`)
    return (0, import_jsx_runtime.jsx)(AppShell, {
      vueActive: `corpus`,
      section: o,
      liensNav: g,
      onChangerSection: u,
      children: (0, import_jsx_runtime.jsx)(CorpusScreen, {
        partenariats: e.partenariats,
        evaluations: t.evaluations,
        onOuvrir: (e, t, n) =>
          a({
            nom: `restitution`,
            partenariatId: e,
            contenuId: t,
            evaluationId: n,
          }),
      }),
    });
  if (i.nom === `evaluation`) {
    let n = e.partenariats.find((e) => e.id === i.partenariatId),
      s = n?.contenus.find((e) => e.id === i.contenuId),
      l = i.evaluationId
        ? t.evaluations.find((e) => e.id === i.evaluationId)
        : void 0;
    return !n || !s
      ? (d(), null)
      : (0, import_jsx_runtime.jsx)(AppShell, {
          vueActive: `detail`,
          section: o,
          liensNav: g,
          contexte: `${n.createur.nom} × ${n.marque.nom} · ${s.titre}`,
          onChangerSection: u,
          children: (0, import_jsx_runtime.jsx)(EvaluationScreen, {
            partenariat: n,
            contenu: s,
            modaliteInitiale: MODALITE_PAR_MODE[c],
            evaluationInitiale: l,
            onEnregistrer: (e, n) => {
              let o;
              n === `correction` && l
                ? (t.remplacerEvaluation(l.id, e), (o = l.id))
                : (o = t.enregistrerEvaluation(e).id),
                a({
                  nom: `restitution`,
                  partenariatId: i.partenariatId,
                  contenuId: i.contenuId,
                  evaluationId: o,
                });
            },
            onAnnuler: d,
          }),
        });
  }
  let _ = e.partenariats.find((e) => e.id === i.partenariatId),
    v = _?.contenus.find((e) => e.id === i.contenuId),
    y = t.evaluations.find((e) => e.id === i.evaluationId);
  if (!_ || !v || !y) return d(), null;
  let b = t.evaluations.filter((e) => e.contenuId === v.id && e.id !== y.id);
  return (0, import_jsx_runtime.jsx)(AppShell, {
    vueActive: `restitution`,
    section: o,
    liensNav: g,
    contexte: `${_.createur.nom} × ${_.marque.nom} · ${v.titre}`,
    onChangerSection: u,
    children: (0, import_jsx_runtime.jsx)(RestitutionScreen, {
      evaluation: y,
      typeUtilisateur: o,
      autresLectures: b,
      onChangerRecommandations: (e) =>
        t.mettreAJourEvaluation(y.id, { recommandations: e }),
      onOuvrirAutreLecture: (e) =>
        a({
          nom: `restitution`,
          partenariatId: i.partenariatId,
          contenuId: i.contenuId,
          evaluationId: e,
        }),
      onCorriger: () =>
        a({
          nom: `evaluation`,
          partenariatId: i.partenariatId,
          contenuId: i.contenuId,
          evaluationId: y.id,
        }),
      onRetour: c === `profilCreateur` ? m : d,
    }),
  });
}
export {
  App, AppShell, IdentiteScreen, ModeScreen, RecueilScreen, CorpusScreen, ProfilScreen, EvaluationScreen, RestitutionScreen,
  PartenariatCard, NouveauPartenariatForm, NouveauContenuForm, ArchiveActions, EmptyState, ScreenHeader, PlaceAdepte,
  usePartenariats, useEvaluations, usePortraits, amorcerDemoSiVide, cn, Button, Card, Badge, Input, Textarea, Field, Svg,
  IconExternal, Select, IconArrowRight, IconArrowLeft, IconPlus, IconEye, IconDiamond, IconUser, IconGrid, IconChevronDown, IconChevronRight, IconClose, IconCheck,
  SEUILS, GRILLE_VERSION, lireAnalyste, ecrireAnalyste, CLIMATS, AXE_AVEC_INDETERMINABLE, DEFINITION_INDETERMINABLE,
  CHOIX, MODES, MODALITE_PAR_MODE, DiagrammeTriadique, Recommandations, AXES, getSeuil, getPosition, TableauLectures, cadrageAdresse, LIBELLES_CLIMAT, CartoVignette,
}
