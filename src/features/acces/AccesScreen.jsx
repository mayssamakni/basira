import { useEffect, useId, useState } from 'react'
import { motion } from 'motion/react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { ArrowLeft, ArrowRight, ShieldCheck, Signature, UserFocus } from '../../components/icons.jsx'
import { cn } from '../../legacy/app.js'
import { SECTIONS } from '../entry/choices.js'
import { TopBar } from '../entry/TopBar.jsx'
import { RetourHaut } from '../../components/RetourHaut.jsx'
import {
  CODE_LONGUEUR_MIN,
  COMPTE_DEMO,
  algoDisponible,
  assurerCompteDemo,
  creerCompte,
  lireComptes,
  ouvrirSession,
} from './session.js'

const MESSAGES = {
  'email-invalide': 'Cette adresse ne ressemble pas à une adresse de courriel.',
  'email-pris': 'Un compte porte déjà cette adresse dans ce navigateur. Ouvrez plutôt une session.',
  'compte-inconnu': 'Aucun compte ne porte cette adresse dans ce navigateur. Créez un accès.',
  'code-refuse': 'Le code de passage ne correspond pas à ce compte.',
  'code-trop-court': `Le code de passage demande au moins ${CODE_LONGUEUR_MIN} caractères.`,
  'nom-manquant': 'Les lectures sont signées : il faut un nom, des initiales ou un code de protocole.',
  'algo-indisponible':
    'Ce compte a été créé là où le navigateur savait dériver une empreinte, ce qui n’est pas le cas ici. Ouvrez l’instrument depuis une adresse http(s).',
}

const champ = [
  'w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-base text-foreground',
  'transition-[border-color,box-shadow] duration-300 ease-out',
  'placeholder:text-muted-foreground/50',
  'hover:border-primary/30 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15',
].join(' ')

function Champ({ id, label, aide, children }) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5 text-left">
      <span className="text-sm font-semibold text-foreground">{label}</span>
      {aide && <span className="text-xs text-muted-foreground">{aide}</span>}
      {children}
    </label>
  )
}

// Deuxième temps du seuil d'entrée : l'analyste se nomme.
//
// Ce n'est pas une barrière — il n'y a pas de serveur derrière, et le dossier de travail
// est dans ce navigateur. C'est la signature : la grille veut qu'une lecture soit
// attribuée à quelqu'un, et le nom saisi ici est celui que portera chaque lecture.
export function AccesScreen() {
  const { section } = useParams()
  const navigate = useNavigate()
  const idf = useId()
  // L'adresse peut ouvrir directement sur la création : `/marque/acces?creer`. Un écran
  // à deux gestes doit pouvoir être désigné dans l'un comme dans l'autre.
  const [parametres] = useSearchParams()
  const [geste, setGeste] = useState(parametres.has('creer') ? 'creation' : 'ouverture')
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [organisation, setOrganisation] = useState('')
  const [code, setCode] = useState('')
  const [echec, setEchec] = useState(null)
  const [enCours, setEnCours] = useState(false)
  const [comptes, setComptes] = useState(0)

  // `/marque/acces?demo` entre directement : c'est l'adresse que vise le bouton
  // « Essayer la démonstration ». Sans cela, le bouton promettait une démonstration et
  // livrait un formulaire de connexion.
  const [demoLancee, setDemoLancee] = useState(false)
  useEffect(() => {
    if (!parametres.has('demo') || demoLancee) return
    setDemoLancee(true)
    entrerEnDemonstration()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parametres, demoLancee])

  // Le compte de démonstration est préparé une fois, pour que l'instrument s'ouvre sans
  // qu'il faille d'abord inventer un accès. Son code est affiché en clair plus bas : il
  // est fictif, et il ne garde rien.
  useEffect(() => {
    let vivant = true
    assurerCompteDemo().finally(() => {
      if (vivant) setComptes(lireComptes().length)
    })
    return () => {
      vivant = false
    }
  }, [])

  const s = SECTIONS[section]
  if (!s) return <Navigate to="/" replace />

  const repli = algoDisponible() === 'repli-sans-webcrypto'

  // Entrer en démonstration, en un geste.
  //
  // Le bouton se contentait de pré-remplir les deux champs : il fallait encore cliquer
  // « Entrer ». Avec le bouton du seuil d'entrée, cela faisait trois clics et deux écrans
  // — dont un champ de mot de passe — avant de voir quoi que ce soit. Pour un compte
  // fictif, affiché à découvert, c'est une friction sans contrepartie.
  async function entrerEnDemonstration() {
    if (enCours) return
    setEnCours(true)
    setEchec(null)
    await assurerCompteDemo()
    const resultat = await ouvrirSession(COMPTE_DEMO.email, COMPTE_DEMO.code)
    setEnCours(false)
    if (resultat.ok) {
      navigate(`/${s.id}`, { replace: true })
      return
    }
    // En cas d'échec, on retombe sur le comportement d'avant : les champs sont remplis,
    // l'analyste voit ce qui a été tenté et peut conclure lui-même.
    setEmail(COMPTE_DEMO.email)
    setCode(COMPTE_DEMO.code)
    setEchec(resultat.echec ?? 'code-refuse')
  }

  async function soumettre(evenement) {
    evenement.preventDefault()
    if (enCours) return
    setEnCours(true)
    setEchec(null)
    const resultat =
      geste === 'creation'
        ? await creerCompte({ nom, email, organisation, code, section: s.id })
        : await ouvrirSession(email, code)
    setEnCours(false)
    if (resultat.ok) {
      navigate(`/${s.id}`, { replace: true })
      return
    }
    setEchec(resultat.echec ?? 'code-refuse')
  }

  return (
    <main
      className="relative isolate flex min-h-dvh flex-col p-3"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 85% 70% at 20% 20%, rgba(10,109,214,0.13), transparent 65%)',
          'radial-gradient(ellipse 85% 70% at 80% 80%, rgba(20,184,151,0.12), transparent 65%)',
          'linear-gradient(135deg, #f6fbfc 0%, #f0f6fa 50%, #eef7f4 100%)',
        ].join(', '),
      }}
    >

      <div className="relative z-10 mx-auto flex w-full max-w-[62rem] flex-1 flex-col gap-3">
        <TopBar
          taille="moyen"
          actuelle="espace"
          liens={{ espace: '/' }}
          contexte={
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm" style={{ color: s.teinte }}>
                Espace {s.nom.toLowerCase()}
              </p>
              <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                {geste === 'ouverture' ? 'Ouvrir une session' : 'Créer un accès'}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Les lectures sont signées : l’instrument a besoin de savoir qui les conduit.
              </p>
            </div>
          }
          nav={
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#eef1f5] px-4 text-sm font-medium text-black/70 transition-colors duration-300 hover:bg-[#e3e7ed] hover:text-black"
            >
              <ArrowLeft weight="bold" className="size-4" />
              Retour
            </Link>
          }
        />

        <div className="grid flex-1 content-start items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Accès à l’instrument"
            className="rounded-[28px] bg-white p-6 sm:p-9"
          >
            <div className="mb-7 flex justify-center">
              <div
                role="group"
                aria-label="Geste d’accès"
                className="inline-flex rounded-full border border-black/10 bg-[#f4f6f9] p-1"
              >
              {[
                ['ouverture', 'J’ai un accès'],
                ['creation', 'Créer un accès'],
              ].map(([valeur, libelle]) => (
                  <button
                    key={valeur}
                    type="button"
                    aria-pressed={geste === valeur}
                    onClick={() => {
                      setGeste(valeur)
                      setEchec(null)
                    }}
                    className={cn(
                      'rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300',
                      geste === valeur
                        ? 'bg-primary text-white shadow-[0_4px_12px_-4px_rgba(10,109,214,0.5)]'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {libelle}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={soumettre} noValidate className="mx-auto flex max-w-md flex-col gap-5">
              {geste === 'creation' && (
                <>
                  <Champ
                    id={`${idf}-nom`}
                    label="Nom de l’analyste"
                    aide="Nom, initiales ou code de protocole — c’est ce qui signera les lectures."
                  >
                    <input
                      id={`${idf}-nom`}
                      className={champ}
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      autoComplete="name"
                      placeholder="M. A."
                    />
                  </Champ>
                  <Champ id={`${idf}-org`} label="Rattachement" aide="Facultatif : laboratoire, marque, agence.">
                    <input
                      id={`${idf}-org`}
                      className={champ}
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      autoComplete="organization"
                      placeholder="Protocole de thèse"
                    />
                  </Champ>
                </>
              )}

              <Champ id={`${idf}-email`} label="Adresse de courriel">
                <input
                  id={`${idf}-email`}
                  type="email"
                  inputMode="email"
                  className={champ}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="analyste@exemple.fr"
                />
              </Champ>

              <Champ
                id={`${idf}-code`}
                label="Code de passage"
                aide={
                  geste === 'creation'
                    ? `Au moins ${CODE_LONGUEUR_MIN} caractères. Il ne quitte pas ce navigateur et n’y est jamais écrit en clair.`
                    : undefined
                }
              >
                <input
                  id={`${idf}-code`}
                  type="password"
                  className={champ}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoComplete={geste === 'creation' ? 'new-password' : 'current-password'}
                  placeholder="••••••••"
                />
              </Champ>

              {geste === 'ouverture' && (
                <p className="-mt-2 text-xs text-muted-foreground">
                  Code perdu ? Aucun serveur ne le détient : il ne peut pas être réinitialisé. Créez un nouvel accès —
                  le dossier de travail de ce navigateur, lui, reste en place.
                </p>
              )}

              {echec && (
                <p role="alert" className="text-sm italic text-foreground">
                  {MESSAGES[echec]}
                </p>
              )}

              <button
                type="submit"
                disabled={enCours}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-primary via-primary to-primary-ink px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(10,109,214,0.45)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60"
              >
                {enCours ? 'Un instant…' : geste === 'ouverture' ? 'Entrer' : 'Créer l’accès et entrer'}
                <span className="flex size-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight weight="bold" className="size-3.5" />
                </span>
              </button>

              {geste === 'ouverture' && (
                <button
                  type="button"
                  onClick={entrerEnDemonstration}
                  disabled={enCours}
                  className="flex items-start gap-3 rounded-2xl border border-black/10 bg-[#f4f6f9] p-4 text-left transition-colors duration-300 hover:border-primary/30 hover:bg-primary-soft/60"
                >
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                    <UserFocus className="size-4" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-foreground">Accès de démonstration</span>
                    <span className="text-xs text-muted-foreground">
                      {COMPTE_DEMO.email} · code <span className="text-foreground">{COMPTE_DEMO.code}</span> — compte
                      fictif, pour visiter l’instrument sans en créer un.
                    </span>
                  </span>
                </button>
              )}
            </form>
          </motion.section>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3"
          >
            <div className="flex h-full flex-col rounded-[28px] bg-white p-6">
              <h2 className="text-base font-semibold text-foreground">Ce que l’accès engage</h2>
              <ul className="mt-4 flex flex-col gap-4">
                {[
                  {
                    icone: Signature,
                    titre: 'Une lecture est signée',
                    texte: 'Le nom du compte accompagne chaque grille renseignée, et reste modifiable à la signature.',
                  },
                  {
                    icone: ShieldCheck,
                    titre: 'Rien ne part d’ici',
                    texte: 'Aucun serveur, aucun compte distant : le dossier de travail reste dans ce navigateur.',
                  },
                  {
                    icone: UserFocus,
                    titre: 'L’adepte n’a pas de compte',
                    texte: 'Il reste le tiers absent au nom duquel l’examen se conduit, jamais un utilisateur.',
                  },
                ].map(({ icone: Icone, titre, texte }) => (
                  <li key={titre} className="flex gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-ink">
                      <Icone className="size-4" />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-foreground">{titre}</span>
                      <span className="text-xs text-muted-foreground">{texte}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-black/5 pt-4 text-xs text-muted-foreground">
                {repli
                  ? 'Ce navigateur ne met pas la dérivation d’empreinte à disposition : le code de passage y est moins bien protégé qu’une adresse http(s) ne le permettrait. '
                  : 'Le code de passage n’est jamais écrit en clair : seule une empreinte dérivée est conservée, et elle ne permet pas de le retrouver. '}
                {comptes > 1 ? `${comptes} accès sont enregistrés dans ce navigateur.` : ''}
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
      <RetourHaut />
    </main>
  )
}
