// Jeu d'icônes dessiné pour Baṣīra.
//
// Le manuscrit l'exige : « un trait linéaire d'une seule épaisseur, sans remplissage »,
// et les icônes sont « tirées de la marque plutôt qu'empruntées aux répertoires des
// applications, le projet n'embarquant aucune bibliothèque d'icônes ».
//
// Deux conséquences tenues ici :
//
// 1. Aucune icône ne porte sa propre couleur. Toutes tracent à `currentColor` : elles
//    prennent la couleur du texte à côté duquel elles se tiennent. C'est ce qui permet à
//    la couleur de vivre sur le texte et sur l'icône, et nulle part ailleurs.
// 2. L'épaisseur est unique, 1,7, et aucune forme n'est pleine.
//
// Les noms reprennent ceux de la bibliothèque qu'elles remplacent, pour que la
// substitution n'oblige pas à relire chaque appel. La propriété `weight` est acceptée et
// ignorée : une seule graisse existe.

function Svg({ weight, children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

// ── Les trois symboles propres à Baṣīra ─────────────────────────────────────
//
// Le manuscrit les nomme : « l'œil, le losange du seuil et la ligne de limite ». Ils
// manquaient au jeu, qui n'avait que des icônes d'application — une ampoule, un
// bouclier, un cadre de portrait. Ces trois-là ne sont pas interchangeables avec
// celles d'un répertoire : elles ne veulent dire quelque chose que dans ce dispositif.

/** L'œil. L'amande des deux croissants, et la pupille à leur intersection. */
export const Oeil = (p) => (
  <Svg {...p}>
    <path d="M2.4 12s3.7-6 9.6-6 9.6 6 9.6 6-3.7 6-9.6 6-9.6-6-9.6-6Z" />
    <circle cx="12" cy="12" r="3.1" />
  </Svg>
)

/** Le losange du seuil. Une décision binaire : on passe, ou l'on s'arrête. */
export const Losange = (p) => (
  <Svg {...p}>
    <path d="M12 3.2 20.8 12 12 20.8 3.2 12Z" />
  </Svg>
)

/** Le losange franchi. Le même, barré : la ligne a été passée, la lecture s'arrête. */
export const LosangeFranchi = (p) => (
  <Svg {...p}>
    <path d="M12 3.2 20.8 12 12 20.8 3.2 12Z" />
    <path d="M8.1 8.1l7.8 7.8" />
  </Svg>
)

/** La ligne de limite. Ce que l'instrument ne franchit pas, et ne mesure pas. */
export const Limite = (p) => (
  <Svg {...p}>
    <path d="M3 12h18" />
    <path d="M6.5 7.4V4.2M12 7.4V4.2M17.5 7.4V4.2" />
  </Svg>
)

export const ArrowLeft = (p) => (
  <Svg {...p}>
    <path d="M19 12H5" />
    <path d="M11 6l-6 6 6 6" />
  </Svg>
)

export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </Svg>
)

export const ArrowsClockwise = (p) => (
  <Svg {...p}>
    <path d="M20 12a8 8 0 1 1-2.6-5.9" />
    <path d="M20 4v4h-4" />
  </Svg>
)

export const CaretDown = (p) => (
  <Svg {...p}>
    <path d="M6 9.5l6 6 6-6" />
  </Svg>
)

export const CaretLeft = (p) => (
  <Svg {...p}>
    <path d="M14.5 6l-6 6 6 6" />
  </Svg>
)

export const CaretRight = (p) => (
  <Svg {...p}>
    <path d="M9.5 6l6 6-6 6" />
  </Svg>
)

/** La triade de la cartographie : trois sommets à distance égale d'un centre. */
export const ChartPolar = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 4.5l6.5 11h-13z" />
    <circle cx="12" cy="12" r="1.1" />
  </Svg>
)

export const ChatsCircle = (p) => (
  <Svg {...p}>
    <path d="M4 18.5V9a5 5 0 0 1 5-5h4a5 5 0 0 1 0 10H8z" />
    <path d="M16.5 14.5a5 5 0 0 1 1.5 3.6V21l-2.6-1.7" />
  </Svg>
)

export const Check = (p) => (
  <Svg {...p}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </Svg>
)

export const CheckCircle = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.3l2.8 2.8L16.2 9.5" />
  </Svg>
)

export const CheckSquareOffset = (p) => (
  <Svg {...p}>
    <path d="M20 12.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V6a1.5 1.5 0 0 1 1.5-1.5H14" />
    <path d="M9 11.5l3 3 8-8.5" />
  </Svg>
)

export const Circle = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
  </Svg>
)

export const Compass = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M15.5 8.5l-2 5-5 2 2-5z" />
  </Svg>
)

/** Le visuel analysé : un cadre, un horizon, un point de lumière. */
export const Image = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <path d="M4 16l4.5-4.5 3.5 3.5 3-3 5 5" />
    <circle cx="9" cy="9" r="1.3" />
  </Svg>
)

export const Lightbulb = (p) => (
  <Svg {...p}>
    <path d="M9 17a6 6 0 1 1 6 0c-.7.5-1 1.2-1 2H10c0-.8-.3-1.5-1-2z" />
    <path d="M10 21h4" />
  </Svg>
)

export const ListBullets = (p) => (
  <Svg {...p}>
    <path d="M9 7h11M9 12h11M9 17h11" />
    <path d="M4.6 7h.01M4.6 12h.01M4.6 17h.01" />
  </Svg>
)

export const ListChecks = (p) => (
  <Svg {...p}>
    <path d="M10 7h10M10 12h10M10 17h10" />
    <path d="M3.5 7l1.4 1.4L7.5 5.8" />
    <path d="M3.5 16.6L4.9 18l2.6-2.6" />
  </Svg>
)

export const PencilSimple = (p) => (
  <Svg {...p}>
    <path d="M4 20l1-4 11-11 3 3-11 11z" />
    <path d="M14.5 6.5l3 3" />
  </Svg>
)

export const Plus = (p) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
)

export const Printer = (p) => (
  <Svg {...p}>
    <path d="M7 9V4h10v5" />
    <path d="M7 18H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 10h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 18h-2" />
    <rect x="7" y="14.5" width="10" height="6" rx="1" />
  </Svg>
)

/** Les deux seuils : ce qui protège avant toute lecture. */
export const ShieldCheck = (p) => (
  <Svg {...p}>
    <path d="M12 3.5l7 2.5v5.5c0 4-3 7.4-7 9-4-1.6-7-5-7-9V6z" />
    <path d="M9 12l2.3 2.3L15.5 10" />
  </Svg>
)

/** La signature de l'analyste : une main qui trace, puis la ligne. */
export const Signature = (p) => (
  <Svg {...p}>
    <path d="M4 15c2.5 0 3-7 5-7s1.5 7 3.5 7 2-4 3.5-4 1.5 2 3 2" />
    <path d="M4 19.5h16" />
  </Svg>
)

export const SlidersHorizontal = (p) => (
  <Svg {...p}>
    <path d="M3.5 8h11M18.5 8H21M3.5 16h3M10.5 16H21" />
    <circle cx="16.5" cy="8" r="2" />
    <circle cx="8.5" cy="16" r="2" />
  </Svg>
)

export const Stack = (p) => (
  <Svg {...p}>
    <path d="M12 3.5l8.5 4.3L12 12 3.5 7.8z" />
    <path d="M3.5 12.2L12 16.5l8.5-4.3" />
    <path d="M3.5 16.4L12 20.7l8.5-4.3" />
  </Svg>
)

export const Tray = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
    <path d="M3.5 14h4l1.5 2.5h6L16.5 14h4" />
  </Svg>
)

/** L'adepte : présent dans le cadre de l'examen, jamais saisi comme donnée. */
export const UserFocus = (p) => (
  <Svg {...p}>
    <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
    <circle cx="12" cy="10.5" r="2.2" />
    <path d="M8.5 16.5a3.8 3.8 0 0 1 7 0" />
  </Svg>
)

export const X = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)
