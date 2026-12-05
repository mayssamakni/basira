import { createBrowserRouter, Link, Navigate, useParams } from 'react-router'
import { RootLayout } from './RootLayout.jsx'
import { IdentiteScreen } from '../features/entry/IdentiteScreen.jsx'
import { ModeScreen } from '../features/entry/ModeScreen.jsx'
import { MODES } from '../features/entry/choices.js'
import { RecueilPage } from '../features/recueil/RecueilPage.jsx'
import { AccesScreen } from '../features/acces/AccesScreen.jsx'
import { TableauBordPage } from '../features/tableau/TableauBordPage.jsx'
import { WorkspaceLayout } from '../features/workspace/WorkspaceLayout.jsx'
import { CorpusPage } from '../features/lecture/CorpusPage.jsx'
import { RestitutionPage } from '../features/lecture/RestitutionPage.jsx'
import { EvaluationPage } from '../features/workspace/pages.jsx'
import { ProfilPage } from '../features/profil/ProfilPage.jsx'

function Accueil() {
  const { mode } = useParams()
  return <Navigate to={MODES[mode]?.accueil ?? '/'} replace />
}

function Introuvable() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <img src="/logo-basira.png" alt="Baṣīra" className="w-40" />
      <h1 className="text-2xl font-semibold text-foreground">Page introuvable</h1>
      <Link to="/" className="text-primary hover:underline">
        Revenir au seuil d’entrée
      </Link>
    </main>
  )
}

// L'instrument est monté sous `/app/` (voir vite.config.js) : le routeur retire la base
// des adresses qu'il lit et la remet sur celles qu'il écrit, de sorte que les chemins
// restent `/marque/publie/...` dans tout le code.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <IdentiteScreen /> },
      // L'accès se tient entre le choix de l'espace et celui du mode : l'analyste se
      // nomme avant d'ouvrir un dossier, puisque toute lecture est signée. Le segment
      // littéral est déclaré avant `/:section/:mode`, il n'est donc jamais lu comme un mode.
      { path: '/:section/acces', element: <AccesScreen /> },
      { path: '/:section', element: <ModeScreen /> },
      {
        path: '/:section/:mode',
        element: <WorkspaceLayout />,
        children: [
          { index: true, element: <Accueil /> },
          { path: 'tableau', element: <TableauBordPage /> },
          { path: 'recueil', element: <RecueilPage /> },
          { path: 'profil', element: <ProfilPage /> },
          { path: 'corpus', element: <CorpusPage /> },
          { path: 'evaluation/:pid/:cid/:eid?', element: <EvaluationPage /> },
          { path: 'restitution/:pid/:cid/:eid', element: <RestitutionPage /> },
        ],
      },
      { path: '*', element: <Introuvable /> },
    ],
  },
], { basename: base || undefined })
