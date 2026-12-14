/*
  All the rules live here as pure functions: the checks, the money moves and
  the derived views. The store only holds the result. Every mutation returns
  the next state plus a result with a clear message, so no view can drift.
*/
import {
  MAX_ACTIVE_BOOKINGS,
  MAX_COST,
  MIN_COST,
  START_CREDITS,
  type ActionResult,
  type AppState,
  type Booking,
  type LedgerEntry,
  type Offer,
  type OfferInput,
  type Session,
} from './data'
import { CATEGORIES, LEVELS } from './data'

const HOUR = 3_600_000

const fail = (message: string, errors?: Record<string, string>): { next: null; result: ActionResult } => ({
  next: null,
  result: { ok: false, message, errors },
})

const ok = (next: AppState, message: string, extra: Partial<ActionResult> = {}) => ({
  next,
  result: { ok: true, message, ...extra },
})

const uid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`

const bookingCode = (s: AppState) => {
  let code = ''
  do code = `SS-${Math.floor(1000 + Math.random() * 9000)}`
  while (s.bookings.some((b) => b.id === code))
  return code
}

/* ------------------------------------------------------------- Derived views */

export const memberOf = (s: AppState, id: string) => s.members.find((m) => m.id === id) ?? s.members[0]
export const offerOf = (s: AppState, id: string) => s.offers.find((o) => o.id === id)
export const mentorName = (s: AppState, offer: Offer) => memberOf(s, offer.mentorId).name

export const balanceOf = (s: AppState, memberId: string) =>
  s.ledger.reduce((sum, e) => (e.memberId === memberId ? sum + e.amount : sum), 0)

export const startingPlusLedger = (s: AppState, memberId: string) =>
  START_CREDITS + s.ledger.reduce((sum, e) => (e.memberId === memberId && e.kind !== 'grant' ? sum + e.amount : sum), 0)

export const ledgerOf = (s: AppState, memberId: string) =>
  s.ledger.filter((e) => e.memberId === memberId).sort((a, b) => b.at - a.at)

export const takenSlotIds = (s: AppState) => new Set(s.bookings.filter((b) => b.status !== 'cancelled').map((b) => b.slotId))

export const openSlotsOf = (s: AppState, offer: Offer, now = Date.now()) => {
  const taken = takenSlotIds(s)
  return offer.slots.filter((slot) => slot.at > now && !taken.has(slot.id)).sort((a, b) => a.at - b.at)
}

export const averageRating = (offer: Offer, bookings: Booking[]) => {
  const rated = bookings.filter((b) => b.offerId === offer.id && typeof b.rating === 'number')
  const total = offer.seedRating * offer.seedCount + rated.reduce((sum, b) => sum + (b.rating ?? 0), 0)
  const count = offer.seedCount + rated.length
  return count ? { average: total / count, count } : null
}

export const bookedSlots = (s: AppState, offerId: string) => s.bookings.filter((b) => b.offerId === offerId && b.status !== 'cancelled').length

export const activeBookingsOf = (s: AppState, learnerId: string) =>
  s.bookings.filter((b) => b.learnerId === learnerId && b.status === 'booked')

export const sessionsOf = (s: AppState, learnerId: string): Session[] =>
  s.bookings
    .filter((b) => b.learnerId === learnerId)
    .map((b) => ({ booking: b, offer: offerOf(s, b.offerId) }))
    .filter((x): x is Session => Boolean(x.offer))
    .sort((a, b) => b.booking.start - a.booking.start)

export const mentorSessionsOf = (s: AppState, mentorId: string): Session[] =>
  s.bookings
    .filter((b) => b.mentorId === mentorId)
    .map((b) => ({ booking: b, offer: offerOf(s, b.offerId) }))
    .filter((x): x is Session => Boolean(x.offer))
    .sort((a, b) => a.booking.start - b.booking.start)

export const offersOf = (s: AppState, mentorId: string) => s.offers.filter((o) => o.mentorId === mentorId)

const overlaps = (aStart: number, aDuration: number, bStart: number, bDuration: number) =>
  aStart < bStart + bDuration * 60_000 && bStart < aStart + aDuration * 60_000

export const refundFor = (booking: Booking, now = Date.now()) =>
  booking.start - now >= 2 * HOUR ? booking.cost : Math.floor(booking.cost / 2)

/* ---------------------------------------------------------------- Mutations */

export function applyBook(s: AppState, offerId: string, slotId: string, now = Date.now()) {
  const learnerId = s.activeMemberId
  const offer = offerOf(s, offerId)
  if (!offer) return fail('That offer no longer exists.')
  if (offer.mentorId === learnerId) return fail('This is your own offer. You cannot book it.')

  const slot = offer.slots.find((x) => x.id === slotId)
  if (!slot) return fail('Pick a slot for this session.')
  if (slot.at <= now) return fail('That slot has already started. Pick a later slot.')
  if (takenSlotIds(s).has(slot.id)) return fail('That slot is already taken. Pick another one.')

  const balance = balanceOf(s, learnerId)
  if (balance < offer.cost) return fail(`You need ${offer.cost} credits but your wallet has ${balance}.`)

  const active = activeBookingsOf(s, learnerId)
  if (active.length >= MAX_ACTIVE_BOOKINGS) return fail(`You already have ${MAX_ACTIVE_BOOKINGS} active bookings. Complete or cancel one first.`)

  const clash = active.find((b) => overlaps(b.start, b.duration, slot.at, offer.duration))
  if (clash) {
    const other = offerOf(s, clash.offerId)
    return fail(`This session overlaps your ${other?.title ?? 'other'} session on ${fmtDateTime(clash.start)}.`)
  }

  const id = bookingCode(s)
  const booking: Booking = {
    id,
    offerId: offer.id,
    slotId: slot.id,
    learnerId,
    mentorId: offer.mentorId,
    cost: offer.cost,
    duration: offer.duration,
    start: slot.at,
    createdAt: now,
    status: 'booked',
  }
  const entry: LedgerEntry = { id: uid('l'), memberId: learnerId, bookingId: id, at: now, amount: -offer.cost, kind: 'booking' }
  return ok({ ...s, bookings: [...s.bookings, booking], ledger: [...s.ledger, entry] }, `Booked “${offer.title}”. Your booking ID is ${id}.`, { bookingId: id })
}

export function applyCancel(s: AppState, bookingId: string, now = Date.now()) {
  const booking = s.bookings.find((b) => b.id === bookingId)
  if (!booking) return fail('That booking no longer exists.')
  if (booking.learnerId !== s.activeMemberId) return fail('You can only cancel your own bookings.')
  if (booking.status === 'completed') return fail('Completed sessions cannot be cancelled.')
  if (booking.status === 'cancelled') return fail('This session is already cancelled.')
  if (now >= booking.start) return fail('This session has already started. Ask the mentor to mark it completed.')

  const refund = refundFor(booking, now)
  const ledger = booking.refund === undefined && refund > 0
    ? [...s.ledger, { id: uid('l'), memberId: booking.learnerId, bookingId, at: now, amount: refund, kind: 'refund' as const }]
    : s.ledger
  const bookings = s.bookings.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' as const, cancelledAt: now, refund } : b))
  const timing = refund === booking.cost ? 'full refund, more than 2 hours before the start' : 'half refund, less than 2 hours before the start'
  return ok({ ...s, bookings, ledger }, `Booking ${booking.id} cancelled. ${refund} of ${booking.cost} credits refunded (${timing}).`)
}

export function applyComplete(s: AppState, bookingId: string, now = Date.now()) {
  const booking = s.bookings.find((b) => b.id === bookingId)
  if (!booking) return fail('That booking no longer exists.')
  if (booking.mentorId !== s.activeMemberId) return fail('Only the mentor can complete this session.')
  if (booking.status === 'cancelled') return fail('Cancelled sessions cannot be completed.')
  if (booking.status === 'completed') return fail('This session is already completed.')
  if (now < booking.start) return fail(`You can complete this session after it starts on ${fmtDateTime(booking.start)}.`)

  const bookings = s.bookings.map((b) => (b.id === bookingId ? { ...b, status: 'completed' as const, completedAt: now } : b))
  const ledger = [...s.ledger, { id: uid('l'), memberId: booking.mentorId, bookingId, at: now, amount: booking.cost, kind: 'earning' as const }]
  return ok({ ...s, bookings, ledger }, `Session completed. ${booking.cost} credits added to your wallet.`)
}

export function applyRate(s: AppState, bookingId: string, value: number) {
  const booking = s.bookings.find((b) => b.id === bookingId)
  if (!booking) return fail('That booking no longer exists.')
  if (booking.learnerId !== s.activeMemberId) return fail('Only the learner can rate this session.')
  if (booking.status !== 'completed') return fail('You can rate a session only after it is completed.')
  if (typeof booking.rating === 'number') return fail('You have already rated this session.')
  if (!Number.isInteger(value) || value < 1 || value > 5) return fail('Pick a rating from 1 to 5.')
  const bookings = s.bookings.map((b) => (b.id === bookingId ? { ...b, rating: value } : b))
  return ok({ ...s, bookings }, `Thanks, you rated this session ${value} out of 5.`)
}

export function applyCreateOffer(s: AppState, input: OfferInput, now = Date.now()) {
  const errors: Record<string, string> = {}
  const title = input.title.trim()
  if (title.length < 3 || title.length > 60) errors.title = 'Give the offer a title of 3 to 60 characters.'
  if (!CATEGORIES.includes(input.category)) errors.category = 'Pick a category.'
  if (!LEVELS.includes(input.level)) errors.level = 'Pick a level.'
  if (input.duration !== 30 && input.duration !== 60) errors.duration = 'Pick 30 or 60 minutes.'
  if (!Number.isInteger(input.cost) || input.cost < MIN_COST || input.cost > MAX_COST) errors.cost = `Set a cost from ${MIN_COST} to ${MAX_COST} credits.`

  const times = [...input.slotTimes].filter((t) => Number.isFinite(t)).sort((a, b) => a - b)
  if (times.length === 0) errors.slots = 'Add at least one slot.'
  else if (times.some((t) => t <= now + 5 * 60_000)) errors.slots = 'Every slot must start in the future.'
  else if (times.some((t, i) => i > 0 && t - times[i - 1] < 15 * 60_000)) errors.slots = 'Two slots are too close together. Leave at least 15 minutes between them.'

  if (Object.keys(errors).length) return fail('Check the highlighted fields.', errors)

  const offer: Offer = {
    id: uid('o'),
    mentorId: s.activeMemberId,
    title,
    category: input.category,
    level: input.level,
    duration: input.duration,
    cost: input.cost,
    blurb: 'A new offer from your demo member.',
    seedRating: 0,
    seedCount: 0,
    slots: times.map((at) => ({ id: uid('s'), at })),
  }
  return ok({ ...s, offers: [offer, ...s.offers] }, `“${title}” is live on the marketplace.`, { offerId: offer.id })
}

/* ------------------------------------------------------------------ Format */

const dateTimeFmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const dayFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const timeFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })

export const fmtDateTime = (ts: number) => dateTimeFmt.format(new Date(ts))
export const fmtDay = (ts: number) => dayFmt.format(new Date(ts))
export const fmtTime = (ts: number) => timeFmt.format(new Date(ts))

export const toLocalInput = (ts: number) => {
  const d = new Date(ts)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}

export const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
