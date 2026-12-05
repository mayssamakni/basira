import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// `cn` — fusion de classes Tailwind, configurée pour CE projet.
//
// Pourquoi ce fichier existe, et pourquoi il ne faut pas revenir au `twMerge` nu.
//
// La charte déclare ses tailles de police sous des noms propres : `text-caption`,
// `text-callout`, `text-body`, `text-headline`, `text-title` (voir `tailwind.config.js`).
// Ce sont des TAILLES. Mais `tailwind-merge`, qui ne lit pas la configuration du projet,
// range tout `text-<mot>` inconnu parmi les COULEURS de texte — et considère donc qu'une
// taille et une couleur sont en conflit. Dans une fusion, la dernière gagne.
//
// Conséquence, mesurée dans le navigateur : les variantes de `Button` émettent bien leur
// couleur (`primary: 'bg-primary text-primary-foreground …'`), puis la taille arrive après
// (`sm: 'h-9 px-4 text-caption …'`) et **évince la couleur**. Zéro élément de la page ne
// portait `text-primary-foreground`, alors que la source l'écrit sur chaque bouton
// primaire. Le bouton tombait donc sur la couleur héritée — encre sur azur, contraste
// 2,92:1, sous le seuil AA de 4,5:1. Toutes les variantes perdaient leur couleur ; seule
// `primary` le montrait, parce qu'elle seule pose un fond soutenu.
//
// On déclare donc ces cinq noms comme des tailles de police. `tailwind-merge` cesse de
// les confondre avec des couleurs, et chaque variante garde la sienne.
const fusionner = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['caption', 'callout', 'body', 'headline', 'title'] }],
    },
  },
})

export function cn(...classes) {
  return fusionner(clsx(classes))
}
