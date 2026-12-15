# Diapos 17 · 18 · 19 — textes corrigés

Vos textes, au mot près, sauf aux endroits **surlignés** ci-dessous. Chaque
correction répond à un écart mesuré sur le prototype, et la raison est donnée.

---

## Diapo 17 — Du diagnostic au projet

Ce diagnostic ouvre un problème concret pour le design. Les outils actuels du
marché mesurent la portée d'un contenu — les vues, les clics —, jamais la qualité
de l'expérience vécue par celui qui le reçoit.

Nous avons donc conçu Baṣīra selon la démarche de recherche-projet d'Alain
Findeli, où l'acte de concevoir prolonge l'enquête. Son objectif est d'aider et
d'orienter les marques et les influenceurs **— avant publication pour ce qui
s'écrit encore, après publication pour ce qui circule déjà —**, non pour les
sanctionner, mais pour améliorer l'expérience de l'utilisateur dans une logique
entièrement pensée en faveur de l'adepte : un processus centré sur l'adepte.

> **Pourquoi.** Le prototype propose trois modes, et deux d'entre eux ne sont pas
> de l'anticipation : « Un contenu déjà publié » (diagnostic) et « Le profil
> entier d'un créateur » (portrait). Dire « avant publication » seul sous-vend
> l'outil de deux tiers.

---

## Diapo 18 — Architecture technique et grille scientifique

Son nom vient d'al-Ghazālī : la *baṣīra*, l'œil intérieur qui discerne, distinct
du *baṣar*, l'œil physique qui se contente de voir.

Techniquement, Baṣīra **est conçu pour associer** un modèle de langage — un LLM —
à notre grille scientifique issue du terrain. Le modèle **y reçoit** les pièces
d'une publication — visuel, texte, contexte du partenariat — et **les relève**
uniquement à travers nos critères théoriques, sans jamais produire de note
chiffrée. **Dans le prototype présenté aujourd'hui, cette assistance n'est pas
encore branchée : la lecture y est conduite de bout en bout par l'analyste, à
travers la même grille. C'est un choix autant qu'une étape — l'interprétation des
seuils et des positions revient à l'humain, et le dispositif est bâti pour que le
modèle l'assiste sans jamais s'y substituer.**

D'abord, la grille **impose** nos deux seuils de rupture : l'excès commercial et
la trahison d'un monde reconnaissable. Si un seuil est franchi, **la lecture
s'arrête et le risque de rupture est signalé** avant même de parler d'audience.
Ensuite, elle situe le contenu sur trois axes : l'axe sémiotique — la forme
montre-t-elle sa fabrique ou la cache-t-elle ? —, l'axe sociologique — le monde
partagé est-il honoré ou exploité ? —, et l'axe psychologique — **le désaveu que
l'adepte consent, « je sais bien, mais quand même », est-il respecté ou
exploité ?**

> **Trois raisons.**
>
> **1. Le LLM.** Vérifié dans le code : zéro appel réseau, zéro dépendance d'IA.
> Si un juré ouvre l'outil après vous avoir entendue, l'écart est immédiat. La
> tournure corrigée dit l'architecture visée *et* l'état présent — et elle est
> plus forte ainsi, parce qu'elle fait de la main humaine une position tenue et
> non un manque.
>
> **2. « la grille vérifie » → « la grille impose ».** La grille ne vérifie rien :
> elle impose l'ordre des opérations. C'est l'analyste qui vérifie. La nuance
> compte devant un jury qui vous demandera qui décide.
>
> **3. « la lucidité » → « le désaveu ».** La grille ne dit nulle part
> « lucidité ». Elle dit le désaveu consenti — « je sais bien, mais quand même ».
> Ce n'est pas la même chose : la lucidité est une clairvoyance, le désaveu est un
> savoir qu'on tient à distance. Votre thèse repose sur le second.

---

## Diapo 19 — UX design centré sur l'adepte et démonstration

Sur le plan du UX design, l'interface refuse elle-même les pièges de la captation.
Pas de fil infini, pas de compteur d'abonnés, **aucune couleur qui rétablirait une
note déguisée : les trois axes se lisent dans un seul bleu, et là où le vert
paraît, il nomme un acteur — l'espace Créateur — jamais un résultat.** Le parcours
s'organise comme un dossier éditorial sobre en trois étapes : le recueil des
pièces, l'analyse guidée par seuils et par axes, et la restitution sous forme d'un
triangle de cohérence. L'adepte y garde une place centrale, nommée, sans qu'aucune
donnée ne soit prélevée sur lui.

> **Pourquoi.** Votre phrase d'origine — « pas de vert ni de rouge » — est
> littéralement fausse depuis que l'espace Créateur porte le vert du logo. Mesuré
> à l'écran : deux textes seulement sont verts, « Créateur » et « Je crée du
> contenu ». Aucun rouge nulle part. Plutôt que de nier un vert qu'un juré peut
> voir, la version corrigée énonce la règle réelle — aucune couleur ne qualifie —
> qui est plus exigeante et que le prototype tient.

---

## Ce qui a été vérifié et n'a demandé aucune correction

| Affirmation | État |
|---|---|
| « sans jamais produire de note chiffrée » | ✅ aucun score, moyenne ni classement à l'écran |
| « avant même de parler d'audience » | ✅ aucune métrique d'audience nulle part |
| Axes sémiotique et sociologique | ✅ formulations conformes à la grille |
| « pas de fil infini » | ✅ aucun chargement progressif |
| « pas de compteur d'abonnés » | ✅ aucun compteur |
| « un triangle de cohérence » | ✅ trois sommets à −90°, 30°, 150° |
| « l'adepte, une place nommée, aucune donnée » | ✅ encadré présent sur chaque écran de travail |
| Les deux seuils avant les trois axes | ✅ et un seuil franchi retire réellement les axes |
