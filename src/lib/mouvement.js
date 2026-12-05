import { useEffect, useState } from 'react'

// Les jetons de mouvement de l'instrument, et la prise en compte de `prefers-reduced-motion`.
//
// Pourquoi ce fichier existe. L'instrument n'avait qu'UN bloc `@media (prefers-reduced-motion)`,
// et il ne couvrait que deux sélecteurs CSS (`.oeil-clignement`, le halo). Toutes les
// entrées animées — cartes du corpus, axes de la restitution, vignettes du profil, en-têtes —
// passent par `motion` et n'étaient donc gouvernées par rien : une personne qui demande
// moins de mouvement recevait quand même les translations, les mises à l'échelle et les
// flous d'entrée. Le seuil, lui, respectait la préférence ; l'instrument non.
//
// Les durées suivent une échelle unique, et non des valeurs posées au cas par cas :
//   — micro-interaction (survol, pression, couleur) : 120–200 ms
//   — transition d'élément (carte qui entre, panneau) : 260–400 ms
// Les entrées étaient à 700 ms, soit presque le double du haut de l'échelle : le dossier
// paraissait répondre avec retard. Elles sont ramenées à 380 ms.

export const DUREE = {
  micro: 0.16,
  elementaire: 0.26,
  entree: 0.38,
}

// Une seule courbe pour tout l'instrument. Elle était déjà majoritaire (12 emplois contre
// 2 à la courbe Material) : on la rend unique plutôt que de laisser deux grammaires.
export const COURBE = [0.22, 1, 0.36, 1]

/** Vrai si la personne a demandé moins de mouvement. Réagit si elle change d'avis. */
export function useMoinsDeMouvement() {
  const [moins, setMoins] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const requete = window.matchMedia('(prefers-reduced-motion: reduce)')
    const ecouter = (e) => setMoins(e.matches)
    requete.addEventListener('change', ecouter)
    return () => requete.removeEventListener('change', ecouter)
  }, [])
  return moins
}

/**
 * L'entrée d'un élément, décalée par son rang.
 *
 * Sous `prefers-reduced-motion`, il ne reste qu'un fondu court : l'élément apparaît
 * toujours — sans quoi on perdrait le repère de ce qui vient d'arriver —, mais sans
 * translation, sans mise à l'échelle et sans flou, qui sont les trois sources de gêne
 * vestibulaire.
 */
export function entree(rang = 0, moins = false) {
  if (moins) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: DUREE.micro, delay: 0 },
    }
  }
  return {
    initial: { opacity: 0, y: 16, scale: 0.99 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: {
      duration: DUREE.entree,
      delay: Math.min(rang * 0.05, 0.25),
      ease: COURBE,
    },
  }
}
