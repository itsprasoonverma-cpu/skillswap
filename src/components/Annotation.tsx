import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Arrow } from './Scribble'

/*
  A handwritten aside with an optional doodled arrow, the signature move of
  Wild Margins. Position it with className; the arrow sits by `arrow`.
*/
export function Annotation({
  children,
  className,
  arrow,
  arrowClass,
  bend = 1,
  tone = 'paper',
}: {
  children: ReactNode
  className?: string
  arrow?: 'before' | 'after'
  arrowClass?: string
  bend?: 1 | -1
  tone?: 'paper' | 'cyan' | 'yellow' | 'pink'
}) {
  const color = { paper: 'text-paper', cyan: 'text-cyan', yellow: 'text-yellow', pink: 'text-pink-ink' }[tone]
  const a = <Arrow bend={bend} className={cx('w-[72px] shrink-0 text-cyan', arrowClass)} />
  return (
    <div className={cx('flex items-center gap-2 font-hand text-[17px] leading-[1.2]', color, className)}>
      {arrow === 'before' && a}
      <p className="max-w-[230px]">{children}</p>
      {arrow === 'after' && a}
    </div>
  )
}
