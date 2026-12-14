import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { IMAGES } from '../lib/images'

/* Nothing here: a sleepy flamingo, a title, a nudge and an optional action. */
export function EmptyState({ title, body, action, className }: { title: string; body: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center rounded-[var(--radius-panel)] border-2 border-dashed border-line-strong px-6 py-12 text-center', className)}>
      <img src={IMAGES.flamingo} alt="" width={600} height={1100} className="h-32 w-auto -rotate-6 opacity-90" />
      <h2 className="mt-4 font-display text-[26px] font-extrabold text-yellow">{title}</h2>
      <p className="mt-2 max-w-[360px] font-hand text-[20px] text-cyan">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
