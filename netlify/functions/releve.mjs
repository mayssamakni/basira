// Enveloppe Netlify. Le corps vit dans `src/serveur/releve.mjs`, partagé avec Vercel :
// deux hébergeurs, un seul code à maintenir — sans quoi les deux versions dérivent.
import { releve } from '../../src/serveur/releve.mjs'

export default releve
export const config = { path: '/api/releve' }
