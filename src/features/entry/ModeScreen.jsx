import { ArrowLeft } from '../../components/icons.jsx'
import { Link, Navigate, useParams } from 'react-router'
import { MODES, SECTIONS } from './choices.js'
import { useSession } from '../acces/useSession.js'
import { SplitChoice } from './SplitChoice.jsx'
import { RetourHaut } from '../../components/RetourHaut.jsx'
import { TopBar } from './TopBar.jsx'

export function ModeScreen() {
  const { section } = useParams()
  const compte = useSession()
  const s = SECTIONS[section]
  if (!s) return <Navigate to="/" replace />
  // Le mode d'analyse ne se choisit pas avant que l'analyste se soit nommé.
  if (!compte) return <Navigate to={`/${section}/acces`} replace />

  const options = Object.values(MODES).map((m, i) => ({
    key: m.slug,
    to: `/${s.id}/${m.slug}/${m.accueil}`,
    teinte: s.teintes[i],
    image: m.illustration ?? m.slug,
    // Surtitres signifiants, lus depuis MODES (plutôt que « Mode 1/2/3 » générés).
    label: m.label,
    titre: m.nom,
    desc: m.desc,
    benefices: m.benefices,
    cta: 'Commencer',
  }))

  return (
    <>
    <SplitChoice
      label="Choisir un mode d’analyse"
      options={options}
      barre={
        <TopBar
          taille="moyen"
          actuelle="mode"
          liens={{ espace: '/' }}
          contexte={
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm" style={{ color: s.teinte }}>
                Espace {s.nom.toLowerCase()}
              </p>
              <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                Choisir un mode d’analyse
              </h1>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Trois façons de lire un contenu avec Baṣīra.
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Session ouverte au nom de <span className="text-foreground">{compte.nom}</span> : c’est cette
                signature que porteront les lectures.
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
      }
    />
    <RetourHaut />
    </>
  )
}
