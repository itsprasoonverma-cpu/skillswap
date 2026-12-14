import { cx } from '../lib/cx'

/* Two loose hand-drawn rings that draw themselves around the portrait. */
export function ScribbleRings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={cx('pointer-events-none', className)} aria-hidden fill="none" strokeLinecap="round">
      <path
        d="M70 300 C40 180 150 70 290 78 C420 86 500 190 470 300 C440 410 300 470 190 440 C90 412 40 330 80 250 C110 190 170 150 240 140"
        stroke="var(--color-cyan)"
        strokeWidth="5"
        pathLength={1}
        className="animate-draw [--len:1] [stroke-dasharray:1]"
      />
      <path
        d="M455 130 C510 230 470 380 340 440 C230 490 100 450 60 350 C20 250 90 140 210 110 C300 88 390 110 430 160"
        stroke="var(--color-yellow)"
        strokeWidth="4.5"
        pathLength={1}
        className="animate-draw [--len:1] [animation-delay:0.35s] [stroke-dasharray:1]"
      />
    </svg>
  )
}

/* A small wavy underline. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 8" preserveAspectRatio="none" className={cx('pointer-events-none', className)} aria-hidden fill="none">
      <path d="M2 5 C10 1 16 1 24 5 S38 9 46 5 S60 1 68 5 S82 9 90 5 L98 4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* A hand-drawn arrow. `bend` flips the curve; rotate it with className. */
export function Arrow({ className, bend = 1 }: { className?: string; bend?: 1 | -1 }) {
  return (
    <svg viewBox="0 0 90 40" className={cx('pointer-events-none', className)} aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={bend === 1 ? 'M3 10 C25 2 55 6 82 28' : 'M3 30 C25 38 55 34 82 12'} />
      <path d={bend === 1 ? 'M70 27 L83 29 L80 16' : 'M70 13 L83 11 L80 24'} />
    </svg>
  )
}
