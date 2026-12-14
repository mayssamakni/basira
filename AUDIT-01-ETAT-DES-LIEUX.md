# Audit du prototype Baṣīra — état des lieux

Relevé fait le 10 décembre 2026 sur le prototype réel, construit puis servi comme en
production (Astro pour le seuil, Vite pour l'instrument, règles de réécriture Netlify).
Chaque constat ci-dessous est mesuré, jamais supposé : les chiffres viennent du code et
du navigateur, et deux soupçons initiaux ont été écartés après vérification.

---

## 0. Ce qui est sain, et qu'il ne faut pas casser

Il faut le dire avant le reste, parce que cela cadre toute l'intervention.

**Le contrat scientifique est correctement tenu.** Vérifié dans le code et à l'écran :

| Règle du dispositif | État |
|---|---|
| Deux seuils binaires examinés avant les trois axes | ✅ tenu |
| Justification écrite exigée à chaque décision | ✅ tenue — le bouton reste inerte sans elle |
| Un seuil franchi retire les trois axes du parcours | ✅ `pages` les exclut quand `irrecevable` |
| Un seuil franchi neutralise la cartographie | ✅ la section n'est pas rendue |
| Aucun score, moyenne, note ni classement | ✅ absent du code comme de l'écran |
| Les saisies survivent au retour arrière | ✅ **vérifié** : choix et justification conservés |
| Aucune couleur ne qualifie une position sur les axes | ✅ les trois axes dans le même bleu |

**Deux défauts que j'avais cru voir n'existent pas.** Je les consigne pour qu'on ne les
recherche pas en vain : une « désynchronisation » entre le compteur et la question, et une
« perte de saisie » au retour arrière. Les deux venaient de mes propres sélecteurs de test,
pas de l'application. L'écran est juste.

**La tenue technique est propre là où on la mesure d'ordinaire :** zéro contraste sous le
seuil AA sur la page de restitution, zéro débordement horizontal, zéro avertissement console.

---

## A. Problèmes critiques

### A1. Le contenu est caché par défaut et ne reparaît que si le script s'exécute

**Mesuré.** Sur l'écran de choix du mode, les trois panneaux portent un style **inligne**
`opacity: 0; filter: blur(6px); transform: translateY(24px)` posé par `motion`. Dans un
document masqué, `requestAnimationFrame` ne se déclenche pas : 2,5 s après le chargement,
les trois entrées principales de l'application sont **toujours invisibles**, sans limite de
temps. Le texte est dans le DOM ; personne ne le voit.

**Étendue : 20 emplacements** dans 10 fichiers (`EvaluationWizard` ×4, `TableauBordPage` ×6,
`AccesScreen` ×2, `IdentiteScreen` ×2, `SplitChoice`, `RecueilPage`, `RailLateral`,
`WorkspaceLayout`, `EnTetePage`, `RetourHaut`).

**Pourquoi c'est critique.** Un onglet d'arrière-plan, une fenêtre restaurée, un rendu
ralenti : la soutenance se joue sur un écran qu'on ne contrôle pas entièrement. Une
interface dont le contenu dépend de la bonne exécution d'une animation n'est pas robuste.
Le principe à poser est simple et sans coût : **rien n'est caché tant que rien n'est là
pour le révéler.**

*Le seuil, lui, a déjà été corrigé selon ce principe (classe `js` posée avant rendu, plus
un filet de 3 s). L'instrument ne l'est pas.*

### A2. Les deux entrées Marque et Créateur n'existent pas sur le seuil

**Mesuré.** La page d'accueil ne contient que **deux liens, identiques**, tous deux vers
`/app/` : « Commencer mon expérience ». Le choix Marque / Créateur n'intervient qu'une fois
dans l'application.

Le cahier les veut sur la page d'accueil, « visuellement distinctes, immédiatement
compréhensibles et réellement fonctionnelles ». C'est aussi une question de sens : les deux
acteurs qui *utilisent* l'instrument doivent se reconnaître avant d'entrer.

---

## B. Problèmes d'ergonomie

### B1. La cartographie triadique est une vignette

**Mesuré : 320 × 196 px dans une carte de 1 416 px — 23 % d'occupation**, sur un écran de
soutenance de 1 440 px.

C'est la pièce que le cahier désigne comme « l'un des éléments visuels les plus importants »
et « une pièce maîtresse lors de la démonstration ». Elle est aujourd'hui plus petite que le
paragraphe qui l'explique. L'échelle des positions n'est pas légendée : on voit une figure,
on ne sait pas lire ses paliers.

Le texte qui l'accompagne est, lui, excellent — il défend la figure contre sa propre
mélecture (« la surface ne se lit pas : elle ne totalise rien ni ne hiérarchise rien »).
C'est l'argument du dispositif ; il mérite une figure à sa taille.

### B2. Le panneau illustré occupe 40 % de l'aire de travail pour ne rien dire

Sur la première question de l'évaluation, le bloc bleu de gauche affiche une illustration
générique et répète le titre du contenu. Sur les écrans de seuil, en revanche, il porte la
définition du seuil — là il est utile. La règle devrait être constante : **ce panneau porte
la définition en jeu, ou il rétrécit.**

### B3. Choix exclusif codé en boutons bascules

Les deux options d'un seuil sont des `<button aria-pressed="false">`. Sémantiquement, c'est
un choix exclusif : un lecteur d'écran devrait entendre « option 1 sur 2 » dans un groupe,
et non deux interrupteurs indépendants. Correction sans incidence visuelle.

---

## C. Problèmes graphiques

### C1. Les illustrations ne signifient rien

Médaillons bleus identiques contenant des objets 3D génériques — une bulle, un trait, une
loupe, une pièce de puzzle, une gomme. Ils ne distinguent pas « contenu publié » de
« contenu à concevoir » ni de « profil entier ». Ce sont des icônes d'objets posées comme
décor, là où le cahier demande un vocabulaire propre à Baṣīra : l'œil, le losange du seuil,
la ligne de limite.

### C2. Les trois entrées ne se distinguent pas

La variable `--teinte` existe et produit un écart imperceptible : les trois cartes de mode
se ressemblent. Seule l'icône change.

### C3. Le logo est illisible partout où il est posé

Réduit à ~26 px de haut dans le rail et l'en-tête, le logo — deux croissants formant un œil —
devient une tache. Le principe symbolique est bon ; son rendu aux petites tailles ne suit pas.

---

## D. Dette technique

### D1. Un artefact de bundler commité comme source

`src/legacy/app.js` : **6 664 lignes, soit 52 % du code source**. Paramètres minifiés
(`function getSeuil(e)`), primitives Radix recopiées, et **une copie complète et parallèle
de toute l'application** — `RecueilScreen`, `EvaluationScreen`, `RestitutionScreen`,
`ProfilScreen`, `AppShell`, `App` — alors que `src/features/` en contient la version
moderne, seule routée.

**Mesuré : 36 des 60 exports ne sont importés nulle part.** Dont tous les écrans anciens.

Nuance honnête : **Rollup élague bien ce code mort** — vérifié, aucune des fonctions mortes
n'est dans le bundle livré (652 Ko brut, 206 Ko gzip). Ce n'est donc **pas** un problème de
performance. C'est un problème de lecture : le contrat scientifique du dispositif — `AXES`,
`SEUILS`, `GRILLE_VERSION` — est enfoui dans un fichier illisible dont 20 modules dépendent.
Devant un jury qui veut vérifier la grille, c'est le point faible.

### D2. Une échelle de mouvement écrite, à demi appliquée

`src/lib/mouvement.js` définit une échelle de trois durées, documente pourquoi 700 ms
« paraissait répondre avec retard », et gère `prefers-reduced-motion`.

**Mesuré : 5 fichiers l'importent, 15 l'ignorent.** On relève **13 durées différentes codées
en dur** (0,25 s à 7 s), dont `SplitChoice` à 0,8 s — soit le double du haut de l'échelle que
le projet s'est lui-même fixée. Conséquence directe : les 15 fichiers qui ignorent l'échelle
ignorent aussi `prefers-reduced-motion`.

---

## Arbitrages proposés

| # | Intervention | Pourquoi | Risque sur le contrat |
|---|---|---|---|
| 1 | Poser le principe « rien n'est caché sans révélateur » dans l'instrument | A1 — robustesse de la démonstration | nul, CSS et garde-fou |
| 2 | Extraire `AXES`, `SEUILS`, `GRILLE_VERSION` dans un `domaine/` lisible et commenté | D1 — rendre la grille vérifiable par le jury | **nul si valeurs recopiées à l'identique**, à prouver par test |
| 3 | Retirer les 36 exports morts et les écrans anciens | D1 — lisibilité | nul, code non atteignable |
| 4 | Faire passer les 15 fichiers restants par l'échelle de mouvement | D2, accessibilité | nul |
| 5 | Donner à la cartographie la place d'une pièce maîtresse, et légender son échelle | B1 | nul, la géométrie ne change pas |
| 6 | Porter les deux entrées Marque / Créateur sur le seuil | A2 | nul, la destination existe déjà |
| 7 | Construire un vocabulaire iconographique propre (œil, losange, ligne) | C1, C2 | nul |
| 8 | Refonte artistique du seuil | cahier § 5 | nul, le seuil ne porte aucune règle |

**Ordre retenu :** 1 → 3 → 2 → 4 (assainir et sécuriser), puis 5 → 6 → 7 (l'instrument),
puis 8 (le seuil, à partir des inspirations fournies).

**Garde-fou pour l'arbitrage 2**, le seul qui touche au contrat : avant/après, on exporte
`AXES` et `SEUILS` en JSON et on compare octet à octet. Tant que la comparaison n'est pas
identique, l'extraction n'est pas acquise.
