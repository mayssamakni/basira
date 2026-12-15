// Enveloppe Vercel. Le corps vit dans `src/serveur/releve.mjs`, partagé avec Netlify.
//
// Vercel attend la même signature Web standard que Netlify — (Request) → Response —,
// d'où une enveloppe d'une ligne. Le chemin vient du nom du fichier : `api/releve.js`
// est servi sur `/api/releve`, exactement l'adresse que le frontend appelle déjà.
import { releve } from '../src/serveur/releve.mjs'

export default releve
