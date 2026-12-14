import { Clock, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { TextField } from '../components/Field'
import { SectionHeading } from '../components/SectionHeading'
import { SelectField } from '../components/SelectField'
import { useToast } from '../components/Toast'
import { CREDIT, MENTOR } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { CATEGORIES, LEVELS, type Category, type Level } from '../skillswap/data'
import { fmtDateTime, memberOf, openSlotsOf, toLocalInput } from '../skillswap/engine'
import { useStore } from '../skillswap/store'

const DEFAULT_SLOT = () => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  d.setHours(10, 0, 0, 0)
  return toLocalInput(d.getTime())
}

export function Mentor() {
  useDocumentTitle('Mentor desk')
  const { state, me } = useStore()

  const myOffers = state.offers.filter((o) => o.mentorId === me.id)
  const bookings = useMemo(
    () =>
      state.bookings
        .filter((b) => b.mentorId === me.id)
        .map((booking) => ({ booking, offer: state.offers.find((o) => o.id === booking.offerId) }))
        .filter((x) => x.offer)
        .sort((a, b) => a.booking.start - b.booking.start),
    [state.bookings, state.offers, me.id],
  )

  return (
    <section className="pt-10">
      <Container>
        <SectionHeading kicker={MENTOR.kicker} title={MENTOR.title} body={MENTOR.body} />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="border-line-strong">
            <h2 className="font-display text-[24px] font-extrabold text-yellow">{MENTOR.formTitle}</h2>
            <OfferForm />
          </Card>

          <Card className="h-fit border-line-strong">
            <h2 className="font-display text-[22px] font-extrabold text-cyan">{MENTOR.myOffersTitle}</h2>
            {myOffers.length === 0 ? (
              <p className="mt-3 text-[15px] text-muted">{MENTOR.myOffersEmpty}</p>
            ) : (
              <ul className="mt-4 flex flex-col gap-3">
                {myOffers.map((offer) => (
                  <li key={offer.id} className="rounded-[14px] border-2 border-line bg-night-deep p-3">
                    <p className="font-display text-[16px] font-extrabold text-paper">{offer.title}</p>
                    <p className="mt-1 font-mono text-[12.5px] text-muted">
                      {CREDIT.fmt(offer.cost)} · {offer.duration} min · {MENTOR.openSlots(openSlotsOf(state, offer).length)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-[30px] font-extrabold text-yellow">{MENTOR.bookingsTitle}</h2>
          <p className="mt-2 max-w-[640px] text-[16px] text-muted">{MENTOR.bookingsBody}</p>

          {bookings.length === 0 ? (
            <p className="mt-6 rounded-[18px] border-2 border-dashed border-line-strong px-5 py-8 text-center font-hand text-[20px] text-cyan">{MENTOR.bookingsEmpty}</p>
          ) : (
            <ul className="mt-6 flex flex-col gap-4">
              {bookings.map(({ booking, offer }) => {
                if (!offer) return null
                const learner = memberOf(state, booking.learnerId)
                const canComplete = booking.status === 'booked' && booking.start <= Date.now()
                return (
                  <li key={booking.id} className="rounded-[var(--radius-card)] border-2 border-line-strong bg-night-2 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-[21px] font-extrabold text-yellow">{offer.title}</h3>
                        <p className="text-[15px] text-muted">
                          {SESSIONS_LEARNER}: {learner.name} · {booking.id}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={booking.status === 'booked' ? 'cyan' : booking.status === 'completed' ? 'success' : 'danger'}>
                          {booking.status === 'booked' ? 'Booked' : booking.status === 'completed' ? 'Completed' : 'Cancelled'}
                        </Badge>
                        <Badge tone="line" icon={<Clock className="size-3.5" aria-hidden />}>
                          {fmtDateTime(booking.start)}
                        </Badge>
                        <Badge tone="violet">{CREDIT.fmt(booking.cost)}</Badge>
                      </div>
                    </div>
                    {booking.status === 'booked' && (
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <CompleteButton bookingId={booking.id} start={booking.start} cost={booking.cost} canComplete={canComplete} />
                        {!canComplete && <p className="font-mono text-[13px] text-muted">{MENTOR.completeWait(fmtDateTime(booking.start))}</p>}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </Container>
    </section>
  )
}

const SESSIONS_LEARNER = 'Learner'

function CompleteButton({ bookingId, cost, canComplete }: { bookingId: string; start: number; cost: number; canComplete: boolean }) {
  const { complete } = useStore()
  const toast = useToast()
  return (
    <Button
      size="sm"
      disabled={!canComplete}
      onClick={() => {
        const result = complete(bookingId)
        toast(result.ok ? MENTOR.completeDone(cost) : result.message)
      }}
    >
      {MENTOR.complete}
    </Button>
  )
}

function OfferForm() {
  const { createOffer } = useStore()
  const toast = useToast()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<Category>(CATEGORIES[0])
  const [level, setLevel] = useState<Level>(LEVELS[0])
  const [duration, setDuration] = useState<30 | 60>(60)
  const [cost, setCost] = useState(2)
  const [slots, setSlots] = useState<string[]>([DEFAULT_SLOT()])
  const [errors, setErrors] = useState<Record<string, string>>({})

  const submit = () => {
    const result = createOffer({
      title,
      category,
      level,
      duration,
      cost,
      slotTimes: slots.map((s) => new Date(s).getTime()),
    })
    setErrors(result.errors ?? {})
    toast(result.message)
    if (result.ok) {
      setTitle('')
      setCost(2)
      setSlots([DEFAULT_SLOT()])
    }
  }

  return (
    <div className="mt-5 grid gap-4">
      <TextField label={MENTOR.titleLabel} placeholder={MENTOR.titlePlaceholder} value={title} onChange={(e) => setTitle(e.target.value)} error={errors.title} maxLength={60} />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label={MENTOR.categoryLabel} value={category} onChange={(e) => setCategory(e.target.value as Category)} error={errors.category}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </SelectField>
        <SelectField label={MENTOR.levelLabel} value={level} onChange={(e) => setLevel(e.target.value as Level)} error={errors.level}>
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </SelectField>
        <SelectField label={MENTOR.durationLabel} value={duration} onChange={(e) => setDuration(Number(e.target.value) as 30 | 60)} error={errors.duration}>
          <option value={30}>{MENTOR.minute(30)}</option>
          <option value={60}>{MENTOR.minute(60)}</option>
        </SelectField>
        <SelectField label={MENTOR.costLabel} value={cost} onChange={(e) => setCost(Number(e.target.value))} error={errors.cost}>
          {[1, 2, 3, 4, 5].map((c) => (
            <option key={c} value={c}>
              {CREDIT.fmt(c)}
            </option>
          ))}
        </SelectField>
      </div>

      <fieldset className="rounded-[18px] border-2 border-line bg-night-deep/60 p-4">
        <legend className="px-2 font-mono text-[14px] font-bold text-yellow">{MENTOR.slotsLabel}</legend>
        <p className="text-[13.5px] text-muted">{MENTOR.slotsHint}</p>
        <div className="mt-3 flex flex-col gap-3">
          {slots.map((slot, index) => (
            <div key={index} className="flex items-end gap-2">
              <TextField
                label={`Slot ${index + 1}`}
                type="datetime-local"
                value={slot}
                onChange={(e) => setSlots((list) => list.map((v, i) => (i === index ? e.target.value : v)))}
                className="flex-1"
              />
              <Button
                variant="ghost"
                size="sm"
                aria-label={MENTOR.removeSlot}
                disabled={slots.length === 1}
                onClick={() => setSlots((list) => list.filter((_, i) => i !== index))}
              >
                <Trash2 className="size-4" aria-hidden />
              </Button>
            </div>
          ))}
        </div>
        {errors.slots && <p className="mt-2 text-[14.5px] font-semibold text-danger">{errors.slots}</p>}
        <Button variant="outline" size="sm" className="mt-3" icon={<Plus className="size-4" aria-hidden />} onClick={() => setSlots((list) => [...list, DEFAULT_SLOT()])}>
          {MENTOR.addSlot}
        </Button>
      </fieldset>

      <div className="flex flex-wrap gap-3">
        <Button onClick={submit}>{MENTOR.submit}</Button>
        <Button
          variant="ghost"
          onClick={() => {
            setTitle('')
            setCost(2)
            setSlots([DEFAULT_SLOT()])
            setErrors({})
          }}
        >
          {MENTOR.reset}
        </Button>
      </div>
    </div>
  )
}
