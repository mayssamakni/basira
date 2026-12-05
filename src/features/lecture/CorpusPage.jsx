import { ArrowRight } from '../../components/icons.jsx'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { AXES, Button, cn } from '../../legacy/app.js'
import { entree, useMoinsDeMouvement } from '../../lib/mouvement.js'
import { Tuile3D } from '../../components/brand/Tuile3D.jsx'
import { useWorkspace } from '../workspace/WorkspaceLayout.jsx'
import { EnTetePage } from '../workspace/EnTetePage.jsx'
import { SEUILS_RUPTURE, TONS, etat, imageContenu, tonPosition, restitution } from './lecture.js'

// Les lectures ne se classent pas par qualité : elles se distinguent par leur nature,
// recevable ou non. Aucun rangement du mieux au moins bien.
const FILTRES = [
  { id: 'tous', label: 'Toutes' },
  { id: 'lecture', label: 'Cartographiées' },
  { id: 'veto', label: 'Irrecevables' },
]

function Puces({ e }) {
  const puces = e.recevable
    ? AXES.map((a) => e.axes?.find((x) => x.axeId === a.id)).filter(Boolean).map((x) => ({ id: x.axeId, texte: etat(x.axeId, x.position), ton: tonPosition(x.position) }))
    : e.seuils.filter((s) => s.franchi).map((s) => ({ id: s.seuilId, texte: SEUILS_RUPTURE[s.seuilId].court, ton: 'veto' }))
  return (
    <span className="flex flex-wrap gap-1.5">
      {puces.map((p) => (
        <span key={p.id} className={cn('rounded-full px-2.5 py-1 text-xs font-medium', TONS[p.ton].fond, TONS[p.ton].texte)}>
          {p.texte}
        </span>
      ))}
    </span>
  )
}

function Carte({ to, e, contenu, index }) {
  const moins = useMoinsDeMouvement()
  const v = restitution(e)
  const ton = TONS[v.ton]
  return (
    <motion.li
      {...entree(index, moins)}
    >
      <Link
        to={to}
        className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-border bg-white transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
      >
        <div className="relative">
          <Tuile3D
            image={imageContenu(contenu)}
            teinte={ton.hex}
            className="h-36"
            imgClassName="w-24 group-hover:-translate-y-2 group-hover:-rotate-6 group-hover:scale-110"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-foreground">{v.titre}</span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <span className="text-base font-semibold leading-snug text-foreground">{contenu.titre}</span>
          <Puces e={e} />
          <span className={cn('mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold', ton.texte)}>
            Lire la restitution
            <ArrowRight weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.li>
  )
}

export function CorpusPage() {
  const { base, partenariats, evaluations } = useWorkspace()
  const [filtre, setFiltre] = useState('tous')

  const derniere = {}
  for (const e of evaluations.evaluations) if (!derniere[e.contenuId] || e.dateEvaluation > derniere[e.contenuId].dateEvaluation) derniere[e.contenuId] = e

  const tous = partenariats.partenariats.flatMap((p) => p.contenus.filter((c) => derniere[c.id]).map((c) => ({ p, c, e: derniere[c.id], ton: restitution(derniere[c.id]).ton })))
  const visibles = tous.filter((r) => filtre === 'tous' || r.ton === filtre)
  const groupes = partenariats.partenariats.map((p) => ({ p, lignes: visibles.filter((r) => r.p.id === p.id) })).filter((g) => g.lignes.length)

  return (
    <div className="flex flex-col gap-8">
      {/* La mention « la couleur donne le verdict » reste retirée : la partie IV du
          manuscrit (page 201) interdit l'indicateur coloré qui prendrait valeur de
          verdict. Le titre, lui, revient : la barre haute ne porte plus que le contexte. */}
      <EnTetePage
        titre="Corpus"
        description={
          tous.length === 0
            ? 'Aucune lecture pour l’instant.'
            : `${tous.length} ${tous.length > 1 ? 'contenus lus' : 'contenu lu'}. Chaque carte ouvre le détail d’une restitution.`
        }
      />

      {tous.length > 0 && (
        <div role="tablist" aria-label="Filtrer le corpus" className="flex flex-wrap gap-2">
          {FILTRES.map((f) => {
            const actif = filtre === f.id
            const n = f.id === 'tous' ? tous.length : tous.filter((r) => r.ton === f.id).length
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={actif}
                onClick={() => setFiltre(f.id)}
                className={cn(
                  'inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-300',
                  actif ? 'bg-foreground text-white' : 'bg-[#eef1f5] text-foreground/75 hover:bg-[#e3e7ed]',
                )}
              >
                {f.id !== 'tous' && <span className={cn('size-2.5 rounded-full', TONS[f.id].plein)} />}
                {f.label}
                <span className={cn('tabular-nums', actif ? 'text-white/60' : 'text-muted-foreground')}>{n}</span>
              </button>
            )
          })}
        </div>
      )}

      {groupes.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-border px-6 py-14 text-center">
          <Tuile3D image="file-text" className="size-24 rounded-3xl" />
          <p className="text-lg font-semibold text-foreground">{tous.length ? 'Aucune lecture dans ce filtre' : 'Rien à afficher pour l’instant'}</p>
          <p className="max-w-sm text-sm text-muted-foreground">Évaluez un contenu depuis la page Contenus : sa restitution apparaîtra ici.</p>
          <Button asChild className="rounded-full">
            <Link to={`${base}/recueil`}>Aller aux contenus</Link>
          </Button>
        </div>
      ) : (
        groupes.map(({ p, lignes }) => (
          <section key={p.id} aria-label={`${p.createur.nom} × ${p.marque.nom}`} className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">
              {p.createur.nom} <span className="text-muted-foreground">×</span> {p.marque.nom}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {lignes.map(({ c, e }, i) => (
                <Carte key={e.id} index={i} e={e} contenu={c} to={`${base}/restitution/${p.id}/${c.id}/${e.id}`} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  )
}
