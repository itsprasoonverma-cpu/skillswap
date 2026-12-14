import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/* A handwritten kicker above a chunky display title, with optional body and action. */
export function SectionHeading({ kicker, title, body, action, className, as: H = 'h2', size = 'md' }: { kicker?: string; title: ReactNode; body?: ReactNode; action?: ReactNode; className?: string; as?: 'h1' | 'h2'; size?: 'md' | 'lg' }) {
  return (
    <div className={cx('flex flex-col gap-5 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-[760px]">
        {kicker && <p className="mb-2 -rotate-1 font-hand text-[22px] text-cyan">{kicker}</p>}
        <H className={cx('font-display leading-[1.02] font-extrabold tracking-[-0.01em] text-balance text-yellow', size === 'lg' ? 'text-[44px] sm:text-[60px] lg:text-[72px]' : 'text-[36px] sm:text-[46px] lg:text-[54px]')}>{title}</H>
        {body && <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-pretty text-muted">{body}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
