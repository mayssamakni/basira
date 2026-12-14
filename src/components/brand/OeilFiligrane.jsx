import { useEffect, useRef } from 'react'
import { OeilBasiraSVG } from './OeilBasiraSVG.jsx'
import { useMoinsDeMouvement } from '../../lib/mouvement.js'
import { cn } from '../../lib/cn.js'

// L'œil en filigrane, derrière les pages de l'instrument.
//
// C'est le MÊME œil que celui du seuil — celui que l'autrice a retenu, tracé à la main.
// Le seuil le donne en grand, vivant, au milieu : c'est son sujet. Ici il veille sans
// rien disputer au dossier.
//
// Trois réglages, et chacun a sa raison :
//
//   — LA TAILLE. Moyenne, 22 rem, et l'œil tient ENTIER dans le cadre. À 34 rem il
//     devenait un décor ; rogné par un débordement, il ne se lisait plus comme un œil
//     mais comme un arc-en-ciel — mesuré à l'écran, pas supposé.
//
//   — L'OPACITÉ. Moyenne, réglée d'un seul endroit par `--oeil-filigrane`. Le filigrane
//     est posé en fond de page, DERRIÈRE les cartes, qui sont opaques : il n'altère donc
//     jamais le contraste d'un texte. Il n'affleure que dans les marges.
//
//   — LE MOUVEMENT. Il cligne, respire très lentement, et s'oriente vers le curseur —
//     douze pixels au plus, assez pour une présence attentive, trop peu pour qu'on se
//     mette à jouer avec. Sous `prefers-reduced-motion`, tout s'arrête.
//
// Il ne prend aucun clic et aucun lecteur d'écran ne l'annonce : `OeilBasiraSVG` porte
// déjà `aria-hidden`.
// L'œil est posé ENTIER, jamais débordant. Un filigrane rogné ne se lit plus comme
// un œil : il ne reste que les arcs, et l'ensemble passe pour un arc-en-ciel décoratif
// — exactement ce qu'une page d'analyse ne doit pas porter. Vérifié à l'écran.
const PLACES = {
  'bas-droite': 'bottom-6 right-6',
  'bas-gauche': 'bottom-6 left-6',
  'haut-droite': 'top-6 right-6',
}

export function OeilFiligrane({ className, position = 'bas-droite' }) {
  const hote = useRef(null)
  const moins = useMoinsDeMouvement()

  // ── L'œil suit le curseur ───────────────────────────────────────────────
  //
  // Il ne le poursuit pas : il s'oriente. Le déplacement est borné à douze pixels —
  // assez pour qu'on sente une présence attentive, trop peu pour qu'on se mette à
  // jouer avec. Un instrument d'analyse ne doit pas devenir un jouet, et le cahier
  // interdit « tout mouvement destiné à retenir l'utilisateur ».
  //
  // Trois précautions, et chacune compte :
  //   — seul `translate` est écrit, et c'est une propriété composée : le navigateur
  //     la traite sur le compositeur, sans recalcul de mise en page ni repeinture.
  //     Une écriture par événement de pointeur est donc sans coût mesurable, et on
  //     évite l'indirection par `requestAnimationFrame` — qui ne s'exécute pas dans
  //     un onglet masqué et rendait le comportement intestable ;
  //   — le suivi ne s'arme que sur un pointeur fin (souris, stylet). Sur un écran
  //     tactile il n'y a pas de curseur à suivre, et l'écouteur ne servirait qu'à
  //     consommer de la batterie ;
  //   — sous `prefers-reduced-motion`, il ne s'arme pas du tout.
  useEffect(() => {
    const el = hote.current
    if (!el || moins) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const AMPLITUDE = 12

    const suivre = (e) => {
      // Position du pointeur ramenée à l'intervalle [-1, 1] sur chaque axe, puis
      // bornée à douze pixels. La transition CSS fait le reste : l'œil s'oriente,
      // il ne saute pas.
      const x = (e.clientX / window.innerWidth - 0.5) * 2 * AMPLITUDE
      const y = (e.clientY / window.innerHeight - 0.5) * 2 * AMPLITUDE
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`
    }

    window.addEventListener('pointermove', suivre, { passive: true })
    return () => window.removeEventListener('pointermove', suivre)
  }, [moins])

  return (
    <span
      ref={hote}
      aria-hidden="true"
      style={{ opacity: 'var(--oeil-filigrane, 0.16)' }}
      className={cn(
        'oeil-filigrane pointer-events-none absolute select-none',
        'w-[22rem]',
        // Sous `sm`, le filigrane mangerait la moitié d'un écran de téléphone : il se
        // retire. À l'impression aussi — une page imprimée n'a pas à porter de fond.
        'max-sm:hidden print:hidden',
        PLACES[position] ?? PLACES['bas-droite'],
        className,
      )}
    >
      <OeilBasiraSVG className="w-full" />
    </span>
  )
}
