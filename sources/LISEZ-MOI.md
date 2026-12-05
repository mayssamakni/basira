# Sources graphiques

**`ondes-seuil.ai`** — les seize contours emboîtés du seuil, tracés dans Illustrator par
l'autrice (copie de `page1.ai`). C'est la source ; elle n'entre pas dans la construction.

Le fichier est un PDF vectoriel dont les formes sont peintes par quinze dégradés sous
détourage. Ce sont les **tracés de détourage** qui ont été repris, un à un, recentrés sur
leur centre commun, puis posés en SVG directement dans `site/src/pages/index.astro`.

**Les contours sont recolorés à la palette du logo**, relevée au pixel sur
`public/logo-basira.png` : bleus `#1243a2` → `#0a6cd5` → `#24b5f0`, verts `#033d01` →
`#518a00` → `#4c9948`. Le bleu médian du logo est exactement l'azur du manuscrit.

Les verts natifs, de clarté 0,27, sont illisibles sur le fond nuit : ils sont remontés en
clarté **avec leur saturation plafonnée à 0,62** — sans ce plafond, un olive saturé qu'on
éclaircit vire au néon (essai raté à `#3cfc2f`). C'est l'écart de fidélité assumé, et il ne
porte que sur les verts.

La taille et le rang du halo vert ne sont pas choisis à vue : à `150vmax` sur 1280 × 760,
le rang 6 mesure 219 px de rayon et le demi-œil 213 px — c'est pourquoi le vert est là.

**`oeil-clignant-avant-palette-logo.json`** — l'œil Lottie avant son accord au logo
(contour d'encre, iris azur de l'ancienne charte).

Pour refaire l'extraction si le tracé change, voir `AJUSTEMENTS-REFONTE.md` §8.5.


---

**`servir-comme-netlify.py`** — sert `dist/` avec la réécriture `/app/*` →
`/app/index.html`, comme Netlify le fera. Sans elle, toute adresse profonde renvoie une 404
et l'on croit à tort que l'application est cassée.

```bash
python3 sources/servir-comme-netlify.py "$PWD/dist" 4399
```
