# Baṣīra — fiche de reprise

*Établie le 20 novembre 2026, au terme de la campagne de perfectionnement du prototype.
À lire avant toute nouvelle intervention, humaine ou assistée.*

---

## 0. Où est quoi — le fait à vérifier en premier

| | Chemin | Ce que c'est |
|---|---|---|
| **Le site en ligne** | `/Users/apple/Downloads/basiraf` | **C'est lui qu'on modifie.** Déployé sur `https://incomparable-lily-c67edf.netlify.app`, l'adresse imprimée dans le manuscrit |
| Le prototype du Bureau | `/Users/apple/Desktop/basira` | Artefact austère, strictement conforme au manuscrit, publié comme artefact Claude pour les rapporteurs. **Ne pas le confondre avec le site.** |

Le dossier de Downloads **a été renommé** : `basira` → `basiraf`. L'ancien chemin n'existe
plus, et plusieurs fichiers de configuration le désignaient encore.

**Structure du site en ligne — deux surfaces, une adresse :**

```
/          le seuil         (Astro, dossier site/, une page qui ne défile pas)
/app/*     l'instrument     (React + Vite, dossier src/, construit dans dist/app)
```

**Commandes :**

```bash
cd /Users/apple/Downloads/basiraf
export PATH="/Users/apple/Desktop/basira/.node-runtime/node/bin:$PATH"
npm run build       # seuil PUIS instrument — l'ordre n'est pas négociable (§1.5)
npm run dev         # l'instrument seul, à la racine du serveur de Vite
npm run dev:site    # le seuil seul
```

---

## 1. Les erreurs commises pendant cette campagne

Elles sont listées parce qu'elles se reproduiront si elles ne sont pas nommées.

### 1.1 Avoir travaillé sur le mauvais dépôt

Sur la foi d'une note de mémoire périmée, une première passe entière — accès, tableau de
bord, bandeau, animations — a été écrite dans le prototype du **Bureau**, qui n'est pas le
site en ligne. Onze fichiers créés ou modifiés hors sujet.

> **Règle.** Avant d'écrire une ligne : vérifier quel dossier sert réellement l'adresse.
> La preuve est matérielle — comparer les empreintes des actifs servis par le site en ligne
> avec celles du `dist/` local. Ne jamais s'en remettre à une note.

### 1.2 Avoir cru une mémoire plutôt qu'un chemin

Le chemin `/Users/apple/Downloads/basira` figurait dans la mémoire, dans `launch.json`, et
dans trois documents du dépôt. Il n'existait plus.

> **Règle.** Une fiche de mémoire dit ce qui était vrai quand elle a été écrite. Si elle
> nomme un fichier, un chemin ou une option : vérifier qu'il existe encore avant de s'en
> servir.

### 1.3 Avoir importé le registre d'affiche dans l'instrument

Un fond crème, des ondes concentriques et des médaillons colorés ont été portés dans les
écrans de travail. Refusé, et à juste titre : **le registre d'affiche appartient au seuil.**
Il a fallu tout défaire.

> **Règle.** Une seule page s'autorise l'affiche : le seuil, parce qu'elle n'analyse rien.
> Dès le premier écran de travail, l'interface redevient sobre et rend l'écran au dossier.

### 1.4 Avoir corrigé un symptôme sans ouvrir l'actif

Les illustrations paraissaient délavées. Un filtre monochrome a été renforcé **deux fois**
avant qu'on ouvre enfin un fichier source : les 31 rendus 3D sont en **argile blanche**.
Aucun réglage de filtre ne pouvait leur rendre une couleur qu'ils n'ont jamais eue. La
solution était ailleurs — un disque coloré, et l'image fondue en luminosité par-dessus.

> **Règle.** Avant de régler un filtre, ouvrir l'image. Avant de régler une mise en page,
> mesurer dans le navigateur.

### 1.5 `astro build` vide son dossier de sortie

Astro écrit à la racine de `dist`, qui contient `app/`. Construire le seuil seul **efface
l'instrument**. C'est arrivé : l'application a disparu du site en cours de travail.

> **Règle.** Une seule commande construit le tout, dans l'ordre. Ne jamais rétablir une
> commande qui construirait le seuil séparément.

### 1.6 Avoir réécrit un fichier sans ses imports

En réécrivant la page du seuil de fond en comble, la ligne `import '../styles/site.css'` a
disparu : page blanche, œil géant, tout cassé. Dix minutes perdues à chercher ailleurs.

> **Règle.** Après réécriture complète d'un fichier, relire ses premières lignes.

### 1.7 Avoir confondu deux notions dans les données

`accueil` désignait à la fois « la page d'arrivée du mode » et « la page où les contenus se
déposent ». Déplacer l'une a cassé **silencieusement** trois liens de la restitution :
« Contenu suivant » et « Terminer » pointaient au mauvais endroit, sans la moindre erreur à
l'écran.

> **Règle.** Deux notions, deux champs. `accueil` (page d'arrivée) et `contenus` (page de
> dépôt) sont désormais distincts dans `choices.js`.

### 1.8 Avoir laissé deux titres de niveau 1 par page

La barre haute portait un `h1` (le mode) et certaines vues un second. D'autres vues n'en
avaient aucun. Structure illisible pour un lecteur d'écran.

> **Règle.** La barre situe, chaque vue se nomme. Un seul `h1` par page, porté par la vue.

### 1.9 S'être fié à des captures trompeuses

Les captures en navigateur sans interface, sur fenêtre étroite, montraient un débordement
horizontal qui **n'existait pas** : mesure faite dans le navigateur,
`scrollWidth === clientWidth`. Du temps a été passé à chercher un défaut imaginaire.

> **Règle.** Une capture juge une composition, pas une géométrie. Pour un débordement, un
> alignement ou une largeur : mesurer dans le navigateur.

### 1.10 Avoir employé l'ambre hors de l'irrecevabilité

Un message d'erreur de formulaire a été écrit en ambre — la couleur que le manuscrit
réserve au seul seuil franchi. L'erreur venait de l'assistance, pas du dépôt d'origine.

> **Règle.** Avant d'employer une couleur, vérifier ce qu'elle a le droit de dire (§3).

### 1.11 Avoir coché une ligne de conformité sans vérifier quel écran l'atteignait

La ligne « la restitution dessine une triade » était cochée **☑** sur la foi d'une fonction
trouvée par recherche dans le code — `rayonDepuisPosition`. Elle existait bel et bien, mais
dans `src/legacy/app.js`, et le seul chemin qui y menait était une vignette de 160 px sur
l'écran profil. **L'écran de restitution, intitulé « Cartographie de la cohérence », ne
dessinait aucune figure** — exigence §3.5, sur la page que le manuscrit décrit, à l'adresse
imprimée dans la thèse.

> **Règle.** Qu'un symbole existe dans le dépôt ne dit pas qu'un écran l'affiche. Pour
> cocher une ligne de conformité : ouvrir l'écran, session ouverte, et compter l'élément
> dans le navigateur. Le relevé d'audit porte la mesure, jamais la trouvaille `grep`.

### 1.12 Avoir cru un audit d'accessibilité sans l'auditer

Deux défauts signalés qui n'existaient pas : les sept pastilles de progression de
l'évaluation, dites « sans nom accessible » alors qu'elles portent `tabIndex={-1}` sous un
conteneur `aria-hidden="true"` ; et le lien du logo, dit sans nom alors qu'il tire le sien
de l'`alt` de son image. Dans les deux cas, c'est le sélecteur de contrôle qui était faux.

> **Règle.** Un audit se vérifie lui-même avant de se croire. Un sélecteur d'éléments
> focusables doit exclure `tabindex="-1"` **et** les descendants d'`aria-hidden` ; un
> contrôle de nom accessible doit lire `aria-label`, `title` **et** l'`alt` d'une image
> interne.

### 1.13 Avoir testé un lien d'évitement au clic programmatique

Le lien « Aller au dossier » paraissait fonctionner : `element.click()` déplaçait bien le
focus. À la touche Entrée, il ne le déplaçait pas — le navigateur termine sa séquence
d'activation **après** le gestionnaire et repose le focus sur le lien activé.

> **Règle.** Ce qui s'actionne au clavier se teste au clavier. Pour poser un focus depuis
> un gestionnaire de clic, le différer d'un tour (`setTimeout(…, 0)`).

### 1.14 Avoir construit sans jamais publier

Huit passes de travail — cartographie, profil, parcours clavier, seuil aux ondes, audit —
sont restées dans `dist/` sans être déployées, parce que je redemandais un feu vert au
lieu de dire clairement que **rien n'était visible à l'adresse du manuscrit**. L'autrice a
cherché la page artistique en ligne et ne l'a pas trouvée : elle a cru que je l'avais
supprimée.

> **Règle.** Tant que ce n'est pas déployé, ce n'est pas fait. Le dire ainsi, à chaque fin
> de passe, plutôt que de proposer un déploiement en note de bas de page.

### 1.15 S'être fié à une sonde d'audit non éprouvée

Une sonde de contraste qui ne lit que `background-color` donne des textes blancs sur
dégradé pour illisibles ; une sonde qui ne vérifie pas la présence de texte compte une
pastille décorative comme un contraste fautif.

> **Règle.** La sonde se vérifie avant ses résultats : lire `background-image` autant que
> `background-color`, exclure `tabindex="-1"`, les descendants d'`aria-hidden`, et les
> éléments sans texte.

### 1.16 Autres pièges rencontrés

- Une transition de vue demandée sur un onglet masqué **rejette sa promesse** : la console
  se remplissait de « Transition was aborted ». On ne la demande que si le document est
  visible.
- Un contenu replié qui ne se déplie **qu'au survol** est inatteignable au doigt et au
  clavier : les trois bénéfices des cartes sont désormais écrits en clair.
- Une hauteur verrouillée sur le viewport **tronquait** le bas des cartes dès qu'il
  manquait un centimètre. La page coule.

---

## 2. Ce qu'il ne faut pas faire

| Interdit | Pourquoi |
|---|---|
| Changer l'adresse du site | Elle est imprimée dans le manuscrit |
| Recréer l'artefact Claude des rapporteurs | Ils ont le lien ; un nouvel artefact les laisse sur une version morte. On republie **en place** |
| Construire le seuil séparément | Cela efface l'instrument (§1.5) |
| Porter le crème, les ondes ou l'affiche dans l'instrument | Le registre d'affiche appartient au seuil |
| Coder une position d'axe par une couleur | Le manuscrit l'interdit : les cinq positions partagent le même bleu |
| Employer l'ambre ailleurs qu'au seuil franchi | C'est la seule couleur d'accent, et elle ne dit qu'une chose |
| Écrire « score », « note », « résultat », « classement » | Vocabulaire proscrit, sans exception |
| Afficher une métrique d'audience | Ni vues, ni abonnés, ni engagement — c'est le propos de la thèse |
| Brancher une lecture automatique | Le module existe dans le dépôt du Bureau, **aucun écran ne l'appelle**, et cela doit le rester |
| Ouvrir une fenêtre surgissante ou un panneau recouvrant | Trois moments, chacun sur un seul plan de travail |
| Proposer quoi que ce soit sur l'écran de clôture | Le parcours s'arrête : aucune relance, aucun contenu suggéré |
| Inventer un chiffre sur le site | Un instrument qui refuse la mesure ne s'annonce pas par une statistique fabriquée |
| Cacher une information derrière un survol | Inatteignable au doigt et au clavier |

---

## 3. Les exigences du manuscrit — la substance, à ne pas toucher

Ce qui suit n'est pas du design : c'est la thèse. Aucune refonte ne peut y toucher sans
rendre le prototype incompatible avec le texte imprimé.

1. **Deux seuils avant trois axes.** Les seuils sont binaires et s'examinent en premier. Un
   seuil franchi arrête la lecture : les axes ne sont pas posés, la cartographie est
   neutralisée, aucune moyenne ne rachète un pacte rompu.
2. **Chaque décision est motivée par écrit.** Seuils comme axes : pas de progression sans
   décision **et** justification. Aucune position n'est pré-remplie ni suggérée.
3. **Cinq positions nommées par axe**, chacune avec sa définition et les indices qui
   l'autorisent. Jamais un curseur continu, jamais un chiffre.
4. **L'axe psychologique garde l'issue « impossible à trancher »**, qui est une issue à part
   entière et non un défaut de saisie.
5. **La cartographie triadique** : respect au centre, exploitation vers l'extérieur. Jamais
   un total, jamais une aire interprétée comme une note.
6. **La place de l'adepte est vide et nommée.** Il n'ouvre pas l'outil, n'a pas de compte,
   et aucune donnée ne le concerne — c'est pourtant en son nom que l'examen se conduit.
7. **La lecture est signée.** Une évaluation porte un analyste, une date, et la version de
   grille en vigueur au moment du codage.
8. **Le créateur et la marque peuvent contester.** La contestation rouvre la lecture et
   oblige à réécrire les motifs ; elle ne donne pas la grille à l'évalué.
9. **La clôture est franche.** Aucune relance, aucune récompense, aucun contenu suggéré.
10. **Aucune donnée sur un membre du public**, jamais, sous aucune forme.
11. **Le vocabulaire** : seuil, irrecevabilité, pôle de respect, pôle d'exploitation,
    cartographie, motif. Pas de score, pas de note, pas de résultat.
12. **Les polices** : Source Serif 4 pour le texte, Amiri pour l'arabe, auto-hébergées.

Le relevé ligne à ligne de ces exigences, avec l'état vérifié de chacune, est dans
**`CONFORMITE-MANUSCRIT.md`**.

---

## 4. Les écarts assumés par rapport au manuscrit

Quatre, et quatre seulement. Chacun a sa phrase prête, en §3 de `CONFORMITE-MANUSCRIT.md`.

| Écart | Justification tenue |
|---|---|
| **L'entrée compte quatre gestes**, non trois : un écran d'accès s'intercale | La grille exige une lecture signée ; le nom saisi devient la signature. Aucun serveur derrière, et l'écran le dit |
| **Le bleu porte aussi l'identité**, pas seulement les états d'interaction | Ce que le manuscrit interdit vraiment — qu'une couleur qualifie un pôle — est tenu |
| **Plus de cinq motifs animés** | Écart de registre, pas de substance : aucune animation ne met en scène un chargement ni ne relance |
| **La colonne latérale disparaît sous 1024 px** | Sur un téléphone, elle prendrait la moitié de l'écran ; ses repères repassent dans la barre compacte |

Tous les autres écarts du registre graphique (cartes à grands rayons, ombres, palette
bleutée étendue) sont consignés écran par écran dans **`AJUSTEMENTS-REFONTE.md`**.

---

## 5. Ce qui a été perfectionné, dans l'ordre

| Écran | Ce qui a changé |
|---|---|
| **Le seuil** (`/`) | Devenu une page unique qui ne défile pas : l'œil au milieu, vivant, qui cligne à intervalle irrégulier et dérive vers le pointeur ; **seize ondes emboîtées tracées par l'autrice** (`page1.ai`), extraites en SVG, recolorées à **la palette du logo** (mesurée au pixel), **centrées sur l'œil** — écart vérifié à 0 px — et dont le rang 6 forme un halo vert à la lisière exacte de l'œil ; le **logo dans ses propres couleurs, en relief**, et non plus blanchi au filtre ; l'œil accordé au logo (amande verte, iris bleu) ; un **bouton « Commencer mon expérience »** ; le logo en dimension moyenne, porté par un `h1`, et la devise **justifiée à la largeur encrée du logo** (74,6 % du fichier, le reste est marge transparente) ; un clic n'importe où entre dans l'instrument |
| **Le choix de l'espace** (`/app/`) | Logo en relief, deux **touches** (filet clair, ombre profonde, enfoncement au clic), médaillons pleins aux couleurs de l'espace avec l'illustration fondue en luminosité — plus de voile transparent —, paywall, devise en bas |
| **L'accès** | Écran de session local : comptes en `localStorage`, empreinte dérivée PBKDF2-SHA256, compte de démonstration à découvert, mention explicite qu'un code perdu n'est pas récupérable |
| **Le choix du mode** | Dégradé porté à toute la page (il s'arrêtait en travers de l'écran), barre resserrée |
| **Le tableau de bord** | Créé : pastilles cliquables, « À lire » avant l'analytique, répartition par position nommée en bleu uni, seuils dénombrés à part, tableau de toutes les lectures |
| **Les écrans de travail** | Les repères passent sur un **rail latéral** de 30 % à l'arête coupée en biais : marque, contexte, vues, parcours debout, **état du dossier**, **place nommée de l'adepte**, session. Sous 1024 px, barre compacte |
| **La restitution** | « Contenu suivant » retiré, **« Contester »** ajouté, trois liens de pied réparés ; **la cartographie triadique dessinée**, sous le titre « La figure », avec sa légende — l'écran l'annonçait depuis le début sans la montrer (§1.11) |
| **Le profil d'un créateur** | Réécrit hors du prototype : en-tête commun, figure de la lecture la plus récente, vignettes de cartographie datées, éditeur de portrait. Rien n'est moyenné : chaque lecture garde sa figure |
| **Partout** | Retour à gauche, bouton « revenir en haut » au-delà d'un écran de défilement, **lien d'évitement « Aller au dossier »** en tête de chaque écran de travail (19 éléments focusables le précédaient), un seul `h1` par page — y compris sur le choix de l'espace, qui n'en avait aucun —, ambre rendu au seul seuil franchi, Amiri chargée aussi sur le seuil |

**L'œil** est l'animation *Blinking Eye* de Bhargav Savaliya (licence Lottie Simple),
téléchargée, **auto-hébergée** (`public/lottie/oeil-clignant.json`) et **recolorée à la
palette**. Rien n'est appelé chez LottieFiles à l'exécution. C'est le **même** œil sur le
seuil et dans les en-têtes de l'instrument.

---

## 6. Les étapes à suivre

1. ~~Déployer~~ — **fait le 28 novembre 2026**, sur la même adresse.
   L'adresse servait jusque-là un build antérieur à l'architecture à deux surfaces :
   rien des passes 8.1 à 8.8 n'était visible. Vérifier l'identifiant du site **avant**
   de publier — `.netlify/state.json` doit valoir `8f8e11be-2193-4d7a-bc0a-35170b0314c6`,
   celui de `incomparable-lily-c67edf`.
   ```bash
   cd /Users/apple/Downloads/basiraf && npm run build && npx netlify deploy --prod --dir=dist
   ```
2. ~~Reprendre l'écran « profil entier d'un créateur »~~ — **fait** le 20 novembre 2026.
   Écrit dans `src/features/profil/ProfilPage.jsx` : en-tête commun, figure de la lecture
   la plus récente, vignettes de cartographie, éditeur de portrait. `ProfilScreen` du
   prototype n'est plus importé nulle part. La cartographie triadique, qui manquait à la
   restitution (§1.11), est posée aux deux endroits par un composant commun,
   `src/features/lecture/Cartographie.jsx`.
3. ~~Parcourir l'instrument au clavier~~ — **fait** le 21 novembre 2026 (§8.7 du journal).
   Sept écrans parcourus : noms accessibles partout, aucun piège, `:focus-visible` appliqué.
   Le retour en arrière au milieu d'une évaluation conserve le choix et le motif. **Deux
   défauts corrigés** : l'écran de choix de l'espace n'avait aucun `h1` ; et dix-neuf
   éléments focusables se tenaient avant le dossier — un **lien d'évitement** les saute.
4. **Tourner la vidéo** selon `VIDEO-40S.md` — fenêtre large, session déjà ouverte.
5. **Compléter la rubrique 3 de `FICHE-TECHNIQUE.md`** : seule l'autrice peut dire la part
   de code qu'elle a écrite ou relue elle-même.
6. **Republier l'artefact des rapporteurs** si le prototype du Bureau a changé — **en
   place**, sur la même URL, jamais un nouvel artefact.

---

## 7. Les repères techniques

**Les quatre documents du dépôt**

| Fichier | Ce qu'il porte |
|---|---|
| `CONFORMITE-MANUSCRIT.md` | Les 21 lignes du manuscrit relevées une à une, l'état vérifié de chacune, les corrections et les quatre phrases pour le jury |
| `AJUSTEMENTS-REFONTE.md` | Le journal écran par écran de toutes les passes, avec les justifications |
| `FICHE-TECHNIQUE.md` | Ce qui fonctionne / ce qui est simulé / comment c'est fabriqué |
| `VIDEO-40S.md` | Le plan de tournage, seconde par seconde |

**Vérifier une construction comme Netlify la servira**

Un serveur statique qui applique la réécriture `/app/*` suffit ; sans elle, toute adresse
profonde renvoie une 404 et l'on croit à tort que l'application est cassée.

**Capturer les écrans de travail**

Ils exigent une session ouverte. Déposer dans `dist/` une page d'amorce qui écrit
`basira:comptes` et `basira:session` dans le `localStorage`, la visiter une fois avec le
profil de navigateur qui servira aux captures, **puis la supprimer avant de déployer**.

**Mesures de référence** (à refaire si la palette bouge) : bleu d'action **5,04:1** sur
blanc, ambre **5,10:1** sur blanc, texte secondaire **4,79:1**. Le manuscrit annonce 4,98 et
5,07 — l'écart est un arrondi, et les valeurs mesurées sont au-dessus.
