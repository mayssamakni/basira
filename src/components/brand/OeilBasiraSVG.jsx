import { useId } from 'react'

// L'œil de Baṣīra, en React — le MÊME que celui du seuil, tracé à la main en SVG.
//
// Pourquoi un second fichier plutôt qu'un partage : le seuil est en Astro, l'instrument
// en React, et les deux ne peuvent pas consommer le même composant. La géométrie est
// identique au trait près — mêmes rayons, mêmes angles, même amande — et les deux
// fichiers sont engendrés par le même script. Toute retouche se fait sur les deux.
//
// Ici l'œil ne sert jamais de sujet : il veille en fond, derrière le dossier. Il ne
// prend aucun clic, et aucun lecteur d\'écran ne l\'annonce.
export function OeilBasiraSVG({ className }) {
  // Un identifiant par instance : sans cela, deux œils sur une même page se
  // voleraient leur découpe de paupière.
  const id = useId().replace(/:/g, '')

  return (
    <svg
      className={className}
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="oeilb__couronnes">
        <path className="oeilb__arc" style={{ "--i": 0 }} d="M 45.1 382.8 A 268 268 0 0 1 511.2 135.0" stroke="#0A6DD6" strokeWidth="15" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 1 }} d="M 557.6 226.1 A 268 268 0 0 1 226.1 557.6" stroke="#1F8A70" strokeWidth="15" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 2 }} d="M 53.4 325.9 A 248 248 0 0 1 459.4 110.0" stroke="#00A9E0" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 3 }} d="M 547.8 308.7 A 248 248 0 0 1 291.3 547.8" stroke="#8CC63F" strokeWidth="13" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 4 }} d="M 78.9 253.0 A 226 226 0 0 1 503.1 200.9" stroke="#1F8A70" strokeWidth="17" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 5 }} d="M 522.6 339.2 A 226 226 0 0 1 173.6 487.4" stroke="#FFC20E" strokeWidth="17" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 6 }} d="M 119.9 204.2 A 204 204 0 0 1 473.0 191.9" stroke="#8CC63F" strokeWidth="15" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 7 }} d="M 494.0 363.0 A 204 204 0 0 1 237.0 494.0" stroke="#F7941E" strokeWidth="15" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 8 }} d="M 152.8 193.0 A 182 182 0 0 1 481.6 287.3" stroke="#FFC20E" strokeWidth="19" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 9 }} d="M 450.9 401.8 A 182 182 0 0 1 149.1 401.8" stroke="#F0414A" strokeWidth="19" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 10 }} d="M 210.5 167.4 A 160 160 0 0 1 459.9 305.6" stroke="#F7941E" strokeWidth="17" strokeLinecap="round" fill="none" />
        <path className="oeilb__arc" style={{ "--i": 11 }} d="M 402.8 422.6 A 160 160 0 0 1 188.9 415.1" stroke="#E6007E" strokeWidth="17" strokeLinecap="round" fill="none" />
      </g>

      {/* L'amande : les deux croissants du logo. */}
      <path className="oeilb__amande" d="M 154.0 300.0 A 178.2 178.2 0 0 1 446.0 300.0 M 446.0 300.0 A 178.2 178.2 0 0 1 154.0 300.0 Z" fill="#FBFDFF" />

      <circle className="oeilb__iris" cx="306" cy="298" r="66" fill="#0A6DD6" />
      <circle className="oeilb__pupille" cx="306" cy="298" r="38" fill="#0B1A2E" />
      <circle className="oeilb__eclat" cx="326" cy="278" r="14" fill="#FFFFFF" />
      <circle className="oeilb__eclat" cx="290" cy="316" r="6.5" fill="#FFFFFF" opacity="0.72" />

      {/* La paupière : l'amande elle-même, qui descend et remonte. */}
      <defs>
        <clipPath id={`dec-${id}`}>
          <path d="M 154.0 300.0 A 178.2 178.2 0 0 1 446.0 300.0 M 446.0 300.0 A 178.2 178.2 0 0 1 154.0 300.0 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#dec-${id})`}>
        <path className="oeilb__paupiere" d="M 154.0 300.0 A 178.2 178.2 0 0 1 446.0 300.0 M 446.0 300.0 A 178.2 178.2 0 0 1 154.0 300.0 Z" fill="#0B1A2E" />
      </g>
    </svg>
  )
}
