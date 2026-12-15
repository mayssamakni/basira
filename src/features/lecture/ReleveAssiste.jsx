import { useState } from 'react'
import { Button } from '../../legacy/app.js'
import { cn } from '../../lib/cn.js'
import { ArrowsClockwise, Check, Losange, X } from '../../components/icons.jsx'

// ═══════════════════════════════════════════════════════════════════════════
// LE RELEVÉ ASSISTÉ
// ═══════════════════════════════════════════════════════════════════════════
//
// Ce panneau est la seule place du modèle dans l'instrument, et elle est bornée.
//
// CE QU'IL FAIT. Il rapporte ce que le modèle a relevé sur un axe — indices de
// la grille présents, indices absents — et la position qu'il propose, avec sa
// raison.
//
// CE QU'IL NE FAIT PAS, et c'est le point :
//   — il ne pose JAMAIS la position lui-même. Il faut un clic sur « Retenir
//     cette position », et ce clic est un geste de l'analyste ;
//   — il ne remplit JAMAIS la justification. Le champ reste vide et obligatoire,
//     même après acceptation. Si le modèle écrivait la motivation, c'est lui qui
//     trancherait, et le dispositif deviendrait ce que la thèse critique ;
//   — il n'affiche aucune note, aucun score, aucun pourcentage — la fonction
//     serveur filtre déjà tout champ de ce genre, et rien ici n'en calcule ;
//   — il ne grise ni ne masque aucune position de l'échelle. La proposition se
//     signale, elle ne restreint pas le choix.
//
// REFUSER EST UN GESTE PLEIN. Le refus n'est pas un simple « ignorer » : il
// s'enregistre avec la lecture, parce qu'un désaccord entre l'analyste et le
// relevé est une donnée de recherche, pas un incident.
//
// SANS LE SERVICE, L'INSTRUMENT MARCHE. Si la fonction est absente, la clé non
// configurée ou le réseau coupé, le panneau le dit et s'efface. Rien de ce que
// l'analyste peut faire ne dépend du modèle — c'est la condition pour qu'une
// soutenance ne tienne pas à une connexion.

const LIBELLES = {
  demande: 'Demander un relevé',
  encours: 'Relevé en cours…',
  refaire: 'Refaire le relevé',
}

export function ReleveAssiste({ axe, pieces, valeur, onRetenir, onRefuser }) {
  const [etat, setEtat] = useState('repos') // repos | encours | fait | indisponible
  const [releve, setReleve] = useState(null)
  const [motif, setMotif] = useState('')

  const demander = async () => {
    setEtat('encours')
    setMotif('')
    try {
      const r = await fetch('/api/releve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pieces),
      })
      const d = await r.json()
      if (!r.ok || d.indisponible) {
        setMotif(d.motif ?? `Le service a répondu ${r.status}.`)
        setEtat('indisponible')
        return
      }
      const pour = (d.axes ?? []).find((a) => a.axeId === axe.id)
      if (!pour) {
        setMotif('Le relevé ne couvre pas cet axe.')
        setEtat('indisponible')
        return
      }
      setReleve({ ...pour, modele: d.modele, imageLue: d.imageLue, relais: d.relais })
      setEtat('fait')
    } catch (e) {
      setMotif('Le service de relevé est injoignable.')
      setEtat('indisponible')
    }
  }

  const position = releve?.positionProposee
  const nomPosition =
    position === null || position === undefined
      ? null
      : axe.positions.find((p) => p.valeur === position)?.nom

  return (
    <section
      className="flex flex-col gap-3 rounded-2xl border border-dashed border-border bg-[#f8fafc] p-4"
      aria-label="Relevé assisté"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Losange className="size-4 text-muted-foreground" />
          <p className="text-sm font-semibold text-foreground">Relevé assisté</p>
        </div>
        {etat !== 'encours' && (
          <Button variant="outline" size="sm" className="rounded-full" onClick={demander}>
            <ArrowsClockwise className="size-4" />
            {etat === 'fait' ? LIBELLES.refaire : LIBELLES.demande}
          </Button>
        )}
      </header>

      {etat === 'repos' && (
        <p className="text-sm text-muted-foreground">
          Le relevé rapporte les indices de la grille présents dans les pièces, et propose une
          position. Il ne la pose pas : vous la retenez ou vous la refusez, et votre
          justification reste exigée dans les deux cas. Le texte du contenu et son visuel
          sont alors transmis à un service d’IA externe.
        </p>
      )}

      {etat === 'encours' && (
        <p className="text-sm text-muted-foreground" role="status">
          {LIBELLES.encours}
        </p>
      )}

      {etat === 'indisponible' && (
        <p className="text-sm text-muted-foreground" role="status">
          Relevé indisponible — {motif} <br />
          <span className="text-foreground">L’examen se conduit comme d’habitude : rien ici n’en dépend.</span>
        </p>
      )}

      {etat === 'fait' && releve && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ce qui est relevé</p>
            <p className="text-sm text-foreground">{releve.releve}</p>
          </div>

          {(releve.indicesVus?.length > 0 || releve.indicesAbsents?.length > 0) && (
            <div className="grid gap-2 sm:grid-cols-2">
              {releve.indicesVus?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">Indices observés</p>
                  <ul className="mt-1 list-disc pl-4 text-sm text-foreground">
                    {releve.indicesVus.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              )}
              {releve.indicesAbsents?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">Indices absents</p>
                  <ul className="mt-1 list-disc pl-4 text-sm text-muted-foreground">
                    {releve.indicesAbsents.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2 rounded-xl border border-border bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Position proposée
            </p>
            {nomPosition ? (
              <p className="text-sm font-semibold text-foreground">{nomPosition}</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Aucune position proposée : les pièces ne permettent pas de trancher.
              </p>
            )}
            {releve.raison && <p className="text-sm text-muted-foreground">{releve.raison}</p>}

            <div className="mt-1 flex flex-wrap gap-2">
              <Button
                size="sm"
                className="rounded-full"
                disabled={nomPosition === null}
                onClick={() => onRetenir(position, releve)}
              >
                <Check className="size-4" />
                Retenir cette position
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-full"
                onClick={() => onRefuser(releve)}
              >
                <X className="size-4" />
                Refuser
              </Button>
            </div>

            {valeur?.releveSuivi === true && (
              <p className="text-xs text-primary-ink">Position retenue. Votre justification reste à écrire.</p>
            )}
            {valeur?.releveSuivi === false && (
              <p className="text-xs text-muted-foreground">
                Relevé refusé — le désaccord est consigné avec la lecture.
              </p>
            )}
          </div>

          <p className="text-xs text-muted-foreground">
            Le relevé décrit et propose ; il ne décide pas. La position retenue et sa motivation
            restent les vôtres, et la justification demeure obligatoire.
          </p>
          <p className="text-xs text-muted-foreground">
            {releve.imageLue ? 'Texte et visuel lus' : 'Texte seul, visuel non lu'} · {releve.modele}
            {releve.relais && ` · modèle de relais : ${releve.relais}`}
          </p>
        </div>
      )}
    </section>
  )
}
