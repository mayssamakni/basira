import { useState } from 'react'
import { Button, Field, Input } from '../../legacy/app.js'

const VIDE = { createurNom: '', createurPlateforme: '', createurLienProfil: '', marqueNom: '', marqueSecteur: '' }

export function PartenaireForm({ onCreer, onAnnuler }) {
  const [v, setV] = useState(VIDE)
  const champ = (k) => ({ id: `np-${k}`, value: v[k], onChange: (e) => setV({ ...v, [k]: e.target.value }) })
  const valide = v.createurNom.trim() && v.marqueNom.trim()

  return (
    <form
      className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6"
      onSubmit={(e) => {
        e.preventDefault()
        if (!valide) return
        onCreer(Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.trim()])))
      }}
    >
      <h2 className="text-lg font-semibold text-foreground">Nouveau partenariat</h2>
      <p className="mt-1 text-callout text-muted-foreground">Le créateur et la marque. Les contenus viennent ensuite.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-4 text-sm font-semibold text-createur">Créateur</legend>
          <Field label="Nom" htmlFor="np-createurNom">
            <Input {...champ('createurNom')} required autoFocus />
          </Field>
          <Field label="Plateforme" htmlFor="np-createurPlateforme">
            <Input {...champ('createurPlateforme')} placeholder="Instagram, TikTok" />
          </Field>
          <Field label="Lien du profil" htmlFor="np-createurLienProfil">
            <Input {...champ('createurLienProfil')} type="url" placeholder="https://" />
          </Field>
        </fieldset>
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-4 text-sm font-semibold text-marque">Marque</legend>
          <Field label="Nom" htmlFor="np-marqueNom">
            <Input {...champ('marqueNom')} required />
          </Field>
          <Field label="Secteur" htmlFor="np-marqueSecteur">
            <Input {...champ('marqueSecteur')} />
          </Field>
        </fieldset>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onAnnuler}>
          Annuler
        </Button>
        <Button type="submit" disabled={!valide}>
          Enregistrer le partenariat
        </Button>
      </div>
    </form>
  )
}
