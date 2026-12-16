import { ArrowRight, CaretDown } from '../../components/icons.jsx'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ArchiveActions, Button, IconPlus } from '../../legacy/app.js'
import { imageContenu } from '../lecture/lecture.js'
import { useWorkspace } from '../workspace/WorkspaceLayout.jsx'
import { EnTetePage } from '../workspace/EnTetePage.jsx'
import { PartenaireForm } from './PartenaireForm.jsx'
import { PartenariatItem } from './PartenariatItem.jsx'

const INTRO = {
  marque: 'Ajoutez le créateur avec qui vous voulez travailler et les contenus à vérifier. Chaque contenu reçoit ensuite son évaluation.',
  createur: 'Ajoutez vos publications, seules ou avec une marque. Chaque contenu reçoit ensuite son évaluation.',
}

export function RecueilPage() {
  const { base, section, partenariats: api, evaluations: evals } = useWorkspace()
  const [creation, setCreation] = useState(false)
  const { partenariats } = api

  const lectures = {}
  for (const e of evals.evaluations) (lectures[e.contenuId] ??= []).push(e)
  const nbContenus = partenariats.reduce((n, p) => n + p.contenus.length, 0)
  const suivant = partenariats.flatMap((p) => p.contenus.filter((c) => !lectures[c.id]).map((c) => ({ p, c })))[0]

  const image = suivant ? imageContenu(suivant.c) : nbContenus > 0 ? 'star' : 'folder'

  return (
    <div className="flex flex-col gap-8">
      {/* La barre haute ne porte plus de titre, seulement le contexte : chaque vue se
          nomme donc elle-même, et les trois pages de travail ont le même en-tête. */}
      <EnTetePage titre="Contenus" description={INTRO[section]} />

      {/* Carte « À faire maintenant » : dégradé bleu avec relief, plus compacte, sans les
          étapes cochées (qui doublaient la barre d'étapes du haut). Le surtitre « À faire
          maintenant » est en italique minuscules, en cohérence avec la page 209 du
          manuscrit (pas de capitales qui somment, pas de graisses qui appuient). */}
      <section
        aria-label="À faire maintenant"
        className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-primary via-primary to-primary-ink text-primary-foreground shadow-[0_18px_40px_-16px_rgba(10,109,214,0.5),0_6px_14px_-6px_rgba(10,109,214,0.3)]"
      >
        <motion.img
          key={image}
          src={`/3d/${image}.webp`}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: 24, rotate: -12 }}
          animate={{ opacity: 0.95, y: [0, -10, 0], rotate: [-8, 0, -8] }}
          transition={{ opacity: { duration: 0.6 }, y: { duration: 7, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
          className="pointer-events-none absolute -right-2 top-2 w-24 select-none drop-shadow-[0_18px_26px_rgba(0,0,0,0.35)] sm:right-8 sm:top-5 sm:w-28"
        />
        <div className="relative flex flex-col items-start gap-4 p-5 pr-24 sm:p-6 sm:pr-44">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-sm italic text-white/75">À faire maintenant</span>
            {suivant ? (
              <>
                <p className="text-lg font-semibold tracking-tight sm:text-xl">Évaluer « {suivant.c.titre} »</p>
                <p className="text-sm text-white/75">
                  {suivant.p.createur.nom} × {suivant.p.marque.nom}
                </p>
              </>
            ) : nbContenus > 0 ? (
              <p className="text-xl font-semibold tracking-tight">Tous vos contenus sont évalués</p>
            ) : (
              <p className="text-xl font-semibold tracking-tight">Ajouter votre premier partenariat</p>
            )}
          </div>
          {suivant ? (
            <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-white/90">
              <Link to={`${base}/evaluation/${suivant.p.id}/${suivant.c.id}`}>
                Commencer l’évaluation
                <ArrowRight weight="bold" />
              </Link>
            </Button>
          ) : nbContenus > 0 ? (
            <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-white/90">
              <Link to={`${base}/corpus`}>
                Voir le corpus
                <ArrowRight weight="bold" />
              </Link>
            </Button>
          ) : (
            <Button size="lg" className="rounded-full bg-white text-primary hover:bg-white/90" onClick={() => setCreation(true)}>
              <IconPlus />
              Ajouter un partenariat
            </Button>
          )}
        </div>
      </section>

      <section aria-label="Vos partenariats" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-foreground">
            Vos partenariats <span className="font-normal text-muted-foreground">({partenariats.length})</span>
          </h2>
          {!creation && (
            <Button variant="outline" onClick={() => setCreation(true)}>
              <IconPlus />
              Ajouter un partenariat
            </Button>
          )}
        </div>

        {creation && (
          <PartenaireForm
            onCreer={(v) => {
              api.ajouterPartenariat(v)
              setCreation(false)
            }}
            onAnnuler={() => setCreation(false)}
          />
        )}

        {partenariats.length === 0 && !creation && (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border px-6 py-14 text-center">
            <p className="text-lg font-semibold text-foreground">Aucun partenariat pour l’instant</p>
            <p className="max-w-sm text-sm text-muted-foreground">Un partenariat, c’est un créateur et une marque qui travaillent ensemble.</p>
          </div>
        )}

        {partenariats.map((p) => (
          <PartenariatItem
            key={p.id}
            base={base}
            partenariat={p}
            lectures={lectures}
            onAjouterContenu={(c) => api.ajouterContenu(p.id, c)}
            onModifierContenu={(cid, champs) => api.modifierContenu(p.id, cid, champs)}
            onRetirerContenu={(cid) => {
              api.supprimerContenu(p.id, cid)
              evals.supprimerEvaluationsPourContenu(cid)
            }}
            onRetirer={() => api.supprimerPartenariat(p.id)}
          />
        ))}
      </section>

      <details className="group rounded-3xl border border-border">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 text-sm font-semibold text-foreground">
          Sauvegarder ou importer vos données
          <CaretDown weight="bold" className="size-4 transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <div className="flex flex-col gap-4 border-t border-border px-6 py-5">
          <p className="text-sm text-muted-foreground">
            Tout est enregistré dans ce navigateur. Exportez un fichier pour le garder ou le transmettre, importez en un pour reprendre un travail.
          </p>
          <ArchiveActions
            onArchiveAppliquee={() => {
              api.recharger()
              evals.recharger()
            }}
          />
        </div>
      </details>

      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">L’adepte</span>, c’est la personne qui suit le créateur. Chaque évaluation se fait en son nom.
      </p>
    </div>
  )
}
