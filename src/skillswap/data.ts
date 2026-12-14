/*
  Domain data for SkillSwap: members, offers, slots, bookings and the ledger.
  The seed is built relative to "now" so the demo always has slots in the
  next 7 days, one session that has already started, and one completed one.
*/

export const START_CREDITS = 10
export const MAX_ACTIVE_BOOKINGS = 3
export const MIN_COST = 1
export const MAX_COST = 5

export type Level = 'Beginner' | 'Intermediate' | 'Advanced'
export const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced']

export type Category = 'Web Development' | 'Design' | 'Languages' | 'Music' | 'Maths & Science' | 'Career'
export const CATEGORIES: Category[] = ['Web Development', 'Design', 'Languages', 'Music', 'Maths & Science', 'Career']

export type Tone = 'yellow' | 'cyan' | 'pink' | 'violet' | 'palm'

export type Member = { id: string; name: string; skills: string; tone: Tone }
export type Slot = { id: string; at: number }
export type Offer = {
  id: string
  mentorId: string
  title: string
  category: Category
  level: Level
  duration: 30 | 60
  cost: number
  blurb: string
  seedRating: number
  seedCount: number
  slots: Slot[]
}
export type BookingStatus = 'booked' | 'completed' | 'cancelled'
export type Booking = {
  id: string
  offerId: string
  slotId: string
  learnerId: string
  mentorId: string
  cost: number
  duration: 30 | 60
  start: number
  createdAt: number
  status: BookingStatus
  completedAt?: number
  cancelledAt?: number
  refund?: number
  rating?: number
}
export type LedgerKind = 'grant' | 'booking' | 'refund' | 'earning'
export type LedgerEntry = { id: string; memberId: string; bookingId?: string; at: number; amount: number; kind: LedgerKind }

export type AppState = {
  version: 1
  createdAt: number
  members: Member[]
  offers: Offer[]
  bookings: Booking[]
  ledger: LedgerEntry[]
  activeMemberId: string
}

export type OfferInput = {
  title: string
  category: Category
  level: Level
  duration: 30 | 60
  cost: number
  slotTimes: number[]
}

export type ActionResult = {
  ok: boolean
  message: string
  errors?: Record<string, string>
  bookingId?: string
  offerId?: string
}

export type Session = { booking: Booking; offer: Offer }

export const MEMBERS: Member[] = [
  { id: 'm-aria', name: 'Aria Sen', skills: 'React, Figma, public speaking', tone: 'yellow' },
  { id: 'm-dev', name: 'Dev Patel', skills: 'CSS, Git, JavaScript', tone: 'cyan' },
  { id: 'm-meera', name: 'Meera Nair', skills: 'Posters, type, portfolios', tone: 'pink' },
  { id: 'm-ravi', name: 'Ravi Kumar', skills: 'Calculus, physics', tone: 'violet' },
  { id: 'm-zoya', name: 'Zoya Khan', skills: 'Guitar, songwriting', tone: 'palm' },
  { id: 'm-kai', name: 'Kai Menon', skills: 'French, Japanese', tone: 'yellow' },
]

type OfferSeed = Omit<Offer, 'slots'> & { slotHours: number[] }

/* Hours from now. Negative hours are past slots, kept so the demo has a
   session that has started and one that is already completed. */
const OFFER_SEEDS: OfferSeed[] = [
  { id: 'o-react', mentorId: 'm-aria', title: 'React from Scratch', category: 'Web Development', level: 'Intermediate', duration: 60, cost: 3, blurb: 'Components, props and hooks, built in one sitting.', seedRating: 4.6, seedCount: 12, slotHours: [-1, 26, 50, 74] },
  { id: 'o-figma', mentorId: 'm-aria', title: 'Figma Prototyping', category: 'Design', level: 'Beginner', duration: 60, cost: 2, blurb: 'From artboard to clickable prototype in an hour.', seedRating: 4.4, seedCount: 9, slotHours: [-48, 30, 54, 78] },
  { id: 'o-public', mentorId: 'm-aria', title: 'Public Speaking 101', category: 'Career', level: 'Beginner', duration: 30, cost: 2, blurb: 'Nerves, structure and a voice that carries.', seedRating: 4.8, seedCount: 21, slotHours: [20, 44] },
  { id: 'o-grid', mentorId: 'm-dev', title: 'CSS Grid Without Tears', category: 'Web Development', level: 'Beginner', duration: 30, cost: 2, blurb: 'Track sizing, gaps and the three rules that matter.', seedRating: 4.3, seedCount: 8, slotHours: [24, 48, 72] },
  { id: 'o-git', mentorId: 'm-dev', title: 'Git and GitHub Basics', category: 'Web Development', level: 'Beginner', duration: 60, cost: 3, blurb: 'Branch, commit, merge, and survive a conflict.', seedRating: 4.5, seedCount: 15, slotHours: [28, 52, 96] },
  { id: 'o-poster', mentorId: 'm-meera', title: 'Poster Design in Canva', category: 'Design', level: 'Beginner', duration: 60, cost: 2, blurb: 'A club poster that reads from across the corridor.', seedRating: 4.2, seedCount: 6, slotHours: [22, 46, 70] },
  { id: 'o-type', mentorId: 'm-meera', title: 'Type Pairing Clinic', category: 'Design', level: 'Advanced', duration: 60, cost: 4, blurb: 'Bring two fonts. Leave with a pairing that works.', seedRating: 4.7, seedCount: 11, slotHours: [32, 56, 80] },
  { id: 'o-portfolio', mentorId: 'm-meera', title: 'Portfolio Review', category: 'Career', level: 'Advanced', duration: 60, cost: 5, blurb: 'Honest feedback on three projects, no flattery.', seedRating: 4.9, seedCount: 18, slotHours: [36, 60, 84] },
  { id: 'o-calculus', mentorId: 'm-ravi', title: 'Calculus Crash Course', category: 'Maths & Science', level: 'Intermediate', duration: 60, cost: 4, blurb: 'Limits and derivatives before your mid-term.', seedRating: 4.1, seedCount: 7, slotHours: [25, 49, 73] },
  { id: 'o-physics', mentorId: 'm-ravi', title: 'Physics Problem Solving', category: 'Maths & Science', level: 'Advanced', duration: 60, cost: 3, blurb: 'Method first, numbers second. Bring five problems.', seedRating: 4.4, seedCount: 10, slotHours: [27, 51, 75] },
  { id: 'o-guitar', mentorId: 'm-zoya', title: 'Guitar for Beginners', category: 'Music', level: 'Beginner', duration: 30, cost: 2, blurb: 'Four chords, one song, no sheet music.', seedRating: 4.6, seedCount: 13, slotHours: [23, 47, 71] },
  { id: 'o-song', mentorId: 'm-zoya', title: 'Songwriting Workshop', category: 'Music', level: 'Advanced', duration: 60, cost: 5, blurb: 'Turn a voice note into a finished chorus.', seedRating: 4.8, seedCount: 9, slotHours: [29, 53, 77] },
  { id: 'o-french', mentorId: 'm-kai', title: 'Spoken French Basics', category: 'Languages', level: 'Beginner', duration: 60, cost: 3, blurb: 'Order food, ask directions, sound less lost.', seedRating: 4.3, seedCount: 12, slotHours: [-72, 21, 45, 69] },
  { id: 'o-kana', mentorId: 'm-kai', title: 'Japanese Kana Sprint', category: 'Languages', level: 'Beginner', duration: 30, cost: 2, blurb: 'Hiragana in a week, starting with this session.', seedRating: 4.5, seedCount: 8, slotHours: [31, 55, 79] },
]

const HOUR = 3_600_000

const randomId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`

export function createSeed(now = Date.now()): AppState {
  const base = new Date(now)
  base.setMinutes(0, 0, 0)
  const baseAt = base.getTime()

  const offers: Offer[] = OFFER_SEEDS.map(({ slotHours, ...rest }) => ({
    ...rest,
    slots: slotHours.map((h) => ({ id: `${rest.id}-s${h}`, at: baseAt + h * HOUR })),
  }))

  const findSlot = (offerId: string, hour: number) => {
    const offer = offers.find((o) => o.id === offerId)
    const slot = offer?.slots.find((s) => s.id === `${offerId}-s${hour}`)
    if (!offer || !slot) throw new Error(`Seed slot missing: ${offerId} ${hour}`)
    return { offer, slot }
  }

  const bookings: Booking[] = []
  const ledger: LedgerEntry[] = []
  const day = 24 * HOUR

  const addLedger = (memberId: string, amount: number, kind: LedgerKind, at: number, bookingId?: string) => {
    ledger.push({ id: randomId('l'), memberId, amount, kind, at, bookingId })
  }

  MEMBERS.forEach((m) => addLedger(m.id, START_CREDITS, 'grant', now - 7 * day))

  const book = (input: {
    id: string
    offerId: string
    hour: number
    learnerId: string
    status: BookingStatus
    createdAt: number
    rating?: number
    refund?: number
  }) => {
    const { offer, slot } = findSlot(input.offerId, input.hour)
    const booking: Booking = {
      id: input.id,
      offerId: offer.id,
      slotId: slot.id,
      learnerId: input.learnerId,
      mentorId: offer.mentorId,
      cost: offer.cost,
      duration: offer.duration,
      start: slot.at,
      createdAt: input.createdAt,
      status: input.status,
    }
    if (input.rating) booking.rating = input.rating
    if (input.status === 'completed') booking.completedAt = slot.at + offer.duration * 60_000
    if (input.status === 'cancelled') {
      booking.cancelledAt = slot.at - HOUR
      booking.refund = input.refund ?? 0
    }
    bookings.push(booking)
    addLedger(booking.learnerId, -booking.cost, 'booking', booking.createdAt, booking.id)
    if (input.status === 'completed') addLedger(booking.mentorId, booking.cost, 'earning', booking.completedAt!, booking.id)
    if (input.status === 'cancelled' && booking.refund) addLedger(booking.learnerId, booking.refund, 'refund', booking.cancelledAt!, booking.id)
  }

  book({ id: 'SS-1041', offerId: 'o-figma', hour: -48, learnerId: 'm-ravi', status: 'completed', createdAt: now - 5 * day, rating: 5 })
  book({ id: 'SS-1042', offerId: 'o-french', hour: -72, learnerId: 'm-zoya', status: 'cancelled', createdAt: now - 6 * day, refund: 1 })
  book({ id: 'SS-1043', offerId: 'o-react', hour: -1, learnerId: 'm-dev', status: 'booked', createdAt: now - 3 * day })
  book({ id: 'SS-1044', offerId: 'o-guitar', hour: 23, learnerId: 'm-meera', status: 'booked', createdAt: now - day })
  book({ id: 'SS-1045', offerId: 'o-public', hour: 20, learnerId: 'm-zoya', status: 'booked', createdAt: now - 12 * HOUR })
  book({ id: 'SS-1046', offerId: 'o-public', hour: 44, learnerId: 'm-dev', status: 'booked', createdAt: now - 6 * HOUR })

  return { version: 1, createdAt: now, members: MEMBERS, offers, bookings, ledger, activeMemberId: MEMBERS[1].id }
}
