import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// L'instrument est servi sous `/app/` : la racine appartient au site de présentation
// (Astro), construit dans le même `dist`. Le routeur lit cette base par
// `import.meta.env.BASE_URL`.
//
// En développement, l'instrument reste servi à la racine du serveur de Vite : c'est lui
// seul qui tourne alors, et les actifs partagés (logo, fontes, rendus 3D), désignés par
// des chemins absolus, doivent rester trouvables. À la construction, ces mêmes actifs
// sont publiés une seule fois, à la racine de `dist`, par Astro : les recopier dans
// `dist/app` les dupliquerait sans qu'aucune adresse ne les y cherche.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/app/' : '/',
  publicDir: command === 'build' ? false : 'public',
  build: { outDir: 'dist/app', emptyOutDir: true },
  server: { port: 4330 },
}))
