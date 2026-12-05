import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft } from './icons.jsx'

// Retour en haut de page.
//
// Trois règles tenues, qui sont celles du motif :
//   — il ne paraît pas au-dessus de la ligne de flottaison. Un bouton « remonter »
//     visible alors qu'on est déjà en haut est du bruit : il n'apparaît qu'au-delà d'un
//     écran de défilement ;
//   — il entre et sort en fondu, jamais d'un coup ;
//   — il remonte doucement, sauf si le système demande moins de mouvement, auquel cas il
//     saute d'un bloc ; et il rend le foyer au haut du document, pour que la navigation
//     au clavier ne reste pas échouée sur un bouton devenu invisible.
//
// La page de travail défile dans son propre panneau au-delà de `lg`, et dans la fenêtre
// en deçà : les deux sont écoutés, et les deux sont remontés.
export function RetourHaut({ cible, className }) {
  const [visible, setVisible] = useState(false)
  const reduit = useReducedMotion()

  const mesurer = useCallback(() => {
    const panneau = cible?.current
    const haut = Math.max(panneau?.scrollTop ?? 0, window.scrollY || document.documentElement.scrollTop || 0)
    // Un écran de défilement : en deçà, le haut de page est encore à portée de main.
    setVisible(haut > Math.min(window.innerHeight * 0.8, 520))
  }, [cible])

  useEffect(() => {
    const panneau = cible?.current
    mesurer()
    window.addEventListener('scroll', mesurer, { passive: true })
    panneau?.addEventListener('scroll', mesurer, { passive: true })
    return () => {
      window.removeEventListener('scroll', mesurer)
      panneau?.removeEventListener('scroll', mesurer)
    }
  }, [cible, mesurer])

  function remonter() {
    const comportement = reduit ? 'auto' : 'smooth'
    const panneau = cible?.current
    panneau?.scrollTo({ top: 0, behavior: comportement })
    window.scrollTo({ top: 0, behavior: comportement })
    // Le foyer revient en haut : sans cela, la tabulation reprendrait là où le bouton se
    // trouvait, c'est-à-dire nulle part une fois celui-ci effacé.
    const ancre = panneau ?? document.querySelector('main') ?? document.body
    if (ancre instanceof HTMLElement) {
      ancre.setAttribute('tabindex', '-1')
      ancre.focus({ preventScroll: true })
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={remonter}
          aria-label="Revenir en haut de la page"
          title="Revenir en haut"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={
            className ??
            'fixed bottom-5 right-5 z-50 flex size-11 items-center justify-center rounded-full bg-white text-primary-ink shadow-[0_10px_24px_-8px_rgba(21,40,74,0.35),0_2px_6px_-2px_rgba(21,40,74,0.2)] ring-1 ring-black/[0.06] transition-colors duration-300 hover:bg-primary hover:text-white print:hidden'
          }
        >
          {/* La flèche de retour, pivotée d'un quart de tour : le jeu d'icônes de
              l'instrument n'en compte qu'une, et rien n'oblige à en dessiner une seconde. */}
          <ArrowLeft weight="bold" className="size-5 rotate-90" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
