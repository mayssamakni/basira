import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { MODALITE_PAR_MODE } from '../../legacy/app.js'
import { EvaluationWizard } from '../lecture/EvaluationWizard.jsx'
import { useWorkspace } from './WorkspaceLayout.jsx'

// `ProfilPage` vivait ici en adaptateur autour du `ProfilScreen` du prototype du Bureau.
// L'écran est désormais écrit dans le registre de l'instrument : voir
// `src/features/profil/ProfilPage.jsx`.

function useContenu() {
  const { pid, cid, eid } = useParams()
  const { partenariats, evaluations } = useWorkspace()
  const partenariat = partenariats.partenariats.find((p) => p.id === pid)
  const contenu = partenariat?.contenus.find((c) => c.id === cid)
  const evaluation = eid ? evaluations.evaluations.find((e) => e.id === eid) : undefined
  return { pid, cid, eid, partenariat, contenu, evaluation }
}

export function EvaluationPage() {
  const { base, modeInfo, evaluations } = useWorkspace()
  const navigate = useNavigate()
  // La contestation se lit dans l'adresse : `?contestation`. Elle ne change pas la
  // grille, elle change ce que l'écran annonce — et oblige à reprendre les motifs.
  const [parametres] = useSearchParams()
  const { pid, cid, partenariat, contenu, evaluation } = useContenu()
  if (!partenariat || !contenu) return <Navigate to={`${base}/recueil`} replace />

  return (
    <EvaluationWizard
      key={`${cid}-${evaluation?.id ?? 'nouvelle'}`}
      contestation={parametres.has('contestation')}
      partenariat={partenariat}
      contenu={contenu}
      modaliteInitiale={MODALITE_PAR_MODE[modeInfo.id]}
      evaluationInitiale={evaluation}
      onEnregistrer={(donnees, choix) => {
        let id
        if (choix === 'correction' && evaluation) {
          evaluations.remplacerEvaluation(evaluation.id, donnees)
          id = evaluation.id
        } else {
          id = evaluations.enregistrerEvaluation(donnees).id
        }
        navigate(`${base}/restitution/${pid}/${cid}/${id}`)
      }}
      onAnnuler={() => navigate(-1)}
    />
  )
}
