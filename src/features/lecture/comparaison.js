import { AXES, SEUILS } from '../../domaine/grille.js'
import { QUESTIONS, SEUILS_RUPTURE, libelles } from './lecture.js'

// ═══════════════════════════════════════════════════════════════════════════
// COMPARER DEUX LECTURES
// ═══════════════════════════════════════════════════════════════════════════
//
// L'analyste répond d'abord, seul, à toutes les questions. Le modèle lit ensuite le même
// contenu sans recevoir ces réponses. Ce fichier met les deux lectures côte à côte.
//
// Aucun taux d'accord n'est calculé, et c'est voulu : un pourcentage ferait du modèle
// l'étalon, et de l'analyste un candidat noté. On dit, question par question, s'il y a
// accord ou écart ; un écart est une donnée à discuter, pas une faute.

export const STATUTS = {
  accord: 'Accord',
  ecart: 'Écart',
  reserve: 'L’IA ne tranche pas',
  muet: 'Pas d’avis de l’IA',
}

/** `proposition` : absente si le modèle a omis la question, null s'il ne tranche pas. */
export function statut(reponse, proposition) {
  if (proposition === undefined) return 'muet'
  if (proposition === reponse) return 'accord'
  return proposition === null ? 'reserve' : 'ecart'
}

export const nomSeuil = (franchi) =>
  franchi === null || franchi === undefined ? 'Impossible à trancher' : franchi ? 'Oui, c’est franchi' : 'Non, c’est respecté'

export const nomPosition = (axeId, position) =>
  position === null || position === undefined ? 'Impossible à trancher' : libelles(axeId)[position]

function ligne({ id, titre, reponse, raison, avis, proposition, nommer }) {
  const etat = statut(reponse, proposition)
  return {
    id,
    titre,
    reponse: nommer(reponse),
    raison,
    statut: etat,
    avis: avis && { nom: nommer(proposition), raison: avis.raison, releve: avis.releve, indicesVus: avis.indicesVus ?? [], indicesAbsents: avis.indicesAbsents ?? [] },
    decision: avis?.decision,
    initiale: avis?.decision === 'modifiee' ? nommer(avis.reponseInitiale.valeur) : undefined,
    aTrancher: etat === 'ecart' && Boolean(avis) && !avis.decision,
  }
}

// Les lectures enregistrées quand le modèle intervenait pendant les questions gardaient son
// avis sur l'axe lui-même. Elles restent lisibles.
const ancienAvis = (releve) =>
  releve && { positionProposee: releve.positionProposee, raison: releve.raison, decision: releve.suivi ? undefined : 'gardee' }

/**
 * Les questions d'une évaluation, réponse de l'analyste et avis du modèle en regard.
 * Un seuil franchi arrête la lecture : les axes ne sont alors ni examinés ni comparés.
 */
export function comparer(evaluation) {
  const { seuils, axes, avisIA, recevable } = evaluation
  return [
    ...SEUILS.map((s) => {
      const x = seuils.find((e) => e.seuilId === s.id)
      const avis = avisIA?.seuils?.find((e) => e.seuilId === s.id)
      return ligne({
        id: s.id, titre: SEUILS_RUPTURE[s.id].titre, reponse: x?.franchi, raison: x?.justification,
        avis, proposition: avis?.franchiPropose, nommer: nomSeuil,
      })
    }),
    ...(recevable ? AXES : []).map((a) => {
      const x = axes?.find((e) => e.axeId === a.id)
      const avis = avisIA?.axes?.find((e) => e.axeId === a.id) ?? ancienAvis(x?.releve)
      return ligne({
        id: a.id, titre: QUESTIONS[a.id].titre, reponse: x?.position ?? null, raison: x?.justification,
        avis, proposition: avis?.positionProposee, nommer: (p) => nomPosition(a.id, p),
      })
    }),
  ]
}

/**
 * Les positions proposées par le modèle, au format attendu par la cartographie. Un axe
 * qu'il a omis n'y figure pas : on ne trace pas un avis qui n'a pas été donné.
 */
export function axesIA(evaluation) {
  return AXES.flatMap((a) => {
    const avis =
      evaluation.avisIA?.axes?.find((e) => e.axeId === a.id) ?? ancienAvis(evaluation.axes?.find((e) => e.axeId === a.id)?.releve)
    return avis && avis.positionProposee !== undefined ? [{ axeId: a.id, position: avis.positionProposee }] : []
  })
}

/**
 * Demande l'avis du modèle. Rend `{ avis }`, ou `{ motif }` si le service n'a rien donné.
 * `pieces` ne contient que le contenu à lire, jamais les réponses de l'analyste.
 */
export async function demanderAvis(pieces) {
  try {
    const r = await fetch('/api/releve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pieces),
      signal: AbortSignal.timeout(40_000),
    })
    const d = await r.json()
    if (!r.ok || d.indisponible) return { motif: d.motif ?? `Le service a répondu ${r.status}.` }
    return {
      avis: {
        date: new Date().toISOString(),
        modele: d.modele,
        imageLue: Boolean(d.imageLue),
        relais: d.relais,
        seuils: d.seuils ?? [],
        axes: d.axes ?? [],
      },
    }
  } catch {
    return { motif: 'Le service est injoignable.' }
  }
}

/**
 * Demande au modèle de DÉCRIRE une pièce, sans la situer sur la grille.
 *
 * Appelée depuis le recueil, avant toute évaluation. C'est le travail long —
 * regarder et écrire ce qu'on voit — que la machine prend en charge. Le travail
 * court, décider, reste entier à l'analyste : cette fonction ne renvoie jamais de
 * position, et le modèle a consigne de ne rien qualifier.
 */
export async function demanderDescription(pieces) {
  try {
    const r = await fetch('/api/releve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...pieces, mode: 'description' }),
      signal: AbortSignal.timeout(40_000),
    })
    const d = await r.json()
    if (!r.ok || d.indisponible) return { motif: d.motif ?? `Le service a répondu ${r.status}.` }
    if (!d.description) return { motif: 'Le modèle n’a rien décrit.' }
    return { description: d.description, modele: d.modele, imageLue: Boolean(d.imageLue) }
  } catch {
    return { motif: 'Le service est injoignable.' }
  }
}
