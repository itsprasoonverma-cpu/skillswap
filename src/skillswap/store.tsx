import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { createSeed, type ActionResult, type AppState, type Member, type OfferInput } from './data'
import { applyBook, applyCancel, applyComplete, applyCreateOffer, applyRate, memberOf } from './engine'

/*
  One store for every view. The whole state is written to localStorage after
  each change, so a refresh keeps members, offers, bookings and credits.
*/
const KEY = 'skillswap:v1'

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return createSeed()
    const parsed = JSON.parse(raw) as AppState
    const valid =
      parsed &&
      parsed.version === 1 &&
      Array.isArray(parsed.members) &&
      Array.isArray(parsed.offers) &&
      Array.isArray(parsed.bookings) &&
      Array.isArray(parsed.ledger) &&
      parsed.members.some((m) => m.id === parsed.activeMemberId)
    return valid ? parsed : createSeed()
  } catch {
    return createSeed()
  }
}

type Store = {
  state: AppState
  me: Member
  setMember: (id: string) => void
  book: (offerId: string, slotId: string) => ActionResult
  cancel: (bookingId: string) => ActionResult
  complete: (bookingId: string) => ActionResult
  rate: (bookingId: string, value: number) => ActionResult
  createOffer: (input: OfferInput) => ActionResult
  reset: () => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage blocked: the demo still works for this visit */
    }
  }, [state])

  const setMember = useCallback((id: string) => {
    setState((s) => (s.members.some((m) => m.id === id) ? { ...s, activeMemberId: id } : s))
  }, [])

  const run = useCallback(
    (fn: (s: AppState) => { next: AppState | null; result: ActionResult }) => {
      const { next, result } = fn(state)
      if (next) setState(next)
      return result
    },
    [state],
  )

  const book = useCallback((offerId: string, slotId: string) => run((s) => applyBook(s, offerId, slotId)), [run])
  const cancel = useCallback((bookingId: string) => run((s) => applyCancel(s, bookingId)), [run])
  const complete = useCallback((bookingId: string) => run((s) => applyComplete(s, bookingId)), [run])
  const rate = useCallback((bookingId: string, value: number) => run((s) => applyRate(s, bookingId, value)), [run])
  const createOffer = useCallback((input: OfferInput) => run((s) => applyCreateOffer(s, input)), [run])
  const reset = useCallback(() => setState(createSeed()), [])

  const me = memberOf(state, state.activeMemberId)
  const value = useMemo(
    () => ({ state, me, setMember, book, cancel, complete, rate, createOffer, reset }),
    [state, me, setMember, book, cancel, complete, rate, createOffer, reset],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const store = useContext(Ctx)
  if (!store) throw new Error('useStore outside StoreProvider')
  return store
}
