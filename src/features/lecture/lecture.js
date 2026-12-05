import { AXES } from '../../legacy/app.js'

export const QUESTIONS = {
  semiotique: { titre: 'La publicité se voit-elle ?', court: 'Publicité', respect: 'assumée', exploitation: 'cachée', image: 'bag' },
  sociologique: { titre: 'Le lien avec la communauté est-il respecté ?', court: 'Lien', respect: 'honoré', exploitation: 'exploité', image: 'heart' },
  psychologique: { titre: 'Le public reste-t-il libre de son jugement ?', court: 'Jugement', respect: 'libre', exploitation: 'manipulé', image: 'key' },
}

// Les deux seuils de rupture. Nommés « SEUILS_RUPTURE » plutôt que « LIGNES_ROUGES » :
// un seuil franchi arrête la lecture, mais ce n'est pas un feu rouge, c'est un invariant
// de recevabilité. La couleur rouge est de toute façon absente de la palette (manuscrit,
// page 201 : « ni feu vert ni feu rouge »).
export const SEUILS_RUPTURE = {
  excesCommercial: { titre: 'Trop de publicité ?', court: 'Trop de publicité', image: 'money' },
  trahisonMonde: { titre: 'Le monde montré est-il défiguré ?', court: 'Monde défiguré', image: 'map-pin' },
}

export const TYPES = {
  video: { nom: 'Vidéo', images: ['play', 'mic', 'mobile', 'headphone'] },
  image: { nom: 'Image', images: ['picture', 'camera', 'paint-brush'] },
  texte: { nom: 'Texte', images: ['chat-text', 'notebook', 'mail'] },
  concept: { nom: 'Idée', images: ['magic-trick', 'puzzle', 'pencil', 'rocket'] },
}

export function imageContenu(c) {
  const { images } = TYPES[c.type] ?? TYPES.texte
  const h = [...c.id].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7)
  return images[h % images.length]
}

// Deux familles chromatiques seulement, comme le manuscrit l'impose : le bleu pour
// l'identité et les états d'interaction, l'ambre pour la seule irrecevabilité. Ni vert ni
// rouge de notation, et surtout aucune couleur ne code une position d'axe : les cinq
// positions partagent le même ton. Seul le franchissement d'un seuil change de registre.
export const TONS = {
  lecture: { hex: '#0A6DD6', texte: 'text-primary-ink', fond: 'bg-primary-soft', plein: 'bg-primary', bord: 'border-primary/25' },
  veto: { hex: '#A35D1F', texte: 'text-veto', fond: 'bg-veto-soft', plein: 'bg-veto', bord: 'border-veto/30' },
  neutre: { hex: '#637488', texte: 'text-muted-foreground', fond: 'bg-muted', plein: 'bg-muted-foreground', bord: 'border-border' },
}

const cap = (s) => s[0].toUpperCase() + s.slice(1)

export const tonPosition = (p) => (p === null || p === undefined ? 'neutre' : 'lecture')

export function libelles(axeId) {
  const q = QUESTIONS[axeId]
  return [cap(q.respect), `Plutôt ${q.respect}`, 'Entre les deux', `Plutôt ${q.exploitation}`, cap(q.exploitation)]
}

export function etat(axeId, p) {
  const q = QUESTIONS[axeId]
  if (p === null || p === undefined) return `${q.court} impossible à trancher`
  return `${q.court} ${libelles(axeId)[p].toLowerCase()}`
}

// Ce que l'instrument annonce n'est pas un verdict : il ne note pas, il cartographie.
// Deux états seulement, et ils sont de nature différente, non de degré. Un seuil franchi
// arrête la lecture ; sinon, la figure se décrit, elle ne se juge pas. La fonction est
// nommée « restitution » plutôt que « verdict » par cohérence sémantique avec la thèse
// (manuscrit, page 202 : « sépare de tout instrument qui prononcerait un verdict »).
export function restitution(e) {
  if (!e.recevable) {
    const lignes = e.seuils.filter((s) => s.franchi).map((s) => SEUILS_RUPTURE[s.seuilId].court)
    return {
      ton: 'veto',
      image: 'map-pin',
      titre: 'Partenariat irrecevable',
      phrase: `${lignes.join(' et ')}. Un pacte rompu ne se rachète sur aucun axe : la lecture s’arrête ici.`,
    }
  }
  const axes = AXES.map((a) => e.axes?.find((x) => x.axeId === a.id)).filter(Boolean)
  const posees = axes.filter((x) => x.position !== null && x.position !== undefined)
  const ecart = posees.length > 1 ? Math.max(...posees.map((x) => x.position)) - Math.min(...posees.map((x) => x.position)) : 0
  return {
    ton: 'lecture',
    image: 'star',
    titre: 'Cartographie de la cohérence',
    phrase:
      ecart >= 2
        ? 'La figure est étirée : un plan dément les deux autres. C’est là que se loge la dissonance.'
        : 'La figure est ramassée : les trois plans s’accordent. Sa position, elle, reste à lire.',
  }
}
