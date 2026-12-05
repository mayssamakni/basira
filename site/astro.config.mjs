import { defineConfig } from 'astro/config'

// Le site de présentation et l'instrument vivent sous la même adresse.
//
//   /       → ce site (Astro), statique, qui explique l'instrument et ouvre l'accès ;
//   /app/*  → l'instrument lui-même (React + Vite), construit dans `dist/app`.
//
// Astro écrit à la racine de `dist` et sert le dossier `public/` du dépôt : le logo, les
// fontes et les rendus 3D restent ainsi adressables depuis la racine, pour le site comme
// pour l'application, qui les désigne par des chemins absolus.
export default defineConfig({
  outDir: '../dist',
  publicDir: '../public',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
})
