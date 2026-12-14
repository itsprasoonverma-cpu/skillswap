import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { OfferCard } from '../components/OfferCard'
import { SelectField } from '../components/SelectField'
import { TextField } from '../components/Field'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { MARKET, SORTS, type SortId } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { CATEGORIES, LEVELS, type Category, type Level, type Offer } from '../skillswap/data'
import { averageRating, balanceOf, fmtDateTime, memberOf, openSlotsOf } from '../skillswap/engine'
import { useStore } from '../skillswap/store'

export function Marketplace() {
  useDocumentTitle('Marketplace')
  const { state, me } = useStore()
  const toast = useToast()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [sort, setSort] = useState<SortId>('rating')
  const [booking, setBooking] = useState<Offer | null>(null)
  const [slotId, setSlotId] = useState('')
  const [error, setError] = useState('')
  const [lastBooking, setLastBooking] = useState<string | null>(null)

  const offers = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = state.offers.filter((offer) => {
      const mentor = memberOf(state, offer.mentorId).name.toLowerCase()
      const matchesQuery = !q || offer.title.toLowerCase().includes(q) || mentor.includes(q)
      const matchesCategory = category === 'all' || offer.category === category
      const matchesLevel = level === 'all' || offer.level === level
      return matchesQuery && matchesCategory && matchesLevel
    })
    const rating = (o: Offer) => averageRating(o, state.bookings)?.average ?? -1
    return list.sort((a, b) => {
      if (sort === 'cost-asc') return a.cost - b.cost
      if (sort === 'cost-desc') return b.cost - a.cost
      if (sort === 'rating-asc') return rating(a) - rating(b)
      return rating(b) - rating(a)
    })
  }, [state, query, category, level, sort])

  const openBooking = (offer: Offer) => {
    setBooking(offer)
    setSlotId(openSlotsOf(state, offer)[0]?.id ?? '')
    setError('')
  }

  const close = () => {
    setBooking(null)
    setError('')
  }

  return (
    <section className="pt-10">
      <Container>
        <SectionHeading kicker={MARKET.kicker} title={MARKET.title} body={MARKET.body} />

        <div className="mt-8 rounded-[var(--radius-panel)] border-2 border-line bg-night-2/60 p-5 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <TextField
              label={MARKET.searchLabel}
              placeholder={MARKET.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              icon={<Search className="size-4.5" aria-hidden />}
            />
            <SelectField label={MARKET.categoryLabel} value={category} onChange={(e) => setCategory(e.target.value as Category | 'all')}>
              <option value="all">{MARKET.all}</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </SelectField>
            <SelectField label={MARKET.levelLabel} value={level} onChange={(e) => setLevel(e.target.value as Level | 'all')}>
              <option value="all">{MARKET.all}</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </SelectField>
            <SelectField label={MARKET.sortLabel} value={sort} onChange={(e) => setSort(e.target.value as SortId)}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </SelectField>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[12.5px] font-bold text-faint uppercase">{MARKET.categoryLabel}</span>
            <Chip selected={category === 'all'} onClick={() => setCategory('all')}>
              {MARKET.all}
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} selected={category === c} onClick={() => setCategory(c)}>
                {c}
              </Chip>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[13.5px] text-muted">
              {MARKET.count(offers.length)} for {me.name}
            </p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setQuery('')
                setCategory('all')
                setLevel('all')
                setSort('rating')
              }}
            >
              {MARKET.clear}
            </Button>
          </div>
        </div>

        {lastBooking && (
          <div role="status" className="mt-6 rounded-[18px] border-2 border-success bg-success/10 p-4">
            <p className="font-display text-[20px] font-extrabold text-success">{MARKET.successTitle}</p>
            <p className="mt-1 text-[15.5px] text-paper">{MARKET.successBody(lastBooking)}</p>
            <Button to="/sessions" size="sm" className="mt-3">
              {MARKET.successCta}
            </Button>
          </div>
        )}

        {offers.length === 0 ? (
          <EmptyState className="mt-8" title={MARKET.emptyTitle} body={MARKET.emptyBody} action={<Button variant="outline" onClick={() => { setQuery(''); setCategory('all'); setLevel('all') }}>{MARKET.clear}</Button>} />
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {offers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} onBook={() => openBooking(offer)} />
            ))}
          </div>
        )}
      </Container>

      <Modal open={Boolean(booking)} onClose={close} title={MARKET.modalTitle}>
        {booking && (
          <BookingBody
            offer={booking}
            slotId={slotId}
            setSlotId={setSlotId}
            error={error}
            onError={setError}
            onClose={close}
            onDone={(id) => {
              setLastBooking(id)
              toast(MARKET.booked(id))
              close()
            }}
          />
        )}
      </Modal>
    </section>
  )
}

function BookingBody({
  offer,
  slotId,
  setSlotId,
  error,
  onError,
  onClose,
  onDone,
}: {
  offer: Offer
  slotId: string
  setSlotId: (id: string) => void
  error: string
  onError: (message: string) => void
  onClose: () => void
  onDone: (id: string) => void
}) {
  const { state, me, book } = useStore()
  const slots = openSlotsOf(state, offer)
  const mentor = memberOf(state, offer.mentorId)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-[18px] font-extrabold text-cyan">{mentor.name}</p>
        <p className="font-mono text-[14px] font-bold text-yellow">{offer.level}</p>
      </div>
      <p className="text-[15px] text-muted">{offer.blurb}</p>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 font-mono text-[14px] font-bold text-yellow">{MARKET.pickSlot}</legend>
        {slots.length === 0 && <p className="text-[15px] text-danger">{MARKET.slotTooLate}</p>}
        {slots.map((slot) => (
          <label
            key={slot.id}
            className="flex cursor-pointer items-center gap-3 rounded-[14px] border-2 border-line bg-night-deep px-3 py-2.5 has-[:checked]:border-cyan has-[:checked]:bg-cyan/10"
          >
            <input type="radio" name="slot" value={slot.id} checked={slotId === slot.id} onChange={() => setSlotId(slot.id)} className="size-4 accent-[var(--color-cyan)]" />
            <span className="font-display text-[16px] font-extrabold text-paper">{fmtDateTime(slot.at)}</span>
            <span className="ml-auto font-mono text-[13px] text-muted">{offer.duration} min</span>
          </label>
        ))}
      </fieldset>
      <p className="text-[14.5px] text-muted">{MARKET.costNote(offer.cost, balanceOf(state, me.id))}</p>
      {error && <p className="text-[15px] font-semibold text-danger" role="alert">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <Button
          disabled={!slotId}
          onClick={() => {
            const result = book(offer.id, slotId)
            if (result.ok && result.bookingId) onDone(result.bookingId)
            else onError(result.message)
          }}
        >
          {MARKET.confirm}
        </Button>
        <Button variant="outline" onClick={onClose}>
          {MARKET.cancel}
        </Button>
      </div>
    </div>
  )
}
