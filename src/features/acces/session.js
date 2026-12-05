// Accès à l'instrument — comptes et session, entièrement locaux.
//
// Baṣīra n'a pas de serveur : le dossier de travail vit dans le localStorage du
// navigateur qui l'ouvre, et il n'y a donc personne à qui s'authentifier. Cet écran
// d'accès n'est pas une sécurité, et le code ci-dessous ne prétend pas en être une : il
// nomme l'analyste qui va signer les lectures, et il tient la trace d'une session
// ouverte. C'est le pendant technique d'une exigence de la grille — une lecture est
// signée, jamais anonyme.
//
// Ce que le code de passage protège : rien, le dossier est à côté de lui dans le même
// navigateur. Ce qu'il garantit : aucun code n'est conservé en clair ni ne quitte la
// machine. Ce qui est écrit est une empreinte dérivée (PBKDF2-SHA256, sel propre à
// chaque compte), d'où le code ne se retrouve pas.

import { ecrireAnalyste } from '../../legacy/app.js'

const CLE_COMPTES = 'basira:comptes'
const CLE_SESSION = 'basira:session'

/** Compte de démonstration, fictif, affiché à découvert sur l'écran d'accès. */
export const COMPTE_DEMO = {
  nom: 'Analyste de démonstration',
  email: 'analyste@basira.test',
  organisation: 'Protocole de thèse',
  code: 'basira',
}

export const CODE_LONGUEUR_MIN = 6

// — Lecture et écriture ——————————————————————————————————————————————

function lireJSON(cle, defaut) {
  try {
    const brut = window.localStorage.getItem(cle)
    return brut ? JSON.parse(brut) : defaut
  } catch {
    return defaut
  }
}

function ecrireJSON(cle, valeur) {
  try {
    window.localStorage.setItem(cle, JSON.stringify(valeur))
  } catch {
    /* localStorage indisponible : la session ne sera simplement pas retenue */
  }
}

export function lireComptes() {
  const comptes = lireJSON(CLE_COMPTES, [])
  return Array.isArray(comptes) ? comptes : []
}

export function lireSession() {
  const session = lireJSON(CLE_SESSION, null)
  if (!session || typeof session.compteId !== 'string') return null
  // Une session dont le compte a disparu n'ouvre rien.
  return lireComptes().some((c) => c.id === session.compteId) ? session : null
}

export function compteDeSession() {
  const session = lireSession()
  if (!session) return null
  return lireComptes().find((c) => c.id === session.compteId) ?? null
}

// — Abonnement ————————————————————————————————————————————————————

const abonnes = new Set()

function prevenir() {
  for (const abonne of abonnes) abonne()
}

export function sAbonnerSession(abonne) {
  abonnes.add(abonne)
  return () => abonnes.delete(abonne)
}

// Instantané stable : useSyncExternalStore redemande la valeur à chaque rendu et exige
// la même référence tant que rien n'a bougé, sans quoi React boucle.
let instantane = null
let signature = ''

export function instantaneCompte() {
  const compte = compteDeSession()
  const nouvelle = compte ? JSON.stringify(compte) : ''
  if (nouvelle !== signature) {
    signature = nouvelle
    instantane = compte
  }
  return instantane
}

// — Empreinte du code de passage ———————————————————————————————————

const encodeur = new TextEncoder()

function enHexa(octets) {
  return Array.from(octets, (o) => o.toString(16).padStart(2, '0')).join('')
}

function selAleatoire() {
  const octets = new Uint8Array(16)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(octets)
  else for (let i = 0; i < octets.length; i += 1) octets[i] = Math.floor(Math.random() * 256)
  return enHexa(octets)
}

function webCryptoDisponible() {
  return typeof crypto !== 'undefined' && typeof crypto.subtle?.importKey === 'function'
}

export function algoDisponible() {
  return webCryptoDisponible() ? 'pbkdf2-sha256-100000' : 'repli-sans-webcrypto'
}

// Repli employé là seulement où WebCrypto manque — une page ouverte depuis un contexte
// que le navigateur ne juge pas sûr. Il n'a aucune valeur cryptographique, et l'écran
// d'accès le dit à l'analyste plutôt que de le taire.
function empreinteDeRepli(code, sel) {
  let a = 0x811c9dc5
  let b = 0x01000193
  const texte = `${sel}:${code}`
  for (let tour = 0; tour < 2048; tour += 1) {
    for (let i = 0; i < texte.length; i += 1) {
      a = (a ^ texte.charCodeAt(i)) >>> 0
      a = (a * 0x01000193) >>> 0
      b = (b + a + tour) >>> 0
      b = (b * 0x85ebca6b) >>> 0
    }
  }
  return `${a.toString(16).padStart(8, '0')}${b.toString(16).padStart(8, '0')}`
}

async function deriver(code, sel, algo) {
  if (algo === 'repli-sans-webcrypto' || !webCryptoDisponible()) return empreinteDeRepli(code, sel)
  const cle = await crypto.subtle.importKey('raw', encodeur.encode(code), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: encodeur.encode(sel), iterations: 100000, hash: 'SHA-256' },
    cle,
    256,
  )
  return enHexa(new Uint8Array(bits))
}

// — Validation ————————————————————————————————————————————————————

export function emailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim())
}

function normaliserEmail(email) {
  return String(email).trim().toLowerCase()
}

// — Ouverture et clôture ———————————————————————————————————————————

// Ouvrir une session, c'est aussi désigner qui signera les lectures : le nom du compte
// devient l'identité d'analyste proposée par l'écran d'évaluation. Qu'elle y reste
// modifiable ne change rien au fait qu'aucune lecture ne part sans signataire.
function ouvrir(compte) {
  ecrireJSON(CLE_SESSION, { compteId: compte.id, depuis: new Date().toISOString() })
  try {
    ecrireAnalyste(compte.nom)
  } catch {
    /* le dossier reste utilisable même si l'identité n'a pas pu être retenue */
  }
  prevenir()
}

export async function creerCompte({ nom, email, organisation, code, section }) {
  const nomNet = String(nom).trim()
  const emailNet = normaliserEmail(email)
  if (!nomNet) return { ok: false, echec: 'nom-manquant' }
  if (!emailValide(emailNet)) return { ok: false, echec: 'email-invalide' }
  if (String(code).length < CODE_LONGUEUR_MIN) return { ok: false, echec: 'code-trop-court' }

  const comptes = lireComptes()
  if (comptes.some((c) => c.email === emailNet)) return { ok: false, echec: 'email-pris' }

  const sel = selAleatoire()
  const algo = algoDisponible()
  const compte = {
    id: `compte-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    nom: nomNet,
    email: emailNet,
    organisation: String(organisation ?? '').trim() || undefined,
    section,
    sel,
    algo,
    empreinte: await deriver(code, sel, algo),
    dateCreation: new Date().toISOString(),
  }

  ecrireJSON(CLE_COMPTES, [...comptes, compte])
  ouvrir(compte)
  return { ok: true, compte }
}

export async function ouvrirSession(email, code) {
  const vise = normaliserEmail(email)
  const compte = lireComptes().find((c) => c.email === vise)
  if (!compte) return { ok: false, echec: 'compte-inconnu' }
  if (compte.algo === 'pbkdf2-sha256-100000' && !webCryptoDisponible()) {
    return { ok: false, echec: 'algo-indisponible' }
  }
  const empreinte = await deriver(code, compte.sel, compte.algo)
  if (empreinte !== compte.empreinte) return { ok: false, echec: 'code-refuse' }
  ouvrir(compte)
  return { ok: true, compte }
}

/** Clôture franche : la session se ferme, le dossier de travail reste intact. */
export function cloreSession() {
  try {
    window.localStorage.removeItem(CLE_SESSION)
  } catch {
    /* rien à retirer */
  }
  prevenir()
}

/** Compte de démonstration, créé une seule fois, pour que le jury entre sans rien inventer. */
export async function assurerCompteDemo() {
  if (lireComptes().some((c) => c.email === COMPTE_DEMO.email)) return
  const sel = selAleatoire()
  const algo = algoDisponible()
  const compte = {
    id: 'compte-demonstration',
    nom: COMPTE_DEMO.nom,
    email: COMPTE_DEMO.email,
    organisation: COMPTE_DEMO.organisation,
    section: 'marque',
    sel,
    algo,
    empreinte: await deriver(COMPTE_DEMO.code, sel, algo),
    dateCreation: new Date().toISOString(),
  }
  // Une création concurrente a pu le devancer pendant la dérivation.
  const comptes = lireComptes()
  if (comptes.some((c) => c.email === COMPTE_DEMO.email)) return
  ecrireJSON(CLE_COMPTES, [...comptes, compte])
  prevenir()
}
