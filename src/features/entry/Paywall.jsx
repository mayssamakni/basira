import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ShieldCheck } from '../../components/icons.jsx'
import { cn } from '../../legacy/app.js'

// Accès à l'outil, en bas du seuil d'entrée.
//
// Un seul abonnement pour les deux publics : la grille est la même pour tous, et
// l'abonnement donne accès à l'instrument, jamais à une lecture favorable. Aucun tarif
// n'est affiché — il reste à fixer —, seulement la périodicité et la démonstration. Le
// mot « démonstration » plutôt qu'« essai gratuit » tient le registre de l'audit, et non
// celui de la capture d'abonnés.
//
// Le bloc est une carte, à la facture et à la largeur des autres : flottant sur le fond,
// il se lisait comme un pied de page oublié plutôt que comme l'offre de l'outil.
export function Paywall() {
  const [periode, setPeriode] = useState('annuel')

  return (
    <div className="mx-auto w-full max-w-[1360px] px-3 pb-3">
      <section
        aria-label="Accès à l'outil"
        className="grid items-center gap-6 rounded-[28px] bg-white p-6 shadow-[0_8px_22px_-12px_rgba(21,40,74,0.18)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10"
      >
        <div className="flex flex-col gap-2 text-center lg:text-left">
          <span className="text-sm italic text-primary-ink/70">Accès à l’outil</span>
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Un abonnement, les deux espaces, la même grille
          </h2>
          <p className="max-w-[60ch] text-sm text-muted-foreground sm:text-base">
            {periode === 'annuel'
              ? 'Accès complet à l’instrument, facturé une fois par an.'
              : 'Accès complet à l’instrument, facturé chaque mois.'}
          </p>
          <p className="mt-1 flex items-start justify-center gap-2 text-xs italic text-muted-foreground/80 lg:justify-start">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0" />
            L’abonnement donne accès à l’outil, pas à une lecture favorable. La grille est la même pour tous.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div
            role="radiogroup"
            aria-label="Fréquence de facturation"
            className="inline-flex rounded-full border border-black/10 bg-[#f4f6f9] p-1"
          >
            {['mensuel', 'annuel'].map((p) => {
              const actif = periode === p
              return (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={actif}
                  onClick={() => setPeriode(p)}
                  className={cn(
                    'rounded-full px-5 py-2 text-sm font-semibold capitalize transition-colors duration-300',
                    actif
                      ? 'bg-primary text-white shadow-[0_4px_12px_-4px_rgba(10,109,214,0.5)]'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {p}
                </button>
              )
            })}
          </div>

          {/* « Essayer la démonstration » entre dans l'instrument, au lieu d'ouvrir un
              formulaire de connexion. Le compte est fictif et affiché à découvert sur
              l'écran d'accès : rien ne justifiait d'exiger une saisie avant de voir. */}
          <Link
            to="/marque/acces?demo"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-primary via-primary to-primary-ink py-3 pl-6 pr-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(10,109,214,0.45)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            Essayer la démonstration
            <span className="flex size-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight weight="bold" className="size-3.5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  )
}
