import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { cn } from '../../legacy/app.js'
import { AideEtape, Parcours } from './Parcours.jsx'

// La barre haute des écrans qui ne sont pas le seuil d'entrée.
//
// Deux tailles : `moyen` pour le seuil d'entrée, l'identification et le choix du mode ;
// `compact` pour les écrans de travail étroits, où le rail latéral n'a pas la place de
// tenir. Au-delà de `lg`, ce sont les repères du rail qui portent la marque.
//
// Le retour est à gauche. C'est la place que les usages lui ont donnée — barre de
// navigation iOS, en-têtes d'applications, sens de lecture — et c'est là que la main va
// le chercher sans réfléchir. Les actions qui engagent (clore la session) restent à
// droite, loin du geste de retour.
//
// L'œil continue de tenir la barre, mais en filigrane : grand, très pâle, débordant
// derrière le texte. Il est là comme une surveillance douce — la place de l'adepte, qui
// regarde l'analyse se faire — sans jamais disputer sa lisibilité au contenu.

let dejaMontree = false

export function TopBar({ actuelle, liens = {}, contexte, nav, actions, taille = 'moyen' }) {
  const premiere = useRef(!dejaMontree)
  const reduit = useReducedMotion()
  useEffect(() => {
    dejaMontree = true
  }, [])

  const compact = taille === 'compact'
  const partage = reduit ? {} : { layoutId: 'basira-logo', transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }

  // L'œil et le logo se tiennent côte à côte, jamais l'un sous l'autre : empilés, ils
  // prenaient deux fois la hauteur pour dire une seule chose.
  const marque = (
    <Link
      to="/"
      title="Recommencer depuis le début"
      className="flex w-fit shrink-0 items-center gap-2.5 outline-none sm:gap-3"
    >
      <motion.img
        {...partage}
        src="/logo-basira.png"
        alt="Baṣīra"
        width={553}
        height={324}
        className={cn('w-auto', compact ? 'h-7 sm:h-8' : 'h-9 sm:h-10')}
      />
    </Link>
  )

  return (
    <motion.header
      initial={premiere.current && !reduit ? { opacity: 0, y: -12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative isolate shrink-0 overflow-hidden rounded-[28px] bg-white px-5 sm:px-7 print:hidden',
        compact ? 'py-3 sm:py-3.5' : 'pb-4 pt-4',
      )}
    >
      {/* Plus d'œil autonome ici. Le logo en porte déjà un — l'amande verte au milieu
          du mot —, et deux yeux sur une même barre faisaient doublon. Un seul œil par
          page, celui de la marque. */}

      {compact ? (
        <div className="flex items-center gap-3 sm:gap-5">
          {nav && <div className="flex shrink-0 items-center gap-1.5">{nav}</div>}
          {marque}
          {contexte && <div className="min-w-0 flex-1">{contexte}</div>}
          {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
        </div>
      ) : (
        <>
          {nav && <div className="absolute left-5 top-4 z-20 flex items-center gap-1.5 sm:left-7">{nav}</div>}
          {actions && <div className="absolute right-5 top-4 z-20 flex items-center gap-1.5 sm:right-7">{actions}</div>}
          <div className="relative flex items-center justify-center">{marque}</div>
          {contexte && <div className="mt-3.5">{contexte}</div>}
        </>
      )}

      <div className={compact ? 'mt-3' : 'mt-5'}>
        <Parcours actuelle={actuelle} liens={liens} compact={compact} />
        {!compact && <AideEtape actuelle={actuelle} />}
      </div>
    </motion.header>
  )
}
