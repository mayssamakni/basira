import {
  ChartPolar, ChatsCircle, CheckSquareOffset, Compass, Lightbulb, ListChecks, ShieldCheck, Signature,
  SlidersHorizontal, Stack, Tray, UserFocus,
} from '../../components/icons.jsx'

export const SECTIONS = {
  marque: {
    id: 'marque',
    nom: 'Marque',
    titre: 'Marque',
    desc: 'Voir le risque d’un partenariat.',
    tone: 'marque',
    anim: 'marque',
    // L'illustration 3D n'est plus une cible fléchée (qui parlait du public comme d'une
    // proie) mais un cahier de bord : la marque qui consigne, qui s'inscrit dans la durée,
    // qui tient une lucidité sur le risque.
    image: 'notebook',
    teinte: '#0A6DD6',
    teintes: ['#15508E', '#0A6DD6', '#15508E'],
    benefices: [
      { icone: ShieldCheck, texte: 'Deux seuils de rupture vérifiés en premier' },
      { icone: ChartPolar, texte: 'Une cartographie sur trois axes, sans score' },
      { icone: Signature, texte: 'Des recommandations à joindre au dossier' },
    ],
  },
  createur: {
    id: 'createur',
    nom: 'Créateur',
    titre: 'Créateur',
    desc: 'Voir l’effet d’une publication.',
    tone: 'createur',
    anim: 'createur',
    // La règle : LA MARQUE PREND LE BLEU DU LOGO, LE CRÉATEUR SON VERT. C'est la
    // structure du logo lui-même, où les deux couleurs coexistent, et c'est déjà ce
    // que fait le seuil — les deux surfaces disent enfin la même chose des mêmes
    // acteurs.
    //
    // Deux essais écartés en chemin, et la raison vaut d'être notée :
    //   — #1F558E et #163F6E, les valeurs d'origine, étaient inventés ;
    //   — #0132B9 et #0549C4, pourtant au nuancier, sont à 224° et 219° de teinte
    //     quand toute la palette du site tient à 211°. En aplat ils virent à
    //     l'indigo, et le cahier proscrit nommément les dégradés violets. Mesuré à
    //     l'écran, pas supposé.
    //
    // Le vert ne note rien : il nomme un acteur. Les axes restent monochromes, et
    // aucun rouge n'existe dans ce dispositif — il n'y a donc pas d'échelle bon/mauvais.
    teinte: '#2A6401',
    teintes: ['#084201', '#2A6401', '#084201'],
    benefices: [
      { icone: Stack, texte: 'Vos publications rassemblées en un recueil' },
      { icone: ChatsCircle, texte: 'Une lecture de ce qu’elles font à vos abonnés' },
      { icone: UserFocus, texte: 'Un portrait qualitatif de votre profil' },
    ],
  },
}

export const ETAPES = [
  { id: 'espace', nom: 'Espace', icone: Compass, aide: '' },
  { id: 'mode', nom: 'Mode', icone: SlidersHorizontal, aide: '' },
  { id: 'recueil', nom: 'Contenus', icone: Tray, aide: 'Ajoutez un partenariat et ses contenus, puis évaluez chaque contenu. Des exemples sont déjà là.' },
  { id: 'evaluation', nom: 'Évaluation', icone: ListChecks, aide: 'Répondez à deux questions de sécurité, puis à trois questions simples, en disant pourquoi.' },
  { id: 'restitution', nom: 'Restitution', icone: ChartPolar, aide: 'Lisez la cartographie, vos raisons et ce qu’il faudrait changer.' },
]

export const MODES = {
  publie: {
    slug: 'publie',
    id: 'contenuPublie',
    nom: 'Un contenu déjà publié',
    court: 'Contenu publié',
    anim: 'publie',
    // Surtitres signifiants (plutôt que « Mode 1/2/3 »), descriptions harmonisées : les
    // trois commencent par « Lire », même structure, même longueur. La paire se tient.
    label: 'Un diagnostic',
    desc: 'Lire un visuel déjà publié.',
    // `accueil` : la page sur laquelle le mode s'ouvre. `contenus` : la page où les
    // pièces se déposent — ce n'est plus la même depuis que le tableau de bord existe.
    accueil: 'tableau',
    contenus: 'recueil',
    // Image (plutôt qu'une sphère-œil générique qui doublait l'œil de la barre haute) :
    // un contenu publié EST une image, le signe est direct et lisible.
    illustration: 'picture',
    benefices: [
      { icone: CheckSquareOffset, texte: 'Lecture du contenu tel qu’il circule' },
      { icone: ChartPolar, texte: 'Restitution prête à partager' },
    ],
  },
  anticipe: {
    slug: 'anticipe',
    id: 'contenuAnticipe',
    nom: 'Un contenu encore à concevoir',
    court: 'Contenu à concevoir',
    anim: 'anticipe',
    label: 'Une anticipation',
    desc: 'Anticiper ce qu’un projet produira.',
    accueil: 'tableau',
    contenus: 'recueil',
    illustration: 'pencil',
    benefices: [
      { icone: Lightbulb, texte: 'Repérer les risques avant le tournage' },
      { icone: ListChecks, texte: 'Ajuster le brief avec des recommandations' },
    ],
  },
  profil: {
    slug: 'profil',
    id: 'profilCreateur',
    nom: 'Le profil entier d’un créateur',
    court: 'Profil entier',
    anim: 'profil',
    label: 'Un portrait',
    desc: 'Parcourir tout ce qu’un créateur a produit.',
    accueil: 'tableau',
    contenus: 'profil',
    illustration: 'profil',
    benefices: [
      { icone: Stack, texte: 'Toutes les lectures d’un créateur réunies' },
      { icone: UserFocus, texte: 'Un portrait écrit, jamais une moyenne' },
    ],
  },
}
