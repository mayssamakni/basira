import { Button } from '../../legacy/app.js'
import { cn } from '../../lib/cn.js'
import { ArrowsClockwise, CaretDown, Check, PencilSimple } from '../../components/icons.jsx'
import { STATUTS } from './comparaison.js'

// ═══════════════════════════════════════════════════════════════════════════
// L'AVIS DE L'IA, APRÈS LES RÉPONSES
// ═══════════════════════════════════════════════════════════════════════════
//
// Cette étape est la seule place du modèle dans l'instrument, et elle est bornée.
//
// POURQUOI À LA FIN. Une proposition lue avant de répondre oriente la réponse. Ici
// l'analyste a déjà tout lu et tout motivé : l'avis du modèle ne peut plus que le
// contredire ou le conforter, pas le précéder.
//
// CE QUE CETTE ÉTAPE NE FAIT PAS :
//   — elle ne change aucune réponse. « La modifier » ramène à la question, et le motif
//     doit y être réécrit ;
//   — elle ne montre pas au modèle ce que l'analyste a répondu ;
//   — elle n'affiche aucune note ni aucun taux d'accord.
//
// UN ÉCART SE TRANCHE. Garder sa réponse est un geste, pas un oubli : il s'enregistre
// avec la lecture, comme la première réponse quand elle est modifiée.
//
// SANS LE SERVICE, L'INSTRUMENT MARCHE. L'étape est facultative : on peut la passer, et
// une panne ne bloque pas l'enregistrement.

export function BadgeStatut({ statut }) {
  return (
    <span
      className={cn(
        'shrink-0 rounded-full border px-3 py-0.5 text-xs font-semibold',
        statut === 'ecart' ? 'border-primary bg-primary text-white' : 'border-border bg-white text-muted-foreground',
      )}
    >
      {STATUTS[statut]}
    </span>
  )
}

/** Ce que le modèle a lu, et lequel : repris tel quel dans la restitution. */
export function SourceAvis({ avis }) {
  return (
    <p className="text-xs text-muted-foreground">
      {avis.imageLue ? 'Texte et visuel lus' : 'Texte seul, visuel non lu'} · {avis.modele}
      {avis.relais && ` · modèle de relais : ${avis.relais}`}
    </p>
  )
}

function Indices({ titre, indices }) {
  if (!indices.length) return null
  return (
    <div>
      <p className="text-xs font-semibold text-muted-foreground">{titre}</p>
      <ul className="mt-1 list-disc pl-4">
        {indices.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  )
}

function Ligne({ l, onGarder, onModifier }) {
  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-border p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-foreground">{l.titre}</h2>
        <BadgeStatut statut={l.statut} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1 rounded-xl bg-[#f4f6f9] p-4">
          <p className="text-xs font-semibold text-muted-foreground">Vous</p>
          <p className="text-[15px] font-semibold text-foreground">{l.reponse}</p>
          <p className="text-sm text-foreground/75">{l.raison}</p>
          {l.initiale && <p className="mt-1 text-xs text-muted-foreground">Première réponse, avant l’avis de l’IA : {l.initiale}.</p>}
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-primary-soft p-4">
          <p className="text-xs font-semibold text-muted-foreground">IA</p>
          {l.avis ? (
            <>
              <p className="text-[15px] font-semibold text-primary-ink">{l.avis.nom}</p>
              <p className="text-sm text-foreground/75">{l.avis.raison}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">L’IA n’a pas répondu à cette question.</p>
          )}
        </div>
      </div>

      {l.avis && (l.avis.releve || l.avis.indicesVus.length > 0 || l.avis.indicesAbsents.length > 0) && (
        <details className="group text-sm text-foreground/75">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 font-medium text-primary hover:underline">
            Ce que l’IA a observé
            <CaretDown className="size-4 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="mt-3 flex flex-col gap-3">
            {l.avis.releve && <p>{l.avis.releve}</p>}
            <div className="grid gap-3 sm:grid-cols-2">
              <Indices titre="Indices observés" indices={l.avis.indicesVus} />
              <Indices titre="Indices absents" indices={l.avis.indicesAbsents} />
            </div>
          </div>
        </details>
      )}

      {l.statut === 'ecart' && (
        <div className="flex flex-wrap items-center gap-2">
          {/* Une réponse déjà reprise après l'avis est tranchée : il n'y a plus rien à garder. */}
          {l.decision !== 'modifiee' && (
            <Button
              size="sm"
              variant={l.decision === 'gardee' ? 'primary' : 'outline'}
              aria-pressed={l.decision === 'gardee'}
              className="rounded-full"
              onClick={() => onGarder(l.id)}
            >
              <Check />
              {l.decision === 'gardee' ? 'Réponse gardée' : 'Garder ma réponse'}
            </Button>
          )}
          <Button size="sm" variant="ghost" className="rounded-full" onClick={() => onModifier(l.id)}>
            <PencilSimple />
            {l.decision === 'modifiee' ? 'La modifier encore' : 'La modifier'}
          </Button>
        </div>
      )}
    </li>
  )
}

export function ComparaisonIA({ ia, lignes, visuel, onDemander, onGarder, onModifier }) {
  const aTrancher = lignes.filter((l) => l.aTrancher).length
  // On ne propose de redemander que si la première réponse était incomplète. Sinon, il
  // suffirait d'insister jusqu'à obtenir un avis qui convienne.
  const incomplet = ia.avis && ((visuel && !ia.avis.imageLue) || lignes.some((l) => l.statut === 'muet'))

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Comparer avec l’IA</h1>
        <p className="text-sm text-muted-foreground">
          Vos réponses sont posées. L’IA lit à son tour le même contenu, sans les voir, puis les deux avis sont mis côte à côte.
        </p>
      </header>

      {!ia.avis && ia.etat !== 'encours' && (
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-border bg-[#f8fafc] p-5">
          {ia.motif && (
            <p role="status" className="text-sm text-foreground">
              Avis indisponible : {ia.motif} Vous pouvez réessayer, ou continuer sans lui.
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Étape facultative. Le texte du contenu{visuel ? ' et son visuel sont transmis' : ' est transmis'} à un service d’IA externe. Vos réponses, elles, ne le sont pas.
          </p>
          <Button className="rounded-full" onClick={onDemander}>
            {ia.motif ? <ArrowsClockwise /> : null}
            {ia.motif ? 'Réessayer' : 'Demander l’avis de l’IA'}
          </Button>
        </div>
      )}

      {ia.etat === 'encours' && (
        <p role="status" className="rounded-2xl border border-dashed border-border bg-[#f8fafc] p-5 text-sm text-muted-foreground">
          L’IA lit le contenu… Cela prend quelques secondes, trente au plus.
        </p>
      )}

      {ia.avis && ia.etat !== 'encours' && (
        <>
          <ul className="flex flex-col gap-3">
            {lignes.map((l) => <Ligne key={l.id} l={l} onGarder={onGarder} onModifier={onModifier} />)}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SourceAvis avis={ia.avis} />
            {incomplet && (
              <Button size="sm" variant="outline" className="rounded-full" onClick={onDemander}>
                <ArrowsClockwise />
                Redemander
              </Button>
            )}
          </div>
          {ia.motif && <p role="status" className="text-sm text-foreground">Nouvel avis indisponible : {ia.motif} Le précédent est conservé.</p>}
          {aTrancher > 0 && (
            <p role="status" className="rounded-2xl bg-primary-soft p-4 text-sm text-primary-ink">
              Pour continuer, gardez ou modifiez votre réponse sur chaque écart. Il en reste {aTrancher}.
            </p>
          )}
        </>
      )}
    </>
  )
}
