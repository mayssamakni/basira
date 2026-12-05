// Magasin des visuels analysés.
//
// Baṣīra lit des images : l'analyste doit avoir sous les yeux celle dont il juge la forme,
// pendant qu'il la juge. Ce module range le visuel d'un contenu et le ressort à la demande.
//
// Deux décisions tiennent ce fichier :
//
// 1. Le visuel est réduit avant d'être rangé (1400 px au plus grand côté, JPEG). Un dossier
//    de thèse compte quelques dizaines de contenus : à pleine résolution, le navigateur
//    saturerait. Réduit, chaque visuel pèse deux à trois cents kilo-octets, ce qui reste
//    largement au-dessus de ce qu'exige la lecture d'une forme à l'écran.
// 2. Le rangement se fait dans IndexedDB, et non dans localStorage, qui plafonne autour de
//    cinq méga-octets et sert déjà aux partenariats, aux lectures et aux portraits. Les
//    visuels vivent donc à part, sans jamais menacer les données d'analyse.

const BASE = 'basira-visuels'
const MAGASIN = 'visuels'
const COTE_MAX = 1400
const QUALITE = 0.82

let promesseBase = null

function ouvrir() {
  if (promesseBase) return promesseBase
  promesseBase = new Promise((resoudre, rejeter) => {
    const demande = indexedDB.open(BASE, 1)
    demande.onupgradeneeded = () => {
      const base = demande.result
      if (!base.objectStoreNames.contains(MAGASIN)) base.createObjectStore(MAGASIN)
    }
    demande.onsuccess = () => resoudre(demande.result)
    demande.onerror = () => rejeter(demande.error)
  })
  return promesseBase
}

async function transaction(mode, action) {
  const base = await ouvrir()
  return new Promise((resoudre, rejeter) => {
    const t = base.transaction(MAGASIN, mode)
    const demande = action(t.objectStore(MAGASIN))
    demande.onsuccess = () => resoudre(demande.result)
    demande.onerror = () => rejeter(demande.error)
  })
}

/** Réduit l'image au plus grand côté admis et la rend en JPEG encodé. */
function reduire(fichier) {
  return new Promise((resoudre, rejeter) => {
    const lecteur = new FileReader()
    lecteur.onerror = () => rejeter(lecteur.error)
    lecteur.onload = () => {
      const image = new Image()
      image.onerror = () => rejeter(new Error("Ce fichier n'est pas une image lisible."))
      image.onload = () => {
        const facteur = Math.min(1, COTE_MAX / Math.max(image.naturalWidth, image.naturalHeight))
        const toile = document.createElement('canvas')
        toile.width = Math.round(image.naturalWidth * facteur)
        toile.height = Math.round(image.naturalHeight * facteur)
        const ctx = toile.getContext('2d')
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, toile.width, toile.height)
        ctx.drawImage(image, 0, 0, toile.width, toile.height)
        resoudre(toile.toDataURL('image/jpeg', QUALITE))
      }
      image.src = lecteur.result
    }
    lecteur.readAsDataURL(fichier)
  })
}

export async function enregistrerVisuel(contenuId, fichier) {
  const donnee = await reduire(fichier)
  await transaction('readwrite', (magasin) => magasin.put(donnee, contenuId))
  previenir(contenuId)
  return donnee
}

export async function lireVisuel(contenuId) {
  try {
    return (await transaction('readonly', (magasin) => magasin.get(contenuId))) ?? null
  } catch {
    return null
  }
}

export async function supprimerVisuel(contenuId) {
  try {
    await transaction('readwrite', (magasin) => magasin.delete(contenuId))
  } catch {
    /* rien à retirer */
  }
  previenir(contenuId)
}

// Les écrans qui affichent un visuel s'abonnent à ses changements : déposer une image dans
// le recueil doit se voir aussitôt dans l'assistant, sans recharger la page.
const abonnes = new Set()

function previenir(contenuId) {
  abonnes.forEach((f) => f(contenuId))
}

export function surChangementVisuel(fonction) {
  abonnes.add(fonction)
  return () => abonnes.delete(fonction)
}
