import { AXES } from '../../legacy/app.js'
import { QUESTIONS, etat } from './lecture.js'

// La cartographie triadique.
//
// Le manuscrit (partie IV) en fixe la règle, et c'est elle qui commande toute la
// géométrie : **le respect est au centre, l'exploitation vers l'extérieur.** La position 0
// — « construction assumée », « lien honoré », « jugement libre » — tombe donc sur le
// centre exact, et la position 4 au bout de la branche. Une figure ramassée dit un rapport
// tenu, une figure étalée dit un rapport exploité : la distance au centre est la seule
// grandeur que cet écran laisse lire.
//
// Ce que la figure n'a pas le droit de faire, et que ce fichier s'interdit :
//
//   — aucune aire n'est calculée, ni affichée, ni comparée. Une aire se lirait comme une
//     note, et la thèse refuse la note. Le polygone n'est qu'un trait qui joint trois
//     sommets ; sa surface n'est pas un total.
//   — aucun chiffre ne paraît. Les positions se nomment, elles ne se comptent pas.
//   — aucune couleur ne qualifie un pôle : les cinq positions partagent le même bleu, de
//     la position 0 à la position 4. Seule la distance au centre varie.
//   — un axe impossible à trancher n'est pas une position intermédiaire. Son sommet est
//     évidé et le trait se brise : la légende dit que sa distance au centre ne veut rien
//     dire. C'est une issue à part entière, pas un demi-verdict.
//
// LE TRACÉ DU MODÈLE (`axesIA`, facultatif). Il se pose sous la figure de l'analyste et ne
// la modifie jamais. Il se reconnaît à sa forme — des sommets carrés — autant qu'à son
// gris : la teinte dit qui a répondu, jamais ce que vaut la réponse. L'orangé est exclu,
// il est réservé au seuil franchi. Les mêmes interdits valent pour lui : ni aire, ni
// chiffre, ni mesure de l'écart entre les deux tracés.

const ANGLES = [-90, 30, 150]

// Deux formats, une seule géométrie : le grand pour la restitution, où la figure est le
// propos de l'écran ; le réduit pour les vignettes du profil, où elle sert de repère.
//
// Le cadre est plus large que haut, et le centre n'est pas au milieu : ce ne sont pas des
// afféteries, mais deux mesures. Les trois libellés sont posés au bout des branches, donc
// hors du cercle, et chacun a débordé une fois :
//
//   — en cadre carré, « Jugement », aligné à droite au bout de la branche gauche,
//     commençait à x = −19,6 : tronqué. D'où une largeur calculée sur le mot le plus long,
//     non sur le seul rayon.
//   — centre au milieu exact, « Publicité » montait à y = −6,8 : la hampe du mot passait
//     par-dessus le bord haut. D'où un centre descendu de la hauteur d'une ligne.
//
// Toute retouche du rayon, de la marge ou du corps des libellés redemande la mesure : la
// boîte d'un texte SVG ne se devine pas depuis la feuille de style.
const FORMATS = {
  grand: { largeur: 320, hauteur: 196, cx: 160, cy: 116, rayon: 88, sommet: 5.5, centre: 2.5, trait: 2, graduation: 2.4, libelle: 13, marge: 12, libelles: true },
  compact: { largeur: 150, hauteur: 150, cx: 75, cy: 75, rayon: 56, sommet: 3.5, centre: 1.5, trait: 1.5, graduation: 1.6, libelle: 11, marge: 10, libelles: false },
}

const point = (cx, cy, angleDeg, rayon) => {
  const a = (angleDeg * Math.PI) / 180
  return { x: cx + rayon * Math.cos(a), y: cy + rayon * Math.sin(a) }
}

// Respect au centre, exploitation vers l'extérieur. Un axe indéterminable se pose à
// mi-branche faute d'un ailleurs où le poser — et la légende déclare que cette distance
// ne signifie rien.
const rayonDepuisPosition = (position, rayonMax) =>
  position === null || position === undefined ? rayonMax / 2 : (position / 4) * rayonMax

export function Cartographie({ axes, axesIA, compact = false, className }) {
  const f = compact ? FORMATS.compact : FORMATS.grand
  const { cx, cy } = f

  const placer = (liste) => (axe, i) => {
    const position = liste?.find((a) => a.axeId === axe.id)?.position ?? null
    return { angle: ANGLES[i], axe, position, ...point(cx, cy, ANGLES[i], rayonDepuisPosition(position, f.rayon)) }
  }
  const sommets = AXES.map(placer(axes))
  // Un axe sans avis n'a pas de sommet : le tracé ne joint que ce que le modèle a répondu.
  const sommetsIA = AXES.map(placer(axesIA)).filter((s) => axesIA?.some((a) => a.axeId === s.axe.id))

  const indetermine = sommets.some((s) => s.position === null)

  // La figure se décrit en mots pour qui ne la voit pas : les trois positions nommées,
  // dans l'ordre des axes. Aucun chiffre, là non plus.
  const description = `Cartographie de la cohérence. ${sommets
    .map((s) => etat(s.axe.id, s.position))
    .join('. ')}. Le centre marque le respect, l’extérieur l’exploitation.${
    sommetsIA.length ? ` Tracé de l’IA : ${sommetsIA.map((s) => etat(s.axe.id, s.position)).join('. ')}.` : ''
  }`

  return (
    <svg
      viewBox={`0 0 ${f.largeur} ${f.hauteur}`}
      role="img"
      aria-label={description}
      className={className ?? (compact ? 'block w-full' : 'mx-auto block w-full max-w-sm')}
    >
      {/* Les trois branches, et sur chacune les cinq positions nommées de la grille :
          discrètes, elles rappellent que l'axe se lit par crans et jamais en continu. */}
      {sommets.map((s) => {
        const bout = point(cx, cy, s.angle, f.rayon)
        return (
          <g key={`branche-${s.axe.id}`}>
            <line x1={cx} y1={cy} x2={bout.x} y2={bout.y} className="stroke-border" strokeWidth={f.trait * 0.75} strokeLinecap="round" />
            {[0, 1, 2, 3, 4].map((cran) => {
              const p = point(cx, cy, s.angle, (cran / 4) * f.rayon)
              return <circle key={cran} cx={p.x} cy={p.y} r={f.graduation} className="fill-border" />
            })}
          </g>
        )
      })}

      {sommetsIA.length > 0 && (
        <g data-trace="ia">
          <polygon
            points={sommetsIA.map((s) => `${s.x},${s.y}`).join(' ')}
            className="fill-none stroke-muted-foreground"
            strokeWidth={f.trait}
            strokeLinejoin="round"
            strokeDasharray={sommetsIA.some((s) => s.position === null) ? '5 4' : undefined}
          />
          {sommetsIA.map((s) => (
            <rect
              key={`ia-${s.axe.id}`}
              x={s.x - f.sommet - 1}
              y={s.y - f.sommet - 1}
              width={2 * f.sommet + 2}
              height={2 * f.sommet + 2}
              className={s.position === null ? 'fill-white stroke-muted-foreground' : 'fill-muted-foreground'}
              strokeWidth={s.position === null ? f.trait : undefined}
            />
          ))}
        </g>
      )}

      {/* Le trait qui joint les trois sommets. Il se brise dès qu'un axe est
          indéterminable : la figure n'est alors pas close, parce qu'il manque une
          réponse — non parce que la réponse serait moyenne. */}
      <polygon
        points={sommets.map((s) => `${s.x},${s.y}`).join(' ')}
        className="fill-primary/10 stroke-primary"
        strokeWidth={f.trait}
        strokeLinejoin="round"
        strokeDasharray={indetermine ? '5 4' : undefined}
      />

      {sommets.map((s) =>
        s.position === null ? (
          <circle
            key={`sommet-${s.axe.id}`}
            cx={s.x}
            cy={s.y}
            r={f.sommet}
            className="fill-white stroke-primary"
            strokeWidth={f.trait}
          />
        ) : (
          <circle key={`sommet-${s.axe.id}`} cx={s.x} cy={s.y} r={f.sommet} className="fill-primary" />
        ),
      )}

      {/* Le centre, nommé par la légende : c'est le lieu du respect, pas un zéro. */}
      <circle cx={cx} cy={cy} r={f.centre} className="fill-muted-foreground/40" />

      {/* Chaque branche se nomme — au grand format, où il y a la place de l'écrire en
          clair. Le prototype faisait l'inverse : par une condition retournée, seules les
          vignettes réduites portaient des libellés, et encore sous forme d'abréviations
          opaques (« Sém. », « Soc. », « Psy. ») ; la grande figure, celle que l'écran de
          restitution met en avant, n'en portait aucun. Dans la vignette, le libellé est
          laissé à la légende de texte qui l'accompagne, et au nom de la figure. */}
      {f.libelles &&
        sommets.map((s) => {
        const p = point(cx, cy, s.angle, f.rayon + f.marge)
        const cos = Math.cos((s.angle * Math.PI) / 180)
        return (
          <text
            key={`libelle-${s.axe.id}`}
            x={p.x}
            y={p.y}
            textAnchor={cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle'}
            dominantBaseline={s.angle === -90 ? 'auto' : 'hanging'}
            className="fill-muted-foreground"
            style={{ fontSize: f.libelle }}
          >
            {QUESTIONS[s.axe.id].court}
          </text>
        )
      })}
    </svg>
  )
}

// La légende de la figure. Elle dit la règle de lecture — centre, extérieur — et refuse
// explicitement la lecture en aire, qui ferait de la cartographie une note déguisée.
export function LegendeCartographie({ axes, axesIA }) {
  const indetermine = [...(axes ?? []), ...(axesIA ?? [])].some((x) => x.position === null || x.position === undefined)
  return (
    <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
      <p>
        <span className="font-semibold text-foreground">Au centre, le respect</span> ; vers l’extérieur, l’exploitation. Une figure
        ramassée dit un rapport tenu, une figure étalée un rapport exploité.
      </p>
      <p>
        La surface de la figure ne se lit pas : elle ne totalise rien et ne hiérarchise rien. Les trois axes se lisent un à un, dans
        le même bleu — aucune couleur ne qualifie une position.
      </p>
      {indetermine && (
        <p>
          Le sommet évidé marque un axe <span className="font-semibold text-foreground">impossible à trancher</span>. Sa distance au
          centre ne veut rien dire : c’est une issue à part entière, et le trait se brise pour le dire.
        </p>
      )}
      {axesIA?.length > 0 && (
        <p>
          <span className="font-semibold text-foreground">Le tracé gris est l’avis de l’IA.</span> Il se superpose à la figure de
          l’analyste sans la changer.
          {axesIA.length < AXES.length && ' Un axe sans avis n’y figure pas.'}
          {axesIA.filter((a) => a.position === 0).length > 1 &&
            ' Plusieurs de ses positions sont au centre : le tracé se réduit alors à un trait, ou à un point.'}
        </p>
      )}
    </div>
  )
}
