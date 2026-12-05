import { ArrowRight, Check } from '../../components/icons.jsx'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { cn } from '../../legacy/app.js'

const courbe = [0.22, 1, 0.36, 1]
const lente = 'duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'

// Les cartes de choix — fond blanc teinté de la couleur de l'espace, médaillon pâle,
// illustration en relief. C'est la facture de l'instrument, et elle vaut pour le seuil
// d'entrée comme pour le choix du mode : une page de travail n'a pas à séduire, elle a à
// se laisser traverser.
//
// Les bénéfices sont écrits en clair. Ils étaient auparavant repliés et ne se dépliaient
// qu'au survol : une information que le doigt et le clavier n'atteignent jamais est une
// information absente.

function Panneau({ option: o, index, total, ouvert, replie, onSurvol }) {
  const compact = total > 2

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, delay: 0.2 + index * 0.085, ease: courbe }}
      className={cn('flex grow basis-auto transition-[flex-grow] md:basis-0', lente, ouvert && 'lg:grow-[1.25]')}
    >
      <Link
        to={o.to}
        onMouseEnter={() => onSurvol(o.key)}
        onFocus={() => onSurvol(o.key)}
        style={{ '--teinte': o.teinte }}
        // Une touche, et non une carte : filet clair en haut, ombre portée profonde en
        // bas, enfoncement au clic. Le relief dit que l'objet se presse — c'est la seule
        // chose que cette page demande de faire.
        className={cn(
          'group relative flex w-full flex-col overflow-hidden rounded-[28px] border p-5 text-foreground outline-none sm:p-6',
          'border-white bg-gradient-to-b from-white to-[color:var(--teinte)]/[0.09]',
          'shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-2px_6px_rgba(21,40,74,0.06),0_18px_34px_-18px_rgba(21,40,74,0.4),0_6px_12px_-8px_rgba(21,40,74,0.25)]',
          'transition-[box-shadow,transform] duration-300 ease-out',
          'hover:-translate-y-1.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_34px_60px_-22px_rgba(21,40,74,0.45),0_12px_22px_-12px_rgba(21,40,74,0.3)]',
          'active:translate-y-0.5 active:shadow-[inset_0_2px_6px_rgba(21,40,74,0.18),0_6px_14px_-10px_rgba(21,40,74,0.4)]',
          'focus-visible:ring-4 focus-visible:ring-[color:var(--teinte)]/25',
        )}
      >
        {/* Chevron : il dit que toute la carte est cliquable, et pas seulement le bouton. */}
        <span
          aria-hidden="true"
          style={{ color: o.teinte, borderColor: `${o.teinte}33` }}
          className="absolute right-4 top-4 z-10 flex size-7 items-center justify-center rounded-full border bg-white/70 opacity-70 transition-[opacity,transform] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
        >
          <ArrowRight weight="bold" className="size-3" />
        </span>

        <div
          className={cn(
            'relative flex items-center justify-center',
            compact ? 'h-32 xl:h-40' : 'h-44 sm:h-48 xl:h-56',
          )}
        >
          {/* Le médaillon n'est plus un voile pâle posé par-dessus : c'est un disque
              plein, aux couleurs de l'espace, et l'illustration s'y fond en luminosité.
              Les rendus 3D du jeu sont en argile blanche — c'est ce mélange qui leur
              donne la couleur tout en gardant leurs ombres, donc leur relief. */}
          <span
            aria-hidden="true"
            className={cn(
              'absolute rounded-full',
              'shadow-[inset_0_-10px_22px_rgba(8,24,48,0.35),inset_0_8px_18px_rgba(255,255,255,0.25),0_16px_30px_-14px_rgba(21,40,74,0.5)]',
              compact ? 'size-28 xl:size-32' : 'size-36 sm:size-40 xl:size-44',
            )}
            style={{ background: `radial-gradient(circle at 32% 26%, ${o.teinte}, ${o.teinte}cc 55%, #0b1b33 140%)` }}
          />
          <motion.img
            src={`/3d/${o.image}.webp`}
            alt=""
            draggable={false}
            animate={
              ouvert
                ? { y: [-8, -15, -8], rotateY: [0, 16, 0, -16, 0], rotate: [-3, 0, -3], scale: 1.08 }
                : { y: [0, -5, 0], rotate: 0, scale: replie ? 0.94 : 1 }
            }
            transition={
              ouvert
                ? {
                    y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                    rotateY: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                    rotate: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                    scale: { type: 'spring', stiffness: 200, damping: 14 },
                  }
                : { y: { duration: 3.2 + index * 0.4, repeat: Infinity, ease: 'easeInOut' }, default: { type: 'spring', stiffness: 200, damping: 20 } }
            }
            // L'illustration garde ses couleurs propres. Le filtre monochrome qui la
            // ramenait au bleu de l'instrument a été retiré sur décision de l'autrice :
            // il la délavait au point qu'elle n'illustrait plus rien. C'est un écart
            // assumé à la page 210 du manuscrit (« l'icône n'emporte jamais sa propre
            // couleur »), consigné comme tel dans le journal des ajustements.
            style={{ transformStyle: 'preserve-3d' }}
            className={cn(
              'pointer-events-none relative select-none mix-blend-luminosity drop-shadow-[0_10px_14px_rgba(8,24,48,0.45)]',
              compact ? 'size-[4.5rem] xl:size-20' : 'size-[5.5rem] sm:size-24 xl:size-28',
            )}
          />
        </div>

        <div className="relative flex flex-col items-center gap-1 text-center">
          <span style={{ color: o.teinte }} className="text-sm italic opacity-80">
            {o.label}
          </span>
          <h2
            style={{ color: o.teinte }}
            className={cn('font-semibold tracking-tight', compact ? 'text-xl xl:text-2xl' : 'text-2xl xl:text-3xl')}
          >
            {o.titre}
          </h2>
          <p className={cn('max-w-prose text-muted-foreground', compact ? 'text-sm' : 'text-base')}>{o.desc}</p>

          <ul className="mt-2 flex flex-col gap-1.5 text-left">
            {o.benefices.map(({ texte }) => (
              <li key={texte} className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm">
                <span
                  style={{ color: o.teinte, backgroundColor: `${o.teinte}1a` }}
                  className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full"
                >
                  <Check weight="bold" className="size-2.5" />
                </span>
                {texte}
              </li>
            ))}
          </ul>

          <span
            style={{ backgroundColor: o.teinte }}
            className="mt-4 inline-flex w-fit items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition-transform duration-300 group-hover:scale-[1.03] group-active:scale-[0.98]"
          >
            {o.cta}
            <span className="flex size-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0.5">
              <ArrowRight weight="bold" className="size-4" />
            </span>
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

export function SplitChoice({ options, barre, label, fond = true }) {
  const [survol, setSurvol] = useState(null)

  return (
    // La page coule : plus de hauteur verrouillée sur le viewport. C'est ce verrou qui
    // tronquait le bas des cartes dès que la fenêtre manquait d'un centimètre — le
    // bouton « Entrer » disparaissait sous le bord, sans aucun défilement pour le
    // rattraper.
    <main
      className={cn(
        'relative isolate',
        fond ? 'flex min-h-dvh flex-col p-3' : 'flex flex-col p-3',
      )}
      style={
        fond
          ? {
              backgroundImage: [
                'radial-gradient(ellipse 85% 70% at 20% 20%, rgba(10,109,214,0.13), transparent 65%)',
                'radial-gradient(ellipse 85% 70% at 80% 80%, rgba(20,184,151,0.12), transparent 65%)',
                'linear-gradient(135deg, #f6fbfc 0%, #f0f6fa 50%, #eef7f4 100%)',
              ].join(', '),
            }
          : undefined
      }
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col gap-3">
        {barre}
        <section
          aria-label={label}
          onMouseLeave={() => setSurvol(null)}
          className="flex flex-col gap-3 md:flex-row"
        >
          {options.map((o, i) => (
            <Panneau
              key={o.key}
              option={o}
              index={i}
              total={options.length}
              ouvert={survol === o.key}
              replie={survol !== null && survol !== o.key}
              onSurvol={setSurvol}
            />
          ))}
        </section>
      </div>
    </main>
  )
}
