import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './app/router.jsx'
import { amorcerDemoSiVide } from './legacy/app.js'
import './styles/index.css'

amorcerDemoSiVide()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
