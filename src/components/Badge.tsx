import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type BadgeTone = 'yellow' | 'cyan' | 'pink' | 'violet' | 'line' | 'success' | 'danger'
const TONES: Record<BadgeTone, string> = {
  yellow: 'bg-yellow text-night',
  cyan: 'bg-cyan text-night',
  pink: 'bg-pink-ink text-night',
  violet: 'bg-violet-ink text-night',
  line: 'border border-line-strong text-muted',
  success: 'bg-success text-night',
  danger: 'bg-danger-fill text-night',
}

/* A small mono label: categories, levels, counts, statuses. */
export function Badge({ children, tone = 'yellow', className, icon }: { children: ReactNode; tone?: BadgeTone; className?: string; icon?: ReactNode }) {
  return (
    <span className={cx('inline-flex h-7 items-center gap-1.5 rounded-[9px] px-2.5 font-mono text-[12.5px] font-bold whitespace-nowrap', TONES[tone], className)}>
      {icon}
      {children}
    </span>
  )
}
