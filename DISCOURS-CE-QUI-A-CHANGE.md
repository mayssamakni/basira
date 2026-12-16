# Ce qui a changé depuis l'état décrit dans la thèse

**À dire au jury, et pourquoi.** Chaque écart est ici nommé, justifié, et assorti de la
phrase à prononcer. Un écart annoncé est une décision ; un écart découvert est une faute.

---

## 1. L'assistance par modèle de langage — **l'écart principal**

### Ce que la thèse écrit

`METHODE.md`, mot pour mot :

> « Il **assiste** le jugement d'un analyste humain ; il ne juge jamais seul. »
>
> « aucune **pré-sélection ni suggestion de position** : l'assistance s'arrête au recueil
> — compter les pièces, trier, repérer des récurrences — et **ne touche jamais à
> l'interprétation**. »

### Ce que le prototype fait

Un modèle de langage, servi par Gemini avec Groq en renfort, **propose une position sur
chaque axe**, avec sa raison. Il décrit aussi la pièce au recueil, à la place de
l'analyste.

**La seconde partie est conforme** — décrire relève du recueil. **La première ne l'est
pas** : proposer une position touche à l'interprétation.

### Ce qui borne l'écart, et qui est vérifiable à l'écran

| | |
|---|---|
| Le modèle pose-t-il la position ? | **Non** — « Retenir » est un clic de l'analyste |
| Pré-remplit-il la justification ? | **Jamais** — le champ reste vide et obligatoire |
| Grise-t-il les positions non proposées ? | **Non** — la proposition se signale, elle ne restreint pas |
| Peut-on passer outre un désaccord ? | **Non** — un écart doit être tranché pour avancer |
| Le refus est-il enregistré ? | **Oui**, au même titre que l'accord |
| Faut-il réécrire sa raison si l'on change d'avis ? | **Oui** — `raisonAReecrire` l'impose |

### La phrase à dire

> « L'algorithme applique la grille et propose la cartographie plus vite qu'un humain ne
> le ferait, **mais il ne décide rien**. Chaque position proposée doit être retenue ou
> refusée par un geste explicite de l'analyste, dont la justification écrite demeure
> exigée dans les deux cas. Le désaccord est enregistré au même titre que l'accord. »

### Si l'on vous objecte : « l'analyste ne fait que valider »

C'est l'objection la plus sérieuse, et vous avez une réponse que peu d'outils peuvent
donner :

> « Le dispositif **enregistre ses propres divergences**. Chaque lecture conserve ce que
> le modèle a proposé et ce que l'analyste en a fait. Le biais d'automatisation n'est pas
> seulement reconnu : il est mesurable dans les données que l'instrument produit. »

Et si l'on insiste sur le fond :

> « Mon travail porte sur quelqu'un qui sait bien, mais quand même. Un analyste qui
> validerait par habitude serait exactement cet adepte. C'est pourquoi la justification
> reste exigée, et pourquoi la divergence est consignée. »

---

## 2. Le tracé de l'IA sur la cartographie

### Ce qui change

Un bouton superpose à la figure de l'analyste le tracé des positions proposées par le
modèle. Analyste en bleu, sommets ronds ; IA en gris, sommets carrés.

### Pourquoi c'est défendable

Ce n'est pas une transgression nouvelle — **c'est la transgression déjà consentie, rendue
visible**. Une suggestion écrite sous une réponse agit sur le lecteur sans se montrer ;
dessinée, elle se montre et devient discutable.

**Six garde-fous, tous vérifiés :** éteint au départ · la figure de l'analyste est
strictement intacte, coordonnées mesurées · aucune aire, aucun chiffre, **aucune mesure
de l'écart** · l'orangé est exclu, le nuancier le réserve au seuil franchi · un axe omis
par le modèle n'a pas de sommet · **absent des vignettes du portrait**.

Ce dernier point est le plus important : une grille de petites figures doublées aurait
invité la comparaison que la thèse refuse.

### La phrase à dire

> « Le tracé ne compare pas deux réponses, il montre deux lectures. L'écart n'est jamais
> mesuré — il est donné à discuter. »

---

## 3. Le vert sur l'espace Créateur

### Ce que la thèse écrit

Le manuscrit réserve le bleu aux états d'interaction, et interdit qu'une couleur qualifie
un pôle.

### Ce que le prototype fait

Le bleu porte aussi l'identité, et **l'espace Créateur porte le vert du logo**.

### Pourquoi c'est tenu

Mesuré à l'écran : **deux textes seulement sont verts**, « Créateur » et « Je crée du
contenu ». **Aucun rouge n'existe dans le dispositif.** Les trois axes se lisent dans un
seul bleu, et l'ambre ne paraît que sur un seuil franchi.

### La phrase à dire

> « Ce que le manuscrit interdit vraiment — qu'une couleur qualifie un pôle — est tenu.
> Là où le vert paraît, il nomme un acteur, jamais un résultat. »

---

## 4. Le vocabulaire : « désaveu », jamais « lucidité »

**À corriger dans le discours si l'habitude revient.** La grille dit :

> « Le **désaveu** que l'adepte consent — *je sais bien, mais quand même* — est-il
> respecté ou exploité ? »

Elle ne dit nulle part « lucidité ». Ce n'est pas la même chose : la lucidité est une
clairvoyance, le désaveu est un savoir tenu à distance. **La thèse repose sur le second** —
c'est tout l'écart avec l'adepte « naïf ».

---

## 5. Ce que le modèle reçoit, et ce qu'il ne voit pas

**Le modèle est textuel.** Gemini lit l'image lorsqu'un visuel est déposé ; Groq, en
renfort, travaille sur le texte seul. **Il ne peut pas ouvrir un lien** — les plateformes
sociales bloquent ce genre de requête.

Ce qu'il reçoit du visuel est donc : l'image déposée, ou **la description qu'en donne
l'analyste**.

### La phrase à dire

> « Le modèle reçoit les pièces d'une publication — la description du visuel, le texte, le
> contexte du partenariat. Quand un visuel est déposé, il le lit ; sinon il travaille sur
> le compte rendu de l'analyste. Ce n'est pas lui qui regarde à sa place. »

---

## 6. Ce qui n'a pas changé, et qu'il faut dire aussi

| | |
|---|---|
| Deux seuils binaires **avant** les trois axes | ✅ |
| Un seuil franchi **retire** les trois axes | ✅ aucune moyenne ne rachète un pacte rompu |
| Justification écrite exigée à chaque décision | ✅ le bouton reste inerte sans elle |
| Aucun score, aucune moyenne, aucun classement | ✅ vérifié sur tout le code |
| Aucune métrique d'audience | ✅ aucune |
| Aucune aire calculée sur la cartographie | ✅ |
| L'adepte, place nommée, aucune donnée | ✅ sur chaque écran de travail |
| Respect au centre, exploitation vers l'extérieur | ✅ |
| Grille version 3.0.0, estampillée sur chaque lecture | ✅ |

---

## 7. La phrase de clôture

> « Baṣīra démontre une **faisabilité conceptuelle**, non encore une validation sur le
> terrain. Elle prouve qu'on peut traduire des catégories théoriques en un outil d'aide à
> la conception qui éclaire les marques et les créateurs tout en respectant pleinement
> l'adepte. »
