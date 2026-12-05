import { motion } from 'motion/react'
import { useWorkspace } from './WorkspaceLayout.jsx'

// L'en-tête commun aux pages de travail.
//
// Chaque vue se nomme elle-même. La barre haute, elle, ne porte plus qu'un contexte —
// l'espace et le mode —, et non plus le titre : deux `h1` par page (celui de la barre et
// celui de la vue) faisaient une structure illisible pour un lecteur d'écran, et aucune
// pour les vues qui s'étaient tues.
export function EnTetePage({ titre, description, actions, surtitre }) {
  const { sectionInfo, modeInfo } = useWorkspace()

  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
    >
      <div className="flex flex-col gap-2">
        <span className="text-sm italic" style={{ color: sectionInfo.teinte }}>
          {surtitre ?? `Espace ${sectionInfo.nom.toLowerCase()} · ${modeInfo.court}`}
        </span>
        <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">{titre}</h1>
        {description && (
          <p className="max-w-[70ch] text-sm text-muted-foreground sm:text-base">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </motion.header>
  )
}
