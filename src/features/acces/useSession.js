import { useSyncExternalStore } from 'react'
import { instantaneCompte, sAbonnerSession } from './session.js'

// Le compte en session, lu par la coquille comme par les écrans. Aucune requête : la
// source est le localStorage, et le module de session prévient ses abonnés quand elle
// change (création, ouverture, clôture).
export function useSession() {
  return useSyncExternalStore(sAbonnerSession, instantaneCompte, () => null)
}
