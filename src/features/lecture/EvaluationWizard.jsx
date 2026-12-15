import { CaretLeft, CaretRight, CheckCircle, Image, PencilSimple, ShieldCheck, X } from '../../components/icons.jsx'
import { ComparaisonIA } from './ComparaisonIA.jsx'
import { comparer, demanderAvis } from './comparaison.js'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'
import {
  AXE_AVEC_INDETERMINABLE, AXES, Button, CLIMATS, DEFINITION_INDETERMINABLE, GRILLE_VERSION, Input, SEUILS, Textarea, cn, ecrireAnalyste,
  lireAnalyste,
} from '../../legacy/app.js'
import { SEUILS_RUPTURE, QUESTIONS, TONS, TYPES, imageContenu, libelles, tonPosition } from './lecture.js'
import { useVisuel } from '../../lib/useVisuel.js'

const QUESTIONS_SEUILS = {
  excesCommercial: 'Trop de publicité pour la communauté ?',
  trahisonMonde: 'Le monde montré est défiguré, au point que la communauté ne s’y reconnaît plus ?',
}

function Choix({ actif, onClick, titre, desc, icone: Icone, ton = 'primary' }) {
  // Les propriétés « ton=vert » / « ton=rouge » étaient des noms morts (pas d'entrée
  // correspondante dans TONS, fallback bleu), on garde le fallback bleu propre : les
  // cinq positions comme les deux pôles de seuil se lisent sur la même palette, aucune
  // couleur ne code un verdict (manuscrit, page 201 : « ni feu vert ni feu rouge »).
  void ton
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={actif}
      className={cn(
        'group flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-[border-color,background-color,transform,box-shadow] duration-300 ease-out active:scale-[0.98]',
        actif
          ? 'border-primary/60 bg-primary-soft shadow-[0_10px_24px_-10px_rgba(10,109,214,0.3)]'
          : 'border-border bg-white hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_20px_-8px_rgba(10,109,214,0.2)]',
      )}
    >
      {Icone && (
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
            actif ? 'bg-primary text-white' : 'bg-primary-soft text-primary group-hover:bg-primary/15',
          )}
        >
          <Icone weight="bold" className="size-5" />
        </span>
      )}
      <span className="flex min-w-0 flex-col gap-0.5 pt-0.5">
        <span className={cn('text-base font-semibold', actif ? 'text-primary-ink' : 'text-foreground')}>{titre}</span>
        {desc && <span className="text-sm text-muted-foreground">{desc}</span>}
      </span>
    </button>
  )
}

function Echelle({ axe, valeur, onChoisir }) {
  const noms = libelles(axe.id)
  // Position survolée ou parcourue au clavier. Elle ne choisit rien : elle donne à lire la
  // définition et les indices AVANT la décision, puisque ce sont eux qui autorisent à
  // s'arrêter sur une position plutôt que sur sa voisine.
  const [apercu, setApercu] = useState(null)
  const options = [
    ...axe.positions.map((pos) => ({
      id: pos.valeur,
      nom: noms[pos.valeur],
      definition: pos.definition,
      indices: pos.indices ?? [],
      ton: tonPosition(pos.valeur),
      actif: !valeur.indetermine && valeur.position === pos.valeur,
    })),
    ...(axe.id === AXE_AVEC_INDETERMINABLE
      ? [{ id: 'indetermine', nom: 'Impossible à trancher', definition: DEFINITION_INDETERMINABLE.definition, indices: [], ton: 'neutre', actif: valeur.indetermine }]
      : []),
  ]
  // Navigation clavier dans l'échelle : flèches haut/bas (et gauche/droite) parcourent
  // les positions, Home va à la première, End à la dernière. Conforme au pattern WAI-ARIA
  // d'un radiogroup. L'option sélectionnée (ou la première si rien n'est posé) porte seule
  // tabindex=0, les autres tabindex=-1.
  const indexActif = Math.max(
    0,
    options.findIndex((o) => o.actif),
  )
  const choisir = (o) => (o.id === 'indetermine' ? onChoisir(null, true) : onChoisir(o.id, false))
  const navClavier = (e) => {
    const n = options.length
    let suivant = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') suivant = (indexActif + 1) % n
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') suivant = (indexActif - 1 + n) % n
    else if (e.key === 'Home') suivant = 0
    else if (e.key === 'End') suivant = n - 1
    if (suivant !== null) {
      e.preventDefault()
      choisir(options[suivant])
    }
  }

  return (
    <div className="flex flex-col gap-1.5" role="radiogroup" aria-label={QUESTIONS[axe.id].titre}>
      {options.map((o, i) => {
        const t = TONS[o.ton]
        const lu = o.actif || apercu === o.id
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={o.actif}
            tabIndex={i === indexActif ? 0 : -1}
            onKeyDown={navClavier}
            onMouseEnter={() => setApercu(o.id)}
            onMouseLeave={() => setApercu(null)}
            onFocus={() => setApercu(o.id)}
            onBlur={() => setApercu(null)}
            onClick={() => choisir(o)}
            className={cn(
              'flex flex-col gap-1 rounded-2xl border-2 px-4 py-2.5 text-left transition-[border-color,background-color] duration-300 ease-out',
              o.actif ? cn(t.fond, 'border-current', t.texte) : 'border-transparent bg-[#f4f6f9] hover:bg-[#eceff3]',
            )}
          >
            <span className="flex items-center gap-3">
              <span className={cn('size-3 shrink-0 rounded-full', t.plein)} />
              <span className={cn('text-[15px] font-semibold', o.actif ? t.texte : 'text-foreground')}>{o.nom}</span>
            </span>
            <AnimatePresence initial={false}>
              {lu && (
                <motion.span
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="block overflow-hidden pl-6 text-sm text-foreground/75"
                >
                  {!o.actif && <span className="mb-1 block text-xs italic text-muted-foreground">Position non posée</span>}
                  {o.definition}
                  {o.indices.length > 0 && (
                    <span className="mt-2 flex flex-col gap-1">
                      {o.indices.map((indice) => (
                        <span key={indice} className="flex gap-2 text-xs text-muted-foreground">
                          <span className="mt-[0.55em] h-px w-3 shrink-0 bg-current opacity-50" aria-hidden="true" />
                          {indice}
                        </span>
                      ))}
                    </span>
                  )}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        )
      })}
    </div>
  )
}

function Raison({ id, value, onChange, placeholder, aReecrire }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-foreground">
        Pourquoi ? <span className="font-normal text-muted-foreground">En une ou deux phrases.</span>
      </label>
      <Textarea id={id} rows={2} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {aReecrire && (
        <p role="status" className="text-sm text-primary-ink">
          Vous avez changé de réponse après l’avis de l’IA : réécrivez votre raison, l’ancienne défendait l’autre choix.
        </p>
      )}
    </div>
  )
}

/** L'avis du modèle, rappelé sur la question quand on y revient depuis la comparaison. */
function RappelAvis({ ligne }) {
  if (!ligne?.avis) return null
  return (
    <p className="rounded-2xl bg-primary-soft p-4 text-sm text-foreground/75">
      <span className="font-semibold text-primary-ink">Avis de l’IA : {ligne.avis.nom}.</span> {ligne.avis.raison}
    </p>
  )
}

function Puces({ options, valeurs, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const actif = valeurs.includes(o.id)
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={actif}
            onClick={() => onChange(actif ? valeurs.filter((v) => v !== o.id) : [...valeurs, o.id])}
            className={cn(
              'rounded-full border px-3 py-1.5 text-sm transition-colors duration-base ease-out',
              actif ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {o.libelle}
          </button>
        )
      })}
    </div>
  )
}

function initialSeuils(ev) {
  return Object.fromEntries(
    SEUILS.map((s) => {
      const x = ev?.seuils.find((e) => e.seuilId === s.id)
      return [s.id, { franchi: x ? x.franchi : null, justification: x?.justification ?? '' }]
    }),
  )
}

function initialAxes(ev) {
  return Object.fromEntries(
    AXES.map((a) => {
      const x = ev?.axes?.find((e) => e.axeId === a.id)
      return [
        a.id,
        {
          position: x?.position ?? null,
          indetermine: x ? x.position === null : false,
          justification: x?.justification ?? '',
          conceptsMobilises: x?.conceptsMobilises ?? [],
          climatCollectif: x?.climatCollectif ?? [],
        },
      ]
    }),
  )
}

// L'avis déjà enregistré avec une lecture qu'on reprend, et les réponses qui l'ont précédé.
function initialIA(ev) {
  const avis = ev?.avisIA
  if (!avis) return { etat: 'repos', motif: '', avis: null, initiales: {}, gardees: {} }
  const entrees = [...avis.seuils.map((x) => [x.seuilId, x]), ...(avis.axes ?? []).map((x) => [x.axeId, x])]
  return {
    etat: 'fait',
    motif: '',
    avis,
    initiales: Object.fromEntries(entrees.map(([id, x]) => [id, x.reponseInitiale])),
    gardees: Object.fromEntries(entrees.map(([id, x]) => [id, x.decision === 'gardee'])),
  }
}

export function EvaluationWizard({ partenariat, contenu, modaliteInitiale, evaluationInitiale, contestation = false, onEnregistrer, onAnnuler }) {
  const visuel = useVisuel(contenu.id)
  const reprise = evaluationInitiale !== undefined
  const [page, setPage] = useState(0)
  const [sens, setSens] = useState(1)
  const [modalite, setModalite] = useState(
    evaluationInitiale?.modalite ?? (contenu.type === 'concept' ? 'anticipation' : (modaliteInitiale ?? 'diagnostic')),
  )
  const [seuils, setSeuils] = useState(() => initialSeuils(evaluationInitiale))
  const [axes, setAxes] = useState(() => initialAxes(evaluationInitiale))
  const [synthese, setSynthese] = useState(evaluationInitiale?.syntheseCoherence ?? '')
  const [analyste, setAnalyste] = useState(() => evaluationInitiale?.analyste ?? lireAnalyste())
  const [precisions, setPrecisions] = useState(false)
  const [ia, setIa] = useState(() => initialIA(evaluationInitiale))

  const irrecevable = SEUILS.some((s) => seuils[s.id].franchi === true)
  const pages = [
    { id: 'contenu', nom: 'Le contenu' },
    ...SEUILS.map((s) => ({ id: `seuil-${s.id}`, nom: s.nom, seuil: s })),
    ...(irrecevable ? [] : AXES.map((a) => ({ id: `axe-${a.id}`, nom: a.nom, axe: a }))),
    { id: 'ia', nom: 'Avis de l’IA', suite: 'l’avis de l’IA' },
    { id: 'fin', nom: 'Enregistrer' },
  ]
  const pageIA = pages.length - 2
  const p = pages[Math.min(page, pages.length - 1)]

  // Les réponses posées à cet instant, par question. Celles qui précèdent l'avis de l'IA
  // sont gardées : c'est ce qui permet de dire plus tard si l'avis a fait changer d'idée.
  const reponses = {}
  for (const s of SEUILS) {
    const x = seuils[s.id]
    if (x.franchi !== null) reponses[s.id] = { valeur: x.franchi, raison: x.justification.trim() }
  }
  for (const a of AXES) {
    const x = axes[a.id]
    if (x.position !== null || x.indetermine) reponses[a.id] = { valeur: x.indetermine ? null : x.position, raison: x.justification.trim() }
  }
  const reponsesActuelles = useRef(reponses)
  reponsesActuelles.current = reponses

  const modifiee = (id) => {
    const avant = ia.avis && ia.initiales[id]
    return Boolean(avant && reponses[id]) && reponses[id].valeur !== avant.valeur
  }
  // Une réponse changée après l'avis de l'IA ne peut pas garder le motif de l'ancienne.
  const raisonAReecrire = (id) => modifiee(id) && reponses[id].raison === ia.initiales[id].raison

  const tracer = (id) => ({
    reponseInitiale: ia.initiales[id] ?? reponses[id],
    decision: modifiee(id) ? 'modifiee' : ia.gardees[id] ? 'gardee' : undefined,
  })

  const dossier = {
    versionGrille: GRILLE_VERSION,
    partenariatId: partenariat.id,
    contenuId: contenu.id,
    modalite,
    analyste: analyste.trim() || undefined,
    seuils: SEUILS.map((s) => ({ seuilId: s.id, franchi: seuils[s.id].franchi === true, justification: seuils[s.id].justification.trim() })),
    recevable: !irrecevable,
    ...(!irrecevable && {
      axes: AXES.map((a) => {
        const x = axes[a.id]
        return {
          axeId: a.id,
          position: x.indetermine ? null : x.position,
          justification: x.justification.trim(),
          conceptsMobilises: x.conceptsMobilises.length ? x.conceptsMobilises : undefined,
          climatCollectif: x.climatCollectif.length ? x.climatCollectif : undefined,
        }
      }),
      syntheseCoherence: synthese.trim() || undefined,
    }),
    // L'avis du modèle accompagne la lecture, il ne la remplace pas : on garde ce qu'il a
    // proposé ET ce que l'analyste en a fait. Un désaccord est une donnée de recherche.
    avisIA: ia.avis
      ? {
          ...ia.avis,
          seuils: ia.avis.seuils.map((x) => ({ ...x, ...tracer(x.seuilId) })),
          axes: irrecevable ? undefined : ia.avis.axes?.map((x) => ({ ...x, ...tracer(x.axeId) })),
        }
      : undefined,
  }
  const lignes = comparer(dossier)

  const valide = (q) => {
    if (q.id === 'ia') return ia.etat !== 'encours' && !lignes.some((l) => l.aTrancher)
    const id = q.seuil?.id ?? q.axe?.id
    return !id || (Boolean(reponses[id]?.raison) && !raisonAReecrire(id))
  }
  const pret = pages.every(valide)

  const aller = (i) => {
    setSens(i > page ? 1 : -1)
    setPrecisions(false)
    setPage(i)
    // Une question à laquelle on n'avait pas encore répondu quand l'avis est arrivé (les
    // axes, après un seuil d'abord franchi) entre dans la comparaison avec sa réponse.
    if (i === pageIA && ia.avis) setIa((e) => ({ ...e, initiales: { ...reponses, ...e.initiales } }))
  }

  const consulterIA = async () => {
    setIa((e) => ({ ...e, etat: 'encours', motif: '' }))
    const { avis, motif } = await demanderAvis({
      titre: contenu.titre,
      type: contenu.type,
      // Le visuel part avec les pièces quand l'analyste en a déposé un. Seul un modèle qui
      // voit l'image le reçoit (Gemini) ; avec un modèle textuel (Groq), la fonction
      // serveur l'écarte et ne garde que la DESCRIPTION qu'en donne l'analyste. L'écran
      // affiche lequel des deux cas a eu lieu.
      image: visuel,
      descriptionVisuel: contenu.description,
      texte: contenu.texte ?? contenu.description,
      contexte: contenu.contexte,
      marque: partenariat.marque?.nom,
      createur: partenariat.createur?.nom,
    })
    setIa((e) =>
      avis
        ? { etat: 'fait', motif: '', avis, gardees: {}, initiales: { ...reponsesActuelles.current, ...e.initiales } }
        : { ...e, etat: e.avis ? 'fait' : 'indisponible', motif },
    )
  }

  const enregistrer = (choix) => {
    if (dossier.analyste) ecrireAnalyste(dossier.analyste)
    onEnregistrer(dossier, choix)
  }

  const panneau = p.seuil
    ? {
        image: SEUILS_RUPTURE[p.seuil.id].image,
        ton: seuils[p.seuil.id].franchi === null ? null : seuils[p.seuil.id].franchi ? 'veto' : 'lecture',
        label: 'Seuil',
        aide: p.seuil.description,
      }
    : p.axe
      ? {
          image: QUESTIONS[p.axe.id].image,
          ton: axes[p.axe.id].indetermine ? 'neutre' : axes[p.axe.id].position === null ? null : tonPosition(axes[p.axe.id].position),
          label: 'Question',
          aide: p.axe.question,
        }
      : p.id === 'fin'
        ? { image: 'star', ton: irrecevable ? 'veto' : null, label: 'Dernière étape', aide: irrecevable ? 'Un seuil de rupture est franchi.' : 'Toutes les questions ont une réponse.' }
        : { image: imageContenu(contenu), ton: null, label: TYPES[contenu.type]?.nom ?? 'Contenu', aide: contenu.titre }
  const teinte = panneau.ton ? TONS[panneau.ton].hex : 'hsl(var(--primary))'

  const majSeuil = (id, v) => setSeuils((s) => ({ ...s, [id]: { ...s[id], ...v } }))
  const majAxe = (id, v) => setAxes((s) => ({ ...s, [id]: { ...s[id], ...v } }))

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="min-w-0 truncate text-muted-foreground">
          {partenariat.createur.nom} × {partenariat.marque.nom} · <span className="text-foreground">{contenu.titre}</span>
        </span>
        <span className="shrink-0 font-semibold tabular-nums text-primary-ink">
          Question {page + 1} sur {pages.length}
        </span>
      </div>
      <div className="flex gap-1" aria-hidden="true">
        {pages.map((q, i) => (
          <button
            key={q.id}
            type="button"
            tabIndex={-1}
            onClick={() => (i < page || pages.slice(0, i).every(valide)) && aller(i)}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors duration-slow ease-out',
              i < page ? 'bg-primary/60' : i === page ? 'bg-primary' : 'bg-border',
            )}
          />
        ))}
      </div>

      <div className={cn('grid overflow-hidden rounded-[28px] border border-border bg-white', p.id !== 'ia' && 'md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]')}>
        {/* Deux avis côte à côte demandent toute la largeur : le panneau s'efface. */}
        <aside
          className={cn(
            'relative isolate flex min-h-36 flex-col justify-between gap-3 overflow-hidden p-5 text-white transition-colors duration-500 ease-out sm:p-7 md:min-h-[28rem]',
            p.id === 'ia' && 'hidden',
          )}
          style={{ backgroundColor: teinte }}
        >
          <span className="relative z-10 text-sm font-semibold text-white/80">
            {panneau.label} · {page + 1} sur {pages.length}
          </span>
          {/* Le visuel analysé reste sous les yeux à chaque question : on ne juge pas la
              forme d'une image sans l'image. À défaut, le pictogramme du type de contenu. */}
          {visuel ? (
            <a
              href={contenu.urlOuFichier || undefined}
              target={contenu.urlOuFichier ? '_blank' : undefined}
              rel="noreferrer"
              className="relative z-10 mx-auto block w-full max-w-[22rem] overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/25 max-md:absolute max-md:right-3 max-md:top-1/2 max-md:w-32 max-md:-translate-y-1/2"
            >
              <motion.img
                key={visuel}
                src={visuel}
                alt={`Visuel de ${contenu.titre}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="block w-full select-none object-contain"
              />
            </a>
          ) : (
            <div className="absolute right-3 top-1/2 w-28 -translate-y-1/2 md:static md:mx-auto md:w-44 md:translate-y-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={panneau.image}
                  src={`/3d/${panneau.image}.webp`}
                  alt=""
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.8, rotate: -14, y: 20 }}
                  animate={{ opacity: 0.95, scale: 1, rotate: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, rotate: 10, y: -10 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className="pointer-events-none w-full select-none mix-blend-luminosity drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)]"
                />
              </AnimatePresence>
            </div>
          )}
          <p className="relative z-10 hidden max-w-xs text-sm leading-relaxed text-white/85 md:block">{panneau.aide}</p>
        </aside>
        <AnimatePresence mode="wait" custom={sens} initial={false}>
          <motion.section
            key={p.id}
            custom={sens}
            initial={{ opacity: 0, x: sens * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: sens * -40 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 p-5 sm:p-8"
          >
            {p.id === 'contenu' && (
              <>
                <header className="flex flex-col gap-1">
                  <h1 className="text-2xl font-semibold text-foreground">
                    {contestation ? 'Lecture rouverte sur contestation' : reprise ? 'Vous reprenez une lecture' : 'Le contenu à examiner'}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {contestation
                      ? 'Le créateur ou la marque conteste cette lecture. Reprenez chaque réponse et réécrivez les motifs devant l’objection : la contestation n’efface pas la lecture, elle oblige à la refaire.'
                      : reprise
                        ? 'Vos réponses précédentes sont déjà remplies. Changez ce qui doit l’être.'
                        : 'Vérifiez le contenu, puis dites s’il est déjà en ligne ou encore en projet.'}
                  </p>
                </header>
                {/* Résumé contenu allégé : le titre du contenu figure déjà dans le fil
                    d'ariane de la carte, on ne redonde pas ici ; on garde juste le type
                    et la description, utiles au moment du choix de la modalité. */}
                {contenu.description && (
                  <div className="rounded-2xl bg-[#f4f6f9] p-4">
                    <p className="text-xs italic text-muted-foreground">{TYPES[contenu.type]?.nom}</p>
                    <p className="mt-1 text-sm text-foreground">{contenu.description}</p>
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  <Choix
                    actif={modalite === 'diagnostic'}
                    onClick={() => setModalite('diagnostic')}
                    icone={Image}
                    titre="Déjà publié"
                    desc="On lit le contenu tel qu’il circule."
                  />
                  <Choix
                    actif={modalite === 'anticipation'}
                    onClick={() => setModalite('anticipation')}
                    icone={PencilSimple}
                    titre="Encore en projet"
                    desc="On examine l’idée avant de produire."
                  />
                </div>
              </>
            )}

            {p.seuil && (
              <>
                <header className="flex flex-col gap-1">
                  <h1 className="text-2xl font-semibold tracking-tight text-foreground">{QUESTIONS_SEUILS[p.seuil.id]}</h1>
                  <p className="text-sm text-muted-foreground md:hidden">{p.seuil.description}</p>
                </header>
                <RappelAvis ligne={lignes.find((l) => l.id === p.seuil.id)} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Choix
                    actif={seuils[p.seuil.id].franchi === false}
                    onClick={() => majSeuil(p.seuil.id, { franchi: false })}
                    icone={ShieldCheck}
                    titre="Non, c’est respecté"
                    desc="La ligne n’est pas franchie."
                  />
                  <Choix
                    actif={seuils[p.seuil.id].franchi === true}
                    onClick={() => majSeuil(p.seuil.id, { franchi: true })}
                    icone={X}
                    titre="Oui, c’est franchi"
                    desc="Le partenariat devient irrecevable."
                  />
                </div>
                <Raison
                  id={`raison-${p.seuil.id}`}
                  value={seuils[p.seuil.id].justification}
                  onChange={(v) => majSeuil(p.seuil.id, { justification: v })}
                  placeholder="Ce que vous voyez dans le contenu qui justifie votre réponse."
                  aReecrire={raisonAReecrire(p.seuil.id)}
                />
              </>
            )}

            {p.axe && (
              <>
                <header className="flex flex-col gap-1">
                  <h1 className="text-2xl font-semibold tracking-tight text-foreground">{QUESTIONS[p.axe.id].titre}</h1>
                  <p className="text-sm text-muted-foreground">Survolez une position pour lire sa définition et les indices qui l’autorisent, puis choisissez.</p>
                </header>
                <RappelAvis ligne={lignes.find((l) => l.id === p.axe.id)} />
                <Echelle
                  axe={p.axe}
                  valeur={axes[p.axe.id]}
                  onChoisir={(position, indetermine) => majAxe(p.axe.id, { position, indetermine })}
                />
                <Raison
                  id={`raison-${p.axe.id}`}
                  value={axes[p.axe.id].justification}
                  onChange={(v) => majAxe(p.axe.id, { justification: v })}
                  placeholder="Ce qui, dans le contenu, motive cette position."
                  aReecrire={raisonAReecrire(p.axe.id)}
                />
                {precisions ? (
                  <div className="flex flex-col gap-4 rounded-2xl bg-[#f4f6f9] p-4">
                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-semibold text-foreground">Concepts mobilisés</p>
                      <Puces
                        options={p.axe.concepts.map((c) => ({ id: c.auteur, libelle: c.auteur }))}
                        valeurs={axes[p.axe.id].conceptsMobilises}
                        onChange={(v) => majAxe(p.axe.id, { conceptsMobilises: v })}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-semibold text-foreground">Climat des réactions de la communauté</p>
                      <Puces options={CLIMATS} valeurs={axes[p.axe.id].climatCollectif} onChange={(v) => majAxe(p.axe.id, { climatCollectif: v })} />
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={() => setPrecisions(true)} className="w-fit text-sm font-medium text-primary hover:underline">
                    Ajouter des précisions (facultatif)
                  </button>
                )}
              </>
            )}

            {p.id === 'ia' && (
              <ComparaisonIA
                ia={ia}
                lignes={lignes}
                visuel={visuel}
                onDemander={consulterIA}
                onGarder={(id) => setIa((e) => ({ ...e, gardees: { ...e.gardees, [id]: true } }))}
                onModifier={(id) => aller(pages.findIndex((q) => (q.seuil?.id ?? q.axe?.id) === id))}
              />
            )}

            {p.id === 'fin' && (
              <>
                <header className="flex flex-col gap-1">
                  <h1 className="text-2xl font-semibold text-foreground">{irrecevable ? 'La lecture s’arrête ici' : 'Dernière étape'}</h1>
                  <p className="text-sm text-muted-foreground">
                    {irrecevable
                      ? 'Une ligne de sécurité est franchie : le partenariat est irrecevable. Les trois axes ne s’examinent pas.'
                      : 'Ajoutez si vous le souhaitez une phrase sur l’ensemble, signez, puis enregistrez.'}
                  </p>
                </header>
                <ul className="flex flex-col gap-1.5">
                  {pages.slice(0, -1).map((q, i) => (
                    <li key={q.id}>
                      <button type="button" onClick={() => aller(i)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-muted">
                        <CheckCircle weight="fill" className={valide(q) ? 'size-4 text-primary' : 'size-4 text-border'} />
                        <span className={valide(q) ? 'text-foreground' : 'text-muted-foreground'}>{q.nom}</span>
                        {!valide(q) && <span className="ml-auto text-xs italic text-foreground/70">À compléter</span>}
                        {q.id === 'ia' && !ia.avis && valide(q) && <span className="ml-auto text-xs italic text-muted-foreground">Non demandé, facultatif</span>}
                      </button>
                    </li>
                  ))}
                </ul>
                {!irrecevable && (
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="synthese" className="text-sm font-semibold text-foreground">
                      Lecture d’ensemble <span className="font-normal text-muted-foreground">facultatif</span>
                    </label>
                    <Textarea id="synthese" rows={2} value={synthese} onChange={(e) => setSynthese(e.target.value)} placeholder="Où se loge la dissonance entre les trois axes." />
                  </div>
                )}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="signature" className="text-sm font-semibold text-foreground">
                    Signature
                  </label>
                  <Input id="signature" value={analyste} onChange={(e) => setAnalyste(e.target.value)} placeholder="Initiales ou nom" />
                </div>
                {reprise && (
                  <p className="text-sm text-muted-foreground">
                    Corriger remplace la lecture ouverte. Une nouvelle lecture la garde et ajoute celle ci à côté, datée du jour.
                  </p>
                )}
              </>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button className="rounded-full" variant="ghost" onClick={page === 0 ? onAnnuler : () => aller(page - 1)}>
          <CaretLeft />
          {page === 0 ? 'Annuler' : 'Précédent'}
        </Button>
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {ia.avis && page < pageIA - 1 && (
            <Button className="rounded-full" variant="outline" onClick={() => aller(pageIA)} disabled={!pages.slice(0, pageIA).every(valide)}>
              Revenir à l’avis de l’IA
            </Button>
          )}
          {p.id !== 'fin' ? (
            <Button
              size="lg"
              className="rounded-full px-6 shadow-[0_8px_22px_-8px_rgba(10,109,214,0.45)]"
              onClick={() => aller(page + 1)}
              disabled={!valide(p)}
            >
              {pages[page + 1]?.nom ? `Continuer vers ${pages[page + 1].suite ?? pages[page + 1].nom.toLowerCase()}` : 'Continuer'}
              <CaretRight />
            </Button>
          ) : reprise ? (
            <>
              <Button className="rounded-full" variant="outline" onClick={() => enregistrer('nouvelle')} disabled={!pret}>
                Nouvelle lecture
              </Button>
              <Button
                size="lg"
                className="rounded-full px-6 shadow-[0_8px_22px_-8px_rgba(10,109,214,0.45)]"
                onClick={() => enregistrer('correction')}
                disabled={!pret}
              >
                Corriger cette lecture
              </Button>
            </>
          ) : (
            <Button
              size="lg"
              className="rounded-full px-6 shadow-[0_8px_22px_-8px_rgba(10,109,214,0.45)]"
              onClick={() => enregistrer('nouvelle')}
              disabled={!pret}
            >
              Enregistrer et voir la restitution
              <CaretRight />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
