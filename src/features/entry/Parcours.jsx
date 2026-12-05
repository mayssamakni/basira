import { Link } from 'react-router'
import { Check } from '../../components/icons.jsx'
import { cn } from '../../legacy/app.js'
import { ETAPES } from './choices.js'

// Le parcours en cinq temps, extrait de la barre haute : il sert aussi bien au seuil
// d'entrée qu'aux écrans de travail, et n'a pas à être réécrit dans chacun.
//
// Filet bleu plein pour les étapes faites, dégradé azur → émeraude pour l'étape en
// cours — les deux couleurs du logo, et elles ne paraissent qu'à cet endroit, qui est
// celui où l'instrument dit où l'on en est. Gris pâle pour ce qui reste à faire. Un
// filet vert ne doit jamais se lire comme « validé » : c'est le bleu plein qui marque
// l'acquis.
export function Parcours({ actuelle, liens = {}, compact = false, vertical = false }) {
  const index = ETAPES.findIndex((e) => e.id === actuelle)

  return (
    <ol
      aria-label="Parcours"
      className={vertical ? 'flex flex-col gap-2.5' : 'grid grid-cols-5 gap-1.5 sm:gap-2'}
    >
      {ETAPES.map((e, i) => {
        const faite = i < index
        const active = i === index
        const to = active ? undefined : liens[e.id]
        // En colonne, le filet se met debout à gauche du libellé : c'est la même barre de
        // progression, tournée d'un quart de tour.
        const contenu = vertical ? (
          <span className="flex items-center gap-2.5">
            <span
              className={cn(
                'h-6 w-1 shrink-0 rounded-full',
                faite ? 'bg-primary' : active ? 'bg-gradient-to-b from-primary to-[#14B897]' : 'bg-black/[0.08]',
              )}
            />
            <span
              className={cn(
                'flex items-center gap-1.5 truncate text-xs',
                active ? 'font-semibold text-primary-ink' : faite ? 'text-foreground/70' : 'text-black/40',
              )}
            >
              {faite ? (
                <Check weight="bold" className="size-3.5 shrink-0 text-primary" />
              ) : (
                <span className="tabular-nums">{i + 1}.</span>
              )}
              {e.nom}
            </span>
          </span>
        ) : (
          <span className="flex flex-col gap-1.5">
            <span
              className={cn(
                'rounded-full',
                compact ? 'h-1' : 'h-1.5',
                faite
                  ? 'bg-primary'
                  : active
                  ? 'bg-gradient-to-r from-primary via-primary/90 to-[#14B897]'
                  : 'bg-black/[0.08]',
              )}
            />
            <span
              className={cn(
                'flex items-center gap-1 truncate',
                compact ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm',
                active ? 'font-semibold text-primary-ink' : faite ? 'text-foreground/70' : 'text-black/40',
              )}
            >
              {faite ? (
                <Check weight="bold" className="size-3.5 shrink-0 text-primary" />
              ) : (
                <span className={cn('tabular-nums', active && 'text-primary-ink')}>{i + 1}.</span>
              )}
              <span className="max-sm:hidden">{e.nom}</span>
            </span>
          </span>
        )
        return (
          <li key={e.id} aria-current={active ? 'step' : undefined} className="min-w-0">
            {to ? (
              <Link
                to={to}
                title={faite ? `Revenir à ${e.nom}` : `Aller à ${e.nom}`}
                className="block transition-opacity duration-300 hover:opacity-70"
              >
                {contenu}
              </Link>
            ) : (
              contenu
            )}
          </li>
        )
      })}
    </ol>
  )
}

/** La consigne de l'étape, affichée sous le parcours sur les écrans d'entrée. */
export function AideEtape({ actuelle }) {
  const etape = ETAPES.find((e) => e.id === actuelle)
  if (!etape?.aide) return null
  return (
    <p className="mt-2.5 text-sm text-muted-foreground">
      <span className="font-semibold text-foreground sm:hidden">{etape.nom} · </span>
      {etape.aide}
    </p>
  )
}
