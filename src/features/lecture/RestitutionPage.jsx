import { ArrowLeft, ArrowsClockwise, CaretDown, ListBullets, PencilSimple, Printer } from '../../components/icons.jsx'
import { useState } from 'react'
import { motion } from 'motion/react'
import { Link, Navigate, useParams } from 'react-router'
import { AXES, Button, LIBELLES_CLIMAT, Textarea, cadrageAdresse, cn } from '../../legacy/app.js'
import { Tuile3D } from '../../components/brand/Tuile3D.jsx'
import { Cartographie, LegendeCartographie } from './Cartographie.jsx'
import { entree, useMoinsDeMouvement } from '../../lib/mouvement.js'
import { useVisuel } from '../../lib/useVisuel.js'
import { useWorkspace } from '../workspace/WorkspaceLayout.jsx'
import { SEUILS_RUPTURE, QUESTIONS, TONS, libelles, tonPosition, restitution } from './lecture.js'
import { BadgeStatut, SourceAvis } from './ComparaisonIA.jsx'
import { axesIA, comparer } from './comparaison.js'

const date = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

function Titre({ children, aide }) {
  return (
    <header className="flex flex-col gap-1">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{children}</h2>
      {aide && <p className="text-sm text-muted-foreground">{aide}</p>}
    </header>
  )
}

/** L'avis du modèle sous la réponse de l'analyste : qui a dit quoi doit se lire d'un coup d'œil. */
function AvisIA({ l }) {
  if (!l?.avis) return null
  return (
    <div className="flex flex-col gap-1 rounded-2xl bg-primary-soft p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-foreground">Avis de l’IA</span>
        <BadgeStatut statut={l.statut} />
      </div>
      <p className="text-[15px] font-semibold text-primary-ink">{l.avis.nom}</p>
      {l.avis.raison && <p className="text-sm leading-relaxed text-foreground/75">{l.avis.raison}</p>}
      {l.statut === 'ecart' && l.decision === 'gardee' && <p className="text-xs text-muted-foreground">L’analyste a gardé sa réponse.</p>}
      {l.initiale && <p className="text-xs text-muted-foreground">Réponse changée après cet avis. Première réponse : {l.initiale}.</p>}
    </div>
  )
}

function CarteQuestion({ axe, x, index, reco, onReco, comparaison }) {
  const moins = useMoinsDeMouvement()
  const q = QUESTIONS[axe.id]
  const ton = TONS[tonPosition(x.position)]
  return (
    <motion.article {...entree(index + 1, moins)} className="group flex flex-col overflow-hidden rounded-[28px] border border-border bg-white">
      <Tuile3D
        image={q.image}
        teinte={ton.hex}
        className="h-32"
        imgClassName="w-24 group-hover:-translate-y-1.5 group-hover:-rotate-6 group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">{q.titre}</p>
          <p className={cn('text-2xl font-semibold tracking-tight', ton.texte)}>
            {x.position === null ? 'Impossible à trancher' : libelles(axe.id)[x.position]}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-foreground">Pourquoi</span>
          <p className="text-[15px] leading-relaxed text-foreground/75">{x.justification}</p>
          {x.climatCollectif?.length > 0 && (
            <p className="text-sm text-muted-foreground">Ambiance : {x.climatCollectif.map((c) => LIBELLES_CLIMAT[c]).join(', ')}</p>
          )}
        </div>
        <AvisIA l={comparaison} />
        <label className="mt-auto flex flex-col gap-1.5 rounded-2xl bg-[#f4f6f9] p-4">
          <span className="text-sm font-semibold text-foreground">À changer</span>
          <Textarea
            rows={1}
            value={reco}
            onChange={(e) => onReco(e.target.value)}
            placeholder="Rien sur ce point. Écrivez une piste si besoin."
            className="min-h-[3rem] resize-none border-0 bg-transparent p-0 text-[15px] shadow-none [field-sizing:content] focus-visible:ring-0"
          />
        </label>
      </div>
    </motion.article>
  )
}

function CarteLigne({ s, index, comparaison }) {
  const moins = useMoinsDeMouvement()
  const l = SEUILS_RUPTURE[s.seuilId]
  const ton = TONS[s.franchi ? 'veto' : 'neutre']
  return (
    <motion.li {...entree(index + 1, moins)} className="group flex gap-4 rounded-[28px] border border-border bg-white p-4 sm:p-5">
      <Tuile3D image={l.image} teinte={ton.hex} className="size-16 rounded-2xl sm:size-20" imgClassName="group-hover:-rotate-6 group-hover:scale-105" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-base font-semibold text-foreground">{l.titre}</span>
          <span className={cn('rounded-full px-3 py-1 text-sm font-semibold text-white', ton.plein)}>{s.franchi ? 'Oui, franchie' : 'Non'}</span>
        </div>
        {s.justification && <p className="text-sm leading-relaxed text-foreground/70">{s.justification}</p>}
        <AvisIA l={comparaison} />
      </div>
    </motion.li>
  )
}

// La figure de l'analyste, et celle du modèle sur demande. Éteinte au départ : la première
// chose que l'écran montre est la lecture humaine, seule. Sans avis enregistré, rien n'est
// proposé — l'écran dit plus bas qu'aucun avis n'existe.
function Figure({ ev }) {
  const [montrerIA, setMontrerIA] = useState(false)
  const avis = axesIA(ev)
  const trace = montrerIA ? avis : undefined
  return (
    <div className="grid items-center gap-6 rounded-[28px] border border-border bg-white p-6 sm:p-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <div className="flex flex-col items-center gap-4">
        <Cartographie axes={ev.axes} axesIA={trace} />
        {trace && (
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-foreground">
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="size-3 rounded-full bg-primary" />
              Analyste
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="size-3 bg-muted-foreground" />
              IA
            </li>
          </ul>
        )}
        {avis.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            /* `size="sm"` donne 36 px de haut : sous le minimum tactile de 44 px, mesuré
               sur un écran de 375 px. La hauteur est forcée ici plutôt que dans le
               composant, pour ne pas déplacer toutes les autres touches de l'instrument. */
            className="min-h-11 rounded-full print:hidden"
            onClick={() => setMontrerIA(!montrerIA)}
          >
            {montrerIA ? 'Masquer le tracé de l’IA' : 'Afficher le tracé de l’IA'}
          </Button>
        )}
      </div>
      <LegendeCartographie axes={ev.axes} axesIA={trace} />
    </div>
  )
}

export function RestitutionPage() {
  const moins = useMoinsDeMouvement()
  const { pid, cid, eid } = useParams()
  const { base, section, modeInfo, partenariats, evaluations } = useWorkspace()
  const partenariat = partenariats.partenariats.find((p) => p.id === pid)
  const contenu = partenariat?.contenus.find((c) => c.id === cid)
  const ev = evaluations.evaluations.find((e) => e.id === eid)
  if (!partenariat || !contenu || !ev) return <Navigate to={`${base}/recueil`} replace />

  const v = restitution(ev)
  const ton = TONS[v.ton]
  const visuel = useVisuel(contenu.id)
  const reco = ev.recommandations ?? []
  const texteReco = (id) => reco.find((r) => r.axeId === id)?.texte ?? ''
  const changerReco = (id, texte) =>
    evaluations.mettreAJourEvaluation(ev.id, {
      recommandations: [...reco.filter((r) => r.axeId !== id), ...(texte.trim() ? [{ axeId: id, texte }] : [])],
    })
  const autres = evaluations.evaluations.filter((e) => e.contenuId === cid && e.id !== ev.id)
  const complet = ev.recevable && ev.axes
  const lignes = comparer(ev)
  const comparaison = (id) => lignes.find((l) => l.id === id)

  return (
    <div className="flex flex-col gap-10">
      <motion.header {...entree(0, moins)} className="relative isolate overflow-hidden rounded-[28px] text-white" style={{ backgroundColor: ton.hex }}>
        <motion.img
          src={`/3d/${v.image}.webp`}
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -10, 0], rotate: [-6, 0, -6] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-3 top-3 w-24 select-none opacity-95 mix-blend-luminosity drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)] sm:right-10 sm:top-1/2 sm:w-40 sm:-translate-y-1/2"
        />
        <div className="relative flex flex-col gap-8 p-6 pr-28 sm:p-8 sm:pr-60">
          <div className="flex flex-col gap-2">
            <span className="text-sm italic text-white/75">Restitution</span>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{v.titre}</h1>
            <p className="text-lg text-white/90">{v.phrase}</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-base font-medium">{contenu.titre}</p>
            <p className="text-sm text-white/75">
              {partenariat.createur.nom} × {partenariat.marque.nom} · {ev.modalite === 'diagnostic' ? 'Déjà publié' : 'En projet'} ·{' '}
              {date(ev.dateEvaluation)}
              {ev.analyste ? ` · ${ev.analyste}` : ''}
            </p>
          </div>
        </div>
      </motion.header>

      {/* Le visuel analysé, repris dans le dossier et à l'impression : la figure se lit à
          côté de ce qu'elle décrit. */}
      {visuel && (
        <motion.figure {...entree(0, moins)} className="flex flex-col gap-2">
          <img
            src={visuel}
            alt={`Visuel de ${contenu.titre}`}
            className="w-full max-w-2xl rounded-[24px] border border-border object-contain"
          />
          <figcaption className="text-sm text-muted-foreground">
            {contenu.titre}
            {contenu.urlOuFichier && (
              <>
                {' · '}
                <a href={contenu.urlOuFichier} target="_blank" rel="noreferrer" className="text-primary hover:underline print:hidden">
                  Voir le contenu en ligne
                </a>
              </>
            )}
          </figcaption>
        </motion.figure>
      )}

      {/* La cartographie triadique elle-même. L'écran s'intitulait « Cartographie de la
          cohérence » et n'en dessinait aucune : la figure ne vivait que dans une vignette
          de l'écran profil, héritée du prototype. Elle est ici, à sa place, et sa légende
          déclare la règle de lecture — centre, extérieur — en même temps qu'elle refuse la
          lecture en aire. Un seuil franchi la neutralise : la section n'est pas rendue. */}
      {complet && (
        <motion.section {...entree(1, moins)} className="flex flex-col gap-5">
          <Titre aide="Trois plans, une figure. Elle situe le contenu ; elle ne le juge pas.">La figure</Titre>
          <Figure key={ev.id} ev={ev} />
        </motion.section>
      )}

      {complet && (
        <section className="flex flex-col gap-4">
          <Titre aide="Les trois axes se lisent sur la même palette bleue. Aucune couleur ne code un verdict : la figure se décrit, elle ne se juge pas.">Les trois réponses</Titre>
          <div className="grid gap-4 lg:grid-cols-3">
            {AXES.map((a, i) => {
              const x = ev.axes.find((e) => e.axeId === a.id)
              return x && <CarteQuestion key={a.id} axe={a} x={x} index={i} reco={texteReco(a.id)} onReco={(t) => changerReco(a.id, t)} comparaison={comparaison(a.id)} />
            })}
          </div>
        </section>
      )}

      <section className="flex flex-col gap-4">
        <Titre aide={complet ? 'Aucun n’est franchi : le contenu peut être examiné.' : 'Un seuil est franchi : les trois questions ne sont pas posées.'}>
          Les deux seuils
        </Titre>
        <ul className="grid gap-4 md:grid-cols-2">
          {ev.seuils.map((s, i) => (
            <CarteLigne key={s.seuilId} s={s} index={i} comparaison={comparaison(s.seuilId)} />
          ))}
        </ul>
      </section>

      {ev.syntheseCoherence && (
        <section className="flex flex-col gap-4">
          <Titre>Lecture d’ensemble</Titre>
          <p className="rounded-[28px] bg-[#f4f6f9] p-6 text-[15px] leading-relaxed text-foreground/80">{ev.syntheseCoherence}</p>
        </section>
      )}

      {/* Le lecteur doit savoir si un modèle a été consulté, et lequel. */}
      {ev.avisIA ? (
        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            L’analyste a répondu avant l’IA, qui a lu le contenu sans voir ses réponses. Les réponses qui comptent sont celles de l’analyste.
          </p>
          <SourceAvis avis={ev.avisIA} />
        </div>
      ) : (
        !lignes.some((l) => l.avis) && <p className="text-sm text-muted-foreground">Aucun avis de l’IA n’est enregistré avec cette lecture.</p>
      )}

      <p className="text-sm text-muted-foreground">{cadrageAdresse(section, ev.recevable)}</p>

      {autres.length > 0 && (
        <details className="group rounded-[28px] border border-border print:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 text-sm font-semibold text-foreground">
            Autres évaluations de ce contenu ({autres.length})
            <CaretDown weight="bold" className="size-4 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <ul className="flex flex-col border-t border-border">
            {autres.map((e) => {
              const w = restitution(e)
              return (
                <li key={e.id}>
                  <Link to={`${base}/restitution/${pid}/${cid}/${e.id}`} className="flex items-center gap-3 px-6 py-3 text-sm hover:bg-[#f4f6f9]">
                    <span className={cn('size-2.5 rounded-full', TONS[w.ton].plein)} />
                    <span className="font-medium text-foreground">{w.titre}</span>
                    <span className="ml-auto text-muted-foreground">
                      {date(e.dateEvaluation)}
                      {e.analyste ? ` · ${e.analyste}` : ''}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </details>
      )}

      <div className="sticky bottom-3 z-30 flex items-center gap-1 rounded-full border border-border bg-white/95 p-2 shadow-lg backdrop-blur sm:gap-2 print:hidden">
        <Button asChild variant="ghost" size="sm" className="rounded-full">
          <Link to={`${base}/${modeInfo.contenus}`}>
            <ArrowLeft />
            <span className="max-sm:sr-only">Retour</span>
          </Link>
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full" onClick={() => window.print()}>
          <Printer />
          <span className="sr-only">Imprimer</span>
        </Button>
        <Button asChild variant="ghost" size="sm" className="rounded-full">
          <Link to={`${base}/evaluation/${pid}/${cid}/${ev.id}`}>
            <PencilSimple />
            <span className="max-sm:sr-only">Corriger</span>
          </Link>
        </Button>
        {/* Contester : la même lecture se rouvre, mais signalée comme contestée. Le
            créateur ou la marque n'écrit pas la grille à la place de l'analyste — il
            oblige à la reprendre et à réécrire les motifs devant son objection. */}
        <Button asChild variant="ghost" size="sm" className="rounded-full">
          <Link to={`${base}/evaluation/${pid}/${cid}/${ev.id}?contestation`}>
            <ArrowsClockwise />
            <span className="max-sm:sr-only">Contester</span>
          </Link>
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <Link to={`${base}/corpus`}>
              <ListBullets />
              <span className="max-sm:sr-only">Toutes les restitutions</span>
            </Link>
          </Button>
          {/* Aucune relance : la lecture finie, l'instrument se retire. Il ne propose
              ni le contenu suivant ni quoi que ce soit d'autre à faire — seule la
              clôture reste offerte. */}
          <Button asChild size="sm" className="rounded-full">
            <Link to={`${base}/${modeInfo.contenus === 'profil' ? 'profil' : 'corpus'}`}>Terminer</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
