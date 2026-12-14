# SkillSwap: peer skill exchange on time credits

A responsive web app where students teach skills, learn skills and pay each
other in time credits. No sign-in: six demo members are switched from a
dropdown. Everything is saved in browser local storage.

Built on the Wild Margins design system (deep teal night, highlighter inks,
sticker cards, chunky rounded type), reused for this new product.

## Routes

| Route | Screen |
| --- | --- |
| `/` | Landing page: hero with the roll number, demo member picker, how credits work, the rules, a reading shelf with four illustrated books, popular offers |
| `/marketplace` | Skill marketplace: search, category and level filters, sorting by cost or rating, booking modal with slot picker |
| `/sessions` | My sessions: booking ID, skill, mentor, time, credits, status, cancel with refund, rate a completed session once |
| `/mentor` | Mentor desk: create an offer with slots, see bookings on your offers sorted by start time, mark sessions completed |
| `/wallet` | Credit wallet: balance, starting credits, ledger change, full ledger with the related session, reset demo |

## Rules enforced

- Every member starts with 10 credits; a session costs 1 to 5 credits.
- A learner can hold at most 3 active bookings.
- Booking is blocked when the slot is past or taken, credits are short, the
  learner owns the offer, 3 bookings are active, or the session overlaps
  another session of theirs. Each block shows its own message.
- Cancel at least 2 hours before the start for a full refund; later cancelling
  refunds half, rounded down. The slot reopens. Completed sessions cannot be
  cancelled.
- The mentor is paid only when a session is marked completed, and only after
  its start time.
- A completed session can be rated once, 1 to 5. The offer average updates.
- Balance always equals 10 plus the sum of the member's ledger entries. The
  wallet page checks this and says so.

## Where things live

- `src/skillswap/data.ts`: types, members, the 14 seeded offers with slots
  over the next 7 days, and the seed bookings and ledger.
- `src/skillswap/engine.ts`: every rule and every money move as a pure
  function, plus the derived views (balance, open slots, ratings, overlaps).
- `src/skillswap/store.tsx`: React context, localStorage key `skillswap:v1`,
  active member, reset.
- `src/content.ts`: all UI copy, including the roll number in `SITE.rollNo`.
- `src/components/`: the design system (Button, Card, Badge, Chip, Field,
  SelectField, Modal, Toast, OfferCard, MemberSelect, Footer, Wave and more).
- `src/pages/`: the five screens.
- `public/images/books/`: four generated book covers for the home page shelf.
- `index.html`: the themed boot/loading screen. It shows before the app loads
  and fades out after the first render (`src/main.tsx`).
- `src/App.tsx`: route transitions. Each screen fades and lifts in, and the old
  screen fades out first. `src/components/Nav.tsx` slides one yellow tab shape
  between tabs. Both honour reduced motion.
- `src/worker/index.ts`: Hono worker, `/api/health` only; everything else is
  served as static assets in SPA mode.

## Note for submission

**Completed features:** marketplace with 14 offers, all booking checks with
clear messages, slots and slot reopening, refunds at both time thresholds,
mentor completion and payout, one-time ratings that update the offer average,
per-member wallet ledger, member switching without login, reset demo, local
storage persistence, responsive layout and labelled form fields.

**AI tools used:** this build was written with an AI coding agent (Codebuff)
inside Freebuff, working from the Wild Margins design system in this repo.

**Known issues:** there is no backend and no accounts, so data lives in one
browser only. Slots are seeded relative to the time the demo is reset, so an
old demo can show only past slots until you press Reset demo. Ratings are
stored per session and seeded averages are not editable.

## Deploy

GitHub Pages serves this repo from `https://itsprasoonverma-cpu.github.io/skillswap/`.
The workflow in `.github/workflows/pages.yml` builds with `VITE_BASE=/skillswap/`,
so the scripts, styles, images and router links all use that prefix, then copies
`index.html` to `404.html` so a deep link like `/skillswap/wallet` still opens.
The site is published from `dist/client`.

## Develop

```sh
bun install
bun run dev        # http://localhost:5360
bun run typecheck
bun run build
```
