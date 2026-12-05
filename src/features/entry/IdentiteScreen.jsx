import { motion } from 'motion/react'
import { SECTIONS } from './choices.js'
import { SplitChoice } from './SplitChoice.jsx'
import { Parcours } from './Parcours.jsx'
import { Paywall } from './Paywall.jsx'
import { RetourHaut } from '../../components/RetourHaut.jsx'

// Le choix de l'espace — la première page de l'instrument.
//
// Le logo en haut, en dimension moyenne et en relief ; les deux espaces en touches ;
// l'accès à l'outil ; la devise en bas, sous l'offre. L'œil veille sur l'ensemble,
// incliné, très pâle : il regarde la page où l'on choisit en quel nom on va lire.
export function IdentiteScreen() {
  const options = Object.values(SECTIONS).map((s, i) => ({
    key: s.id,
    to: `/${s.id}`,
    teinte: s.teinte,
    image: s.image ?? s.id,
    label: i === 0 ? 'Je représente une marque' : 'Je crée du contenu',
    titre: s.titre,
    desc: s.desc,
    benefices: s.benefices,
    cta: 'Entrer',
  }))

  return (
    <div
      className="relative isolate flex min-h-dvh flex-col overflow-hidden"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 85% 70% at 20% 20%, rgba(10,109,214,0.13), transparent 65%)',
          'radial-gradient(ellipse 85% 70% at 80% 80%, rgba(20,184,151,0.12), transparent 65%)',
          'linear-gradient(135deg, #f6fbfc 0%, #f0f6fa 50%, #eef7f4 100%)',
        ].join(', '),
      }}
    >

      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-3 px-3 pb-1 pt-6 sm:pt-8"
      >
        {/* Le logo porte le `h1` de la page. L'écran n'avait aucun titre de niveau 1 : la
            structure commençait aux `h2` des deux touches, ce qui laisse un lecteur
            d'écran sans point d'entrée. Le `h1` ne change rien à l'image — il nomme ce
            qui est déjà là, comme sur le seuil. */}
        <h1 className="m-0 leading-none">
          <img
            src="/logo-basira.png"
            alt="Baṣīra"
            width={553}
            height={324}
            className="h-14 w-auto drop-shadow-[0_10px_18px_rgba(21,40,74,0.22)] sm:h-16"
          />
        </h1>
        <div className="w-full max-w-3xl">
          <Parcours actuelle="espace" compact />
        </div>
      </motion.header>

      <SplitChoice label="Qui êtes vous" options={options} fond={false} />

      <Paywall />

      {/* La devise ferme la page, sous l'offre : l'instrument dit ce qu'il vend, puis au
          nom de quoi il le vend. */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mx-auto w-full max-w-[1360px] px-6 pb-10 text-center text-lg text-muted-foreground sm:text-xl"
      >
        Rendre à l’<span className="text-primary">adepte</span> son{' '}
        <span className="text-primary-ink">discernement</span>
      </motion.p>

      <RetourHaut />
    </div>
  )
}
