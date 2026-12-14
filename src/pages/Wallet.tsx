import { RotateCcw } from 'lucide-react'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { MemberAvatar } from '../components/OfferCard'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { WALLET } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { cx } from '../lib/cx'
import { START_CREDITS } from '../skillswap/data'
import { balanceOf, fmtDateTime, ledgerOf, memberOf, startingPlusLedger } from '../skillswap/engine'
import { useStore } from '../skillswap/store'

const KIND_TONE = { grant: 'line', booking: 'pink', refund: 'cyan', earning: 'success' } as const

export function Wallet() {
  useDocumentTitle('Credit wallet')
  const { state, me, reset } = useStore()
  const toast = useToast()
  const entries = ledgerOf(state, me.id)
  const balance = balanceOf(state, me.id)
  const expected = startingPlusLedger(state, me.id)
  const creditsIn = entries.filter((e) => e.amount > 0 && e.kind !== 'grant').reduce((s, e) => s + e.amount, 0)
  const creditsOut = entries.filter((e) => e.amount < 0).reduce((s, e) => s + e.amount, 0)

  return (
    <section className="pt-10">
      <Container>
        <SectionHeading
          kicker={WALLET.kicker}
          title={WALLET.title}
          body={WALLET.body}
          action={
            <Button
              variant="outline"
              icon={<RotateCcw className="size-4" aria-hidden />}
              onClick={() => {
                reset()
                toast(WALLET.resetDone)
              }}
            >
              {WALLET.reset}
            </Button>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Card className="border-yellow">
            <div className="flex items-center gap-3">
              <MemberAvatar member={me} size="lg" />
              <div>
                <p className="font-display text-[22px] font-extrabold text-paper">{me.name}</p>
                <p className="text-[14px] text-muted">{me.skills}</p>
              </div>
            </div>
            <p className="mt-6 font-mono text-[13px] font-bold text-faint uppercase">{WALLET.balanceLabel}</p>
            <p className="font-display text-[64px] leading-none font-extrabold text-cyan">{balance}</p>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t-2 border-line pt-4">
              <Stat label={WALLET.startLabel} value={START_CREDITS} />
              <Stat label={WALLET.inLabel} value={creditsIn} tone="text-success" />
              <Stat label={WALLET.outLabel} value={creditsOut} tone="text-danger" />
            </div>
            <p className={cx('mt-4 font-mono text-[13px] font-semibold', balance === expected ? 'text-success' : 'text-danger')}>
              {balance === expected ? WALLET.checkOk : WALLET.checkBad}
            </p>
          </Card>

          <Card className="border-line-strong">
            <h2 className="font-display text-[24px] font-extrabold text-yellow">{WALLET.ledgerTitle}</h2>
            <p className="mt-1 font-mono text-[13px] text-muted">{entries.length} entries · newest first</p>
            {entries.length === 0 ? (
              <EmptyState className="mt-5" title={WALLET.emptyTitle} body={WALLET.emptyBody} />
            ) : (
              <ul className="mt-4 flex flex-col divide-y-2 divide-line">
                {entries.map((entry) => {
                  const booking = entry.bookingId ? state.bookings.find((b) => b.id === entry.bookingId) : undefined
                  const offer = booking ? state.offers.find((o) => o.id === booking.offerId) : undefined
                  return (
                    <li key={entry.id} className="flex flex-wrap items-center gap-3 py-3">
                      <div className="min-w-[130px] flex-1">
                        <p className="font-mono text-[13px] text-paper">{fmtDateTime(entry.at)}</p>
                        <p className="text-[13.5px] text-muted">
                          {booking ? (
                            <>
                              {offer?.title ?? 'Session'} · {booking.id}
                              {booking.mentorId !== me.id && entry.kind !== 'booking' ? ` · ${memberOf(state, entry.memberId).name}` : ''}
                            </>
                          ) : (
                            WALLET.kinds[entry.kind]
                          )}
                        </p>
                      </div>
                      <Badge tone={KIND_TONE[entry.kind]}>{WALLET.kinds[entry.kind]}</Badge>
                      <p className={cx('w-16 text-right font-display text-[18px] font-extrabold', entry.amount >= 0 ? 'text-success' : 'text-danger')}>
                        {entry.amount > 0 ? '+' : ''}
                        {entry.amount}
                      </p>
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>
        </div>
        <p className="mt-4 font-hand text-[19px] text-cyan">{WALLET.resetHint}</p>
      </Container>
    </section>
  )
}

function Stat({ label, value, tone = 'text-paper' }: { label: string; value: number; tone?: string }) {
  return (
    <div>
      <p className="font-mono text-[11.5px] font-bold text-faint uppercase">{label}</p>
      <p className={cx('font-display text-[20px] font-extrabold', tone)}>{value}</p>
    </div>
  )
}
