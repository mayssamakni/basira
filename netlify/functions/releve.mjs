import { AXES, SEUILS, GRILLE_VERSION } from '../../src/domaine/grille.js'

// ═══════════════════════════════════════════════════════════════════════════
// LE RELEVÉ ASSISTÉ
// ═══════════════════════════════════════════════════════════════════════════
//
// Ce que fait cette fonction, et surtout ce qu'elle ne fait pas.
//
// Elle applique la grille à un contenu et en rapporte deux choses par axe : un
// RELEVÉ — ce qui est observable, les indices de la grille présents ou absents —
// et une POSITION PROPOSÉE avec sa raison.
//
// Elle ne décide rien. L'analyste doit accepter ou refuser chaque proposition
// par un geste explicite, et sa propre justification reste obligatoire : le
// modèle ne la pré-remplit jamais. C'est la condition pour que le dispositif
// reste ce que la thèse soutient — un instrument qui soutient le discernement,
// et non un automate qui le remplace.
//
// POURQUOI UNE FONCTION SERVEUR ET PAS UN APPEL DEPUIS LE NAVIGATEUR.
// Le site est statique. Un appel direct à Groq depuis la page exposerait la clé
// d'API à tout visiteur ouvrant les outils de développement. Elle reste ici,
// côté serveur, dans une variable d'environnement que le navigateur ne voit pas.
//
// POURQUOI PAS DE BASE VECTORIELLE.
// La grille entière pèse 2 387 jetons — 1,9 % d'une fenêtre de contexte de
// 128 000. Elle tient donc EN ENTIER dans le prompt. Une recherche par
// similarité n'en retournerait qu'une partie, or la grille doit s'appliquer
// complète et dans l'ordre : deux seuils, puis trois axes. Une grille tronquée
// serait pire que pas d'assistance du tout. Mesuré, pas supposé.

const MODELE = process.env.GROQ_MODELE || 'llama-3.3-70b-versatile'

/** La grille, mise en forme pour le modèle. Elle part entière, à chaque appel. */
function grilleEnTexte() {
  const seuils = SEUILS.map(
    (s, i) => `SEUIL ${i + 1} — ${s.nom}\n${s.description}`,
  ).join('\n\n')

  const axes = AXES.map((a) => {
    const positions = a.positions
      .map((p) => `    ${p.valeur} — ${p.nom}\n       ${p.definition}\n       Indices : ${p.indices.join(' ; ')}`)
      .join('\n')
    return `AXE ${a.nom}\n  Question : ${a.question}\n  Pôle respect : ${a.poles.respect}\n  Pôle exploitation : ${a.poles.exploitation}\n  Positions :\n${positions}`
  }).join('\n\n')

  return `SEUILS DE RECEVABILITÉ\n\n${seuils}\n\n───\n\nAXES\n\n${axes}`
}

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

export default async (requete) => {
  if (requete.method !== 'POST') {
    return Response.json({ erreur: 'Méthode non autorisée' }, { status: 405 })
  }

  const cle = process.env.GROQ_API_KEY
  if (!cle) {
    // Pas de clé : on le dit franchement plutôt que d'échouer en silence.
    // L'instrument fonctionne sans — l'analyste lit, comme il l'a toujours fait.
    return Response.json(
      { indisponible: true, motif: 'Aucune clé GROQ_API_KEY configurée sur ce déploiement.' },
      { status: 503 },
    )
  }

  let pieces
  try {
    pieces = await requete.json()
  } catch {
    return Response.json({ erreur: 'Corps de requête illisible' }, { status: 400 })
  }

  const contenu = [
    pieces.titre && `Titre : ${pieces.titre}`,
    pieces.type && `Nature de la pièce : ${pieces.type}`,
    pieces.texte && `Texte de la publication :\n${pieces.texte}`,
    pieces.contexte && `Contexte du partenariat : ${pieces.contexte}`,
    pieces.marque && `Marque : ${pieces.marque}`,
    pieces.createur && `Créateur : ${pieces.createur}`,
    pieces.descriptionVisuel && `Description du visuel fournie par l'analyste :\n${pieces.descriptionVisuel}`,
  ].filter(Boolean).join('\n\n')

  if (!contenu.trim()) {
    return Response.json({ erreur: 'Aucune pièce à relever' }, { status: 400 })
  }

  try {
    const reponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${cle}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODELE,
        // Température basse : on veut un relevé reproductible, pas une variation
        // d'écriture. Deux analystes sur la même pièce doivent voir le même relevé.
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: `${CONSIGNE}\n\n───\n\nLA GRILLE (version ${GRILLE_VERSION})\n\n${grilleEnTexte()}` },
          { role: 'user', content: `Voici les pièces du contenu à relever.\n\n${contenu}` },
        ],
      }),
    })

    if (!reponse.ok) {
      const detail = await reponse.text()
      return Response.json(
        { indisponible: true, motif: `Groq a répondu ${reponse.status}`, detail: detail.slice(0, 300) },
        { status: 502 },
      )
    }

    const brut = await reponse.json()
    const texte = brut.choices?.[0]?.message?.content ?? '{}'
    let releve
    try {
      releve = JSON.parse(texte)
    } catch {
      return Response.json({ indisponible: true, motif: 'Réponse du modèle illisible' }, { status: 502 })
    }

    // Garde-fou. Le modèle a pour consigne de ne jamais noter ; on vérifie quand
    // même, parce qu'une consigne n'est pas une garantie. Tout champ numérique
    // étranger à la grille est retiré avant d'atteindre l'interface.
    const nettoyer = (o) => {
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

    return Response.json({
      versionGrille: GRILLE_VERSION,
      modele: MODELE,
      ...nettoyer(releve),
    })
  } catch (e) {
    return Response.json({ indisponible: true, motif: String(e).slice(0, 200) }, { status: 502 })
  }
}

export const config = { path: '/api/releve' }
