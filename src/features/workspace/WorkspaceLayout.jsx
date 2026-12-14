import { motion } from 'motion/react'
import { useRef } from 'react'
import { Link, Navigate, NavLink, Outlet, useLocation, useOutletContext, useParams } from 'react-router'
import { ArrowLeft, X } from '../../components/icons.jsx'
import { OeilFiligrane } from '../../components/brand/OeilFiligrane.jsx'
import { RetourHaut } from '../../components/RetourHaut.jsx'
import { cn, useEvaluations, usePartenariats, usePortraits } from '../../legacy/app.js'
import { MODES, SECTIONS } from '../entry/choices.js'
import { TopBar } from '../entry/TopBar.jsx'
import { RailLateral } from './RailLateral.jsx'
import { cloreSession } from '../acces/session.js'
import { useSession } from '../acces/useSession.js'

export function useWorkspace() {
  return useOutletContext()
}

export function WorkspaceLayout() {
  const { section, mode } = useParams()
  const { pathname } = useLocation()
  // Au-delà de `lg`, c'est ce panneau qui défile, et non la fenêtre : le bouton de
  // retour en haut doit écouter l'un comme l'autre.
  const panneau = useRef(null)
  const partenariats = usePartenariats()
  const evaluations = useEvaluations()
  const portraits = usePortraits()
  const compte = useSession()
  const s = SECTIONS[section]
  const m = MODES[mode]
  if (!s) return <Navigate to="/" replace />
  if (!m) return <Navigate to={`/${section}`} replace />
  // L'atelier ne s'ouvre pas sans session : une adresse recopiée ou un signet ramène au
  // seuil d'accès, d'où l'on revient ici une fois nommé.
  if (!compte) return <Navigate to={`/${section}/acces`} replace />
  if (!partenariats.pret) return null

  const base = `/${section}/${mode}`
  // L'état du dossier, compté une fois et tenu visible dans la colonne latérale.
  const contenus = partenariats.partenariats.flatMap((p) => p.contenus)
  const lus = new Set(evaluations.evaluations.map((e) => e.contenuId))
  const dossier = {
    contenus: contenus.length,
    lectures: evaluations.evaluations.length,
    enAttente: contenus.filter((c) => !lus.has(c.id)).length,
  }
  const vue = pathname.slice(base.length + 1).split('/')[0]
  const liens = [
    { to: `${base}/tableau`, label: 'Tableau de bord' },
    m.contenus === 'profil' ? { to: `${base}/profil`, label: 'Profil' } : { to: `${base}/recueil`, label: 'Contenus' },
    { to: `${base}/corpus`, label: 'Corpus' },
  ]
  const etapes = {
    espace: '/',
    mode: `/${section}`,
    recueil: `${base}/${m.contenus}`,
    restitution: `${base}/corpus`,
  }
  // Le tableau de bord est une vue du dossier, pas une sixième étape : le parcours reste
  // à cinq temps, et la barre indique le temps où l'on travaille.
  const actuelle = vue === 'corpus' ? 'restitution' : ['evaluation', 'restitution'].includes(vue) ? vue : 'recueil'

  return (
    <div className="min-h-dvh bg-[#f4f6f9] p-3 lg:h-dvh">
      {/* Le lien d'évitement. Mesuré au clavier : le rail place dix repères — marque,
          vues, parcours, session — avant le premier élément du dossier, et il les replace
          à chaque changement d'écran. Dix tabulations pour atteindre le travail, à chaque
          fois. Ce lien ne paraît qu'au focus et donne le dossier en une seule.

          Il est le premier élément focusable de la page, sans quoi il ne servirait à
          rien. */}
      <a
        href="#dossier"
        onClick={(e) => {
          // Un `href` d'ancre ne déplace pas le focus de façon fiable dans une
          // application à routeur : on le pose nous-mêmes sur le panneau.
          //
          // Et on le pose au tour suivant, non tout de suite. Mesuré au clavier : posé
          // dans le gestionnaire, le focus revient aussitôt sur le lien, parce que le
          // navigateur termine après nous sa séquence d'activation. Un clic programmatique
          // ne montrait pas le défaut — seule la touche Entrée le révélait.
          e.preventDefault()
          const cible = panneau.current
          if (!cible) return
          window.setTimeout(() => {
            cible.focus()
            cible.scrollTo?.({ top: 0 })
          }, 0)
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-5 focus:z-50 focus:inline-flex focus:h-10 focus:items-center focus:rounded-full focus:bg-primary focus:px-4 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Aller au dossier
      </a>
      {/* Au-delà de `lg`, les repères passent dans un rail à gauche et la hauteur revient
          au dossier. En deçà, la colonne n'a plus de place : la barre compacte reprend
          son service en haut. */}
      <div className="mx-auto flex h-full w-full max-w-[1480px] flex-col gap-3 lg:flex-row">
        <RailLateral
          section={section}
          sectionInfo={s}
          modeInfo={m}
          liens={liens}
          etapes={etapes}
          actuelle={actuelle}
          compte={compte}
          dossier={dossier}
          onClore={cloreSession}
        />

        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
          <div className="lg:hidden">
            <TopBar
              taille="compact"
              actuelle={actuelle}
              liens={etapes}
              contexte={
                <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs" style={{ color: s.teinte }}>
                      Espace {s.nom.toLowerCase()}
                    </p>
                    <p className="truncate text-base font-semibold leading-tight tracking-tight text-foreground">
                      {m.nom}
                    </p>
                  </div>
                  <nav
                    aria-label="Vues"
                    className="ml-auto inline-flex shrink-0 gap-1 rounded-full border border-black/10 bg-white p-1 shadow-[0_2px_8px_-4px_rgba(21,40,74,0.1)]"
                  >
                    {liens.map((l) => (
                      <NavLink
                        key={l.to}
                        to={l.to}
                        className={({ isActive }) =>
                          cn(
                            'flex h-8 items-center rounded-full px-3 text-xs font-medium transition-colors duration-300',
                            isActive
                              ? 'bg-primary text-white shadow-[0_4px_12px_-4px_rgba(10,109,214,0.5)]'
                              : 'text-muted-foreground hover:text-foreground',
                          )
                        }
                      >
                        {l.label}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              }
              nav={
                <Link
                  to={`/${section}`}
                  title="Revenir au choix du mode"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#eef1f5] px-3 text-sm font-medium text-black/70 transition-colors duration-300 hover:bg-[#e3e7ed] hover:text-black"
                >
                  <ArrowLeft weight="bold" className="size-4" />
                  <span className="max-sm:hidden">Retour</span>
                </Link>
              }
              actions={
                <Link
                  to="/"
                  onClick={cloreSession}
                  title="Clore la session"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#eef1f5] px-3 text-sm font-medium text-black/70 transition-colors duration-300 hover:bg-[#e3e7ed] hover:text-black"
                >
                  <X weight="bold" className="size-4" />
                  <span className="max-sm:hidden">Clore</span>
                </Link>
              }
            />
          </div>

          <main
            ref={panneau}
            id="dossier"
            tabIndex={-1}
            className="relative isolate min-h-0 min-w-0 flex-1 overflow-x-hidden rounded-[28px] bg-white outline-none lg:overflow-y-auto print:rounded-none"
          >
            {/* L'œil veille sur le dossier. Posé AVANT le contenu et sans z-index, il
                reste dessous : `isolate` sur le <main> borne l'empilement, et le
                contenu porte `z-10`. Il n'affleure donc que dans les marges, jamais
                derrière un paragraphe. */}
            <OeilFiligrane position="bas-droite" />

            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto w-full max-w-5xl px-5 py-8 sm:px-10 sm:py-10"
            >
              <Outlet context={{ section, mode, base, sectionInfo: s, modeInfo: m, partenariats, evaluations, portraits }} />
            </motion.div>

          </main>
        </div>

        <RetourHaut cible={panneau} />
      </div>
    </div>
  )
}
