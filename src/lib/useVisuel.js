import { useEffect, useState } from 'react'
import { lireVisuel, surChangementVisuel } from './visuels.js'

/** Le visuel d'un contenu, relu dès qu'il change ailleurs dans l'application. */
export function useVisuel(contenuId) {
  const [visuel, setVisuel] = useState(null)

  useEffect(() => {
    let vivant = true
    const relire = () => {
      lireVisuel(contenuId).then((v) => {
        if (vivant) setVisuel(v)
      })
    }
    relire()
    const desabonner = surChangementVisuel((id) => {
      if (id === contenuId) relire()
    })
    return () => {
      vivant = false
      desabonner()
    }
  }, [contenuId])

  return visuel
}
