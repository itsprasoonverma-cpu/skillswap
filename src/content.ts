/*
  Every string for SkillSwap lives here. The pages only lay it out. Domain
  data (members, offers, bookings) lives in src/skillswap/data.ts.
*/

export const SITE = {
  name: 'SkillSwap',
  tagline: 'Peer skill exchange on time credits',
  /* Change this to your roll number. It shows on the landing page and footer. */
  rollNo: '2601070104',
  year: 2026,
}

export type NavKey = 'marketplace' | 'sessions' | 'mentor' | 'wallet'
export const NAV: { key: NavKey; label: string; to: string }[] = [
  { key: 'marketplace', label: 'Marketplace', to: '/marketplace' },
  { key: 'sessions', label: 'My sessions', to: '/sessions' },
  { key: 'mentor', label: 'Mentor desk', to: '/mentor' },
  { key: 'wallet', label: 'Wallet', to: '/wallet' },
]

export const MENU = { label: 'Main', open: 'Open menu', close: 'Close menu', member: 'Demo member' }

export const CREDIT = {
  one: 'credit',
  many: 'credits',
  fmt: (n: number) => `${n} ${n === 1 ? 'credit' : 'credits'}`,
}

/* ------------------------------------------------------------------ Landing */

export const LANDING = {
  kicker: 'Teach an hour, learn an hour',
  title: ['No money.', 'Just time credits.'],
  body: 'SkillSwap is a peer skill exchange for students. Teach a skill you already have, earn time credits, and spend them learning something new. Every session costs 1 to 5 credits. Every new member starts with 10.',
  ctaPrimary: 'Browse the marketplace',
  ctaSecondary: 'See my wallet',
  rollLabel: 'Roll number',
  rollNote: 'Built by a student, for students. No sign-in, no payment.',
  strip: ['React', 'Figma', 'Guitar', 'French', 'Calculus', 'Poster design', 'Public speaking', 'Songwriting', 'Git', 'Portfolio review'],
  stats: [
    { value: '10', label: 'credits to start' },
    { value: '1–5', label: 'credits per session' },
    { value: '3', label: 'active bookings max' },
  ],
  memberKicker: 'Step one',
  memberTitle: 'Pick a demo member',
  memberBody: 'There is no sign-in. Switch between demo members to see the marketplace, bookings and wallet from their side. Everything you do stays in this browser.',
  memberCta: 'You are browsing as',
  howKicker: 'Step two',
  howTitle: 'How the credit loop works',
  howBody: 'Credits move between members. They are never created and never lost, because every change is written to a ledger.',
  steps: [
    { title: 'Book a slot', body: 'A slot takes one learner. The cost leaves your wallet the moment you book, and you get a booking ID.' },
    { title: 'Show up or cancel', body: 'Cancel at least 2 hours before the start for a full refund. Cancel later and you get half, rounded down.' },
    { title: 'Mentor completes', body: 'The mentor marks the session completed after its start time. Only then does the mentor get the credits.' },
    { title: 'Rate it once', body: 'The learner rates the completed session from 1 to 5. The offer average updates for everyone.' },
  ],
  rulesKicker: 'Fair by design',
  rulesTitle: 'The rules this app enforces',
  rules: [
    'Every member starts with 10 credits.',
    'A session costs 1 to 5 credits.',
    'A learner can hold 3 active bookings at once.',
    'A learner cannot book their own offer, a taken slot, a past slot, or a slot that overlaps another session.',
    'A mentor is paid only when a session is completed.',
    'Your balance always equals 10 plus the sum of your ledger.',
  ],
  offersKicker: 'Fresh on the board',
  offersTitle: 'Popular right now',
  offersCta: 'See all offers',
  shelfKicker: 'From the shelf',
  shelfTitle: 'A small library behind the idea',
  shelfBody: 'SkillSwap borrows from time banks, peer teaching and the idea that learning in public is the fastest way to learn. Four books sit on the shelf behind this build. They are reading, not features: no offer comes from them.',
  shelfCta: 'Trade a skill instead',
  shelfBooksLabel: 'Book covers',
  noteKicker: 'Demo note',
  noteTitle: 'What this build covers',
  noteBody: 'A complete client-side skill exchange: booking checks, refunds, mentor payouts, ratings and a full ledger, saved in local storage. Nothing is sent to a server. Use Reset demo on the wallet page to start again.',
}

/* -------------------------------------------------------------- Marketplace */

export const MARKET = {
  kicker: 'The board',
  title: 'Skill marketplace',
  body: 'Search by title or mentor, filter by category and level, then sort by cost or rating. Slots run over the next 7 days.',
  searchLabel: 'Search offers',
  searchPlaceholder: 'Try “guitar” or “Aria”',
  categoryLabel: 'Category',
  levelLabel: 'Level',
  sortLabel: 'Sort by',
  all: 'All',
  clear: 'Clear filters',
  count: (n: number) => (n === 1 ? '1 offer' : `${n} offers`),
  emptyTitle: 'No offers match that',
  emptyBody: 'Try another word, or clear the filters.',
  mentorLabel: 'Mentor',
  openSlots: (n: number) => (n === 1 ? '1 open slot' : `${n} open slots`),
  noSlots: 'Fully booked',
  yourOffer: 'Your offer',
  book: 'Book a slot',
  ratingLabel: 'Average rating',
  newRating: 'New',
  modalTitle: 'Book this session',
  pickSlot: 'Pick a slot',
  confirm: 'Book and pay',
  cancel: 'Not now',
  costNote: (cost: number, balance: number) => `Costs ${CREDIT.fmt(cost)}. Your wallet has ${balance}.`,
  successTitle: 'Booked!',
  successBody: (id: string) => `Your booking ID is ${id}. Cancelling frees the slot and refunds credits to your wallet.`,
  successCta: 'See my sessions',
  booked: (id: string) => `Booked. Your booking ID is ${id}.`,
  slotTooLate: 'Pick a slot that has not started yet.',
}

export const SORTS = [
  { id: 'rating', label: 'Rating, high to low' },
  { id: 'cost-asc', label: 'Cost, low to high' },
  { id: 'cost-desc', label: 'Cost, high to low' },
  { id: 'rating-asc', label: 'Rating, low to high' },
] as const
export type SortId = (typeof SORTS)[number]['id']

/* ----------------------------------------------------------------- Sessions */

export const SESSIONS = {
  kicker: 'Your bookings',
  title: 'My sessions',
  body: 'Every booking you made as a learner. Cancel a booked session, or rate a completed one once.',
  emptyTitle: 'No sessions yet',
  emptyBody: 'Pick an offer from the marketplace and book your first slot.',
  emptyCta: 'Browse offers',
  active: (n: number) => `${n} of 3 active bookings used`,
  learner: 'Learner',
  mentor: 'Mentor',
  when: 'When',
  status: 'Status',
  credits: 'Credits',
  bookingId: 'Booking ID',
  cancel: 'Cancel session',
  refundFull: 'Full refund, more than 2 hours before start.',
  refundHalf: 'Half refund, less than 2 hours before start.',
  cancelDone: (id: string, refund: number, cost: number) => `Booking ${id} cancelled. ${refund} of ${cost} credits refunded.`,
  rate: 'Rate this session',
  ratingLabel: 'Your rating',
  rated: (n: number) => `You rated this session ${n} out of 5.`,
  rateCta: 'Save rating',
  rateDone: 'Thanks, your rating is saved.',
  statusLabels: { booked: 'Booked', completed: 'Completed', cancelled: 'Cancelled' },
}

/* ------------------------------------------------------------------- Mentor */

export const MENTOR = {
  kicker: 'Teach and earn',
  title: 'Mentor desk',
  body: 'Create an offer with at least one future slot. Mark a booked session completed after it starts to receive the credits.',
  formTitle: 'Create an offer',
  titleLabel: 'Offer title',
  titlePlaceholder: 'Intro to watercolour',
  categoryLabel: 'Category',
  levelLabel: 'Level',
  durationLabel: 'Duration',
  costLabel: 'Credit cost',
  slotsLabel: 'Slots',
  slotsHint: 'Each slot takes one learner. Add at least one slot in the next 7 days.',
  addSlot: 'Add another slot',
  removeSlot: 'Remove slot',
  submit: 'Publish offer',
  reset: 'Clear form',
  minute: (n: number) => `${n} min`,
  created: (title: string) => `“${title}” is live on the marketplace.`,
  myOffersTitle: 'Your offers',
  myOffersEmpty: 'You have no offers yet. Create one above.',
  bookingsTitle: 'Bookings on your offers',
  bookingsBody: 'Sorted by start time. Only Booked sessions can be completed, and only after their start time.',
  bookingsEmpty: 'No one has booked your offers yet.',
  complete: 'Mark completed',
  completeWait: (when: string) => `You can complete this after ${when}.`,
  completeDone: (cost: number) => `Session completed. ${CREDIT.fmt(cost)} added to your wallet.`,
  openSlots: (n: number) => (n === 1 ? '1 open slot' : `${n} open slots`),
}

/* ------------------------------------------------------------------- Wallet */

export const WALLET = {
  kicker: 'Credits',
  title: 'Credit wallet',
  body: 'Every booking, refund and earning, in order. Your balance is 10 starting credits plus the sum of these entries.',
  balanceLabel: 'Current balance',
  startLabel: 'Starting credits',
  changeLabel: 'Ledger change',
  inLabel: 'Credits in',
  outLabel: 'Credits out',
  ledgerTitle: 'Ledger',
  date: 'Date',
  kind: 'Entry',
  amount: 'Amount',
  session: 'Session',
  emptyTitle: 'No entries yet',
  emptyBody: 'Book a session and the first ledger entry appears here.',
  kinds: { grant: 'Starting credits', booking: 'Booking', refund: 'Refund', earning: 'Earning' } as Record<string, string>,
  reset: 'Reset demo',
  resetHint: 'Clears this browser and rebuilds the demo members, offers and bookings.',
  resetDone: 'Demo reset. Every member is back to 10 credits.',
  checkLabel: 'Ledger check',
  checkOk: 'Balance matches starting credits plus ledger entries.',
  checkBad: 'Balance does not match the ledger. Reset the demo.',
}

export const SHELF = {
  books: [
    {
      id: 'time-bank',
      cover: 'bookTimeBank' as const,
      title: 'The Time Bank',
      author: 'A. R. Mehta',
      tag: 'Credits',
      note: 'An hour is one hour, whatever you teach. Why a flat unit keeps a swap fair.',
      tilt: -2.5,
    },
    {
      id: 'teach-like-a-human',
      cover: 'bookTeachLikeAHuman' as const,
      title: 'Teach Like a Human',
      author: 'J. Okonkwo',
      tag: 'Teaching',
      note: 'A good session is a conversation with a plan, not a lecture with slides.',
      tilt: 1.8,
    },
    {
      id: 'learning-in-public',
      cover: 'bookLearningInPublic' as const,
      title: 'Learning in Public',
      author: 'S. Lindqvist',
      tag: 'Practice',
      note: 'Show the messy middle. Students learn faster when the struggle is visible.',
      tilt: -1.4,
    },
    {
      id: 'two-hour-rule',
      cover: 'bookTwoHourRule' as const,
      title: 'The Two-Hour Rule',
      author: 'D. Patel',
      tag: 'Fairness',
      note: 'The window where a cancelled plan still leaves everyone whole. It set our refund rule.',
      tilt: 2.4,
    },
  ],
}

export const NOT_FOUND = {
  title: 'This page swapped itself away.',
  body: 'The link may be old. The marketplace has every offer.',
  home: 'Back to the start',
  market: 'Open the marketplace',
}

export const FOOTER = {
  blurb: 'A peer skill exchange for students. Teach an hour, learn an hour, and pay in time credits instead of money.',
  groups: [
    { title: 'Learn', links: [{ label: 'Marketplace', to: '/marketplace' }, { label: 'My sessions', to: '/sessions' }] },
    { title: 'Earn', links: [{ label: 'Mentor desk', to: '/mentor' }, { label: 'Credit wallet', to: '/wallet' }] },
  ],
  legal: `© ${SITE.year} ${SITE.name}. A student demo, built with local storage.`,
  top: 'Back to top',
}
