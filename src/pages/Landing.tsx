import { ArrowRight, CalendarDays, Check, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router'

import { Badge } from '../components/Badge'
import { BookShelf } from '../components/BookShelf'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { Marquee } from '../components/Marquee'
import { MemberAvatar, OfferCard } from '../components/OfferCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { CREDIT, LANDING, SITE } from '../content'
import { useStore } from '../skillswap/store'
import { balanceOf, openSlotsOf } from '../skillswap/engine'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { cx } from '../lib/cx'

export function Landing() {
  useDocumentTitle()
  const { state, me, setMember } = useStore()
  const toast = useToast()
  const navigate = useNavigate()

  const popular = [...state.offers]
    .filter((o) => openSlotsOf(state, o).length > 0)
    .sort((a, b) => {
      const ra = a.seedCount ? a.seedRating : 0
      const rb = b.seedCount ? b.seedRating : 0
      return rb - ra
    })
    .slice(0, 3)

  return (
    <>
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-12 pb-16 sm:pt-16">
        <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-3 -rotate-1 font-hand text-[23px] text-cyan">{LANDING.kicker}</p>
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[46px] leading-[0.98] font-extrabold tracking-[-0.012em] text-yellow sm:text-[60px] lg:text-[62px]"
            >
              {LANDING.title[0]}
              <br />
              <span className="marker">{LANDING.title[1]}</span>
            </motion.h1>
            <p className="mt-6 max-w-[540px] text-[18px] leading-relaxed text-pretty text-muted">{LANDING.body}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/marketplace" size="lg" iconRight={<ArrowRight className="size-5" aria-hidden />}>
                {LANDING.ctaPrimary}
              </Button>
              <Button to="/wallet" size="lg" variant="outline">
                {LANDING.ctaSecondary}
              </Button>
            </div>

            <div className="mt-8 inline-flex items-center gap-3 rounded-[16px] border-2 border-yellow bg-night-2 px-4 py-2.5 shadow-[4px_4px_0_var(--color-pink)]">
              <span className="font-mono text-[12.5px] font-bold text-cyan uppercase">{LANDING.rollLabel}</span>
              <span className="font-display text-[22px] font-extrabold text-yellow">{SITE.rollNo}</span>
            </div>
            <p className="mt-3 max-w-[420px] text-[14.5px] text-muted">{LANDING.rollNote}</p>
          </div>

          <Card tilt={1.2} className="border-yellow">
            <div className="flex items-center gap-3">
              <MemberAvatar member={me} size="lg" />
              <div>
                <p className="font-mono text-[12px] font-bold text-faint uppercase">{LANDING.memberCta}</p>
                <p className="font-display text-[24px] leading-tight font-extrabold text-paper">{me.name}</p>
                <p className="text-[14px] text-muted">{me.skills}</p>
              </div>
            </div>
            <div className="mt-5 flex items-end justify-between border-t-2 border-line pt-4">
              <div>
                <p className="font-mono text-[12.5px] text-faint uppercase">Balance</p>
                <p className="font-display text-[38px] leading-none font-extrabold text-yellow">{balanceOf(state, me.id)}</p>
              </div>
              <Badge tone="cyan">10 to start</Badge>
            </div>
            <div className="mt-5 grid gap-2">
              {state.members.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMember(m.id)
                    toast(`Now browsing as ${m.name}`)
                  }}
                  aria-pressed={m.id === me.id}
                  className={cx(
                    'flex items-center gap-3 rounded-[14px] border-2 px-3 py-2 text-left transition-colors',
                    m.id === me.id ? 'border-yellow bg-yellow/10' : 'border-line hover:border-line-strong hover:bg-night-3',
                  )}
                >
                  <MemberAvatar member={m} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[15.5px] font-extrabold text-paper">{m.name}</span>
                    <span className="block truncate text-[13px] text-muted">{m.skills}</span>
                  </span>
                  <span className="font-mono text-[13px] font-bold text-cyan">{balanceOf(state, m.id)}</span>
                </button>
              ))}
            </div>
          </Card>
        </Container>
      </section>

      <div className="relative z-10 overflow-x-clip">
        <Marquee items={LANDING.strip} />
      </div>

      <section className="pt-16" aria-labelledby="steps-title">
        <Container>
          <SectionHeading kicker={LANDING.howKicker} title={<span id="steps-title">{LANDING.howTitle}</span>} body={LANDING.howBody} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LANDING.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <Card className="h-full">
                  <span className="round flex size-10 items-center justify-center rounded-full bg-cyan font-display text-[18px] font-extrabold text-night">{i + 1}</span>
                  <h3 className="mt-4 font-display text-[21px] font-extrabold text-yellow">{step.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{step.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-16" aria-labelledby="rules-title">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-2 -rotate-1 font-hand text-[22px] text-cyan">{LANDING.rulesKicker}</p>
              <h2 id="rules-title" className="font-display text-[36px] leading-tight font-extrabold text-yellow sm:text-[46px]">
                {LANDING.rulesTitle}
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {LANDING.stats.map((stat) => (
                  <div key={stat.label} className="rounded-[16px] border-2 border-line-strong bg-night-2 px-4 py-3">
                    <p className="font-display text-[26px] leading-none font-extrabold text-cyan">{stat.value}</p>
                    <p className="mt-1 font-mono text-[12.5px] text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <Card className="border-cyan">
              <ul className="flex flex-col gap-3">
                {LANDING.rules.map((rule) => (
                  <li key={rule} className="flex gap-3 text-[16.5px] leading-snug text-paper">
                    <span className="round mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan text-night">
                      <Check className="size-4" strokeWidth={3} aria-hidden />
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      <BookShelf />

      <section className="pt-16" aria-labelledby="popular-title">
        <Container>
          <SectionHeading
            kicker={LANDING.offersKicker}
            title={<span id="popular-title">{LANDING.offersTitle}</span>}
            action={
              <Button to="/marketplace" variant="outline" iconRight={<ArrowRight className="size-4.5" aria-hidden />}>
                {LANDING.offersCta}
              </Button>
            }
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popular.map((offer) => (
              <OfferCard key={offer.id} offer={offer} onBook={() => navigate('/marketplace')} />
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-16">
        <Container>
          <Card tone="yellow" tilt={-0.6} className="sm:p-9">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="max-w-[640px]">
                <p className="flex items-center gap-2 font-mono text-[13px] font-bold text-night/70 uppercase">
                  <Sparkles className="size-4" aria-hidden /> {LANDING.noteKicker}
                </p>
                <h2 className="mt-2 font-display text-[30px] leading-tight font-extrabold text-night">{LANDING.noteTitle}</h2>
                <p className="mt-3 text-[16.5px] leading-relaxed text-night/85">{LANDING.noteBody}</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 rounded-[12px] border-2 border-night bg-night px-3 py-2 font-mono text-[13.5px] font-bold text-yellow">
                  <CalendarDays className="size-4" aria-hidden /> Next 7 days of slots
                </span>
                <span className="inline-flex items-center gap-2 rounded-[12px] border-2 border-night bg-night px-3 py-2 font-mono text-[13.5px] font-bold text-cyan">
                  {CREDIT.fmt(10)} to start
                </span>
              </div>
            </div>
          </Card>
        </Container>
      </section>
    </>
  )
}
