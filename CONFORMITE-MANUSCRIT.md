# Baṣīra — conformité du prototype au manuscrit

**Objet.** L'adresse imprimée dans la thèse — `https://incomparable-lily-c67edf.netlify.app` —
reste inchangée. Tout écart entre ce que le texte affirme et ce que l'écran montre
deviendra une question au jury. Ce document relève chaque ligne, dit si elle est tenue, et
pour celles qui ne le sont pas : soit la correction apportée, soit la phrase qui le
déclare.

Audit conduit le 20 novembre 2026 **dans le code source**, écran par écran, et vérifié par
capture sur la version construite. Aucune ligne n'est cochée de mémoire.

---

## 1. Le relevé

| Ce que le manuscrit affirme | État | Ce qui a été constaté |
|---|---|---|
| L'entrée tient en trois gestes : identité, objet, mode | **☐ non tenu — déclaré** | Un quatrième geste s'intercale : l'accès (§3.1) |
| Trois voies pour l'objet : contenu publié, contenu à naître, ensemble d'un compte | **☑** | `choices.js` : `publie`, `anticipe`, `profil` ; les trois mènent au dossier |
| Trois moments sur un seul plan de travail, aucun panneau recouvrant | **☑** | Aucune boîte de dialogue, aucune fenêtre surgissante dans tout le dépôt ; la confirmation de retrait est posée **dans** la carte (§2.2) |
| Le recueil ne montre aucune métrique d'audience | **☑** | Ni abonnés, ni vues, ni engagement : aucune occurrence dans le code |
| L'adepte y a « une place vide mais nommée » | **☑ corrigé** | Bloc « L'adepte » dans la colonne latérale, sur chaque écran de travail (§2.3) |
| Les deux seuils viennent en tête de l'évaluation | **☑** | `EvaluationWizard` : contenu → seuil 1 → seuil 2 → axes ; les axes ne sont même pas construits tant qu'un seuil est franchi |
| Chaque seuil se tranche avec un raisonnement consigné | **☑** | Le bouton « Continuer » reste désactivé tant que `franchi !== null` **et** motif non vide |
| Un seuil franchi barre l'écran dans l'unique couleur d'accent | **☑** | Bandeau pleine largeur en ambre `28 68% 38%` sur la restitution |
| Le créateur et la marque disposent d'une voie de contestation | **☑ corrigé** | Bouton « Contester » sur la restitution (§2.1) |
| Chaque axe se lit sur un curseur gradué en positions nommées | **☑** | Cinq positions nommées par axe, chacune avec sa définition et ses indices |
| Aucune teinte ne qualifie un pôle | **☑** | `tonPosition()` renvoie le même bleu pour les cinq positions ; le gris est réservé à l'indéterminable |
| Le bleu marque les seuls états d'interaction | **☐ non tenu — déclaré** | Le bleu porte aussi l'identité (§3.2) |
| La restitution dessine une triade, respect au centre, exploitation vers l'extérieur | **☑ corrigé** | La restitution ne dessinait **aucune** figure : la triade n'existait que dans une vignette de l'écran profil, héritée du prototype (§2.6). Elle est désormais sur la restitution — `Cartographie.jsx` : position 0 → rayon 0 (centre), position 4 → rayon maximal |
| Un seuil franchi neutralise la cartographie | **☑** | La section des trois axes n'est pas rendue du tout lorsque la lecture est irrecevable |
| Aucun chiffre ne paraît dans la restitution | **☑** | Seules des dates ; aucun score, pourcentage ni note |
| Les recommandations se donnent en clair, attachées à une dissonance | **☑** | Un champ « À changer » par axe, dans la carte de l'axe concerné |
| Le parcours s'arrête : aucune invitation à recommencer | **☑ corrigé** | Le bouton « Contenu suivant » a été retiré (§2.4) |
| Une colonne latérale tient visible l'état du dossier, sur chaque écran | **☑ corrigé / ☐ sous 1024 px** | Rail latéral avec contenus déposés, lectures conduites, en attente (§2.3) ; sous 1024 px, voir §3.4 |
| Cinq motifs animés, réservés aux états vides et au bandeau | **☐ non tenu — déclaré** | L'interface anime bien davantage (§3.3) |
| Contrastes : bleu à 4,98:1, ambre à 5,07:1 | **☑** | Mesurés : bleu **5,04:1**, ambre **5,10:1** sur blanc — au-dessus des valeurs annoncées |
| Typographie : Source Serif 4 pour le texte, Amiri pour l'arabe | **☑ corrigé** | Les deux polices sont auto-hébergées et chargées, sur l'instrument **et** sur le seuil (§2.5) |

**Vingt et une lignes relevées : dix-sept tenues — douze d'emblée, cinq après correction —
et quatre déclarées.** La ligne de la colonne latérale est comptée parmi les déclarées :
elle est tenue au-delà de 1024 px et déclarée en deçà (§3.4), et c'est le point faible qui
décide.

---

## 2. Les corrections apportées, et pourquoi

### 2.1 La voie de contestation

**Ce qui manquait.** Le manuscrit promet au créateur comme à la marque « une voie de
contestation ». Rien dans le prototype ne la portait : seul « Corriger » existait, et c'est
le geste de l'analyste sur sa propre lecture, pas celui du sujet qui conteste.

**Ce qui a été fait.** Un bouton « Contester » paraît sur la restitution, à côté de
« Corriger ». Il rouvre la même lecture, mais l'écran l'annonce autrement : *« Lecture
rouverte sur contestation — le créateur ou la marque conteste cette lecture. Reprenez
chaque réponse et réécrivez les motifs devant l'objection. »*

**Pourquoi ainsi.** La contestation ne donne pas la main sur la grille à celui qu'elle
juge : ce serait remettre l'évaluation à l'évalué. Elle oblige l'analyste à refaire le
chemin et à réécrire ses motifs en connaissance de l'objection. La trace du désaccord est
donc dans les motifs réécrits, non dans un objet séparé — ce point est déclaré tel quel
dans la fiche technique.

### 2.2 L'ambre rendu au seul seuil franchi

**Ce qui n'allait pas.** La couleur d'accent, que le manuscrit réserve au bandeau
d'irrecevabilité, servait à deux autres choses : la confirmation de retrait d'un
partenariat, et les messages d'erreur de l'écran d'accès. Un visiteur attentif aurait vu
de l'ambre là où aucun seuil n'était franchi.

**Ce qui a été fait.** Les deux emplois sont revenus à l'encre et au gris. L'ambre ne
paraît plus que là où une lecture est déclarée irrecevable. Le bloc de confirmation portait
en outre `role="alertdialog"`, qui annonce une boîte de dialogue à un lecteur d'écran alors
que le bloc est posé dans la page : corrigé en `role="group"`, pour que la promesse
« aucun panneau recouvrant » soit vraie aussi pour qui n'y voit pas.

### 2.3 La place de l'adepte et l'état du dossier

**Ce qui manquait.** L'adepte n'était nommé que par une phrase en bas d'un seul écran. La
colonne latérale, elle, ne disait pas l'état du dossier.

**Ce qui a été fait.** Le rail latéral porte désormais, sur **chaque** écran de travail :

- l'état du dossier — contenus déposés, lectures conduites, contenus en attente ;
- un bloc nommé **« L'adepte »**, tenu et vide : *« Absent de cet écran, présent dans chaque
  question posée. La lecture se conduit en son nom ; aucune donnée ne le concerne. »*

**Pourquoi ainsi.** La place vide mais nommée est un argument du manuscrit, pas une
décoration : elle doit être visible au moment où l'on décide, et non reléguée dans une page
d'explication. Et des gestes dénombrés — déposés, lus, en attente — ne sont pas une
métrique d'audience : ils comptent le travail de l'analyste, jamais le public.

### 2.4 Le parcours s'arrête

**Ce qui n'allait pas.** L'écran de restitution proposait « Contenu suivant », qui
enchaînait sur la lecture d'après. C'est exactement la relance que le manuscrit interdit.

**Ce qui a été fait.** Le bouton est retiré. Restent la navigation (revenir, imprimer,
corriger, contester, voir le corpus) et la clôture. L'instrument se retire ; il ne propose
rien.

### 2.5 L'écart typographique est clos

Source Serif 4 et Amiri sont auto-hébergées (`public/fonts/`, licences OFL jointes) et
chargées par `@font-face` sur l'instrument comme sur le seuil. Amiri est routée par plage
de caractères : elle n'est téléchargée que si de l'arabe paraît. **La solution la meilleure
des trois proposées est donc celle qui est en place** — les polices sont dans l'interface,
pas seulement dans la vidéo. La phrase de repli de la question 6 du fichier 05 n'a plus à
être prononcée.

### 2.6 La cartographie triadique, enfin dessinée là où le manuscrit la situe

**Ce qui n'allait pas, et qui avait échappé au premier audit.** La ligne du relevé
« la restitution dessine une triade » était cochée sur la foi d'une fonction trouvée dans
le code — `rayonDepuisPosition` — sans
vérifier quel écran l'atteignait. Or elle vivait dans `src/legacy/app.js`, et le seul
chemin qui y menait était la vignette de l'écran profil, large de 160 px. **L'écran de
restitution, intitulé « Cartographie de la cohérence », n'en dessinait aucune** : mesuré
dans le navigateur, session ouverte, zéro `polygon` et aucun `role="img"` sur la page.

**Ce qui a été fait.** La figure est écrite dans le registre de l'instrument
(`src/features/lecture/Cartographie.jsx`) et posée sur la restitution, sous le titre
« La figure », avant les trois réponses. La géométrie est celle que le manuscrit impose :
**la position 0 — « construction assumée », « lien honoré », « jugement libre » — tombe sur
le centre exact, la position 4 au bout de la branche.** Une légende dit la règle de
lecture, et refuse explicitement la lecture en aire.

**Ce que la figure s'interdit, et comment.** Aucune aire n'est calculée ni comparée : le
polygone n'est qu'un trait joignant trois sommets. Aucun chiffre ne paraît — la vérification
faite dans le navigateur ne relève sur la page que la date. Les cinq positions partagent le
même bleu `#0A6DD6`, du centre au bord : aucune teinte ne qualifie un pôle. Un seuil
franchi neutralise la figure, qui n'est alors pas rendue du tout — vérifié sur une lecture
irrecevable.

**L'issue « impossible à trancher ».** Elle n'est pas traitée comme une position
intermédiaire : le sommet est évidé et le trait du polygone se brise, et la légende déclare
que la distance au centre de ce sommet ne veut rien dire. C'est une issue à part entière,
non un demi-verdict — exigence 4 du relevé.

**Deux défauts de géométrie corrigés par la mesure, non par l'œil.** Les libellés des trois
branches sortaient du cadre : « Jugement » commençait à x = −19,6 en cadre carré, et
« Publicité » montait à y = −6,8 lorsque le centre était au milieu exact. D'où un cadre plus
large que haut et un centre descendu d'une hauteur de ligne. Au passage, le prototype
n'affichait les libellés **que** dans les vignettes réduites, et sous forme d'abréviations
opaques (« Sém. », « Soc. », « Psy. ») : la grande figure n'en portait aucun.

---

## 3. Les quatre écarts déclarés, et la phrase pour le jury

### 3.1 L'entrée tient en quatre gestes, non en trois

Entre l'identité et le mode s'intercale un écran d'accès : l'analyste se nomme.

> « L'entrée compte un geste de plus que le manuscrit n'en décrit, et je l'assume : la
> grille exige qu'une lecture soit signée. Le nom saisi là devient la signature de chaque
> lecture. Cet écran n'est pas une sécurité — il n'y a aucun serveur derrière, et
> l'interface le dit : un code perdu n'est pas récupérable. C'est l'endroit où
> l'instrument demande qui parle avant de lui prêter sa grille. »

### 3.2 Le bleu ne marque pas que les états d'interaction

Il porte aussi l'identité : le seuil, les titres, les touches de choix.

> « Le manuscrit réserve le bleu aux états d'interaction. La version en ligne l'étend à
> l'identité. Ce que le manuscrit interdit vraiment — qu'une couleur qualifie un pôle —
> est tenu : les cinq positions de chaque axe partagent le même bleu, et l'ambre ne paraît
> que lorsqu'un seuil est franchi. Aucune teinte ne dit si une lecture est bonne. »

### 3.3 Les motifs animés sont plus nombreux que cinq

> « Le manuscrit décrit cinq motifs, réservés aux états vides et au bandeau. La version en
> ligne anime davantage : l'œil du seuil, les entrées de page, la croissance des barres de
> dénombrement. C'est un écart de registre, pas de substance — aucune animation ne met en
> scène un chargement, ne récompense un geste ni ne relance l'utilisateur. Le prototype du
> Bureau, lui, tient la lettre du manuscrit : les deux existent, et le diptyque est
> consigné. »

### 3.4 La colonne latérale disparaît sous 1024 px

> « Au-delà de 1024 px, la colonne latérale tient l'état du dossier, le parcours et la
> place de l'adepte. En dessous, elle n'a pas la largeur pour exister : ses repères
> repassent dans une barre haute compacte, qui garde le parcours et les vues mais pas le
> dénombrement. Sur un téléphone, une colonne latérale de 280 px prend la moitié de
> l'écran : la tenir coûte plus à la lecture qu'elle ne lui rapporte. »

---

## 4. Finitions — ce qui a été éprouvé, ce qui reste

| Point | État |
|---|---|
| **Texte agrandi à 200 %** | **☑ éprouvé.** Rendu à 720 × 450 px, équivalent de mise en page d'un grossissement à 200 % sur un écran de 1440 × 900 : le seuil tient entier, rien n'est rogné, et la devise repasse d'elle-même en centrage sur deux lignes — la justification est conditionnée à une largeur et une hauteur suffisantes |
| **Fenêtre étroite** | **☑ éprouvé** à 760 px : la colonne latérale cède la place à la barre compacte, les pastilles se remettent en 3 + 2, rien ne déborde ni ne se coupe |
| **Focus visible** | **☑** Contour de 2 px à la couleur d'anneau, décalé de 2 px, sur l'instrument comme sur le seuil |
| **Motif non rempli** | **☑** Le bouton « Continuer » reste désactivé et l'étape est marquée « À compléter » dans le fil |
| **Dossier vide** | **☑** État vide nommé sur le tableau de bord, avec une seule action : ouvrir les contenus |
| **Vocabulaire du manuscrit** | **☑** Aucun « score », « résultat », « note » ni « classement » dans l'interface — vérifié par recherche sur tout le code hors bibliothèque héritée |
| Navigation complète au clavier, écran par écran | à parcourir à la main avant la soutenance |
| Segments arabes en droite-à-gauche | sans objet : aucun texte arabe hors le logo, qui est une image |
| Retour en arrière au milieu de l'évaluation | à éprouver à la main |
| Écran « profil entier d'un créateur » | encore hérité du prototype du Bureau, à reprendre à la facture des autres |
