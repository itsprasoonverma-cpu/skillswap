import { Star } from 'lucide-react'
import { useState } from 'react'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { MemberAvatar } from '../components/OfferCard'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { SESSIONS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { cx } from '../lib/cx'
import { MAX_ACTIVE_BOOKINGS, type Booking, type Offer } from '../skillswap/data'
import { activeBookingsOf, fmtDateTime, memberOf, refundFor } from '../skillswap/engine'
import { useStore } from '../skillswap/store'

const STATUS_TONE = { booked: 'cyan', completed: 'success', cancelled: 'danger' } as const

export function Sessions() {
  useDocumentTitle('My sessions')
  const { state, me } = useStore()
  const sessions = state.bookings
    .filter((b) => b.learnerId === me.id)
    .map((booking) => ({ booking, offer: state.offers.find((o) => o.id === booking.offerId) }))
    .filter((x): x is { booking: Booking; offer: Offer } => Boolean(x.offer))
    .sort((a, b) => b.booking.start - a.booking.start)
  const active = activeBookingsOf(state, me.id).length

  return (
    <section className="pt-10">
      <Container>
        <SectionHeading
          kicker={SESSIONS.kicker}
          title={SESSIONS.title}
          body={SESSIONS.body}
          action={<Badge tone={active >= MAX_ACTIVE_BOOKINGS ? 'danger' : 'cyan'}>{SESSIONS.active(active)}</Badge>}
        />
        {sessions.length === 0 ? (
          <EmptyState className="mt-8" title={SESSIONS.emptyTitle} body={SESSIONS.emptyBody} action={<Button to="/marketplace">{SESSIONS.emptyCta}</Button>} />
        ) : (
          <ul className="mt-8 flex flex-col gap-5">
            {sessions.map(({ booking, offer }) => (
              <li key={booking.id}>
                <SessionCard booking={booking} offer={offer} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}

function SessionCard({ booking, offer }: { booking: Booking; offer: Offer }) {
  const { state, cancel, rate } = useStore()
  const toast = useToast()
  const mentor = memberOf(state, booking.mentorId)
  const [rating, setRating] = useState(0)
  const now = Date.now()
  const canCancel = booking.status === 'booked' && booking.start > now
  const refund = refundFor(booking, now)
  const canRate = booking.status === 'completed' && booking.rating === undefined

  return (
    <article className="rounded-[var(--radius-card)] border-2 border-line-strong bg-night-2 p-5 shadow-[6px_6px_0_var(--color-pink)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <MemberAvatar member={mentor} />
          <div>
            <h2 className="font-display text-[24px] leading-tight font-extrabold text-yellow">{offer.title}</h2>
            <p className="text-[15px] text-muted">
              {SESSIONS.mentor}: {mentor.name} · {booking.duration} min
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="line">{booking.id}</Badge>
          <Badge tone={STATUS_TONE[booking.status]}>{SESSIONS.statusLabels[booking.status]}</Badge>
        </div>
      </div>

      <dl className="mt-5 grid gap-4 border-t-2 border-line pt-4 sm:grid-cols-3">
        <div>
          <dt className="font-mono text-[12px] font-bold text-faint uppercase">{SESSIONS.when}</dt>
          <dd className="font-display text-[16px] font-extrabold text-paper">{fmtDateTime(booking.start)}</dd>
        </div>
        <div>
          <dt className="font-mono text-[12px] font-bold text-faint uppercase">{SESSIONS.credits}</dt>
          <dd className="font-display text-[16px] font-extrabold text-cyan">{booking.cost}</dd>
        </div>
        <div>
          <dt className="font-mono text-[12px] font-bold text-faint uppercase">{SESSIONS.bookingId}</dt>
          <dd className="font-mono text-[14px] text-paper">{booking.id}</dd>
        </div>
      </dl>

      {booking.status === 'cancelled' && (
        <p className="mt-4 text-[14.5px] text-danger">Cancelled. {booking.refund ?? 0} of {booking.cost} credits refunded.</p>
      )}
      {booking.status === 'completed' && typeof booking.rating === 'number' && (
        <p className="mt-4 text-[14.5px] text-success">{SESSIONS.rated(booking.rating)}</p>
      )}

      {canCancel && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <p className="font-mono text-[13px] text-muted">{refund === booking.cost ? SESSIONS.refundFull : SESSIONS.refundHalf} Refund: {refund}.</p>
          <Button
            size="sm"
            variant="danger"
            onClick={() => {
              const result = cancel(booking.id)
              toast(result.message)
            }}
          >
            {SESSIONS.cancel}
          </Button>
        </div>
      )}

      {booking.status === 'booked' && booking.start <= now && (
        <p className="mt-5 font-mono text-[13px] text-muted">This session has started. Waiting for the mentor to mark it completed.</p>
      )}

      {canRate && (
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t-2 border-line pt-4">
          <p className="font-mono text-[13.5px] font-bold text-yellow">{SESSIONS.rate}</p>
          <div className="flex items-center gap-1" role="group" aria-label={SESSIONS.ratingLabel}>
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                aria-pressed={rating === value}
                aria-label={`${value} of 5`}
                className="round flex size-10 items-center justify-center rounded-full hover:bg-night-3"
              >
                <Star className={cx('size-6', value <= rating ? 'fill-yellow text-yellow' : 'text-line-strong')} aria-hidden />
              </button>
            ))}
          </div>
          <Button
            size="sm"
            disabled={rating === 0}
            onClick={() => {
              const result = rate(booking.id, rating)
              toast(result.message)
            }}
          >
            {SESSIONS.rateCta}
          </Button>
        </div>
      )}
    </article>
  )
}
