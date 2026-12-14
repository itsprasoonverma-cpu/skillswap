import { Clock, Star } from 'lucide-react'

import { MARKET } from '../content'
import { cx } from '../lib/cx'
import type { Member, Offer } from '../skillswap/data'
import { averageRating, memberOf, openSlotsOf } from '../skillswap/engine'
import { useStore } from '../skillswap/store'
import { Badge } from './Badge'
import { Button } from './Button'

const TONE: Record<Member['tone'], string> = {
  yellow: 'bg-yellow text-night',
  cyan: 'bg-cyan text-night',
  pink: 'bg-pink text-night',
  violet: 'bg-violet text-night',
  palm: 'bg-palm text-night',
}

export function MemberAvatar({ member, size = 'md' }: { member: Member; size?: 'sm' | 'md' | 'lg' }) {
  const initials = member.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  return (
    <span
      aria-hidden
      className={cx(
        'round flex shrink-0 items-center justify-center rounded-full font-display font-extrabold',
        TONE[member.tone],
        size === 'sm' && 'size-8 text-[13px]',
        size === 'md' && 'size-10 text-[15px]',
        size === 'lg' && 'size-13 text-[19px]',
      )}
    >
      {initials}
    </span>
  )
}

/* One marketplace offer: who teaches it, what it costs, how to book it. */
export function OfferCard({ offer, onBook }: { offer: Offer; onBook?: () => void }) {
  const { state, me } = useStore()
  const mentor = memberOf(state, offer.mentorId)
  const open = openSlotsOf(state, offer)
  const rating = averageRating(offer, state.bookings)
  const own = offer.mentorId === me.id
  const full = open.length === 0

  return (
    <article className="flex flex-col rounded-[var(--radius-card)] border-2 border-line-strong bg-night-2 p-6 shadow-[6px_6px_0_var(--color-pink)]">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="cyan">{offer.category}</Badge>
        <Badge tone="violet">{offer.level}</Badge>
        <Badge tone="line" icon={<Clock className="size-3.5" aria-hidden />}>
          {offer.duration} min
        </Badge>
      </div>

      <h3 className="mt-4 font-display text-[26px] leading-tight font-extrabold text-yellow">{offer.title}</h3>
      <p className="mt-1 text-[15px] text-muted">{offer.blurb}</p>

      <div className="mt-4 flex items-center gap-3">
        <MemberAvatar member={mentor} />
        <div className="min-w-0">
          <p className="font-mono text-[12px] font-bold text-faint uppercase">{MARKET.mentorLabel}</p>
          <p className="truncate font-display text-[17px] font-extrabold text-paper">{mentor.name}</p>
        </div>
        <p className="ml-auto flex items-center gap-1.5 font-mono text-[14px] font-bold text-yellow">
          <Star className="size-4 fill-yellow text-yellow" aria-hidden />
          <span aria-label={MARKET.ratingLabel}>
            {rating ? `${rating.average.toFixed(1)} (${rating.count})` : MARKET.newRating}
          </span>
        </p>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3 border-t-2 border-line pt-4">
        <div>
          <p className="font-display text-[28px] leading-none font-extrabold text-cyan">{offer.cost}</p>
          <p className="mt-1 font-mono text-[12.5px] text-muted">{offer.cost === 1 ? 'credit / session' : 'credits / session'}</p>
        </div>
        <p className={cx('font-mono text-[13.5px] font-bold', full ? 'text-danger' : 'text-success')}>
          {full ? MARKET.noSlots : MARKET.openSlots(open.length)}
        </p>
      </div>

      <div className="mt-4">
        {own ? (
          <Button variant="outline" size="md" disabled className="w-full">
            {MARKET.yourOffer}
          </Button>
        ) : full ? (
          <Button variant="outline" size="md" disabled className="w-full">
            {MARKET.noSlots}
          </Button>
        ) : (
          <Button size="md" className="w-full" onClick={onBook}>
            {MARKET.book}
          </Button>
        )}
      </div>
    </article>
  )
}
