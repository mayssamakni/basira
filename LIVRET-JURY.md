# Baṣīra — livret remis au jury

**Prototype de recherche · décembre 2026**
Mayssa Makni — *Publicité et communauté d'« adeptes » sur les réseaux sociaux*

- **À l'essai** : https://incomparable-lily-c67edf.netlify.app
- **Code source** : https://github.com/mayssamakni/basira
- **Accès de démonstration** : `analyste@basira.test` · code `basira`
  *(compte fictif, affiché à l'écran par conception : aucun serveur ne le détient)*

---

## 1. Ce qu'est Baṣīra

*Baṣīra* (بصيرة), d'al-Ghazālī : **l'œil intérieur qui discerne**, distinct du *baṣar*,
l'œil physique qui se contente de voir.

Un **instrument de diagnostic visuel** qui apprécie la justesse d'une médiation
publicitaire d'influence — non sa performance, mais **le respect qu'elle doit à la
communauté qu'elle adresse**.

Les outils du marché mesurent la portée d'un contenu : les vues, les clics. Aucun ne
regarde la qualité de l'expérience vécue par celui qui le reçoit. C'est ce manque que
Baṣīra occupe.

**Trois acteurs** structurent la relation : la marque, le créateur, et l'adepte.
**Les deux premiers utilisent l'instrument. Le troisième n'y entre jamais** — il est
figuré par une place nommée mais vide, présente sur chaque écran de travail, et **aucune
donnée ne le concerne**.

---

## 2. Comment s'en servir — en trois minutes

1. Ouvrir le lien, cliquer **Je représente une marque**
2. Entrer avec le compte de démonstration ci-dessus
3. Choisir **Un contenu déjà publié**
4. **Conduire la prochaine lecture**
5. Répondre aux deux seuils, puis aux trois axes — **une justification écrite est exigée
   à chaque fois**
6. À la septième question, **demander l'avis de l'IA** et comparer
7. Enregistrer, puis **afficher le tracé de l'IA** sur la cartographie

> **Essayez ceci :** à la première question de seuil, choisissez une réponse mais
> **laissez la justification vide**. Le bouton reste inerte. C'est le cœur du dispositif.

---

## 3. La grille

### Deux seuils de rupture — examinés en premier

| | |
|---|---|
| **Excès commercial** | La densité des sollicitations marchandes déborde le régime de crédibilité que l'adepte admet, jusqu'à faire basculer le contenu du côté de l'étal. |
| **Trahison d'un monde reconnaissable** | Le monde convoqué est défiguré au point que l'adepte ne s'y reconnaît plus : un pacte rompu qu'aucun ajustement ne recompose. |

Chacun est **binaire**. **Un seuil franchi arrête la lecture** : les trois axes ne
s'examinent pas, et la cartographie n'est pas dessinée. Aucune moyenne ne rachète un
pacte rompu.

### Trois axes, cinq positions chacun

| Axe | La question | Respect ↔ Exploitation |
|---|---|---|
| **Sémiotique** | La forme rend-elle lisible sa propre construction, ou la naturalise-t-elle au point que l'adepte reçoive comme donné ce qui fut monté ? | Construction assumée ↔ Naturalisation |
| **Sociologique** | Le contenu honore-t-il le lien communautaire comme un monde partagé, ou le convertit-il en ressource de capture ? | Monde reconnu ↔ Ressource de capture |
| **Psychologique** | Le **désaveu** que l'adepte consent — « je sais bien, mais quand même » — est-il respecté ou exploité ? | Laissé à sa maîtrise ↔ Retourné en dépendance |

Chaque position est **nommée**, définie, et accompagnée de ses indices. Elles ne sont
jamais chiffrées à l'écran.

**L'indéterminable** n'existe que sur l'axe psychologique, et ce n'est pas une position
du milieu : c'est une **issue à part entière**. Son sommet est évidé et le trait se brise.

### La version de grille

`3.0.0`, estampillée sur chaque lecture enregistrée. Une lecture faite sous 3.0.0 reste
lisible comme telle si la grille évolue.

---

## 4. La restitution

La **cartographie triadique** : trois sommets, **le respect au centre, l'exploitation vers
l'extérieur**. Une figure ramassée dit un rapport tenu, une figure étalée un rapport
exploité.

**La distance au centre est la seule grandeur que cet écran laisse lire.**

Ce que la figure s'interdit, et que le code tient :

- **aucune aire n'est calculée, affichée ni comparée** — une aire se lirait comme une note ;
- **aucun chiffre ne paraît** — les positions se nomment, elles ne se comptent pas ;
- **aucune couleur ne qualifie un pôle** — les cinq positions partagent le même bleu.

---

## 5. L'assistance par modèle de langage

### Le partage du travail

**La machine fait le travail long** : regarder la pièce, la décrire, relever les indices
de la grille présents et absents, proposer une position avec sa raison.

**L'analyste fait le travail qui engage** : il tranche, et il motive par écrit.

### Ce que le modèle ne peut pas faire

| | |
|---|---|
| Poser une position | ❌ « Retenir » est un clic de l'analyste |
| Écrire la justification | ❌ **jamais** — le champ reste vide et obligatoire |
| Restreindre le choix | ❌ aucune position n'est grisée |
| Laisser passer un désaccord | ❌ un écart doit être tranché pour avancer |
| Produire une note | ❌ un garde-fou retire de sa réponse tout champ nommé *score, note, moyenne, rang, classement, pourcentage* |

### L'ordre compte

**L'analyste répond d'abord, seul.** Le modèle lit ensuite le même contenu **sans recevoir
ses réponses**. Les deux lectures sont alors posées côte à côte, et les désaccords nommés
« Écart ».

Ce n'est pas un détail d'ergonomie : c'est ce qui empêche l'analyste d'être ancré par la
machine.

### Le dispositif mesure son propre biais

Chaque lecture conserve **ce que le modèle a proposé ET ce que l'analyste en a fait**. Un
désaccord est une donnée de recherche, pas un incident.

### Sans le service, l'instrument fonctionne

Vérifié service coupé : message explicite, justification intacte, positions cliquables,
bouton toujours bloqué faute de motivation. **Rien de ce que l'analyste peut faire ne
dépend du modèle.**

---

## 6. Ce que l'interface refuse

L'instrument refuse en lui-même les pièges de la captation :

- **pas de fil infini**
- **pas de compteur d'abonnés**, aucune métrique d'audience
- **aucune couleur qui rétablirait une note déguisée** — les trois axes se lisent dans un
  seul bleu, et là où le vert paraît, il nomme un acteur, jamais un résultat
- **aucune animation de récompense**, aucune relance, aucun contenu suggéré
- **aucun serveur, aucun compte distant** — le dossier de travail reste dans le navigateur

**Accessibilité**, mesurée : zéro contraste sous le seuil WCAG AA, zéro débordement
horizontal, aucune zone tactile sous 44 px, `prefers-reduced-motion` respecté partout.

---

## 7. Les écarts assumés par rapport au manuscrit

**Trois, et ils sont déclarés.**

**1. L'assistance propose une position.** Le manuscrit limitait l'assistance au relevé
descriptif. Le modèle propose désormais, et l'analyste dispose. C'est une décision, prise
pour réduire le temps et le coût d'une lecture, et bornée par les garde-fous décrits
ci-dessus.

**2. Le tracé de l'IA peut se superposer à la cartographie.** Éteint par défaut, sans
mesure d'écart, et absent des vignettes du portrait.

**3. Le bleu porte aussi l'identité**, là où le manuscrit le réservait aux états
d'interaction. Ce que le manuscrit interdit vraiment — qu'une couleur qualifie un pôle —
est tenu.

---

## 8. Ce que ce prototype ne prouve pas

**Baṣīra démontre une faisabilité conceptuelle, non une validation empirique.**

Il établit qu'on peut traduire des catégories théoriques en un dispositif fonctionnel qui
éclaire les marques et les créateurs sans jamais prélever quoi que ce soit sur l'adepte.

Il n'établit pas que son usage améliore le discernement de qui que ce soit. **Cela
demande une évaluation ultérieure, auprès de praticiens, sur un corpus réel.**

Les deux cas présentés dans l'instrument sont **fictifs** et signalés comme tels.

---

## 9. Perspectives

| | |
|---|---|
| **Validation sur le terrain** | protocole auprès de marques et de créateurs, sur corpus réel |
| **Mesure des divergences** | les données sont déjà produites ; reste à les exploiter comme résultat de recherche |
| **Lecture directe d'un lien** | le modèle ne peut pas ouvrir une page ; les plateformes bloquent la requête |
| **Le corpus d'exemples commentés** | s'il grandit, une recherche sémantique deviendrait pertinente — elle ne l'est pas pour dix-sept critères |
| **Hébergement** | le site n'est pas relié au dépôt ; chaque publication est manuelle |

---

## 10. Technique, en bref

| | |
|---|---|
| **Seuil** | Astro, statique |
| **Instrument** | React + Vite, routage par chemin |
| **Assistance** | fonction serverless, Gemini avec Groq en renfort |
| **Données** | `localStorage` — aucun serveur, aucun compte distant |
| **Polices** | Source Serif 4, Amiri, Nunito — toutes OFL, auto-hébergées |
| **Visuels** | l'œil est tracé en SVG pour ce dispositif ; aucun visuel emprunté |
| **Poids** | 2,6 Mo au total |

**La grille est lisible** dans `src/domaine/grille.js` — un seul fichier, de bout en bout.
Elle a été extraite d'un artefact de 6 664 lignes sans qu'une valeur ne bouge : empreinte
SHA-256 identique avant et après.
