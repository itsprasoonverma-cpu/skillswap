import { ArrowRight, BookOpen } from 'lucide-react'

import { LANDING, SHELF } from '../content'
import { IMAGES } from '../lib/images'
import { Button } from './Button'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

/* The reading shelf: a short intro plus four illustrated book covers. */
export function BookShelf() {
  return (
    <section aria-labelledby="shelf-title" className="pt-16">
      <Container>
        <SectionHeading
          kicker={LANDING.shelfKicker}
          title={<span id="shelf-title">{LANDING.shelfTitle}</span>}
          body={LANDING.shelfBody}
          action={
            <Button to="/marketplace" variant="outline" iconRight={<ArrowRight className="size-4.5" aria-hidden />}>
              {LANDING.shelfCta}
            </Button>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SHELF.books.map((book, i) => (
            <Reveal key={book.id} delay={i * 0.05}>
              <figure className="group flex h-full flex-col">
                <div
                  className="relative overflow-hidden rounded-[18px] border-2 border-line-strong bg-night-2 p-2 shadow-[6px_6px_0_var(--color-pink)] transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-translate-y-1"
                  style={{ rotate: `${book.tilt}deg` }}
                >
                  <img
                    src={IMAGES[book.cover]}
                    alt={`Book cover: ${book.title} by ${book.author}`}
                    width={900}
                    height={1200}
                    loading="lazy"
                    className="aspect-[3/4] w-full rounded-[12px] object-cover"
                  />
                  <span className="absolute top-4 left-4 inline-flex h-7 items-center gap-1.5 rounded-[9px] bg-yellow px-2.5 font-mono text-[12px] font-bold text-night">
                    <BookOpen className="size-3.5" aria-hidden />
                    {book.tag}
                  </span>
                </div>
                <figcaption className="mt-5">
                  <h3 className="font-display text-[21px] leading-tight font-extrabold text-yellow">{book.title}</h3>
                  <p className="mt-1 font-mono text-[12.5px] font-bold text-cyan">{book.author}</p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{book.note}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
