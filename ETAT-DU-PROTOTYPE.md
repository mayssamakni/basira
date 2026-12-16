# Baṣīra — état du prototype

**Dernière vérification : 17 décembre 2026.** Tout ce qui suit a été mesuré sur le
prototype, en local et en ligne. Les chiffres viennent du code et du navigateur,
jamais d'une estimation. Quand une chose n'a pas pu être vérifiée, c'est écrit.

- **En ligne** : https://incomparable-lily-c67edf.netlify.app
- **Dépôt** : https://github.com/mayssamakni/basira — branche `main`, commit `8df6462`
- **Poids livré** : 2,6 Mo au total · 669 ko de script · 62 ko de style

---

## 1. Ce que l'instrument fait, et ce qu'il refuse

Baṣīra apprécie **la justesse d'une médiation publicitaire d'influence** : non sa
performance, mais le respect qu'elle doit à la communauté qu'elle adresse.

**Il refuse**, et c'est vérifié par recherche sur tout le code :

| Refus | État |
|---|---|
| Aucune note, aucun score, aucune moyenne, aucun classement | ✅ absent du code et de l'écran |
| Aucune métrique d'audience — vues, abonnés, engagement | ✅ aucune |
| Aucune donnée sur un membre du public, aucun profilage | ✅ aucune |
| Aucune aire calculée sur la cartographie | ✅ la surface n'est jamais totalisée |
| Aucune couleur qui qualifie une position | ✅ les cinq positions partagent un seul bleu |

**L'adepte** n'ouvre jamais l'outil. Il est figuré par une place nommée mais vide, sur
chaque écran de travail.

---

## 2. La charte graphique

### Le nuancier, et lui seul

Relevé sur le logo et sur la feuille du site. **Aucune autre couleur n'existe dans le
projet** — vérifié par recherche : zéro couleur inventée.

**Logo, bleu — 75 % des pixels colorés**

| | | |
|---|---|---|
| `#0132B9` | le plus foncé | |
| `#0549C4` | foncé | |
| `#0A6CD5` | médiane | employé dans l'œil |
| `#0F87E3` | clair | employé dans l'œil |
| `#129DEE` | le plus clair | employé dans l'œil, et sur le mot « discernement » |

**Logo, vert — 25 %**

| | | |
|---|---|---|
| `#084201` | le plus foncé | encre du créateur |
| `#2A6401` | foncé | identité du créateur, et vert de texte sur blanc |
| `#518A00` | médiane | employé dans l'œil |
| `#6AA300` | clair | employé dans l'œil |
| `#75AD00` | le plus clair | employé dans l'œil |

**Site**

| | | |
|---|---|---|
| `#0A6DD6` | `--primary` | identité de la marque, états d'interaction |
| `#15508E` | `--primary-ink` | |
| `#E7F2FD` | `--primary-soft` | |
| `#EBF2FA` | `--accent` | |

**Ambre — irrecevabilité UNIQUEMENT**

| | | |
|---|---|---|
| `#A35D1F` | `--veto` | le seul endroit où elle paraît : le seuil franchi |
| `#FEF5EC` | `--veto-soft` | |

### Deux règles qui gouvernent l'emploi

**Quatre teintes du nuancier ne figurent pas dans l'œil du seuil.** `#0132B9`,
`#0549C4`, `#084201` et `#2A6401` mesurent entre **1,49 et 2,43 pour 1** sur le fond
d'encre : elles disparaîtraient. Elles servent dans l'instrument, sur blanc.

**Le vert de texte n'est pas le vert de marque.** Le vert médiane `#518A00` mesure
**3,96:1** sur blanc, sous le minimum AA de 4,5. Pour du texte on descend d'un cran dans
le nuancier lui-même, vers `#2A6401` à **8,36:1**. Deux jetons, deux usages — une couleur
de marque n'est pas automatiquement une couleur de texte.

### Typographie

| | |
|---|---|
| **Source Serif 4** | lecture et titres, variable, auto-hébergée |
| **Amiri** | segments arabes, chargée seulement si de l'arabe paraît |
| **Nunito** | le seuil uniquement |

Toutes sous licence OFL, servies depuis le dépôt. **Aucun appel à un service de polices.**

> SF Pro ne peut pas être embarquée sur un site : sa licence la réserve aux plateformes
> Apple. Nunito en est l'équivalent libre le plus proche.

### Les deux registres visuels

**Le seuil** — fond d'encre, œil polychrome, ciel étoilé. C'est la seule surface qui
n'analyse rien, donc la seule qui puisse montrer.

**L'instrument** — blanc, sobre, éditorial. Le passage de l'un à l'autre EST l'argument :
la profusion dehors, le retrait dedans.

---

## 3. L'œil de Baṣīra

Tracé en SVG pour ce dispositif. **Aucun visuel emprunté, aucune licence à démêler.**

### Trois pièces

**La couronne** — douze arcs interrompus. Ce que le monde envoie à l'adepte : saturé,
discontinu, venu de partout.

Ses coupures sont **calculées, pas posées à l'œil** :

| | Première version | Après calcul |
|---|---|---|
| Centre de masse | 21 px hors axe sur chaque axe | **(300, 300) exactement** |
| Pire secteur de 45° | 2,6 % quand trois en portaient 18 % | **12,5 % ± 0,2** |

Chaque arc couvre 148°, la paire de coupures tourne de 30° par anneau.
*Toute retouche de ces angles redemande la mesure.*

**L'amande** — les deux croissants du logo qui se rencontrent, la pupille née de leur
intersection. Le principe fondateur, intact.

Son rapport à la couronne est mesuré : l'anneau intérieur a son bord à **151,5** du
centre ; l'amande fait **96** de demi-largeur, soit **63 % du disque** et 55 unités de
champ libre. Elle en faisait 146 — six unités d'écart, l'œil touchait l'anneau.

**L'iris** — 24 quartiers floutés pour la couleur, 64 fibres nettes pour la matière.
Proportion du logo tenue à l'arc près : **9 arcs bleus / 3 verts** dans la couronne,
**18 quartiers bleus / 6 verts** dans l'iris. 75 / 25 des deux côtés.

### Gravé, pas posé

Le blanc est **translucide** — le ciel passe au travers. Le bord porte l'ombre en haut et
la lumière en bas : une lèvre creusée prend le jour par en dessous, et c'est ce
renversement qui dit « gravé » plutôt que « collé ». La couronne, elle, est en relief.

### Le mouvement

| Élément | Rythme |
|---|---|
| Les six anneaux | 150, 190, 130, 220, 170 et 240 s le tour, sens alternés |
| Le regard | dérive sur 17 s |
| La pupille | se dilate de 4 % sur 11 s |
| La paupière | cligne sur 9 s, irrégulièrement |

Les six durées sont **toutes différentes** : les anneaux ne se retrouvent jamais dans la
même position, la figure ne boucle pas. C'est sûr parce que chaque anneau porte deux arcs
de 148° diamétralement opposés — centre de masse au centre à l'écart zéro, donc une
rotation ne peut pas faire vaciller la figure.

**Tout s'arrête sous `prefers-reduced-motion`.**

### Le ciel de fond

La planche de l'autrice (EPS de 39 Mo), **recolorée par cartographie de luminance** : les
nuages et les étoiles sont conservés, chaque niveau de gris remplacé par une couleur du
nuancier. L'original est rose et violet — le cahier proscrit les dégradés violets — et il
n'en reste rien. **53 ko en 1600 px, 20 ko en 800 px.**

Le voile d'encre par-dessus est **calculé, pas réglé à vue** : un cœur d'étoile monte à
(242, 255, 255) et faisait tomber « discernement » à **1,02:1**. Le voile est modulé en
hauteur — 38 % autour de l'œil, 88 % dès 46 % de la hauteur où le texte commence, 96 %
plus bas. Pire cas remonté à **4,20:1** pour un seuil de 3.

---

## 4. La grille scientifique

Elle vit dans **`src/domaine/grille.js`**, lisible d'un bout à l'autre. Elle était enfouie
dans 6 664 lignes d'artefact de bundler ; elle en a été extraite sans qu'une valeur ne
bouge — **empreinte SHA-256 du JSON trié identique avant et après : `726f69ccdcde6cce`**.

Un jury qui veut vérifier la grille doit pouvoir la lire. C'est maintenant ce fichier.

### Les deux seuils de rupture — examinés EN PREMIER

| | |
|---|---|
| **Excès commercial** | La densité des sollicitations marchandes déborde le régime de crédibilité que l'adepte admet, jusqu'à faire basculer le contenu du côté de l'étal. |
| **Trahison d'un monde reconnaissable** | Le monde convoqué est défiguré au point que l'adepte ne s'y reconnaît plus : un pacte rompu qu'aucun ajustement ne recompose. |

Chacun est **binaire** et exige une justification écrite.

**Un seuil franchi retire les trois axes du parcours** — vérifié dans le code :
`pages` les exclut quand `irrecevable`, et la cartographie n'est pas rendue du tout.
Aucune moyenne ne rachète un pacte rompu.

### Les trois axes

| Axe | La question | Respect ↔ Exploitation |
|---|---|---|
| **Sémiotique** | La forme rend-elle lisible sa propre construction, ou la naturalise-t-elle au point que l'adepte reçoive comme donné ce qui fut monté ? | Construction assumée ↔ Naturalisation |
| **Sociologique** | Le contenu honore-t-il le lien communautaire comme un monde partagé, ou le convertit-il en ressource de capture ? | Monde reconnu ↔ Ressource de capture |
| **Psychologique** | Le désaveu que l'adepte consent — « je sais bien, mais quand même » — est-il respecté ou exploité ? | Laissé à sa maîtrise ↔ Retourné en dépendance |

**Cinq positions nommées par axe**, de 0 à 4, chacune avec sa définition et ses indices :
*Construction assumée · Plutôt construction visible · Ambivalent · Plutôt naturalisation ·
Naturalisation.*

> **Attention au vocabulaire.** La grille dit **le désaveu**, jamais « la lucidité ». Ce
> n'est pas la même chose : la lucidité est une clairvoyance, le désaveu est un savoir
> tenu à distance. La thèse repose sur le second.

### Deux règles qui tiennent tout

**On ne passe pas sans écrire.** Le code est sans ambiguïté :
`Boolean(reponses[id]?.raison)` — une position choisie ne suffit pas.

**L'indéterminable n'existe que sur l'axe psychologique.** Ce n'est pas une position du
milieu, c'est une **issue à part entière** : à la restitution, son sommet est évidé et le
trait se brise.

### Version de grille

`GRILLE_VERSION = 3.0.0`, estampillée sur chaque lecture enregistrée. Une lecture faite
sous 3.0.0 reste lisible comme telle si la grille évolue.

---

## 5. Le parcours, écran par écran

```
/                             le seuil — l'œil, les deux entrées
└── /app/
    ├── /app/marque           ou  /app/createur
    ├── …/acces               ouverture de session
    └── …/:mode               publie · concept · portrait
        ├── tableau           état du dossier
        ├── recueil           dépôt des contenus
        ├── corpus            les lectures faites
        ├── profil            le portrait d'un créateur
        ├── evaluation/:pid/:cid/:eid?
        └── restitution/:pid/:cid/:eid
```

### Les trois moments

**01 — Le recueil.** Trois modes : un contenu déjà publié (diagnostic), un contenu encore
à concevoir (anticipation), le profil entier d'un créateur (portrait).

**02 — L'évaluation.** Huit questions dans l'ordre imposé :

| # | |
|---|---|
| 1 | Le contenu à examiner |
| 2 | **Seuil 1** — excès commercial |
| 3 | **Seuil 2** — trahison d'un monde reconnaissable |
| 4-6 | Les trois axes |
| 7 | **Comparer avec l'IA** — facultatif |
| 8 | Enregistrer |

**03 — La restitution.** La cartographie triadique : trois sommets à −90°, 30° et 150°.
**Le respect au centre, l'exploitation vers l'extérieur.** Une figure ramassée dit un
rapport tenu, une figure étalée un rapport exploité. **La distance au centre est la seule
grandeur que cet écran laisse lire.**

---

## 6. L'assistance par modèle de langage

### Ce qu'elle fait, et ce qu'elle ne fait pas

**Au recueil, le modèle décrit la pièce à la place de l'analyste.** Un bouton
« Décrire ce visuel avec l'IA » : il regarde et écrit ce qu'il voit — cadrage, décor,
texte incrusté, mentions de partenariat — sans rien qualifier, sans situer sur aucun
axe, sans mentionner la grille. À ce stade l'analyste n'a rien décidé, et une
interprétation précoce l'orienterait. La description obtenue reste modifiable : elle
devient la sienne. Mesuré : **4 à 5 s**.

**À l'évaluation**, le modèle reçoit les pièces — le visuel déposé quand il y en a un,
sinon la description qu'en donne l'analyste, le texte, le contexte — et les relève à
travers la grille. Pour chaque axe il
rapporte les indices vus et absents, puis **propose** une position avec sa raison.

**Il ne décide rien.** Tenu par la mécanique, pas par une promesse :

| | |
|---|---|
| Poser la position lui-même | ❌ « Retenir » est un clic de l'analyste |
| Pré-remplir la justification | ❌ **jamais** — le champ reste vide et obligatoire |
| Griser les positions non proposées | ❌ la proposition se signale, elle ne restreint pas |
| Passer outre un désaccord | ❌ un écart doit être tranché pour avancer |
| Enregistrer le refus | ✅ un désaccord est une donnée de recherche |

La trace conserve **ce que le modèle a proposé ET ce que l'analyste en a fait**.

> **Le modèle est textuel : il ne voit pas l'image.** Ce qu'il reçoit du visuel est la
> description qu'en donne l'analyste. Ce n'est pas lui qui regarde — il travaille sur son
> compte rendu. La distinction doit s'entendre dans le discours.

### Le tracé de l'IA sur la cartographie

Un bouton superpose à votre figure le tracé des positions proposées. **Analyste en bleu,
sommets ronds ; IA en gris, sommets carrés** — la forme distingue autant que la teinte,
ce qui tient aussi pour qui ne perçoit pas les couleurs.

- éteint au départ ;
- **votre figure est strictement intacte** — coordonnées identiques, mesurées ;
- aucune aire, aucun chiffre, **aucune mesure de l'écart** ;
- l'orangé est exclu : le nuancier le réserve au seuil franchi ;
- un axe que le modèle a omis n'a pas de sommet ;
- **absent des vignettes du portrait** — une grille de petites figures doublées aurait
  invité la comparaison que la thèse refuse.

> Si l'IA répond « Assumée », « Honoré » ou « Libre », le point tombe au centre et son
> tracé peut devenir une simple ligne. C'est normal, et la légende l'explique.

### L'architecture technique

```
le navigateur            →  POST /api/releve
                             (jamais la clé : le site est statique)
fonction serverless      →  src/serveur/releve.mjs
                             la grille ENTIÈRE dans le prompt système
                             ├─ Gemini   (voit l'image)  plafond 8 s
                             └─ Groq     (texte seul)    plafond 5,5 s, part à 2,5 s
```

**Pas de base vectorielle, et c'est mesuré.** La grille pèse **2 387 jetons — 1,9 % d'une
fenêtre de 128 000**. Elle tient en entier dans le prompt. Une recherche par similarité
n'en retournerait qu'une partie, or la grille doit s'appliquer **complète et dans
l'ordre** : deux seuils, puis trois axes. Une grille tronquée serait pire que pas
d'assistance.

**Le renfort, et pourquoi.** Les deux fournisseurs étaient d'abord interrogés l'un après
l'autre. Mesuré en production : **cinq échecs sur huit**. Depuis les serveurs de Netlify,
Gemini dépassait souvent son plafond ; il se faisait couper, et il ne restait plus assez
de temps à Groq. Désormais Gemini part seul, et **si rien n'est venu au bout de 2,5 s,
Groq est lancé en parallèle**. La première réponse valable gagne.

| | Avant | Après |
|---|---|---|
| Réussite en production | **3 / 8** | **10 / 10** |
| Temps | jusqu'à 9 s puis échec | **4,2 à 8,2 s** |

**Un garde-fou** retire de la réponse tout champ nommé *score, note, moyenne, total, rang,
classement, pourcentage* — parce qu'une consigne au modèle n'est pas une garantie.

**Sans le service, l'instrument marche.** Vérifié service coupé : message explicite,
justification intacte, positions cliquables, bouton toujours bloqué faute de motivation.
**Aucune soutenance ne tiendra à une connexion.**

---

## 7. Mettre en route

### Chez vous

```bash
cd /Users/apple/Downloads/basiraf
npm ci
npm run build
npx netlify dev --offline --no-open --framework '#static' --dir dist --port 8888
```

Puis **http://localhost:8888/app/** — compte de démonstration `analyste@basira.test`,
code `basira` (fictif, affiché à l'écran par conception).

Les clés vivent dans **`.env` à la racine**, ignoré par git — vérifié : aucune clé n'est
jamais partie sur GitHub.

```
GEMINI_API_KEY=…      GEMINI_MODELE=gemini-3.1-flash-lite
GROQ_API_KEY=…        GROQ_MODELE=openai/gpt-oss-120b
```

### Publier en ligne

Le site **n'est relié à aucun dépôt** : il a été créé par glisser-déposer. Un `git push`
ne déclenche donc rien. Pour publier :

```bash
npm run build
npx netlify deploy --build          # construit CHEZ VOUS, ne consomme aucun quota
```

Puis promouvoir le brouillon en production. C'est la voie qui fonctionne même quand les
minutes de construction Netlify sont épuisées — la construction a lieu sur votre machine.

Les quatre clés sont déjà posées dans les variables d'environnement Netlify.

**Le quota se recharge le 18 de chaque mois** (cycle ouvert le 18 octobre).

### Vercel, en réserve

Le code est compatible sans modification : `api/releve.js` et `vercel.json` sont dans le
dépôt, et le corps de la fonction est partagé avec Netlify — **un seul code à maintenir**.
Import depuis `vercel.com/new`, puis reposer les quatre clés.

---

## 8. Accessibilité et robustesse

| | |
|---|---|
| Contraste WCAG AA | ✅ **0 échec**, seuil et instrument, desktop et 375 px |
| Débordement horizontal | ✅ aucun |
| Zones tactiles < 44 px | ✅ aucune |
| `prefers-reduced-motion` | ✅ respecté partout |
| Navigation au clavier | ✅ contour de focus visible |
| Contenu caché par défaut | ✅ **aucun** — rien n'est masqué sans révélateur |

> Ce dernier point a demandé une correction de fond. Le contenu était caché par
> `opacity: 0` et ne reparaissait que si une animation se jouait — or dans un onglet
> masqué, `requestAnimationFrame` ne tourne pas et **dix-sept blocs restaient invisibles
> sans limite de temps**. Le masquage est maintenant conditionné à une classe `js` posée
> avant tout rendu, et un filet révèle tout au bout de 2,5 s **sans transition**, parce
> qu'une transition ne progresse pas davantage dans un onglet masqué.

---

## 9. Ce qui reste à faire

| | |
|---|---|
| **Relier le dépôt à Netlify** | pour que `git push` déploie. Deux minutes, après le 18 décembre. |
| **Le clic final en ligne** | l'API est vérifiée 10/10 et le code de comparaison est livré, mais le parcours complet n'a été cliqué qu'en local. |
| **La validation sur le terrain** | Baṣīra démontre une **faisabilité conceptuelle**, non une validation empirique. |
| **`legacy/app.js`** | 6 461 lignes d'artefact de bundler. La grille en est sortie ; le reste pourrait suivre. |

---

## 10. Les écarts au manuscrit, à assumer dans le livret

**L'assistance par modèle de langage.** `METHODE.md` écrit : *« aucune pré-sélection ni
suggestion de position : l'assistance s'arrête au recueil et ne touche jamais à
l'interprétation »*. Le modèle propose désormais une position. **C'est une décision
assumée**, à justifier — et les garde-fous la bornent : l'analyste doit retenir ou refuser
par un geste explicite, sa justification reste exigée, et le désaccord est enregistré.

L'argument qui tient devant un jury : *une suggestion écrite agit sur le lecteur sans se
montrer ; dessinée sur la figure, elle se montre et devient discutable. Pour une thèse qui
défend le discernement contre ce qui l'oriente à son insu, c'est le meilleur des deux.*

**Le vert sur l'espace créateur.** Le vert nomme un acteur, jamais un résultat. Les trois
axes se lisent dans un seul bleu, et aucun rouge n'existe dans le dispositif.

**Le bleu porte aussi l'identité**, là où le manuscrit le réserve aux états d'interaction.
Ce que le manuscrit interdit vraiment — qu'une couleur qualifie un pôle — est tenu.
