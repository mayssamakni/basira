import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowRight, CaretRight, UserFocus } from '../../components/icons.jsx'
import { Button, Textarea, cn } from '../../legacy/app.js'
import { Tuile3D } from '../../components/brand/Tuile3D.jsx'
import { Cartographie, LegendeCartographie } from '../lecture/Cartographie.jsx'
import { entree, useMoinsDeMouvement } from '../../lib/mouvement.js'
import { TONS, restitution } from '../lecture/lecture.js'
import { EnTetePage } from '../workspace/EnTetePage.jsx'
import { useWorkspace } from '../workspace/WorkspaceLayout.jsx'

// Le profil entier d'un créateur — dernier écran encore servi par le prototype du Bureau,
// repris ici dans le registre de l'instrument : en-tête commun, vignettes de cartographie,
// éditeur de portrait.
//
// Ce que cet écran refuse, et pourquoi il le refuse par construction :
//
//   — il ne moyenne rien. Trois lectures d'un même créateur ne se fondent pas en une
//     position d'ensemble : chacune garde sa figure et sa date. Le manuscrit tient le
//     portrait pour une prose, jamais pour une moyenne, et c'est l'analyste qui l'écrit.
//   — il ne classe pas les créateurs entre eux, ni les contenus d'un créateur. L'ordre est
//     celui du dépôt.
//   — il n'affiche aucune métrique d'audience : ni abonnés, ni vues, ni engagement.
//
// La pente — centrifuge, centripète — est reprise du recueil : c'est une caractérisation
// du territoire montré, pas une note, et elle vient de ce que l'analyste a renseigné.

const date = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })


const PENTES = {
  centrifuge: 'Pente centrifuge : le territoire montré vers l’extérieur',
  centripete: 'Pente centripète : la mémoire rapportée à la communauté',
}

// Une lecture, sa figure, sa marque et sa date. La vignette ouvre la restitution : la
// figure réduite situe, elle ne remplace pas la lecture écrite.
function Vignette({ ligne, index, onOuvrir }) {
  const moins = useMoinsDeMouvement()
  const { contenu, partenariat, lecture } = ligne
  const v = restitution(lecture)
  const ton = TONS[v.ton]
  return (
    <motion.li {...entree(index, moins)}>
      <button
        type="button"
        onClick={() => onOuvrir(partenariat.id, contenu.id, lecture.id)}
        className="group flex h-full w-full flex-col gap-3 rounded-[28px] border border-border bg-white p-5 text-left transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
      >
        <span className="flex h-32 items-center justify-center">
          {lecture.recevable && lecture.axes ? (
            <Cartographie axes={lecture.axes} compact />
          ) : (
            // Un seuil franchi neutralise la cartographie : il n'y a pas de figure à
            // réduire, et la vignette le dit en mots plutôt que de dessiner un vide.
            <span className={cn('rounded-full px-3 py-1 text-sm font-medium', ton.fond, ton.texte)}>Irrecevable</span>
          )}
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-base font-semibold leading-snug text-foreground">{contenu.titre}</span>
          <span className="text-sm text-muted-foreground">
            {partenariat.marque.nom} · {date(lecture.dateEvaluation)}
          </span>
        </span>
        <span className={cn('mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold', ton.texte)}>
          Lire la restitution
          <ArrowRight weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </button>
    </motion.li>
  )
}

function ChoixCreateur({ noms, onChoisir }) {
  const moins = useMoinsDeMouvement()
  return (
    <>
      <EnTetePage
        titre="Profil entier d’un créateur"
        description="Un portrait qualitatif du rapport à l’adepte à travers ce qui a déjà été publié. Rien n’y est chiffré, rien n’y est hiérarchisé."
      />
      {noms.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-border px-6 py-14 text-center">
          <Tuile3D image="profil" className="size-24 rounded-3xl" />
          <p className="text-lg font-semibold text-foreground">Aucun créateur</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Renseignez un partenariat depuis les contenus : le portrait se dresse à partir des lectures déjà conduites.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {noms.map((nom, i) => (
            <motion.li key={nom} {...entree(i, moins)}>
              <button
                type="button"
                onClick={() => onChoisir(nom)}
                className="group flex w-full items-center gap-4 rounded-[28px] border border-border bg-white p-5 text-left transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_rgba(15,23,42,0.3)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-ink">
                  <UserFocus className="size-5" />
                </span>
                <span className="text-base font-semibold text-foreground">{nom}</span>
                <CaretRight
                  weight="bold"
                  className="ml-auto size-4 text-muted-foreground/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary"
                />
              </button>
            </motion.li>
          ))}
        </ul>
      )}
    </>
  )
}

export function ProfilPage() {
  const moins = useMoinsDeMouvement()
  const { base, partenariats, evaluations, portraits } = useWorkspace()
  const tous = partenariats.partenariats
  const noms = Array.from(new Set(tous.map((p) => p.createur.nom))).sort()
  const [choisi, setChoisi] = useState(noms.length === 1 ? noms[0] : null)
  // L'instrument est monté sous une base (`/app/`) que le routeur ajoute lui-même : toute
  // navigation passe par lui. Une adresse posée en dur rechargerait la page et perdrait
  // la base.
  const navigate = useNavigate()
  const ouvrir = (pid, cid, eid) => navigate(`${base}/restitution/${pid}/${cid}/${eid}`)

  if (!choisi || !noms.includes(choisi)) {
    return (
      <div className="flex flex-col gap-8">
        <ChoixCreateur noms={noms} onChoisir={setChoisi} />
      </div>
    )
  }

  const siens = tous.filter((p) => p.createur.nom === choisi)
  const lienProfil = siens.find((p) => p.createur.lienProfil)?.createur.lienProfil
  const pente = siens.find((p) => p.createur.pente)?.createur.pente

  // Chaque contenu déjà lu, avec sa lecture la plus récente. Les lectures antérieures
  // restent accessibles depuis la restitution elle-même : rien n'est écrasé.
  const lignes = siens.flatMap((partenariat) =>
    partenariat.contenus
      .map((contenu) => ({
        partenariat,
        contenu,
        lecture: evaluations.evaluations
          .filter((e) => e.contenuId === contenu.id)
          .sort((a, b) => b.dateEvaluation.localeCompare(a.dateEvaluation))[0],
      }))
      .filter((l) => l.lecture),
  )

  // La figure de la lecture la plus récente, montrée en grand : elle sert de repère
  // d'entrée, et sa légende rappelle qu'elle ne se lit pas en aire. Ce n'est pas une
  // synthèse des autres — c'est une lecture, datée, qui garde son contenu pour objet.
  const derniere = [...lignes]
    .filter((l) => l.lecture.recevable && l.lecture.axes)
    .sort((a, b) => b.lecture.dateEvaluation.localeCompare(a.lecture.dateEvaluation))[0]

  return (
    <div className="flex flex-col gap-10">
      <EnTetePage
        surtitre="Section créateur"
        titre={choisi}
        description={
          lignes.length === 0
            ? 'Aucun contenu examiné pour l’instant.'
            : `Portrait qualitatif à travers ${lignes.length} ${lignes.length > 1 ? 'contenus déjà examinés' : 'contenu déjà examiné'}.`
        }
        actions={
          noms.length > 1 ? (
            <Button variant="outline" size="sm" className="rounded-full" onClick={() => setChoisi(null)}>
              Changer de créateur
            </Button>
          ) : undefined
        }
      />

      {(pente || lienProfil) && (
        <div className="flex flex-wrap items-center gap-3">
          {pente && (
            <span className="rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-medium text-primary-ink">{PENTES[pente]}</span>
          )}
          {lienProfil && (
            <a
              href={lienProfil}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Voir le profil
              <ArrowRight weight="bold" className="size-4" />
            </a>
          )}
        </div>
      )}

      {lignes.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-border px-6 py-14 text-center">
          <Tuile3D image="profil" className="size-24 rounded-3xl" />
          <p className="text-lg font-semibold text-foreground">Aucun contenu examiné</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Les lectures de ce créateur apparaîtront ici, chacune avec sa figure et sa date.
          </p>
          <Button asChild className="rounded-full">
            <Link to={`${base}/recueil`}>Aller aux contenus</Link>
          </Button>
        </div>
      ) : (
        <>
          {derniere && (
            <motion.section {...entree(0, moins)} className="flex flex-col gap-5">
              <header className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">La lecture la plus récente</h2>
                <p className="text-sm text-muted-foreground">
                  {derniere.contenu.titre} · {date(derniere.lecture.dateEvaluation)}. Une lecture, pas une synthèse : les autres
                  gardent leur figure propre, plus bas.
                </p>
              </header>
              <div className="grid items-center gap-6 rounded-[28px] border border-border bg-white p-6 sm:p-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
                <Cartographie axes={derniere.lecture.axes} />
                <LegendeCartographie axes={derniere.lecture.axes} />
              </div>
            </motion.section>
          )}

          <section className="flex flex-col gap-4">
            <header className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">Les contenus examinés</h2>
              <p className="text-sm text-muted-foreground">
                Chaque vignette garde sa figure et sa date, et ouvre la restitution entière. Aucune n’est agrégée aux autres.
              </p>
            </header>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {lignes.map((ligne, i) => (
                <Vignette key={ligne.contenu.id} ligne={ligne} index={i} onOuvrir={ouvrir} />
              ))}
            </ul>
          </section>
        </>
      )}

      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <header className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Portrait</h2>
          <p className="max-w-[70ch] text-sm text-muted-foreground">
            La lecture d’ensemble, en prose : le rapport à l’adepte que ces contenus dessinent pris ensemble. Un portrait, jamais une
            moyenne — l’instrument ne l’écrit pas à votre place et ne le calcule pas.
          </p>
        </header>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-foreground">Portrait qualitatif</span>
          <Textarea
            rows={6}
            value={portraits.portraits[choisi] ?? ''}
            onChange={(e) => portraits.definirPortrait(choisi, e.target.value)}
            placeholder="Écrire le portrait qualitatif de ce créateur…"
          />
        </label>
        <p className="text-sm text-muted-foreground">
          Le portrait reste dans ce navigateur, avec le reste du dossier. Aucun serveur ne le détient.
        </p>
      </section>
    </div>
  )
}
