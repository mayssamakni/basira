import { AXES, SEUILS, GRILLE_VERSION } from '../domaine/grille.js'

// ═══════════════════════════════════════════════════════════════════════════
// LE RELEVÉ ASSISTÉ
// ═══════════════════════════════════════════════════════════════════════════
//
// Ce que fait cette fonction, et surtout ce qu'elle ne fait pas.
//
// Elle applique la grille à un contenu et en rapporte deux choses par question : un
// RELEVÉ — ce qui est observable, les indices de la grille présents ou absents —
// et une POSITION PROPOSÉE avec sa raison.
//
// Elle ne décide rien. Elle est appelée une seule fois, APRÈS que l'analyste a répondu à
// toutes les questions, et ne reçoit jamais ses réponses : les deux lectures restent
// indépendantes, et c'est leur comparaison qui a du sens. La justification de l'analyste
// reste obligatoire : le modèle ne la pré-remplit jamais. C'est la condition pour que le dispositif
// reste ce que la thèse soutient — un instrument qui soutient le discernement,
// et non un automate qui le remplace.
//
// POURQUOI UNE FONCTION SERVEUR ET PAS UN APPEL DEPUIS LE NAVIGATEUR.
// Le site est statique. Un appel direct au fournisseur depuis la page exposerait la clé
// d'API à tout visiteur ouvrant les outils de développement. Elle reste ici,
// côté serveur, dans une variable d'environnement que le navigateur ne voit pas.
//
// POURQUOI PAS DE BASE VECTORIELLE.
// La grille entière pèse 2 387 jetons — 1,9 % d'une fenêtre de contexte de
// 128 000. Elle tient donc EN ENTIER dans le prompt. Une recherche par
// similarité n'en retournerait qu'une partie, or la grille doit s'appliquer
// complète et dans l'ordre : deux seuils, puis trois axes. Une grille tronquée
// serait pire que pas d'assistance du tout. Mesuré, pas supposé.

// DEUX FOURNISSEURS, UN SEUL FORMAT D'APPEL.
// Gemini lit le texte ET l'image : il est interrogé d'abord, dès que GEMINI_API_KEY est
// renseignée. Groq, sur le texte seul, prend le relais s'il n'y a pas de clé Gemini ou si
// Gemini ne répond pas — l'offre gratuite est souvent saturée. L'interface dit toujours
// quel modèle a répondu et s'il a vu l'image : un relais n'est jamais silencieux.
//
// LE BUDGET DE TEMPS, ET POURQUOI IL EST PARTAGÉ.
//
// Netlify coupe une fonction synchrone à 10 secondes sur le plan Free. Les deux
// fournisseurs doivent donc tenir ENSEMBLE sous ce plafond, pas chacun de son côté :
// additionner deux plafonds fixes de 18 et 10 s garantissait que le relais vers Groq
// n'aurait jamais lieu en ligne — la fonction était tuée avant.
//
// Mesuré, trois essais chacun :
//   Gemini : 4,5 · 4,8 · 5,1 s   — régulier
//   Groq   : 3,6 · 4,0 s, et 0,3 s sur limite gratuite atteinte
//
// PREMIÈRE VERSION, ET POURQUOI ELLE A ÉCHOUÉ. Les deux fournisseurs étaient
// interrogés l'un APRÈS l'autre, en se partageant le budget. Mesuré en production :
// CINQ ÉCHECS SUR HUIT, toujours le même motif — « Gemini met trop de temps, Groq met
// trop de temps ». Depuis les serveurs de Netlify, Gemini dépasse souvent ses 5,5 s ;
// il se fait couper, et il ne reste plus que 2,9 s à Groq, qui en demande 4. Le
// second mourait de la lenteur du premier. En local le défaut ne se voyait pas : les
// appels y sont plus rapides et Gemini aboutissait presque toujours.
//
// D'OÙ LE RENFORT. Gemini part seul — il lit l'image, on le préfère. S'il n'a pas
// répondu au bout de 2,5 s, Groq est lancé EN PARALLÈLE, sans attendre que Gemini
// échoue. La première réponse valable l'emporte, et les deux disposent de presque
// tout le budget au lieu de se le disputer. Un appel de plus n'est fait que dans les
// cas lents, et les deux offres sont gratuites.
//
// Sur un plan payant le plafond passe à 26 s : relever BUDGET_TOTAL suffit alors,
// sans toucher au reste.
const BUDGET_TOTAL = 9_000
const MARGE = 600
// Au bout de ce délai sans réponse de Gemini, Groq est lancé EN RENFORT — pas en
// remplacement. Voir le commentaire de `premierQuiRepond`.
const RENFORT_APRES = 2_500
function fournisseurs() {
  return [
    process.env.GEMINI_API_KEY && {
      nom: 'Gemini',
      url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
      cle: process.env.GEMINI_API_KEY,
      modele: process.env.GEMINI_MODELE || 'gemini-4-hydrogen',
      voitImage: true,
      plafond: 8_000,
      // Gemini 4 ignore la température ; c'est l'effort de raisonnement qui se règle.
      reglages: { reasoning_effort: 'medium' },
    },
    process.env.GROQ_API_KEY && {
      nom: 'Groq',
      url: 'https://api.groq.com/openai/v1/chat/completions',
      cle: process.env.GROQ_API_KEY,
      modele: process.env.GROQ_MODELE || 'openai/gpt-oss-120b',
      voitImage: false,
      plafond: 5_500,
      // Température basse : on veut un relevé aussi stable que possible, pas une
      // variation d'écriture.
      reglages: { temperature: 0.2 },
    },
  ].filter(Boolean)
}

// Le visuel arrive déjà réduit par le navigateur (JPEG, 1400 px, voir lib/visuels.js).
// Tout autre format, ou un poids anormal, est refusé avant de partir chez le fournisseur.
const IMAGE_ADMISE = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/
const IMAGE_MAX = 4_000_000

/** La grille, mise en forme pour le modèle. Elle part entière, à chaque appel. */
function grilleEnTexte() {
  const seuils = SEUILS.map(
    (s, i) => `SEUIL ${i + 1} — ${s.nom} (seuilId : "${s.id}")\n${s.description}`,
  ).join('\n\n')

  const axes = AXES.map((a) => {
    const positions = a.positions
      .map((p) => `    ${p.valeur} — ${p.nom}\n       ${p.definition}\n       Indices : ${p.indices.join(' ; ')}`)
      .join('\n')
    return `AXE ${a.nom} (axeId : "${a.id}")\n  Question : ${a.question}\n  Pôle respect : ${a.poles.respect}\n  Pôle exploitation : ${a.poles.exploitation}\n  Positions :\n${positions}`
  }).join('\n\n')

  return `SEUILS DE RECEVABILITÉ\n\n${seuils}\n\n───\n\nAXES\n\n${axes}`
}

// ── LE MODE DESCRIPTION ────────────────────────────────────────────────────
// Appelé depuis le recueil, avant toute évaluation. Le modèle REGARDE le visuel et
// écrit ce qu'il voit — rien d'autre. Il ne qualifie pas, il ne situe sur aucun axe,
// il ne mentionne pas la grille : à ce stade, l'analyste n'a encore rien décidé et
// une interprétation précoce l'orienterait.
//
// C'est le travail long que la machine prend en charge : regarder, relever, décrire.
// Le travail court — décider — reste entier à l'analyste.
const CONSIGNE_DESCRIPTION = `Tu assistes une analyste qui prépare un dossier sur une publication d'influence.

Décris ce que montre la pièce fournie, en français, en trois à six phrases.

Dis ce qui est OBSERVABLE, et seulement cela :
— ce qu'on voit : cadrage, décor, personnes, objets, texte incrusté, logos, mentions ;
— ce qui est dit ou écrit, rapporté sans le reformuler ;
— la façon dont la marque apparaît, si elle apparaît : citée, montrée, portée, mentionnée ;
— ce qui signale un partenariat, s'il y en a : mention, hashtag, encart.

Interdits absolus :
— ne qualifie RIEN. Pas de « habile », « agressif », « authentique », « excessif ».
— ne situe la pièce sur aucune échelle, ne propose aucune position, ne juge pas.
— n'invente rien. Ce que tu ne vois pas, tu ne l'écris pas ; si la pièce est illisible, dis-le.

Réponds UNIQUEMENT par un objet JSON : { "description": "…", "manques": ["…"] }`

const CONSIGNE = `Tu assistes une analyste qui applique la grille Baṣīra, issue d'une recherche doctorale sur la médiation publicitaire d'influence.

TON RÔLE EST DESCRIPTIF ET CONSULTATIF. Tu ne décides rien. L'analyste tranche, et elle seule.

Règles absolues :
— N'invente aucun fait. Si une pièce manque, dis-le et laisse la position à null.
— Ne produis AUCUNE note, aucun score, aucune moyenne, aucun classement, aucun pourcentage.
— N'évalue jamais la performance commerciale : ni audience, ni engagement, ni portée.
— N'écris jamais de justification à la place de l'analyste. Tes « raisons » expliquent ta proposition, elles ne sont pas sa motivation à elle.
— Emploie les noms de positions de la grille, jamais tes propres catégories.

Procède dans l'ordre que la grille impose : d'abord les deux seuils, puis les trois axes.

Réponds UNIQUEMENT par un objet JSON de cette forme, sans texte autour :
{
  "seuils": [{ "seuilId": "...", "franchiPropose": true|false|null, "releve": "...", "raison": "..." }],
  "axes":   [{ "axeId": "...", "positionProposee": 0..4|null, "releve": "...", "raison": "...", "indicesVus": ["..."], "indicesAbsents": ["..."] }],
  "manques": ["ce qui aurait été nécessaire et qui n'a pas été fourni"]
}`

// Garde-fou. Le modèle a pour consigne de ne jamais noter ; on vérifie quand même, parce
// qu'une consigne n'est pas une garantie. Tout champ numérique étranger à la grille est
// retiré avant d'atteindre l'interface.
function nettoyer(o) {
  if (Array.isArray(o)) return o.map(nettoyer)
  if (o && typeof o === 'object') {
    return Object.fromEntries(
      Object.entries(o)
        .filter(([k]) => !/score|note|moyenne|total|rang|classement|pourcent/i.test(k))
        .map(([k, v]) => [k, nettoyer(v)]),
    )
  }
  return o
}

const texte = (v) => (typeof v === 'string' ? v.trim() : '')
const liste = (v) => (Array.isArray(v) ? v.map(texte).filter(Boolean) : [])

// La réponse ramenée à ce que l'interface sait lire : les questions de la grille, et elles
// seules, chacune avec du texte et une valeur admise. Une position hors de l'échelle 0–4,
// ou un seuil ni vrai ni faux, vaut « non déterminé ». Une question que le modèle a omise
// reste absente : l'interface dit alors qu'il n'a pas répondu, ce qui n'est pas la même
// chose que de ne pas trancher.
function normaliser(o) {
  const trouver = (entrees, cle, id) => (Array.isArray(entrees) ? entrees.find((e) => e?.[cle] === id) : undefined)
  return {
    seuils: SEUILS.flatMap(({ id }) => {
      const e = trouver(o?.seuils, 'seuilId', id)
      if (!e) return []
      const franchiPropose = typeof e.franchiPropose === 'boolean' ? e.franchiPropose : null
      return [{ seuilId: id, franchiPropose, releve: texte(e.releve), raison: texte(e.raison) }]
    }),
    axes: AXES.flatMap(({ id }) => {
      const e = trouver(o?.axes, 'axeId', id)
      if (!e) return []
      return [{
        axeId: id,
        positionProposee: [0, 1, 2, 3, 4].includes(e.positionProposee) ? e.positionProposee : null,
        releve: texte(e.releve),
        raison: texte(e.raison),
        indicesVus: liste(e.indicesVus),
        indicesAbsents: liste(e.indicesAbsents),
      }]
    }),
    manques: liste(o?.manques),
  }
}

/** Interroge un fournisseur. Rend `{ releve }`, ou `{ motif, detail }` s'il n'a rien donné.
 *  `restant` est ce qui demeure du budget global : le délai retenu est le plus petit
 *  des deux, et jamais au-delà du plafond propre au fournisseur. */
async function interroger(service, contenu, image, restant, modeDescription = false) {
  const delai = Math.min(service.plafond, Math.max(0, restant - MARGE))
  if (delai < 800) return { motif: `Plus assez de temps pour interroger ${service.nom}.` }
  const demande = image
    ? `Voici les pièces du contenu${modeDescription ? ' à décrire' : ' à relever'}. Le visuel est joint : appuie-toi sur ce que tu y vois, et dis dans « releve » ce qui vient de l'image.\n\n${contenu}`
    : `Voici les pièces du contenu à relever. Aucun visuel n'est joint : tu ne disposes que du texte.\n\n${contenu}`

  try {
    const reponse = await fetch(service.url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${service.cle}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(delai),
      body: JSON.stringify({
        model: service.modele,
        ...service.reglages,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: modeDescription
              ? CONSIGNE_DESCRIPTION
              : `${CONSIGNE}\n\n───\n\nLA GRILLE (version ${GRILLE_VERSION})\n\n${grilleEnTexte()}`,
          },
          {
            role: 'user',
            content: image
              ? [{ type: 'text', text: demande }, { type: 'image_url', image_url: { url: image } }]
              : demande,
          },
        ],
      }),
    })

    if (!reponse.ok) {
      const detail = (await reponse.text()).slice(0, 300)
      if (reponse.status === 429) return { motif: `Limite gratuite de ${service.nom} atteinte, réessayez dans une minute.`, detail }
      if (reponse.status === 503) return { motif: `${service.nom} est surchargé pour le moment.`, detail }
      return { motif: `${service.nom} a répondu ${reponse.status}.`, detail }
    }

    const brut = await reponse.json()
    const brutJson = nettoyer(JSON.parse(brut.choices?.[0]?.message?.content ?? ''))
    // En mode description il n'y a ni axes ni seuils : juste un texte à rendre.
    if (modeDescription) {
      const description = String(brutJson.description ?? '').trim()
      if (!description) return { motif: `Réponse de ${service.nom} vide.` }
      return { releve: { description, manques: Array.isArray(brutJson.manques) ? brutJson.manques : [] } }
    }
    const releve = normaliser(brutJson)
    if (releve.axes.length === 0) return { motif: `Réponse de ${service.nom} incomplète.` }
    return { releve }
  } catch (e) {
    if (e?.name === 'TimeoutError') return { motif: `${service.nom} met trop de temps à répondre.` }
    if (e instanceof SyntaxError) return { motif: `Réponse de ${service.nom} illisible.` }
    return { motif: `${service.nom} est injoignable.`, detail: String(e).slice(0, 200) }
  }
}

export async function releve(requete) {
  if (requete.method !== 'POST') {
    return Response.json({ erreur: 'Méthode non autorisée' }, { status: 405 })
  }

  const services = fournisseurs()
  if (services.length === 0) {
    // Pas de clé : on le dit franchement plutôt que d'échouer en silence.
    // L'instrument fonctionne sans — l'analyste lit, comme il l'a toujours fait.
    return Response.json(
      { indisponible: true, motif: 'Aucune clé GEMINI_API_KEY ou GROQ_API_KEY configurée sur ce déploiement.' },
      { status: 503 },
    )
  }

  let pieces
  try {
    pieces = await requete.json()
  } catch {
    return Response.json({ erreur: 'Corps de requête illisible' }, { status: 400 })
  }

  // Le mode « description » court-circuite la grille : on ne relève rien, on décrit.
  const modeDescription = pieces.mode === 'description'

  const contenu = [
    pieces.titre && `Titre : ${pieces.titre}`,
    pieces.type && `Nature de la pièce : ${pieces.type}`,
    pieces.texte && `Texte de la publication :\n${pieces.texte}`,
    pieces.contexte && `Contexte du partenariat : ${pieces.contexte}`,
    pieces.marque && `Marque : ${pieces.marque}`,
    pieces.createur && `Créateur : ${pieces.createur}`,
    pieces.descriptionVisuel && `Description du visuel fournie par l'analyste :\n${pieces.descriptionVisuel}`,
  ].filter(Boolean).join('\n\n')

  if (pieces.image && (typeof pieces.image !== 'string' || pieces.image.length > IMAGE_MAX || !IMAGE_ADMISE.test(pieces.image))) {
    return Response.json({ indisponible: true, motif: 'Visuel illisible ou trop lourd.' }, { status: 400 })
  }
  const image = pieces.image || null

  if (!contenu.trim() && !image) {
    return Response.json({ erreur: 'Aucune pièce à relever' }, { status: 400 })
  }

  // ── Le renfort ────────────────────────────────────────────────────────
  // On lance le préféré, puis le second s'il tarde. La première réponse valable
  // gagne ; si les deux échouent, on rend les deux motifs.
  const debut = Date.now()
  const utiles = services.filter((s) => s.voitImage ? true : Boolean(contenu.trim()))
  if (utiles.length === 0) {
    return Response.json({ indisponible: true, motif: 'Aucune pièce exploitable.' }, { status: 400 })
  }

  const restant = () => BUDGET_TOTAL - (Date.now() - debut)
  const echecs = []
  const tentatives = []

  const lancer = (service) =>
    interroger(service, contenu, service.voitImage ? image : null, restant(), modeDescription).then((r) => {
      if (r.releve) return { ...r, service }
      echecs.push({ nom: service.nom, motif: r.motif, detail: r.detail })
      throw new Error(r.motif)
    })

  tentatives.push(lancer(utiles[0]))
  if (utiles[1]) {
    tentatives.push(
      new Promise((resolve, reject) => {
        const minuteur = setTimeout(() => lancer(utiles[1]).then(resolve, reject), RENFORT_APRES)
        // Si le préféré répond avant, le renfort ne part jamais.
        tentatives[0].then(() => clearTimeout(minuteur)).catch(() => {})
      }),
    )
  }

  try {
    const gagnant = await Promise.any(tentatives)
    return Response.json({
      ...gagnant.releve,
      versionGrille: GRILLE_VERSION,
      modele: gagnant.service.modele,
      imageLue: Boolean(gagnant.service.voitImage && image),
      relais: echecs.length ? echecs.map((e) => e.motif).join(' ') : undefined,
    })
  } catch {
    // Promise.any n'a rien eu : tout le monde a échoué.
  }

  return Response.json(
    { indisponible: true, motif: echecs.map((e) => e.motif).join(' '), detail: echecs.map((e) => e.detail).filter(Boolean).join(' · ') },
    { status: 502 },
  )
}
