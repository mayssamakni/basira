import { OeilVivant } from './OeilVivant.jsx'
import { cn } from '../../legacy/app.js'

// L'œil en filigrane, sur chaque page de l'instrument.
//
// Le seuil est la seule page qui s'en passe : il a l'œil en grand, vivant, au milieu —
// c'est son sujet. Partout ailleurs l'œil veille sans rien disputer au dossier : posé en
// absolu derrière le contenu, il ne prend aucun clic et aucun lecteur d'écran ne
// l'annonce (`OeilVivant` porte déjà `aria-hidden`).
//
// L'opacité tient dans une seule variable, `--oeil-filigrane`, pour qu'elle se règle d'un
// seul endroit : trop franc, le filigrane passe derrière le texte et le rend illisible ;
// trop pâle, il ne veille plus sur rien. Le réglage se mesure sur les écrans les plus
// chargés — le recueil, l'évaluation —, jamais sur une page vide.
//
// L'enveloppe porte l'opacité parce que `OeilVivant` ne transmet pas de `style` : la
// passer à l'œil lui-même la ferait disparaître sans bruit.
const PLACES = {
  'bas-droite': '-bottom-16 -right-24 w-[34rem]',
  'bas-gauche': '-bottom-16 -left-24 w-[34rem]',
  'haut-droite': '-right-24 -top-16 w-[34rem]',
}

export function OeilFiligrane({ className, position = 'bas-droite' }) {
  return (
    <span
      aria-hidden="true"
      style={{ opacity: 'var(--oeil-filigrane, 0.07)' }}
      className={cn(
        'pointer-events-none absolute select-none',
        // Sous `sm`, le filigrane mangerait la moitié d'un écran de téléphone : il se
        // retire, et l'œil reste porté par la barre compacte.
        'max-sm:hidden print:hidden',
        PLACES[position] ?? PLACES['bas-droite'],
        className,
      )}
    >
      <OeilVivant anime={false} className="w-full" />
    </span>
  )
}
