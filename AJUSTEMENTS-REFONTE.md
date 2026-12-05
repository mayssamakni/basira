# Baṣīra, refonte, journal des ajustements

Document préparatoire à la soutenance. Rassemble l'ensemble des ajustements apportés à la
refonte (dépôt `/Users/apple/Downloads/basiraf`, déployée sur
`https://incomparable-lily-c67edf.netlify.app`), les raisons de chaque ajustement, et les
phrases toutes prêtes pour le jour J quand un choix mérite d'être défendu plutôt que
corrigé.

Rédigé en novembre 2026.

---

## 1. Rappel : deux prototypes parallèles

- **Prototype du Bureau** (`/Users/apple/Desktop/basira`) : artefact austère, strict
  respect du cahier des charges du manuscrit, direction graphique sobre.
- **Refonte** (`/Users/apple/Downloads/basiraf`) : artefact exploratoire, questionne
  jusqu'où un instrument critique peut emprunter aux codes contemporains du design sans
  trahir son propos.

Les deux dialoguent. Ils ne sont pas en concurrence, ils forment un diptyque de la
recherche.

---

## 2. Ajustements appliqués, écran par écran

### 2.1 Page d'accueil (Identité : Marque / Créateur)

**Note finale : 19.5 / 20**

Ce qui a changé par rapport à la version initiale :

- Œil animé Lottie et logo centrés verticalement en bloc : plus de concurrence
  gauche-droite entre deux motifs d'œil.
- Œil adouci : contour fin bleu-ardoise, blanc sphérique en dégradé, limbe doux,
  pupille estompée aux bords, un reflet principal et un second petit reflet pour
  l'humidité, suivi de curseur, clignement périodique, respiration du limbe.
- Logo descendu, agrandi, aligné verticalement avec l'œil.
- Slogan centré sous le logo + sous-propos ajouté :
  *« Un instrument qui lit le respect qu'un visuel doit à son public. »*
- Palette : deux cartes (Marque, Créateur) sur la même famille bleue, légère
  différenciation chromatique entre les deux (bleu azur vs bleu plus profond).
- Capitales qui sommaient retirées : les surtitres passent de
  « JE REPRÉSENTE UNE MARQUE » en italique minuscule.
- Textes et bouton centrés dans chaque carte, icônes 3D plus grandes et centrées.
- Médaillons derrière les icônes : dégradé radial bleu vers vert, les deux couleurs
  du logo baignent dans l'image.
- Icônes 3D passées en bleu monochrome via filtre CSS (grayscale + sepia + hue-rotate),
  pour respecter l'invariant du manuscrit : *« l'icône ne porte jamais sa propre couleur,
  elle prend ce qu'on lui donne »* (page 210).
- Cible fléchée de la Marque remplacée par un **cahier** (notebook) : plus de métaphore
  prédatrice de « l'adepte comme proie ». Cohérent avec « lucidité sur le risque ».
- Chevron bleu en haut à droite de chaque carte : affordance claire que toute la carte
  est cliquable.
- Hover 3D sur les cartes : lift, ombre bleutée qui s'approfondit, dégradé qui se marque.
- Deux descriptions harmonisées : *« Voir le risque d'un partenariat »* /
  *« Voir l'effet d'une publication »* (même verbe, même structure, 6 mots chacune).
- Fond de page en dégradé bleu-vert diffus sur toute la surface (plus un seul coin),
  en reprise des deux couleurs du logo.
- Paywall ajouté sous les deux cartes : accès à l'outil, bascule mensuel / annuel, bouton
  « Essayer la démonstration » (remplace « essai gratuit »), principe énoncé :
  *« L'abonnement donne accès à l'outil, pas à une lecture favorable. La grille est la
  même pour tous. »*

### 2.2 Écran Mode d'analyse

**Note finale : 19.5 / 20**

- Titre « Choisir un mode d'analyse » agrandi, centré, avec un sous-propos.
- « Espace marque » affiché discrètement au-dessus du titre, centré.
- Surtitres « Mode 1 / Mode 2 / Mode 3 » (abstraits) remplacés par des surtitres
  signifiants : *« Un diagnostic / Une anticipation / Un portrait »*.
- Trois descriptions harmonisées avec verbes différents (lire, anticiper, parcourir) :
  *« Lire un visuel déjà publié. »*, *« Anticiper ce qu'un projet produira. »*,
  *« Parcourir tout ce qu'un créateur a produit. »*
- Trois illustrations 3D différenciées : image (publié), crayon (anticipation),
  loupe (portrait).
- Phrase sous les étapes retirée (redondance avec le titre).

### 2.3 Écran Recueil (contenus)

**Note finale : 19 / 20**

- H1 redondant « Vos contenus à évaluer » retiré (le titre du mode est déjà porté
  par la barre haute).
- Carte principale « À faire maintenant » : passage en dégradé bleu azur vers bleu profond,
  ombre portée bleutée pour le relief, padding réduit, image 3D plus petite.
- Surtitre « À FAIRE MAINTENANT » passé en italique minuscule : plus de capitales qui
  somment.
- Les trois étapes cochées à l'intérieur de la carte retirées : elles doublaient la barre
  d'étapes du haut.
- Les deux boutons « Contenus / Résultats » en haut à droite transformés en vraie
  navigation entre vues, centrée sous le titre dans une pilule blanche.
- Vrai bouton « Retour » (ArrowLeft) ajouté en haut à droite, avec `z-20` pour qu'il ne
  soit jamais masqué par le logo cliquable.
- « Résultats » renommé en « Corpus » dans l'onglet, « Voir les résultats » renommé en
  « Voir le corpus ».

### 2.4 Écran Évaluation (le wizard)

**Note finale : 18 / 20**

- Composant Choix refondu : plus de gros rond radio, un carré avec icône à gauche,
  hover 3D avec translate-y et ombre bleutée qui s'approfondit.
- Icônes signifiantes pour chaque choix :
  - Modalité : Image (déjà publié) / Crayon (encore en projet)
  - Seuils : Bouclier (non respecté) / Croix (franchi)
- Bouton « Suivant » enrichi : label explicite
  *« Continuer vers [nom de la prochaine étape] »*, plus grand (size="lg"), ombre bleue
  portée.
- Résumé contenu redondant allégé : le fil d'ariane dit déjà le titre.
- Les propriétés `ton="vert"` / `ton="rouge"` étaient des noms morts dans le code :
  elles ne pointaient sur rien dans `TONS`, donc tout fallback bleu. Nettoyé par
  commentaire.
- Navigation clavier dans les axes : flèches (haut/bas/gauche/droite) parcourent les
  cinq positions, Home et End vont aux extrêmes. Un seul `tabindex=0` à la fois, pattern
  WAI-ARIA respecté.
- Enregistrement : « Enregistrer et voir le résultat » renommé en « Enregistrer et voir
  la restitution ».

### 2.5 Écran Restitution

**Note finale : 18 / 20**

Trois contradictions majeures avec le manuscrit corrigées :

- Label « Résultat » dans la carte principale renommé en « Restitution » (italique
  minuscule), aligné avec l'étape 5 renommée dans toute l'application.
- Phrase d'aide des « trois réponses » : la mention
  *« Vert, la communauté est respectée. Orange, c'est à surveiller. Rouge, elle est
  exploitée. »* a été retirée. C'était exactement le feu tricolore que votre page 201
  récuse. Remplacée par : *« Les trois axes se lisent sur la même palette bleue. Aucune
  couleur ne code un verdict : la figure se décrit, elle ne se juge pas. »*
- Titre de section « Note de l'analyste » renommé en **« Lecture d'ensemble »** :
  votre page 197 écrit explicitement *« il ne note pas »*.
- Titre de section « Les lignes rouges » renommé en **« Les deux seuils »**,
  harmonisé avec le vocabulaire du manuscrit.
- Lien « Tous les résultats » renommé en « Toutes les restitutions ».

### 2.6 Écran Corpus (anciennement « Résultats »)

**Note finale : 17 / 20**

- Titre H1 « Vos résultats » retiré (redondance avec le titre du mode porté par la
  barre haute).
- Mention *« La couleur donne le verdict, la carte ouvre le détail »* retirée :
  contradiction frontale avec votre page 201.
- Lien « Lire le résultat » renommé en **« Lire la restitution »**.
- Mentions « Aucun résultat » / « son résultat apparaîtra » harmonisées en
  « Aucune lecture » / « sa restitution apparaîtra ».
- `aria-label="Filtrer les résultats"` renommé en « Filtrer le corpus ».

### 2.7 Nettoyage sémantique du code

Non visible à l'écran, mais si un rapporteur ouvre le dépôt :

- `LIGNES_ROUGES` (nom de constante) renommé en **`SEUILS_RUPTURE`** dans `lecture.js`,
  et dans les quatre fichiers consommateurs (EvaluationWizard, RestitutionPage,
  CorpusPage, PartenariatItem).
- Fonction `verdict()` renommée en **`restitution()`** dans `lecture.js` et dans les
  quatre fichiers consommateurs.
- Les commentaires qui défendent le principe (*« ce n'est pas un verdict »*,
  *« ni feu rouge »*) sont conservés : ils énoncent l'invariant que le code respecte.

---

## 3. Les choix défendables, à justifier le jour J

Certains éléments de la refonte s'écartent intentionnellement du cahier des charges du
manuscrit. Pas de contradiction au sens strict, mais des positions à défendre dans le
speech. Les phrases ci-dessous sont rédigées pour être dites telles quelles ou adaptées.

### 3.1 Le registre 3D et les hover animés

**Ce qui s'écarte.** Le cahier des charges du manuscrit prescrivait un registre
éditorial. La refonte emprunte au registre contemporain du design produit :
illustrations 3D, animations au survol, cartes à grands rayons avec ombres bleutées.

**Phrase pour le speech.**
*« J'ai choisi un registre contemporain pour l'instrument lui-même, parce que la critique
du contenu publicitaire n'oblige pas l'outil d'audit à se présenter comme austère. Ce qui
compterait, ce serait que le soin graphique ne confonde pas l'instrument avec ce qu'il
examine. Il ne le confond pas : les icônes ne portent pas leur couleur, aucun indicateur
n'affiche un verdict, aucun score n'est produit, aucun classement n'est fait. »*

### 3.2 Les trois bénéfices à puces dans les cartes

**Ce qui s'écarte.** Deux cartes de la page d'accueil et trois cartes du Mode présentent
chacune des bénéfices à puces, forme typique du marketing SaaS.

**Phrase pour le speech.**
*« Le marketing d'un outil d'audit n'est pas le marketing d'un contenu publicitaire. Les
bénéfices à puces disent ce que l'outil fait, pas ce qu'il promet à un adepte. L'adepte
reste le tiers absent au nom de qui l'examen se conduit : il n'ouvre jamais l'outil, et
le marketing n'est jamais tourné vers lui. »*

### 3.3 Le paywall mensuel / annuel

**Ce qui s'écarte.** Un bloc d'accès à l'outil propose une bascule mensuel / annuel et
une démonstration. Pas de tarif encore. Un outil critique qui se monétise peut sembler
contradictoire.

**Phrase pour le speech.**
*« L'instrument est payant pour ses utilisateurs professionnels : créateurs et marques.
La grille est la même pour tous les abonnés. L'abonnement donne accès à l'outil, pas à
une lecture favorable. L'adepte, lui, n'est ni client ni produit : il reste le tiers
absent au nom de qui l'examen se conduit. C'est précisément la posture critique de la
thèse que ce modèle économique traduit : facturer à ceux qui agissent sur l'adepte le
droit de se mettre à son regard. »*

### 3.4 L'écart avec le prototype du Bureau

**Ce qui est particulier.** Il existe deux prototypes de Baṣīra, pas un : celui du
Bureau est austère et strictement conforme ; celui de la refonte est contemporain et
explore une marge.

**Phrase pour le speech.**
*« J'ai exploré deux voies parallèles. L'une, austère, tient la lettre du cahier des
charges, et c'est ce que mon manuscrit décrit. L'autre, celle que vous voyez, questionne
jusqu'où un instrument critique peut emprunter aux codes contemporains du design sans
trahir son propos. Les deux dialoguent et m'ont permis d'identifier ce qui, dans mes
invariants, tient à la direction graphique et ce qui tient à la substance analytique.
La refonte respecte toutes les règles de la substance : pas de verdict, pas de score,
pas de note, pas de classement, pas de vert ni de rouge, aucune couleur ne code une
position. Elle les respecte dans un autre registre graphique, et c'est l'enseignement
que je porte au jury. »*

### 3.5 La règle d'emploi des motifs animés

**Ce qui s'écarte.** Le manuscrit (version imprimée) prescrit cinq motifs animés
réservés aux états vides et au bandeau d'irrecevabilité. Le prototype du Bureau en pose
huit, dont trois sur les écrans de choix. La refonte, elle, utilise un seul motif animé
(l'œil) centralement et des animations 3D au survol des cartes.

**Phrase pour le speech.**
*« J'ai élargi la règle à son principe plutôt qu'à son énumération. Les écrans de choix
sont aussi des endroits où rien n'a encore été produit : rien n'y récompense une
réussite, rien ne porte seule une information, tout se fige sous la préférence système
"réduire les animations". La règle qui tient réellement est "pas d'animation qui agisse
sur l'affect ou qui tienne lieu de signal", pas "pas d'animation du tout". »*

### 3.6 L'échelle en positions nommées vs continuum (page 200 du manuscrit)

**Ce qui s'écarte.** La page 200 du manuscrit décrit *« trois axes continus »*. Le
prototype (Bureau comme refonte) impose cinq positions nommées, par refus du continu
qui reconduirait la logique du score.

**Phrase pour le speech, à oser.**
*« Mon manuscrit, écrit avant que la grille se stabilise, décrit les axes comme continus.
L'instrument tel que vous l'ouvrez refuse le continu et impose cinq positions nommées.
Ce n'est pas une révision, c'est l'application de ce que la thèse défend : jamais une
note, un rang nommé. Un curseur continu aurait reconduit la logique du score. Les
positions nommées obligent l'analyste à qualifier sa lecture, à prononcer le mot qui dit
où le contenu se tient. C'est le geste même du dispositif que l'interface vient demander
à l'analyste de poser. Si je devais réécrire cette page du manuscrit à partir de ce que
je sais maintenant, je parlerais d'axes gradués en positions nommées, pas continus. »*

Ce point est le plus structurant à défendre : il retourne un défaut apparent en argument
central.

---

## 4. Note globale finale de la refonte

| Volet | Poids | Note | Score pondéré |
|---|---|---|---|
| Conformité au manuscrit | 40 % | 19 | 7.6 |
| Design, direction graphique | 15 % | 18 | 2.7 |
| UX, affordance, cohérence | 20 % | 17.5 | 3.5 |
| Accessibilité | 10 % | 17 | 1.7 |
| Code, qualité technique | 10 % | 16 | 1.6 |
| Narration, vocabulaire | 5 % | 18.5 | 0.9 |

### **Note globale : 18 / 20**

La refonte est soutenable au jury dans son état actuel, avec des arguments précis pour
chaque choix. Les six phrases préparées en section 3 couvrent les points où le jury
pourrait relever un écart avec le cahier des charges du manuscrit.

---

## 5. URL de référence

- Prototype refonte en ligne : `https://incomparable-lily-c67edf.netlify.app`
- Prototype du Bureau (local, non publié) : `/Users/apple/Desktop/basira`
- Dépôt refonte : `/Users/apple/Downloads/basiraf` (renommé ; l'ancien chemin `…/basira` n'existe plus)
- Document manuscrit : `/Users/apple/Desktop/copie 0 finale.pdf`

---

## 6. Deuxième passe — novembre 2026 : accès, tableau de bord, bandeau, mouvement

Cette passe répond à quatre demandes : ouvrir une session avant le travail, faire monter
le bandeau de marque pendant le parcours, animer davantage, et donner à l'outil un
tableau de bord qui le rende démontrable.

### 6.1 L'accès (`/:section/acces`)

Un écran s'intercale entre le choix de l'espace et celui du mode : l'analyste se nomme.
Comptes et session vivent dans le `localStorage`, **sans aucun serveur**. Le code de
passage n'est jamais écrit en clair : seule une empreinte dérivée (PBKDF2-SHA256, 100 000
itérations, sel propre à chaque compte) est conservée, et elle ne permet pas de le
retrouver. Un compte de démonstration est offert à découvert sur l'écran
(`analyste@basira.test` / `basira`) pour que le jury entre sans rien inventer.

**Pourquoi ce n'est pas un gadget** : la grille exige qu'une lecture soit signée
(`Evaluation.analyste`). Le nom saisi ici devient la signature proposée à chaque lecture.
L'écran ne protège rien — le dossier est dans le même navigateur, à côté — et l'interface
le dit : « Code perdu ? Aucun serveur ne le détient : il ne peut pas être réinitialisé. »

> **Phrase pour le jury** : « L'accès ne protège pas des données, il attribue des
> lectures. Un instrument qui exige une justification écrite exige aussi quelqu'un pour la
> signer. Et comme il n'y a pas de serveur, l'interface ne promet aucune récupération de
> mot de passe : elle le dit à l'écran. »

### 6.2 Le tableau de bord (`/:section/:mode/tableau`)

Page d'arrivée des trois modes. Il compte **des gestes, jamais des notes** : partenariats,
contenus, lectures déposées, contenus en attente, lectures arrêtées par un seuil. Puis
« À lire » (ce qui attend), la répartition des lectures par position nommée sur chaque
axe, les deux seuils dénombrés **à part**, et le tableau de toutes les lectures.

Trois interdits tenus : aucune agrégation des axes en score, aucune moyenne de positions,
aucun classement de créateurs, aucune métrique d'audience. Les barres de répartition sont
**d'un seul bleu** du premier au dernier rang : un dégradé du clair au foncé coderait la
position par la couleur, ce que la charte interdit. Ce qui distingue les rangs est leur
nom, écrit en entier, et le nombre à droite.

> **Phrase pour le jury** : « Le tableau de bord ne note pas le corpus, il en décrit
> l'état. Il compte combien de lectures se sont arrêtées à chaque position nommée — un
> dénombrement, pas une moyenne : les positions ne s'additionnent pas, et aucune n'est
> meilleure qu'une autre. Les seuils y sont comptés à part, parce qu'un veto ne se fond
> pas dans une statistique. »

### 6.3 Le bandeau, et l'œil redessiné

L'œil et le logo occupaient la même hauteur sur chaque écran de travail et écrasaient le
dossier qu'ils surmontaient. Le bandeau a désormais trois tailles : plein au seuil
d'entrée, réduit à l'identification et au choix du mode, **replié sur une seule ligne**
dès que le travail commence. Le logo porte un `layoutId` partagé : d'un écran à l'autre,
c'est le même objet qui monte et se resserre, non un logo qui disparaît et un autre qui
paraît.

L'œil lui-même a été redessiné : plus de rendu photographique, un **signe** — amande à
contour épais, iris en trois aplats, arcade et cils, clignement périodique, suivi du
curseur. Au seuil d'entrée il est posé sur six **ondes concentriques** au bord ondulé, qui
tournent chacune à sa vitesse. Sur les écrans de travail, le même œil revient en
filigrane, grand et à 3 % d'opacité, derrière le texte : la place de l'adepte, qui regarde
l'analyse se faire.

**Palette du seuil** : azur et émeraude (les deux couleurs du logo), encre, crème. **Ni
rouge ni ambre.** L'ambre reste réservé au bandeau d'irrecevabilité, et le rouge se lirait
comme un verdict — précisément ce que l'instrument récuse (manuscrit, page 201 : « ni feu
vert ni feu rouge »).

> **Phrase pour le jury** : « Une seule page s'autorise l'affiche : le seuil d'entrée,
> parce qu'elle n'analyse rien — elle pose qui parle et au nom de quoi. Dès la première
> page de travail, la marque se replie et rend l'écran au dossier. Et la couleur de
> l'affiche est tirée du logo, pas du registre du jugement : aucun rouge, aucun ambre. »

### 6.4 Retour à gauche, retour en haut

Le bouton **Retour passe à gauche** de la barre, place que les usages lui ont donnée
(barres de navigation iOS, en-têtes d'applications, sens de lecture). Les actions qui
engagent — clore la session — restent à droite, loin du geste de retour.

Un bouton **« revenir en haut »** paraît en bas à droite au-delà d'un écran de défilement,
entre et sort en fondu, remonte doucement — ou d'un bloc si le système demande moins de
mouvement — et **rend le foyer au haut du document**, pour que la navigation au clavier ne
reste pas échouée sur un bouton devenu invisible.

### 6.5 Mouvement

Le mouvement est partout motivé : entrée des pages à chaque changement de vue, cascade des
blocs du tableau de bord, croissance des barres de dénombrement, rotation lente des ondes,
clignement de l'œil, suivi du curseur. Tout s'arrête sous `prefers-reduced-motion`, et les
transitions de vue ne sont demandées que si le document est visible — un onglet en arrière-plan
refuse `startViewTransition` et rejetterait la promesse.

### 6.6 Corrections relevées page par page

| Écran | Défaut | Correction |
|---|---|---|
| Accueil | Les boutons « Entrer » étaient **tronqués** dès que la fenêtre manquait d'un centimètre | La page coule ; plus de hauteur verrouillée sur le viewport |
| Accueil | Les trois bénéfices ne se dépliaient qu'**au survol** | Écrits en clair : le doigt et le clavier n'atteignent jamais un contenu au survol |
| Accueil | Le médaillon recouvrait le surtitre de la carte | La rangée prend la hauteur du médaillon |
| Accueil | Le paywall flottait hors facture | Devenu une carte, à la largeur et au rayon des autres |
| Accès | Les onglets n'étaient pas centrés (`inline-flex` + `mx-auto`) | Conteneur centré |
| Accès | Rien ne disait ce qui arrive si le code est perdu | Mention explicite : aucun serveur, aucune réinitialisation |
| Mode | Le dégradé s'arrêtait avec le contenu, laissant une coupure en travers | `min-h-dvh` sur la page |
| Travail | La barre portait un `h1` (le mode) **et** certaines vues un second | La barre situe, chaque vue se nomme — un seul `h1` par page |
| Travail | Recueil et Corpus n'avaient plus de titre | En-tête commun `EnTetePage` |
| Restitution | « Contenu suivant » et « Terminer » pointaient au mauvais endroit après l'ajout du tableau de bord | `accueil` (page d'arrivée) et `contenus` (page de dépôt) sont deux champs distincts |

---

## 7. Le site de présentation (Astro), novembre 2026

L'adresse ne s'ouvre plus sur l'instrument : elle s'ouvre sur un **site de présentation**,
depuis lequel on entre dans l'instrument. Les deux vivent sous le même lien.

```
/        → site de présentation   (Astro, pages statiques, dossier `site/`)
/app/*   → l'instrument           (React + Vite, construit dans `dist/app`)
```

### 7.1 Pourquoi un site devant l'outil

Un prototype qui s'ouvre directement sur son premier écran demande au visiteur de
comprendre seul ce qu'il a sous les yeux. Le site pose d'abord la thèse — ce qu'un contenu
sponsorisé fait au lien entre un créateur et sa communauté —, puis l'instrument, puis
l'accès. Le jury, les rapporteurs et un lecteur de passage n'entrent plus par la même
porte que l'analyste.

### 7.2 Ce que contient la page

**Un seul écran, qui ne défile pas.** Le logo, la devise, et l'œil — rien d'autre. Un clic
n'importe où ouvre l'instrument ; un lien explicite reste présent pour le clavier et les
lecteurs d'écran.

- **L'œil est vivant** : l'animation « Blinking Eye » de Bhargav Savaliya (licence Lottie
  Simple), auto-hébergée et **recolorée aux couleurs de la marque** — trait et pupille à
  l'encre, iris azur, globe blanc. Le cycle ne boucle pas mécaniquement : il se joue, puis
  l'œil reste ouvert un temps variable avant de recommencer. Il dérive en outre vers le
  pointeur, de quelques pour cent de l'écran : il regarde, il ne poursuit pas.
- **Une seule surface de verre**, posée sur un fond profond qu'elle réfracte — jamais de
  verre sur du verre, angles concentriques, et bascule vers un fond opaque dès que le
  système demande moins de transparence ou plus de contraste.
- **La même animation est reprise dans les en-têtes de l'instrument** : le site et l'outil
  partagent un seul œil.

### 7.3 Choix techniques

- **Aucun cadre applicatif sur le site** : HTML, CSS et quelques lignes de JavaScript. L'œil
  et les ondes y sont réécrits en SVG natif, à partir du même dessin que dans l'instrument.
  Une page qui promet la légèreté et l'absence de dépendance distante doit la tenir.
- **L'animation Lottie est auto-hébergée** (`public/lottie/oeil-clignant.json`, 14 ko) et
  jouée par la version allégée de `lottie-web`. Rien n'est appelé chez LottieFiles à
  l'exécution, et le fichier a été recoloré à la palette de l'instrument.
- **Un seul dossier publié.** `astro build` écrit à la racine de `dist` et sert le `public/`
  du dépôt ; `vite build` écrit ensuite dans `dist/app`. **L'ordre n'est pas négociable** :
  `astro build` vide son dossier de sortie, donc construire le site seul effacerait
  l'instrument. C'est pourquoi `npm run build` enchaîne les deux et qu'aucune commande ne
  construit le site séparément.
- **Les actifs partagés** (logo, fontes, rendus 3D) ne sont publiés qu'une fois, à la
  racine : l'instrument les désigne par des chemins absolus et les trouve depuis `/app/`.
- **Le routeur de l'instrument** lit sa base dans `import.meta.env.BASE_URL` : `/app/` à la
  construction, `/` en développement, où seul Vite tourne.
- **Netlify** réécrit `/app/*` vers `/app/index.html` ; les pages du site sont de vrais
  fichiers et n'ont besoin d'aucune règle.

### 7.4 Les en-têtes de l'instrument passent sur le flanc

Empilés en haut, l'œil, le logo, le titre du mode, les vues et le parcours prenaient le
tiers de la hauteur utile et repoussaient le dossier sous la ligne de flottaison. Au-delà
de `lg`, ils occupent désormais un **rail latéral de 30 %** (plafonné à 22 rem), dont
l'arête intérieure est **coupée en biais** : la diagonale dit que le rail n'est pas une
seconde page mais la marge de celle-ci. En deçà de `lg`, la barre compacte reprend son
service en haut, où la colonne n'aurait pas la place de tenir.

Dans les deux cas, **l'œil et le logo se tiennent côte à côte**, jamais l'un sous l'autre,
et l'œil en grand est posé en absolu dans la marge — il occupe le vide au lieu de pousser
le texte vers le bas.

### 7.5 Ce qui a été défait

Le fond crème et les ondes concentriques introduits à la passe précédente ont été retirés
de l'instrument : cartes, bandeau et médaillons reprennent la palette d'origine — blanc
teinté de la couleur de l'espace, bleu azur, encre. Le crème ne subsiste nulle part. Le
curseur dessiné en forme d'œil, essayé sur le seuil, a été rendu au curseur du système.

---

## 8. Troisième passe — 20 novembre 2026 : la cartographie, et le profil sorti du prototype

Cette passe tient à une seule trouvaille, faite en vérifiant dans le navigateur une ligne
d'audit cochée sur la foi d'une recherche dans le code.

### 8.1 L'écran qui annonçait une cartographie et n'en dessinait aucune

`CONFORMITE-MANUSCRIT.md` cochait **☑** la ligne « la restitution dessine une triade,
respect au centre, exploitation vers l'extérieur », en citant la fonction
`rayonDepuisPosition`. La fonction existait — dans `src/legacy/app.js`, le bundle du
prototype du Bureau — et le seul chemin qui y menait était `CartoVignette`, employée par le
`ProfilScreen` legacy dans une vignette large de 160 px.

Mesuré sur `/marque/publie/restitution/…`, session ouverte : **zéro `polygon`, aucun
`role="img"`**. L'écran, intitulé « Cartographie de la cohérence », ne dessinait pas la
figure que son titre annonce et que le manuscrit décrit — à l'adresse imprimée dans la
thèse.

**La leçon de méthode, consignée en §1.11 de la fiche de reprise :** qu'un symbole existe
dans le dépôt ne dit pas qu'un écran l'affiche. Une ligne de conformité se coche sur une
mesure prise dans le navigateur, jamais sur une trouvaille `grep`.

### 8.2 La figure, écrite dans le registre de l'instrument

`src/features/lecture/Cartographie.jsx`, deux formats — grand pour la restitution, réduit
pour les vignettes du profil — et une légende séparée.

La géométrie est celle du manuscrit : **position 0 au centre exact, position 4 au bout de la
branche.** Sur chaque branche, les cinq positions de la grille sont marquées par un cran
discret : l'axe se lit par paliers nommés, jamais en continu.

Ce que la figure s'interdit, et pourquoi cela compte plus que son allure :

- **aucune aire** n'est calculée, affichée ni comparée. Une aire se lirait comme un total,
  et le total est précisément ce que la thèse refuse. Le polygone est un trait qui joint
  trois sommets, rien de plus. La légende le dit à l'écran sans employer le vocabulaire
  proscrit : « elle ne totalise rien et ne hiérarchise rien ».
- **aucun chiffre.** Vérifié sur la page : les seuls nombres relevés sont ceux de la date.
- **un seul bleu**, `#0A6DD6`, du centre au bord. Aucune teinte ne qualifie un pôle.
- **un seuil franchi neutralise la figure**, qui n'est alors pas rendue du tout — vérifié
  sur la lecture irrecevable du jeu d'exemples.
- **« impossible à trancher » n'est pas une position moyenne.** Le sommet est évidé, le
  trait du polygone se brise, et la légende déclare que la distance au centre de ce sommet
  ne veut rien dire. C'est l'issue à part entière que le manuscrit exige, non un
  demi-verdict.

**Deux défauts de géométrie corrigés par la mesure, non par l'œil.** Les libellés de branche
sortaient du cadre : « Jugement », aligné à droite au bout de la branche gauche, commençait
à x = −19,6 dans un cadre carré ; « Publicité » montait à y = −6,8 quand le centre était au
milieu exact. D'où un cadre plus large que haut (320 × 196) et un centre descendu d'une
hauteur de ligne. La boîte d'un texte SVG ne se devine pas depuis la feuille de style :
toute retouche du rayon, de la marge ou du corps redemande la mesure.

Au passage, un défaut hérité : le prototype n'affichait les libellés **que** dans les
vignettes réduites — condition retournée — et sous forme d'abréviations opaques (« Sém. »,
« Soc. », « Psy. »). La grande figure n'en portait aucun. Les libellés sont désormais au
grand format et en clair (« Publicité », « Lien », « Jugement »), et la vignette s'en
remet à sa légende de texte.

### 8.3 Le profil d'un créateur, dernier écran du prototype

`src/features/profil/ProfilPage.jsx` remplace l'adaptateur qui enveloppait le
`ProfilScreen` legacy. `ProfilScreen` n'est plus importé nulle part.

L'écran tient en quatre temps : le choix du créateur quand il y en a plusieurs ; l'en-tête
commun `EnTetePage`, de sorte qu'un seul `h1` nomme la vue ; la **figure de la lecture la
plus récente** en grand, avec sa légende ; les **vignettes** de chaque contenu examiné,
chacune avec sa figure, sa marque et sa date ; l'**éditeur de portrait**.

Ce que l'écran refuse par construction, et qui est écrit en tête du fichier :

- **il ne moyenne rien.** Trois lectures d'un même créateur ne se fondent pas en une
  position d'ensemble. La figure montrée en grand est celle d'**une** lecture, datée, et le
  texte le dit : « une lecture, pas une synthèse ». Le portrait, lui, est une prose que
  l'analyste écrit — l'instrument ne le calcule pas et ne le suggère pas.
- **il ne classe pas**, ni les créateurs entre eux, ni les contenus d'un créateur.
- **il n'affiche aucune métrique d'audience.**

Un défaut introduit puis corrigé en cours de passe : la navigation vers une restitution
avait d'abord été écrite en adresse directe (`window.location.assign`, `<a href>`). Elle
aurait rechargé la page **et** perdu la base `/app/` que le routeur ajoute lui-même. Tout
passe désormais par `useNavigate` et `Link`.

### 8.4 Un chemin mort, encore

`.claude/launch.json` du dépôt désignait toujours `/Users/apple/Downloads/basira`, qui
n'existe plus — le piège même que §1.2 de la fiche de reprise décrit. Corrigé, ainsi que
l'en-tête de ce document, qui nommait l'ancien dossier.

### 8.5 Le seuil prend les ondes de l'autrice

Le seuil portait cinq nappes floues en dégradé radial, animées par `translate` et `scale`.
Elles donnaient de la profondeur, mais elles ne disaient rien et n'étaient de personne.

**Ce qui les remplace.** Les seize contours emboîtés du fichier `page1.ai`, tracés dans
Illustrator par l'autrice. Le fichier est un PDF vectoriel dont les formes sont peintes par
quinze dégradés sous détourage ; les tracés de détourage ont été extraits un à un, leurs
coordonnées rapportées à un centre commun, et le résultat posé en SVG dans la page —
environ 20 ko, aucun actif à télécharger, aucune dépendance.

**Les couleurs d'origine n'ont pas été reprises.** Le fichier est en bleus, verts et
jaune-vert ; ces deux derniers sortent de la palette. Les seize contours sont recolorés sur
une rampe de la charte seule : nuit profonde au bord, azur à la crête, et retour au calme
vers le centre. **Aucune émeraude dans les ondes** — un anneau vert, essayé puis retiré,
passait exactement derrière le logo et le salissait. Le vert de la charte ne paraît donc
plus qu'une fois sur la page, sur le mot « discernement », et il y gagne tout son poids.

**L'animation dit quelque chose.** Les seize tracés partagent un centre unique, qui est
celui de l'œil. La pulsation naît sous l'œil et gagne le bord : le délai d'animation croît
vers l'extérieur, une onde sur deux dérive à contresens, et chacune respire à sa propre
durée (7,5 s au centre, 10,8 s au bord). C'est la propagation d'un visuel dans une
communauté — le propos de la thèse, dit sans un mot.

Le point technique qui décide de tout : `transform-box: view-box` avec
`transform-origin: 50% 50%`, et un viewBox posé de sorte que le centre commun tombe en son
milieu exact. Sans cela, chaque tracé tournerait autour de sa propre boîte et la pile se
disloquerait.

**Un voile radial** est posé par-dessus les ondes, au centre : sans lui, la crête de l'onde
passe derrière le mot « بصيرة » et le blanc du logo n'a plus de quoi se détacher.

**L'entrée devient un bouton.** C'était une ligne en italique à 0,85 rem qui clignotait et
comptait sur le clic attrapé sur le document : une cible maigre au doigt, une promesse
vague au regard. C'est désormais « **Commencer mon expérience** », en azur, 287 × 49 px,
seul élément focusable de la page — une tabulation l'atteint. Le clic n'importe où reste
actif par-dessus pour qui l'avait pris en main.

**Et la page a enfin un titre.** Elle n'avait aucun `h1` : un document sans titre de
niveau 1 est illisible pour qui le parcourt au lecteur d'écran. Le logo est désormais porté
par un `h1` dont le nom accessible est « Baṣīra ». Vérifié après coup : la devise garde son
alignement sur la largeur encrée du logo, mesuré à **0,746** — exactement la valeur voulue.

Mesuré à 1280 × 760 et à 375 × 812 : aucun débordement horizontal, aucun défilement
vertical, bouton entièrement visible. Les seize ondes animent, chacune dans sa phase
propre. Sous `prefers-reduced-motion`, ondes et halo s'immobilisent.

### 8.6 Le seuil repris sur la palette du logo

Trois reproches de l'autrice, tous fondés, et un défaut qu'ils ont mis au jour.

**Le défaut : les ondes n'étaient pas centrées sur l'œil.** Les seize contours partagent un
centre unique, et ce centre tombait au milieu du viewport — donc sur le logo. L'œil, posé
plus haut dans la pile verticale, flottait *par-dessus* un décor dont il n'était pas
l'origine. C'est pour cela qu'il ne paraissait pas intégré : il ne l'était pas.

**Ce qui a été fait.** `--centre-oeil` est mesuré au chargement, au redimensionnement et
une fois les fontes prêtes ; le centre des ondes s'y pose. Vérifié : écart entre le centre
de l'œil et celui des ondes = **0 px sur les deux axes**, en développement comme sur la
version construite. La pulsation naît désormais de l'œil.

La taille n'est plus choisie à vue : à `150vmax`, sur un viewport de 1280 × 760, les rayons
des seize contours valent 941 · 855 · 630 · 495 · 495 · 329 · **219** · 178 · 155 · 97 … px.
Le demi-œil mesure 213 px — **le rang 6 tombe exactement à sa lisière**. C'est là qu'est
posé le vert, qui devient un halo épousant l'œil au lieu d'une tache quelque part dans le
champ. Le rang 0 (941 px) dépasse le coin le plus éloigné (830 px) : la page reste couverte.

**La palette vient du logo, et elle a été mesurée, non devinée.** Relevé pixel par pixel sur
`logo-basira.png` :

| Famille | Plus sombre | Médian | Plus clair |
|---|---|---|---|
| Bleus | `#1243a2` | `#0a6cd5` | `#24b5f0` |
| Verts | `#033d01` | `#518a00` | `#4c9948` |

Fait notable : le bleu médian du logo, `#0a6cd5`, **est** l'azur de la charte `#0A6DD6`. La
marque et le manuscrit disaient déjà la même chose. Le vert, lui, est un olive de clarté
0,27 : illisible sur la nuit. D'où la décision de l'autrice — **fond nuit conservé, palette
relevée** — et un écart de fidélité assumé sur les verts seuls.

**Le logo n'est plus blanchi.** Il l'était par `brightness(0) invert(1)`, ce qui lui ôtait
son dégradé bleu *et* l'œil vert qu'il porte en son milieu — celui-là même que la page
anime plus haut. Un fichier dérivé, `logo-basira-nuit.png`, est produit par mappage mesuré :
bleus L 0,35→0,54 portés à 0,46→0,68 ; verts L 0,12→0,44 portés à 0,34→0,56, **saturation
plafonnée à 0,62**. Ce plafond est la leçon d'un premier essai raté : relever la clarté d'un
olive saturé sans toucher à la saturation le fait virer au néon (`#3cfc2f`). Contrastes
mesurés sur la nuit : **5,67:1** pour le bleu médian, **7,98:1** pour le vert.

**Le relief** est bâti en quatre `drop-shadow` enchaînés, du plus serré au plus large : une
arête supérieure éclairée, une lèvre sombre, son estompe, l'ombre portée. Les filtres
s'enchaînant, l'arête s'épaissit au lieu de se répéter.

**L'œil est accordé au logo.** L'autrice a choisi de garder l'animation existante et de la
perfectionner. Le logo construit son œil en **amande verte autour d'un iris bleu** :
l'animation reprend cette construction. Contour de l'amande `#15284a` → `#6aa424` ; iris
`#0a6dd6` → `#1a7ae8` ; pupille et cerne `#15284a` → `#0a2a6e`, un bleu profond plutôt que
du noir. Le contour ne faisait que 4 unités sur 1000 — un filet, là où le logo dessine une
forme pleine : il est porté à 20 pour lui répondre. Les blancs passent de `#ffffff` à
`#f2f8ff` : le blanc pur était le point le plus brillant de la page et sortait de la
famille. L'état antérieur est conservé dans `sources/`.

**La devise** prend les deux familles du logo (`#66cbf3`, `#8cc93c`) et non plus les teintes
de l'ancienne charte.

**Le voile** ne pouvait plus être radial et centré sur la page : les ondes rayonnant depuis
l'œil, le bloc de marque tombe en travers d'une crête. Il descend donc du centre de l'œil
vers le bas — transparent là où l'œil règne, franc là où le logo, la devise et le bouton ont
besoin de leur fond.

Vérifié à 1280 × 760 et 375 × 812, en développement et sur la version construite : aucun
débordement, aucun défilement, seize ondes animées, un seul `h1`, aucune erreur de console.

### 8.7 Le parcours clavier, écran par écran

Étape 3 de la fiche de reprise, enfin conduite : le panneau de navigateur donne désormais
un viewport réel, ce qui manquait aux sessions précédentes.

**Méthode.** Sur chaque écran, inventaire des éléments focusables — en excluant
`tabindex="-1"` et tout ce qui vit sous un `aria-hidden="true"` —, contrôle du nom
accessible, de la taille de cible, de l'ordre, puis tabulation réelle au clavier.

**Ce qui était déjà juste.** Tableau de bord, contenus, corpus, profil, restitution,
évaluation, accès : nom accessible partout, aucune cible sous 24 px, aucun `tabindex`
positif, `:focus-visible` appliqué avec un anneau azur `2px solid rgb(10,109,214)`, aucun
piège — la tabulation avant et `Maj+Tab` arrière circulent librement.

**Le retour en arrière au milieu d'une évaluation**, que la fiche demandait d'éprouver,
tient : « Continuer » reste désactivé tant que la décision **et** le motif manquent
(exigence 2 du manuscrit, vérifiée à l'écran) ; après « Précédent », le choix est conservé
— `aria-pressed="true"` sur la réponse retenue — et le motif est intact au caractère près.

**Deux défauts trouvés, deux corrigés.**

*L'écran de choix de l'espace n'avait aucun `h1`.* La structure commençait aux `h2` des
deux touches, ce qui laisse un lecteur d'écran sans point d'entrée — le même défaut que sur
le seuil. Le logo porte désormais le `h1`, de nom accessible « Baṣīra ». Tous les écrans ont
maintenant exactement un titre de niveau 1.

*Dix-neuf éléments focusables avant le dossier.* Le rail place marque, vues, parcours et
session avant le premier élément de travail, et il les replace à chaque changement
d'écran : dix-neuf tabulations pour atteindre le travail, mesurées sur le tableau de bord,
à chaque fois. Un **lien d'évitement** « Aller au dossier » est posé en tête : invisible
jusqu'au focus, il est le premier élément focusable du document et donne le dossier en une
tabulation.

**Le piège du lien d'évitement, et ce qu'il a appris.** Posé naïvement, il ne marchait pas :
le focus revenait aussitôt sur le lien. Un clic programmatique ne montrait rien — seule la
touche Entrée révélait le défaut, parce que le navigateur termine sa séquence d'activation
*après* le gestionnaire et repose le focus sur l'élément activé. Le focus est donc posé au
tour suivant (`setTimeout(…, 0)`). Vérifié sur la version construite : le focus arrive sur
`<main id="dossier">` et **y tient** après 500 ms.

> **Règle.** Un lien d'évitement se teste à la touche Entrée, jamais à `element.click()` :
> le clic programmatique n'exerce pas la séquence d'activation qui reprend le focus.

**Deux faux positifs de l'audit, consignés parce qu'ils coûtent du temps.** Les sept
pastilles de progression de l'évaluation ont d'abord été signalées « sans nom accessible » :
elles portent `tabIndex={-1}` et leur conteneur `aria-hidden="true"`, mon sélecteur ne les
excluait pas. Et le lien du logo a été signalé sans nom : il tire le sien de l'`alt` de son
image, que le contrôle ne lisait pas.

> **Règle.** Un audit d'accessibilité se vérifie lui-même avant de se croire : un sélecteur
> qui ignore `tabindex="-1"`, les ancêtres `aria-hidden` ou l'`alt` d'une image interne
> fabrique des défauts qui n'existent pas.

**Vérifier une construction comme Netlify la servira.** Un `python3 -m http.server` sur
`dist/` renvoie 404 sur toute adresse profonde et laisse croire que l'application est
cassée (§7 de la fiche). Le script `sources/servir-comme-netlify.py` applique la réécriture
`/app/*` → `/app/index.html` et sert la construction telle qu'elle sera servie en ligne.

### 8.8 Audit forensique, correctifs de cause racine, et **mise en ligne**

Passe conduite le 28 novembre 2026 sur mesures prises dans le navigateur, jamais de mémoire.

**Le défaut majeur : la fusion de classes mangeait les couleurs.** Les boutons primaires
rendaient de l'encre sur azur — **2,92:1**, sous le seuil AA de 4,5:1 — alors que la source
écrivait bien `text-primary-foreground`. Zéro élément du document ne portait cette classe.
Cause : la charte nomme ses tailles de police `text-caption`, `text-callout`, `text-body`,
`text-headline`, `text-title` ; `tailwind-merge`, qui ne lit pas la configuration, range
tout `text-<mot>` inconnu parmi les **couleurs** et les tient pour conflictuelles. La taille
arrivant après la variante dans la fusion `cva`, elle évinçait la couleur. **Les cinq
variantes perdaient la leur** ; seule `primary` le montrait, ayant seule un fond soutenu.
Corrigé par `src/lib/cn.js` (`extendTailwindMerge`), branché sur le `cn` du bundle hérité.
Mesuré après : **5,03:1** sur 13 boutons, dont le « Continuer » de l'évaluation.

**Le rail écrasait ses contrôles et rognait son contenu.** À 1440 × 900 : 898 px de contenu
dans 876 px, en `overflow-hidden` — bas coupé sans échappatoire. Tous les enfants en
`flex-shrink: 1` : le chip « Retour » tombait de 36 à **20 px**, le lien du logo de 48 à
**32 px**. Corrigé par `shrink-0` sur les trois contrôles à hauteur fixe et
`overflow-y-auto` sur le rail.

**`prefers-reduced-motion` ne couvrait que deux sélecteurs CSS.** Toutes les entrées
animées passent par `motion` et n'étaient gouvernées par rien. `src/lib/mouvement.js` pose
les jetons (`DUREE`, `COURBE`) et le crochet `useMoinsDeMouvement` ; sous préférence
réduite il ne reste qu'un fondu de 160 ms, sans translation ni flou. Les durées d'entrée
passent de **700 à 380 ms** — elles valaient le double du haut de la bande usuelle.

**Deux corrections de moindre portée.** `--muted-foreground` donnait 4,42:1 sur la surface
`#f4f6f9` des cartes : porté de 46 % à 44 % de clarté (5,16 / 4,76:1). Trois boutons
textuels mesuraient 20 px de haut à 12 px d'écart — l'exception d'espacement du SC 2.5.8 ne
les couvrait pas ; `min-h-6` ne suffisait pas (mesuré **23,76 px**, raté de 0,24 px par
arrondi de boîte en ligne), d'où `min-h-7`.

**Ce qui a été mesuré et trouvé sain**, et qu'il ne faut donc pas « corriger » : échelle
typographique à 4 tailles avec interlignes cohérents, grille d'espacement en multiples de 4
(une exception à 2 px), un seul `h1` par page, aucun piège clavier.

**Deux faux positifs de la sonde d'audit**, consignés parce qu'ils coûtent du temps : des
textes blancs donnés pour illisibles alors que leur fond venait d'un `linear-gradient` que
la sonde ne lisait pas ; et une pastille décorative sans texte, comptée comme un contraste
fautif.

> **Règle.** Une sonde de contraste doit lire `background-image` autant que
> `background-color`, et ignorer les éléments sans texte.

**Mise en ligne, enfin.** Le travail des passes 8.1 à 8.8 n'avait jamais été publié :
l'adresse imprimée dans le manuscrit servait **1 160 octets** d'un build antérieur à
l'architecture à deux surfaces — ni seuil, ni instrument sous `/app/`. Déployé le
28 novembre 2026 **sur la même adresse**, identifiant de site vérifié identique avant
publication (`8f8e11be-2193-4d7a-bc0a-35170b0314c6`).

Vérifié en production : seuil à 24 483 octets, 16 contours d'onde, un `h1`, logo nuit
servi, polices et Lottie en 200, adresses profondes de l'instrument en 200 (la réécriture
`/app/*` fonctionne), jetons corrigés présents dans le CSS livré, en-têtes de cache
conformes (page revalidée, actifs empreintés immuables).

### 8.9 Retours de l'autrice : un seul œil, une démonstration en un geste

**Deux yeux par écran.** Le filigrane ajouté en 8.5 doublait celui que le rail portait déjà :
un à gauche (le rail), un à droite (le mien). Sur le choix du mode, le mien recouvrait la
troisième carte et son bouton « Commencer ». Retiré de `WorkspaceLayout` et de
`SplitChoice` ; il ne reste qu'un œil, à gauche, sur chaque écran. (Conséquence assumée :
sous 1024 px le rail disparaît et il n'y a plus de filigrane — l'œil reste porté par la
barre compacte.)

**Un rognage que j'avais introduit.** Pour héberger ce filigrane j'avais posé
`overflow-hidden` sur les `main` du choix d'espace, du choix de mode et de l'accès. Mesuré
à 1280 × 720 : 784 px de contenu dans 720, **coupés sans défilement**. Levé.

**La démonstration demandait trois clics et deux écrans.** « Essayer la démonstration »
n'ouvrait qu'un formulaire de connexion ; le bloc « Accès de démonstration » ne faisait que
pré-remplir les champs ; il fallait encore cliquer « Entrer ». Pour un compte fictif affiché
à découvert, c'était une friction sans contrepartie. Désormais : `?demo` dans l'adresse
ouvre la session et mène au choix du mode, et le bloc d'accès entre directement. **Un clic**,
vérifié en navigateur vierge sur la version construite.

**L'œil du seuil était trop intense, et pour une raison précise.** Il portait son propre
contour vert (épaissi à 20 en 8.6) *en plus* de l'anneau vert de l'onde : deux verts, à deux
échelles, au même endroit — c'est cela qui faisait le désordre. Le vert quitte l'œil et
reste à l'onde, qui devient sa paupière : contour en bleu profond `#0d2b4f`, épaisseur
ramenée à 10, blanc du globe adouci de `#f2f8ff` à `#cfe0f0`, iris d'un ton plus profond.
L'œil est maintenant *dans* les formes au lieu d'être posé dessus.

**Deux fausses alertes de ma part, consignées.** J'ai cru l'écran de choix du mode cassé
sur une capture : les cartes étaient en cours d'animation d'entrée (opacités 0,66 / 0,36 /
0). Et une capture antérieure ne montrait qu'un coin de la page, le viewport émulé étant
plus grand que le panneau.

> **Règle.** Avant de déclarer un écran cassé sur une capture : attendre la fin des
> animations d'entrée, et vérifier que la capture couvre bien tout le viewport.

### 8.10 Le seuil passe au registre d'affiche saturé

L'autrice a fourni quatre références (pop art et peinture : œil réaliste niché dans des
bandes concentriques saturées). Leur structure commune est **exactement** celle de
`page1.ai` : des bandes qui forment elles-mêmes la paupière, l'œil au centre.

**Ce qui a changé.** Les seize contours quittent la rampe bleu nuit pour une palette
d'affiche, bande à bande, chaud contre froid — turquoise `#1F7A8C`, orange `#F08A24`,
vert du logo `#7AB800`, crème `#F7E3C0`, cramoisi `#9E1B32`, rose profond `#C8305A`. Le
cramoisi prend les **deux** rangs les plus proches de l'œil (329 px et 219 px) : sur la
référence 1, c'est lui la grande forme, et les autres couleurs sont des rubans. Les rangs
3 et 4 partagent le même rayon (495 px) et donc la même couleur, sans quoi l'un ne
paraîtrait que par un liseré. Opacité portée à 1 : ce n'est plus un décor en retrait.

**Trois tentatives pour poser le texte, consignées parce que les deux premières ont
échoué.** Le voile descendant salissait la moitié basse en brun — les références restent
saturées jusqu'au bord. Une plaque elliptique laissait une tache visible sur la bande
crème. La solution retenue : **plus aucune salissure**, et c'est le texte qui porte son
contraste — halo sombre serré autour du logo (trois `drop-shadow` rapprochées qui cernent
la lettre sans poser de rectangle), et la devise sur une **étiquette pleine** dans le
cramoisi de la paupière, parce que blanche elle disparaissait sur le crème et sombre elle
se serait perdue sur le cramoisi d'à côté.

Les deux mots colorés de la devise passaient déjà le seuil AA sur l'étiquette (5,81 et
5,36:1) mais restaient faibles à 12 px : éclaircis à `#a8e6f7` et `#c3e88d` (7,80 et
7,76:1), et le corps porté de 0,78 à 0,84 rem.

**L'écart de charte, et la phrase pour le jury.** Le manuscrit réserve l'ambre à
l'irrecevabilité et tient le bleu pour la couleur d'identité. Le seuil porte désormais de
l'orange, du cramoisi et du rose.

> « Le seuil est la seule page de l'instrument qui n'analyse rien : aucune couleur n'y
> code quoi que ce soit, et c'est pourquoi elle seule s'autorise le registre d'affiche.
> Dès le premier écran de travail, la palette redevient celle du manuscrit — l'ambre ne
> paraît plus que sur un seuil franchi, et les cinq positions de chaque axe partagent le
> même bleu. L'affiche annonce l'instrument ; elle ne le juge pas à sa place. »

Vérifié en production : les six teintes présentes dans le HTML livré, étiquette et règle
de mouvement réduit dans la feuille Astro, aucun débordement, bouton entier à 375 × 812,
seize ondes animées, un seul `h1`.

### 8.11 L'affiche portée au fini Apple : les cils, et les matériaux

Direction confirmée par l'autrice : on garde l'affiche saturée de §8.10, on y met la
précision d'Apple. Le brief « épure éditoriale type Linear » reçu entre-temps est écarté —
il demandait des scores, une couleur par axe, des jauges et une lecture automatique, toutes
choses que le manuscrit interdit (voir la réponse du 4 décembre).

**Les cils.** C'était l'écart le plus net avec les quatre références : toutes en portent,
et c'est ce qui fait lire la forme comme un œil plutôt que comme un pictogramme. Vingt-quatre
cils posés sur une Bézier quadratique de paupière, plus longs vers les coins et plus courts
au-dessus de l'iris — l'éventail des références, non un peigne régulier.

**Trois tentatives pour les ancrer, consignées parce que les deux premières étaient
fausses.** La courbe a d'abord été approchée à vue : les cils flottaient 30 px au-dessus de
la paupière. Elle a ensuite été calée sur la boîte englobante des chemins du Lottie — qui
**ment**, les calques portant des transformations internes : les cils sont tombés *dans* le
blanc. La troisième a été la bonne : **sondage de pixels** par `elementFromPoint` le long de
l'axe vertical de l'œil, qui donne le sommet réel de la sclère à y = 90 dans le viewBox des
cils, contre 193 annoncés par la boîte englobante.

> **Règle.** La boîte englobante d'un chemin SVG sous transformations ne dit pas où il se
> peint. Pour ancrer un élément sur une forme animée : sonder les pixels rendus.

L'œil est aussi agrandi (56 → 64 vmin) : il flottait dans sa paupière cramoisie au lieu de
la remplir, alors que sur la référence 1 il l'occupe entièrement.

**Les matériaux, à la façon d'Apple.** La devise était une pastille cramoisie opaque : elle
bouchait l'affiche. C'est désormais un matériau translucide — `backdrop-filter: blur(24px)`
avec une **désaturation** à 55 % (un `saturate(140%)` tirait le chaud de la bande crème à
travers et le matériau virait au brun), un fond à 76 % d'opacité et une *hairline* claire
sur l'arête haute. L'affiche continue de vivre sous le texte au lieu d'être masquée.

**Le halo vert pulsant du bouton est retiré.** Une couleur qui respire sous un contrôle est
un gadget : elle attire l'œil en continu sans rien dire de plus. Le bouton passe à l'azur
plein, avec la grammaire d'ombres d'Apple — une *hairline* intérieure, une ombre serrée de
contact, une ombre portée longue. Le rythme vertical de la scène s'élargit de 2,5 à 3,2 vh.

Vérifié en production : 26 824 octets, cils et matériau présents dans la feuille livrée,
`halo-respire` disparu, aucun débordement, bouton entier à 375 × 812, un seul `h1`, les
cils `aria-hidden`, et la règle de mouvement réduit toujours en place.

### 8.12 Le seuil refait au registre « ciel », et un seul œil par page

Références fournies par l'autrice : pages d'accueil en ciel bleu nuageux, objets 3D posés
sur des aplats colorés, cartes franches, gros titre, animations d'entrée.

**Un seul œil par page, celui du logo.** C'était la demande, et elle est tenue partout :

| Où | Avant | Après |
|---|---|---|
| Seuil | œil Lottie géant + cils | **aucun** — le logo seul |
| `TopBar` | logo **+** œil autonome (×2 variantes) | logo seul |
| `RailLateral` | logo + œil à côté + filigrane | logo seul |
| Accès, choix d'espace | filigrane d'œil | aucun |

Le logo porte un œil en son milieu — l'amande verte du mot. C'est lui, l'œil de chaque
page. Vérifié en production : `oeil__cadre`, `data-lottie` et `oeil__cils` ont disparu du
HTML livré, et l'instrument ne sert plus qu'une image de logo par écran.

**La page, en cinq temps**, repris de la stratégie des références : barre (logo + entrée) ;
ciel avec nuages, gros titre et appel à l'action ; trois cartes colorées pour les trois
modes ; trois rangs pour la méthode ; clôture sur l'adepte, puis pied.

**Les visuels viennent du dépôt.** Les 31 rendus 3D sont en **argile blanche** : aucun
filtre ne leur rendrait une couleur qu'ils n'ont jamais eue. On pose donc un disque teinté
derrière et l'image se fond en luminosité — la technique déjà employée pour les médaillons.
Rien n'a été téléchargé.

**Les illustrations ont été choisies contre le palmarès.** Ni trophée, ni étoile — le dépôt
en contient pourtant (`trophy.webp`, `star.webp`) : sur une page qui annonce un instrument
refusant la note, une coupe ou une étoile dirait exactement le contraire. Les retenues
disent le travail : carnet, loupe, casse-tête, fusée, repère, clé, drapeau.

**`animate.css` est installé en dépendance** et empaqueté par Astro — aucun appel CDN,
vérifié en production. Les entrées ne se jouent qu'au moment où l'élément paraît
(`IntersectionObserver`, seuil 18 %), une seule fois, avec un décalage de 110 ms d'une
carte à la suivante. Sous `prefers-reduced-motion`, la classe d'animation n'est **jamais**
posée : le contenu est simplement rendu opaque, et les nuages comme les pièces flottantes
s'immobilisent.

**Ce que la page s'est interdit**, et qui est écrit en tête du fichier : aucun chiffre
inventé, aucun témoignage fabriqué, aucun vocabulaire de score. Les références en portent
(photos de clients, cartes de résultats) ; on n'en a pas, et on n'en invente pas.

L'état antérieur est conservé : `sources/index-affiche-ondes.astro.bak` et
`sources/site-affiche-ondes.css.bak`.

Vérifié en production : seuil à 7 816 octets, un seul `h1`, aucun débordement horizontal,
boutons à 46 et 54 px de haut sur 375 px de large, les cinq pièces 3D présentes.
