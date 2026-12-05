import { useEffect, useRef } from 'react'
import lottie from 'lottie-web/build/player/lottie_light'
import { cn } from '../../legacy/app.js'

// L'œil de Baṣīra — l'animation « Blinking Eye » de Bhargav Savaliya (licence Lottie
// Simple), auto-hébergée et recolorée aux couleurs de la marque : trait et pupille à
// l'encre, iris azur, globe blanc. Aucun appel distant : le fichier est servi depuis
// `/lottie/oeil-clignant.json`.
//
// La planche est carrée et l'œil n'en occupe qu'une bande centrale : le cadre ne garde
// que cette bande, sans quoi l'œil paraîtrait trois fois plus petit qu'il n'est, séparé
// du texte par deux grands vides.
//
// Un œil ne cligne pas à intervalle fixe : le cycle se joue, puis l'œil reste ouvert un
// temps variable avant de recommencer. C'est cette irrégularité qui le fait vivre.
export function OeilVivant({ className, anime = true, filigrane = false }) {
  const hote = useRef(null)

  useEffect(() => {
    const element = hote.current
    if (!element) return

    const moins = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const animation = lottie.loadAnimation({
      container: element,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      path: '/lottie/oeil-clignant.json',
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
    })

    let minuterie
    const auRepos = () => {
      minuterie = window.setTimeout(() => animation.goToAndPlay(0, true), 1400 + Math.random() * 2600)
    }

    animation.addEventListener('DOMLoaded', () => {
      if (!anime || moins) {
        animation.goToAndStop(0, true)
        return
      }
      animation.setSpeed(0.9)
      animation.play()
    })
    if (anime && !moins) animation.addEventListener('complete', auRepos)

    return () => {
      window.clearTimeout(minuterie)
      animation.destroy()
    }
  }, [anime])

  return (
    <span
      aria-hidden="true"
      className={cn('relative block aspect-[16/6.4] overflow-hidden', filigrane && 'opacity-100', className)}
    >
      <span
        ref={hote}
        className={cn(
          'absolute left-0 top-1/2 block w-full -translate-y-1/2 [aspect-ratio:1]',
          filigrane && 'opacity-[0.06] grayscale',
        )}
      />
    </span>
  )
}
