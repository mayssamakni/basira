# Baṣīra — fiche technique du prototype

Une page, trois rubriques, sans embellissement. `https://incomparable-lily-c67edf.netlify.app`

## 1. Ce qui fonctionne réellement

- **Le parcours entier**, de bout en bout : choix de l'espace, accès, choix du mode, dépôt
  d'un partenariat et de contenus, évaluation, restitution, corpus.
- **La grille**, telle que la thèse la définit : deux seuils binaires examinés en premier,
  trois axes à cinq positions nommées, chacune avec sa définition et ses indices. Un seuil
  franchi interdit l'accès aux axes — ce n'est pas un affichage, c'est la structure même du
  questionnaire.
- **L'obligation de motiver** : aucune étape ne se franchit sans décision *et* justification
  écrite. Le bouton reste désactivé.
- **L'enregistrement** : chaque lecture est écrite dans le navigateur avec sa date, sa
  signature, et la version de grille en vigueur au moment du codage.
- **La cartographie triadique**, calculée depuis les positions enregistrées : respect au
  centre, exploitation vers l'extérieur.
- **La reprise, la correction et la contestation** d'une lecture déjà enregistrée.
- **L'export et l'import** du dossier complet en JSON, et l'impression du dossier en annexe.
- **Le compte et la session**, entièrement locaux : le code de passage n'est jamais écrit en
  clair, seule une empreinte dérivée (PBKDF2-SHA256, 100 000 itérations, sel par compte) est
  conservée.

## 2. Ce qui est simulé ou préchargé

- **Les cas sont fictifs et préchargés.** Deux partenariats, quatre contenus, trois lectures,
  écrits pour la démonstration. Aucun créateur, aucune marque réelle n'y figure.
- **Aucun serveur.** Il n'existe ni compte distant, ni base de données, ni synchronisation :
  tout vit dans le navigateur qui ouvre l'outil. Un dossier ne se partage qu'en exportant un
  fichier.
- **Le paiement n'est pas branché.** La bascule mensuel/annuel ne change que l'affichage, et
  les montants sont des réglages de prototype, signalés comme tels sur la page.
- **Aucune lecture automatique.** Un module de lecture machine existe dans le dépôt du
  prototype du Bureau ; **aucun écran ne l'appelle**, ni ici ni là. L'instrument livré ne
  produit aucune position qu'un analyste n'ait écrite.
- **La contestation ne crée pas d'objet distinct** : elle rouvre la lecture en l'annonçant
  comme contestée, et la trace du désaccord est dans les motifs réécrits.
- **Aucune donnée d'audience n'est collectée, calculée ni affichée** — ce n'est pas une
  limite du prototype, c'est le propos.

## 3. Comment il a été fabriqué

- **Outils.** React 19, Vite, Tailwind, `motion` pour les animations, Astro pour la page de
  seuil. Hébergement statique Netlify. Polices Source Serif 4 et Amiri auto-hébergées
  (licences OFL jointes). Une animation Lottie tierce pour l'œil du seuil : *Blinking Eye*,
  de Bhargav Savaliya, licence Lottie Simple, téléchargée, auto-hébergée et recolorée à la
  palette du logo — amande verte, iris bleu —, comme la marque dessine le sien.
  **Les ondes du seuil sont de ma main** : seize contours emboîtés tracés dans Illustrator
  (`page1.ai`), extraits en SVG et recolorés — aucune dépendance, aucune licence tierce, et
  les fichiers sources sont dans `sources/`.
- **La palette du seuil est celle du logo**, relevée au pixel sur `logo-basira.png` : bleus
  `#1243a2` → `#0a6cd5` → `#24b5f0`, verts `#033d01` → `#518a00` → `#4c9948`. Le bleu médian
  du logo est exactement l'azur du manuscrit. Les verts, trop sombres pour le fond nuit, sont
  remontés en clarté avec leur saturation plafonnée ; `logo-basira-nuit.png` est le fichier
  dérivé qui en résulte. Contrastes mesurés sur la nuit : 5,67:1 (bleu), 7,98:1 (vert).
- **Deux prototypes parallèles**, et c'est délibéré : celui du Bureau tient la lettre du
  manuscrit (registre éditorial, cinq motifs animés) ; celui-ci explore jusqu'où un
  instrument critique peut emprunter aux codes contemporains sans trahir son propos. Les
  écarts sont consignés écran par écran dans `AJUSTEMENTS-REFONTE.md`, et leur conformité
  au manuscrit est relevée ligne à ligne dans `CONFORMITE-MANUSCRIT.md`.
- **La part d'aide logicielle.** Le code de l'interface a été écrit en grande partie avec
  l'assistance d'un agent de programmation (Claude), à partir de mes spécifications,
  arbitrages et corrections successifs. Ce que l'aide a fait : écrire et réécrire les
  composants, les feuilles de style et les animations ; proposer des mises en page ;
  relever des défauts de conformité et les corriger sur instruction. Ce qui ne vient pas
  d'elle : **la grille elle-même** — axes, seuils, positions nommées, définitions et
  indices — qui est le contenu théorique de la thèse, ainsi que toutes les décisions de
  conception, de vocabulaire et de direction graphique.
- **Ce qui reste à ma main.** Le fichier `src/config/grille.config.ts` (prototype du Bureau)
  est modifiable seul, sans toucher au reste : la grille peut évoluer après la soutenance
  sans réécrire l'instrument.

> *À compléter par l'autrice si elle souhaite préciser la part de code qu'elle a écrite ou
> relue elle-même : la rubrique 3 est volontairement formulée au plus près de ce qui est
> vérifiable dans le dépôt.*
