import { motion, useReducedMotion } from 'motion/react'
import { Link, useNavigate } from 'react-router'
import { ArrowRight, ChartPolar, ListChecks, ShieldCheck, Signature, Stack, Tray } from '../../components/icons.jsx'
import { AXES, cn } from '../../legacy/app.js'
import { QUESTIONS, SEUILS_RUPTURE, libelles } from '../lecture/lecture.js'
import { useSession } from '../acces/useSession.js'
import { useWorkspace } from '../workspace/WorkspaceLayout.jsx'
import { EnTetePage } from '../workspace/EnTetePage.jsx'

const courbe = [0.22, 1, 0.36, 1]

/**
 * Dénombre, pour un axe, les lectures recevables arrêtées à chacune de ses positions
 * nommées. Un dénombrement, jamais une moyenne : les positions ne sont pas des valeurs
 * qu'on pourrait additionner, et aucune n'est meilleure qu'une autre.
 */
function repartition(evaluations, axeId) {
  const noms = libelles(axeId)
  const rangees = noms.map((nom, valeur) => ({ cle: String(valeur), nom, compte: 0 }))
  if (axeId === 'psychologique') rangees.push({ cle: 'indeterminable', nom: 'Impossible à trancher', compte: 0 })

  for (const e of evaluations) {
    if (!e.recevable) continue
    const axe = e.axes?.find((a) => a.axeId === axeId)
    if (!axe) continue
    const cle = axe.position === null || axe.position === undefined ? 'indeterminable' : String(axe.position)
    const rangee = rangees.find((r) => r.cle === cle)
    if (rangee) rangee.compte += 1
  }
  return rangees
}

// Un compte, et ce qu'il compte. Aucune teinte ne distingue ces pastilles l'une de
// l'autre : un chiffre élevé n'est ici ni bon ni mauvais, et le colorer le laisserait
// croire. Chacune mène à l'écran où le chiffre se vérifie — un tableau de bord dont les
// chiffres ne conduisent nulle part est une affiche, pas un instrument.
function Pastille({ icone: Icone, libelle, valeur, precision, index, to }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.05 * index, ease: courbe }}
      className="min-w-0"
    >
      <Link
        to={to}
        className="group flex h-full min-w-0 flex-col gap-1 rounded-2xl border border-black/[0.06] bg-[#f7f9fb] p-4 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary-soft/40 focus-visible:ring-4 focus-visible:ring-primary/15"
      >
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Icone className="size-4 shrink-0 text-primary/70" />
          <span className="truncate text-xs">{libelle}</span>
        </span>
        <span className="text-3xl font-semibold leading-none tabular-nums text-foreground">{valeur}</span>
        <span className="mt-0.5 text-xs leading-snug text-muted-foreground">{precision}</span>
      </Link>
    </motion.li>
  )
}

// Petit multiple : un panneau par axe, les trois à la même échelle.
//
// Barres d'un seul bleu, du premier au dernier rang. La charte interdit qu'une couleur
// code une position, et un dégradé du clair au foncé serait exactement cela : ce qui
// distingue les rangs est leur nom, écrit en entier, et le nombre à droite.
function PanneauAxe({ axeId, rangees, maximum, delai }) {
  const reduit = useReducedMotion()
  const total = rangees.reduce((n, r) => n + r.compte, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delai, ease: courbe }}
      className="flex min-w-0 flex-col gap-3 rounded-2xl border border-black/[0.06] bg-white p-5"
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-xs italic text-primary-ink/70">{QUESTIONS[axeId].court}</span>
        <h3 className="text-sm font-semibold text-foreground">{QUESTIONS[axeId].titre}</h3>
      </div>

      {total === 0 ? (
        <p className="py-3 text-xs italic text-muted-foreground">
          Aucune lecture recevable n’a encore situé un contenu sur cet axe.
        </p>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {rangees.map((rangee, i) => (
            <li key={rangee.cle} className="grid grid-cols-[minmax(0,1fr)_1.75rem] items-center gap-x-3 gap-y-1">
              <span className="truncate text-xs text-muted-foreground" title={rangee.nom}>
                {rangee.nom}
              </span>
              <span className="text-right text-xs tabular-nums text-foreground">{rangee.compte}</span>
              <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-black/[0.06]" aria-hidden="true">
                <motion.span
                  initial={reduit ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: delai + 0.08 * i, ease: courbe }}
                  style={{
                    width: `${Math.max((rangee.compte / maximum) * 100, rangee.compte > 0 ? 4 : 0)}%`,
                    transformOrigin: 'left center',
                  }}
                  className="block h-full rounded-full bg-primary"
                />
              </span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-auto pt-1 text-xs text-muted-foreground">
        {total === 0 ? '—' : `${total} lecture${total > 1 ? 's' : ''} située${total > 1 ? 's' : ''} sur cet axe`}
      </p>
    </motion.div>
  )
}

function Section({ titre, aide, delai = 0, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: delai, ease: courbe }}
      className="flex min-w-0 flex-col gap-4"
    >
      <div className="flex flex-col gap-1 border-b border-black/[0.07] pb-3">
        <h2 className="text-lg font-semibold text-foreground">{titre}</h2>
        {aide && <p className="max-w-[62ch] text-sm text-muted-foreground">{aide}</p>}
      </div>
      {children}
    </motion.section>
  )
}

const dateLisible = (iso) => new Date(iso).toLocaleDateString('fr-FR')

// Tableau de bord — l'état du dossier, et rien de plus.
//
// Ce que cet écran compte : des pièces déposées, des lectures conduites, des contenus
// qui attendent encore. Ce qu'il ne fait jamais : agréger les axes en un score, moyenner
// des positions, classer des créateurs, afficher une métrique d'audience. Les seuils y
// sont dénombrés à part des axes, comme la grille l'impose : un veto ne se fond pas dans
// une statistique.
export function TableauBordPage() {
  const { base, modeInfo, partenariats, evaluations } = useWorkspace()
  const compte = useSession()
  const navigate = useNavigate()

  const listePartenariats = partenariats.partenariats
  const listeEvaluations = evaluations.evaluations

  const contenus = listePartenariats.flatMap((p) => p.contenus.map((c) => ({ partenariat: p, contenu: c })))
  const lectureParContenu = new Map()
  for (const e of listeEvaluations) lectureParContenu.set(e.contenuId, (lectureParContenu.get(e.contenuId) ?? 0) + 1)

  const enAttente = contenus.filter(({ contenu }) => !lectureParContenu.has(contenu.id))
  const arretees = listeEvaluations.filter((e) => !e.recevable)
  const signees = compte
    ? listeEvaluations.filter((e) => (e.analyste ?? '').trim().toLowerCase() === compte.nom.trim().toLowerCase()).length
    : 0

  const seuils = Object.entries(SEUILS_RUPTURE).map(([id, s]) => ({
    id,
    ...s,
    compte: listeEvaluations.filter((e) => e.seuils?.some((x) => x.seuilId === id && x.franchi)).length,
  }))

  const repartitions = AXES.map((a) => ({ axeId: a.id, rangees: repartition(listeEvaluations, a.id) }))
  const maximum = Math.max(1, ...repartitions.flatMap((r) => r.rangees.map((x) => x.compte)))

  // Une lecture dont le contenu a été retiré depuis n'a plus d'adresse à ouvrir : elle ne
  // figure pas dans les listes ci-dessous.
  const lectures = [...listeEvaluations]
    .sort((a, b) => b.dateEvaluation.localeCompare(a.dateEvaluation))
    .flatMap((evaluation) => {
      const partenariat = listePartenariats.find((p) => p.id === evaluation.partenariatId)
      const contenu = partenariat?.contenus.find((c) => c.id === evaluation.contenuId)
      return partenariat && contenu ? [{ evaluation, partenariat, contenu }] : []
    })

  const vide = contenus.length === 0 && listeEvaluations.length === 0

  const ouvrir = (pid, cid, eid) => navigate(`${base}/restitution/${pid}/${cid}/${eid}`)

  return (
    <div className="flex flex-col gap-10">
      <EnTetePage
        titre="Tableau de bord"
        description={
          <>
            L’état du dossier : ce qui a été déposé, ce qui a été lu, ce qui attend encore une lecture. Aucun score,
            aucune moyenne, aucun classement — l’instrument compte des gestes, il n’en note aucun.
            {compte && (
              <>
                {' '}
                <span className="text-foreground">
                  {signees === 0
                    ? 'Aucune lecture ne porte encore votre signature.'
                    : `${signees} lecture${signees > 1 ? 's' : ''} porte${signees > 1 ? 'nt' : ''} votre signature.`}
                </span>
              </>
            )}
          </>
        }
        actions={
          !vide && (
            <>
              <Link
                to={
                  enAttente.length > 0
                    ? `${base}/evaluation/${enAttente[0].partenariat.id}/${enAttente[0].contenu.id}`
                    : `${base}/${modeInfo.contenus}`
                }
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-primary via-primary to-primary-ink py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(10,109,214,0.45)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                {enAttente.length > 0 ? 'Conduire la prochaine lecture' : 'Déposer un contenu'}
                <span className="flex size-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight weight="bold" className="size-3.5" />
                </span>
              </Link>
              <Link
                to={`${base}/corpus`}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/30 hover:text-primary-ink"
              >
                <ChartPolar className="size-4" />
                Corpus
              </Link>
            </>
          )
        }
      />

      {vide ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: courbe }}
          className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-black/10 bg-[#f7f9fb] px-6 py-14 text-center"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-white text-primary">
            <Tray className="size-6" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-base font-semibold text-foreground">Le dossier est vide</p>
            <p className="mx-auto max-w-sm text-sm text-muted-foreground">
              Déposez un partenariat et ses contenus : le tableau de bord se remplira de lui-même, lecture après
              lecture.
            </p>
          </div>
          <Link
            to={`${base}/${modeInfo.contenus}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            Ouvrir les contenus
            <ArrowRight weight="bold" className="size-4" />
          </Link>
        </motion.div>
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            <Pastille
              index={0}
              icone={Tray}
              libelle="Partenariats"
              valeur={listePartenariats.length}
              precision="dossiers ouverts dans ce navigateur"
              to={`${base}/${modeInfo.contenus}`}
            />
            <Pastille
              index={1}
              icone={Stack}
              libelle="Contenus"
              valeur={contenus.length}
              precision="pièces déposées, tous partenariats confondus"
              to={`${base}/${modeInfo.contenus}`}
            />
            <Pastille
              index={2}
              icone={ChartPolar}
              libelle="Lectures"
              valeur={listeEvaluations.length}
              precision="grilles renseignées et signées"
              to={`${base}/corpus`}
            />
            <Pastille
              index={3}
              icone={ListChecks}
              libelle="En attente"
              valeur={enAttente.length}
              precision="contenus qu’aucune lecture n’a examinés"
              to={`${base}/${modeInfo.contenus}`}
            />
            <Pastille
              index={4}
              icone={ShieldCheck}
              libelle="Arrêtées par un seuil"
              valeur={arretees.length}
              precision="lectures irrecevables, cartographie neutralisée"
              to={`${base}/corpus`}
            />
          </ul>

          {enAttente.length > 0 && (
            <Section titre="À lire" aide="Contenus déposés qu’aucune lecture n’a encore examinés." delai={0.1}>
              <ul className="flex flex-col gap-2.5">
                {enAttente.slice(0, 6).map(({ partenariat, contenu }, i) => (
                  <motion.li
                    key={contenu.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.14 + i * 0.05, ease: courbe }}
                    className="flex flex-wrap items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-4"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate text-sm font-semibold text-foreground">{contenu.titre}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {partenariat.createur.nom} × {partenariat.marque.nom}
                      </span>
                    </span>
                    <Link
                      to={`${base}/evaluation/${partenariat.id}/${contenu.id}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-xs font-semibold text-primary-ink transition-colors duration-300 hover:bg-primary hover:text-white"
                    >
                      Conduire la lecture
                      <ArrowRight weight="bold" className="size-3.5" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              {enAttente.length > 6 && (
                <p className="text-xs italic text-muted-foreground">
                  Et {enAttente.length - 6} autre{enAttente.length - 6 > 1 ? 's' : ''}, dans les contenus.
                </p>
              )}
            </Section>
          )}

          <Section
            titre="Où se posent les lectures"
            aide="Pour chaque axe, le nombre de lectures arrêtées à chaque position nommée. Les trois panneaux partagent une échelle ; aucune position n’est meilleure qu’une autre, et rien ne s’additionne d’un axe à l’autre."
            delai={0.1}
          >
            <div className="grid gap-3 md:grid-cols-3">
              {repartitions.map(({ axeId, rangees }, i) => (
                <PanneauAxe key={axeId} axeId={axeId} rangees={rangees} maximum={maximum} delai={0.14 + i * 0.07} />
              ))}
            </div>
          </Section>

          <Section
            titre="Les deux seuils"
            aide="Dénombrés à part, jamais fondus dans les axes : un seuil franchi oppose son veto à la cartographie entière."
            delai={0.1}
          >
            <ul className="grid gap-3 sm:grid-cols-2">
              {seuils.map((s) => (
                <li
                  key={s.id}
                  className="flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white p-5"
                >
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-ink">
                    <ShieldCheck className="size-4" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-sm font-semibold text-foreground">{s.court}</span>
                    <span className="text-xs text-muted-foreground">{s.titre}</span>
                    <span className="mt-1 text-xs text-foreground">
                      {s.compte === 0 ? (
                        'Aucune lecture ne l’a déclaré franchi'
                      ) : (
                        <>
                          <span className="tabular-nums">{s.compte}</span> lecture{s.compte > 1 ? 's' : ''}{' '}
                          {s.compte > 1 ? 'l’ont' : 'l’a'} déclaré franchi
                        </>
                      )}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          {lectures.length > 0 && (
            <Section
              titre="Toutes les lectures"
              aide="Une ligne par lecture, dans l’ordre du dépôt. Les positions sont nommées, jamais chiffrées, et aucune colonne ne totalise."
              delai={0.1}
            >
              <div className="-mx-1 overflow-x-auto px-1">
                <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/[0.08] text-xs text-muted-foreground">
                      <th scope="col" className="py-2 pr-4 font-normal">Contenu</th>
                      <th scope="col" className="py-2 pr-4 font-normal">Signature</th>
                      {AXES.map((a) => (
                        <th key={a.id} scope="col" className="py-2 pr-4 font-normal">
                          {QUESTIONS[a.id].court}
                        </th>
                      ))}
                      <th scope="col" className="py-2 font-normal">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lectures.map(({ evaluation, partenariat, contenu }, i) => (
                      <motion.tr
                        key={evaluation.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: Math.min(0.14 + i * 0.03, 0.5), ease: courbe }}
                        onClick={() => ouvrir(partenariat.id, contenu.id, evaluation.id)}
                        className="cursor-pointer border-b border-black/[0.05] align-top transition-colors duration-200 hover:bg-primary-soft/40"
                      >
                        <th scope="row" className="max-w-[15rem] py-3 pr-4 text-left font-normal">
                          <span className="block truncate text-foreground">{contenu.titre}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {partenariat.createur.nom} × {partenariat.marque.nom}
                          </span>
                        </th>
                        <td className="py-3 pr-4 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <Signature className="size-3.5 shrink-0" />
                            {evaluation.analyste || 'non signée'}
                          </span>
                        </td>
                        {AXES.map((a) => {
                          const axe = evaluation.axes?.find((x) => x.axeId === a.id)
                          const texte = !evaluation.recevable
                            ? 'irrecevable'
                            : axe === undefined
                            ? ''
                            : axe.position === null || axe.position === undefined
                            ? 'impossible à trancher'
                            : libelles(a.id)[axe.position]
                          return (
                            <td
                              key={a.id}
                              className={cn(
                                'py-3 pr-4 text-xs',
                                !evaluation.recevable ? 'italic text-veto' : 'text-muted-foreground',
                              )}
                            >
                              {texte}
                            </td>
                          )
                        })}
                        <td className="py-3 text-xs tabular-nums text-muted-foreground">
                          {dateLisible(evaluation.dateEvaluation)}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>
          )}
        </>
      )}
    </div>
  )
}
