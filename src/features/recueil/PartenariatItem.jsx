import { ArrowRight, ArrowsClockwise, Image as ImageIcone, Plus, X } from '../../components/icons.jsx'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { entree, useMoinsDeMouvement } from '../../lib/mouvement.js'
import { Button, IconExternal, NouveauContenuForm, cn } from '../../legacy/app.js'
import { Tuile3D } from '../../components/brand/Tuile3D.jsx'
import { TONS, TYPES, imageContenu, restitution } from '../lecture/lecture.js'
import { useVisuel } from '../../lib/useVisuel.js'
import { enregistrerVisuel, supprimerVisuel } from '../../lib/visuels.js'
import { demanderDescription } from '../lecture/comparaison.js'

const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`
const initiales = (nom) => nom.replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 2).map((m) => m[0]).join('').toUpperCase()

function Confirmation({ texte, onOui, onNon }) {
  return (
    <div role="group" aria-label="Confirmer le retrait" className="flex flex-col gap-3 rounded-2xl border border-border bg-muted p-4 sm:flex-row sm:items-center">
      <p className="flex-1 text-sm text-foreground">{texte}</p>
      <div className="flex gap-2">
        {onOui && (
          <Button size="sm" className="rounded-full" onClick={onOui}>
            Retirer
          </Button>
        )}
        <Button size="sm" variant="ghost" className="rounded-full" onClick={onNon}>
          {onOui ? 'Annuler' : 'Fermer'}
        </Button>
      </div>
    </div>
  )
}

function CarteContenu({ base, p, c, ls, index, onRetirer, onModifier }) {
  const [retrait, setRetrait] = useState(false)
  // Le visuel du contenu : c'est lui qu'on analysera, il doit pouvoir être déposé ici.
  const moins = useMoinsDeMouvement()
  const visuel = useVisuel(c.id)
  const champVisuel = useRef(null)
  const [erreurVisuel, setErreurVisuel] = useState(null)
  const [decrire, setDecrire] = useState('repos')
  const derniere = ls[ls.length - 1]
  const v = derniere && restitution(derniere)
  const type = TYPES[c.type] ?? TYPES.texte
  return (
    <motion.li
      {...entree(index, moins)}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-border bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)]"
    >
      <div className="relative">
        {visuel ? (
          <img
            src={visuel}
            alt={`Visuel de ${c.titre}`}
            className="h-32 w-full bg-[#f4f6f9] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <Tuile3D
            image={imageContenu(c)}
            teinte={v ? TONS[v.ton].hex : undefined}
            className="h-32"
            imgClassName="w-24 group-hover:-translate-y-1.5 group-hover:-rotate-6 group-hover:scale-110"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-foreground">{v ? v.titre : 'À évaluer'}</span>
        <button
          type="button"
          aria-label={`Retirer ${c.titre}`}
          onClick={() => setRetrait(true)}
          className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/20 text-white opacity-0 transition-opacity duration-300 hover:bg-white/35 focus-visible:opacity-100 group-hover:opacity-100 max-md:opacity-100"
        >
          <X weight="bold" className="size-4" />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-semibold text-muted-foreground">{type.nom}</span>
        <h3 className="text-base font-semibold leading-snug text-foreground">{c.titre}</h3>
        {c.description && <p className="line-clamp-3 text-sm text-muted-foreground">{c.description}</p>}
        {c.urlOuFichier && (
          <a href={c.urlOuFichier} target="_blank" rel="noreferrer" className="inline-flex min-h-7 w-fit items-center gap-1 py-0.5 text-sm text-primary hover:underline">
            <IconExternal className="size-4" />
            Voir le contenu
          </a>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => champVisuel.current?.click()}
            className="inline-flex min-h-7 w-fit items-center gap-1.5 py-0.5 text-sm font-medium text-primary transition-colors duration-300 hover:text-primary-ink"
          >
            <ImageIcone weight="bold" className="size-4" />
            {visuel ? 'Remplacer le visuel' : 'Déposer le visuel'}
          </button>
          {visuel && (
            <button
              type="button"
              onClick={() => supprimerVisuel(c.id)}
              className="inline-flex min-h-7 items-center py-0.5 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              Retirer
            </button>
          )}
          <input
            ref={champVisuel}
            type="file"
            accept="image/*"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0]
              e.target.value = ''
              if (!f) return
              setErreurVisuel(null)
              try {
                await enregistrerVisuel(c.id, f)
              } catch {
                setErreurVisuel("Ce fichier n'a pas pu être lu comme une image.")
              }
            }}
          />
        </div>
        {erreurVisuel && <p className="text-sm italic text-foreground">{erreurVisuel}</p>}

        {/* ── DÉCRIRE À LA PLACE DE L'ANALYSTE ──────────────────────────────
            Le travail long, c'est de regarder la pièce et d'écrire ce qu'on y voit.
            Le modèle le prend en charge : il DÉCRIT, il ne qualifie rien, il ne situe
            sur aucun axe. À ce stade l'analyste n'a encore rien décidé, et une
            interprétation précoce l'orienterait.
        
            La description obtenue est posée dans le champ et reste modifiable : elle
            devient celle de l'analyste, qui la relit et la corrige. */}
        {(visuel || c.titre) && (
          <div className="flex flex-col gap-1">
            <button
              type="button"
              disabled={decrire === 'encours'}
              onClick={async () => {
                setDecrire('encours')
                setErreurVisuel(null)
                const r = await demanderDescription({
                  titre: c.titre, type: c.type, texte: c.description, image: visuel,
                })
                if (r.description) {
                  onModifier?.(c.id, { description: r.description })
                  setDecrire('fait')
                } else {
                  setErreurVisuel(r.motif ?? 'La description n’a pas pu être obtenue.')
                  setDecrire('repos')
                }
              }}
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border px-3 text-sm font-medium text-primary transition-colors duration-300 hover:border-primary disabled:opacity-60"
            >
              {decrire === 'encours' ? 'Lecture en cours…' : visuel ? 'Décrire ce visuel avec l’IA' : 'Décrire ce contenu avec l’IA'}
            </button>
            {decrire === 'fait' && (
              <p className="text-xs text-muted-foreground">Description écrite par l’IA. Relisez-la et corrigez-la : elle devient la vôtre.</p>
            )}
          </div>
        )}
        {retrait ? (
          <div className="mt-auto pt-2">
            <Confirmation
              texte={ls.length ? `Retirer ce contenu et ${pluriel(ls.length, 'évaluation', 'évaluations')}.` : 'Retirer ce contenu.'}
              onOui={onRetirer}
              onNon={() => setRetrait(false)}
            />
          </div>
        ) : (
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
            {derniere ? (
              <>
                <Button asChild size="sm" className="rounded-full">
                  <Link to={`${base}/restitution/${p.id}/${c.id}/${derniere.id}`}>
                    Voir la restitution
                    <ArrowRight weight="bold" />
                  </Link>
                </Button>
                {/* Rouvrir la lecture existante, et non en commencer une vierge : l'assistant
                    sait reprendre une évaluation quand son identifiant lui est donné. */}
                <Button asChild size="sm" variant="ghost" className="rounded-full">
                  <Link to={`${base}/evaluation/${p.id}/${c.id}/${derniere.id}`}>
                    <ArrowsClockwise weight="bold" />
                    Reprendre
                  </Link>
                </Button>
              </>
            ) : (
              <Button asChild size="sm" className="rounded-full">
                <Link to={`${base}/evaluation/${p.id}/${c.id}`}>
                  Évaluer
                  <ArrowRight weight="bold" />
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </motion.li>
  )
}

export function PartenariatItem({ base, partenariat: p, lectures, onAjouterContenu, onModifierContenu, onRetirerContenu, onRetirer }) {
  const [ajout, setAjout] = useState(false)
  const [retrait, setRetrait] = useState(false)
  const total = p.contenus.reduce((n, c) => n + (lectures[c.id]?.length ?? 0), 0)
  const lus = p.contenus.filter((c) => lectures[c.id]).length

  return (
    <article className="flex flex-col gap-5 rounded-[28px] bg-[#f4f6f9] p-4 sm:p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex -space-x-3" aria-hidden="true">
          <span className="flex size-12 items-center justify-center rounded-full border-[3px] border-[#f4f6f9] bg-primary-ink text-sm font-semibold text-white">
            {initiales(p.createur.nom)}
          </span>
          <span className="flex size-12 items-center justify-center rounded-full border-[3px] border-[#f4f6f9] bg-primary text-sm font-semibold text-white">
            {initiales(p.marque.nom)}
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {p.createur.nom} <span className="text-muted-foreground">×</span> {p.marque.nom}
          </h2>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {p.createur.plateforme && <span>{p.createur.plateforme}</span>}
            {p.marque.secteur && <span>{p.marque.secteur}</span>}
            <span className="font-medium text-foreground/80">
              {lus} sur {pluriel(p.contenus.length, 'contenu évalué', 'contenus évalués')}
            </span>
            {p.createur.lienProfil && (
              <a href={p.createur.lienProfil} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                <IconExternal className="size-4" />
                Profil
              </a>
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="rounded-full" onClick={() => setAjout(true)} disabled={ajout}>
            <Plus weight="bold" />
            Contenu
          </Button>
          <Button size="sm" variant="ghost" className="rounded-full" onClick={() => setRetrait(true)}>
            Retirer
          </Button>
        </div>
      </header>

      {retrait &&
        (total > 0 ? (
          <Confirmation texte={`Ce partenariat a ${pluriel(total, 'évaluation', 'évaluations')}. Retirez d’abord les contenus évalués.`} onNon={() => setRetrait(false)} />
        ) : (
          <Confirmation
            texte={`Retirer ce partenariat et ${pluriel(p.contenus.length, 'contenu', 'contenus')}. Cette opération ne se défait pas.`}
            onOui={onRetirer}
            onNon={() => setRetrait(false)}
          />
        ))}

      {ajout && (
        <div className="rounded-[24px] bg-white p-4 sm:p-6">
          <NouveauContenuForm
            idBase={p.id}
            onCreer={(c) => {
              onAjouterContenu(c)
              setAjout(false)
            }}
            onAnnuler={() => setAjout(false)}
          />
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {p.contenus.map((c, i) => (
          <CarteContenu key={c.id} base={base} p={p} c={c} ls={lectures[c.id] ?? []} index={i} onRetirer={() => onRetirerContenu(c.id)} onModifier={onModifierContenu} />
        ))}
        {!ajout && (
          <li>
            <button
              onClick={() => setAjout(true)}
              className={cn(
                'flex h-full min-h-40 w-full flex-col items-center justify-center gap-2 rounded-[24px] border-2 border-dashed border-black/10 p-6 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:border-primary/40 hover:bg-white hover:text-primary',
              )}
            >
              <Plus weight="bold" className="size-6" />
              {p.contenus.length ? 'Ajouter un contenu' : 'Ajouter le premier contenu'}
            </button>
          </li>
        )}
      </ul>
    </article>
  )
}
