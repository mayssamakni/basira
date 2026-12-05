import { Link, NavLink } from 'react-router'
import { motion } from 'motion/react'
import { ArrowLeft, X } from '../../components/icons.jsx'
import { cn } from '../../legacy/app.js'
import { Parcours } from '../entry/Parcours.jsx'
import { useMoinsDeMouvement } from '../../lib/mouvement.js'

// Le rail de travail — la marque et les repères passent sur le flanc.
//
// Empilés en haut, l'œil, le logo, le titre du mode, les vues et le parcours prenaient
// le tiers de la hauteur utile et repoussaient le dossier sous la ligne de flottaison.
// Posés sur le côté, ils occupent une colonne qui ne gêne personne : la hauteur revient
// entière au contenu, qui est ce qu'on vient lire.
//
// L'arête intérieure est coupée en biais. Ce n'est pas un ornement : la diagonale dit
// que le rail n'est pas une seconde page mais la marge de celle-ci, et elle rappelle le
// trait oblique de l'amande du logo. Les coins de gauche gardent leur rayon — le tracé
// ne fait que retirer de la matière, il n'en ajoute pas.
export function RailLateral({ section, sectionInfo, modeInfo, liens, etapes, actuelle, compte, dossier, onClore }) {
  const moins = useMoinsDeMouvement()
  return (
    <motion.aside
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Repères"
      className="relative hidden w-[30%] min-w-[17rem] max-w-[22rem] shrink-0 flex-col gap-5 overflow-y-auto overflow-x-hidden rounded-[28px] bg-white py-6 pl-6 pr-14 lg:flex print:hidden"
      style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 4.5rem) 100%, 0 100%)' }}
    >

      <Link
        to={`/${section}`}
        title="Revenir au choix du mode"
        className="inline-flex h-9 w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#eef1f5] px-3 text-sm font-medium text-black/70 transition-colors duration-300 hover:bg-[#e3e7ed] hover:text-black"
      >
        <ArrowLeft weight="bold" className="size-4" />
        Retour
      </Link>

      {/* Le logo tient le flux ; l'œil se pose à côté de lui, en absolu, contre l'arête
          en biais du rail. Rien ne s'empile : la colonne garde sa hauteur pour les
          repères qui suivent. */}
      <Link to="/" title="Recommencer depuis le début" className="relative flex h-12 shrink-0 items-center">
        <img src="/logo-basira.png" alt="Baṣīra" width={553} height={324} className="relative z-10 h-8 w-auto" />
      </Link>

      <div className="relative min-w-0">
        <p className="truncate text-xs" style={{ color: sectionInfo.teinte }}>
          Espace {sectionInfo.nom.toLowerCase()}
        </p>
        <p className="text-base font-semibold leading-tight tracking-tight text-foreground">{modeInfo.nom}</p>
      </div>

      {/* La pastille active glisse d'une vue à l'autre au lieu de s'éteindre ici pour se
          rallumer là : un seul élément partagé (`layoutId`) se déplace, ce qui dit le
          passage plutôt que de le laisser deviner. Elle est posée en absolu derrière le
          libellé — rien ne bouge dans le flux, l'animation ne touche que `transform`.

          Sous `prefers-reduced-motion`, elle saute sans transition : la position reste
          juste, le déplacement disparaît. */}
      <nav aria-label="Vues" className="relative flex flex-col gap-1">
        {liens.map((l) => (
          <NavLink key={l.to} to={l.to} className="relative flex h-9 items-center rounded-full px-3.5">
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="vue-active"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-primary shadow-[0_4px_12px_-4px_rgba(10,109,214,0.5)]"
                    transition={moins ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 42 }}
                  />
                )}
                <span
                  className={cn(
                    'relative z-10 text-sm font-medium transition-colors duration-300',
                    isActive ? 'text-white' : 'text-muted-foreground',
                  )}
                >
                  {l.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="relative mt-1 border-t border-black/[0.07] pt-4">
        <p className="mb-2.5 text-xs italic text-muted-foreground">Parcours</p>
        <Parcours actuelle={actuelle} liens={etapes} vertical />
      </div>

      {/* L'état du dossier, visible depuis n'importe quel écran : ce qui est déposé, ce
          qui est lu, ce qui attend. Des gestes dénombrés, jamais une note. */}
      <div className="relative border-t border-black/[0.07] pt-4">
        <p className="mb-2 text-xs italic text-muted-foreground">État du dossier</p>
        <dl className="flex flex-col gap-1 text-sm">
          {[
            ['Contenus déposés', dossier.contenus],
            ['Lectures conduites', dossier.lectures],
            ['En attente de lecture', dossier.enAttente],
          ].map(([libelle, valeur]) => (
            <div key={libelle} className="flex items-baseline justify-between gap-2">
              <dt className="truncate text-muted-foreground">{libelle}</dt>
              <dd className="tabular-nums text-foreground">{valeur}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* La place de l'adepte : nommée, tenue, et vide. Il n'ouvre pas l'outil, il n'y a
          pas de compte, aucune donnée ne le concerne — et c'est pourtant en son nom que
          chaque lecture se conduit. La laisser visible sur chaque écran est la seule
          manière de ne pas l'oublier en route. */}
      <div
        role="note"
        aria-label="Place de l’adepte"
        className="relative rounded-2xl border border-primary/15 bg-primary-soft/50 p-3.5"
      >
        <p className="text-sm font-semibold text-primary-ink">L’adepte</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Absent de cet écran, présent dans chaque question posée. La lecture se conduit en son nom ; aucune donnée
          ne le concerne.
        </p>
      </div>

      <div className="relative mt-auto flex flex-col gap-2 border-t border-black/[0.07] pt-4">
        <p className="truncate text-xs text-muted-foreground" title={`Session ouverte : ${compte.nom}`}>
          {compte.nom}
        </p>
        <Link
          to="/"
          onClick={onClore}
          title="Clore la session"
          className="inline-flex h-9 w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#eef1f5] px-3 text-sm font-medium text-black/70 transition-colors duration-300 hover:bg-[#e3e7ed] hover:text-black"
        >
          <X weight="bold" className="size-4" />
          Clore
        </Link>
      </div>
    </motion.aside>
  )
}
