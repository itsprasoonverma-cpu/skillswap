import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type CardTone = 'night' | 'yellow' | 'cyan'
const TONES: Record<CardTone, string> = {
  night: 'border-line-strong bg-night-2 text-paper shadow-[6px_6px_0_var(--color-pink)]',
  yellow: 'border-night bg-yellow text-night shadow-[6px_6px_0_var(--color-cyan)]',
  cyan: 'border-night bg-cyan text-night shadow-[6px_6px_0_var(--color-violet)]',
}

/* A sticker card: thick border, hard offset shadow, an optional tilt. */
export function Card({ children, tone = 'night', tilt = 0, className }: { children: ReactNode; tone?: CardTone; tilt?: number; className?: string }) {
  return (
    <div className={cx('rounded-[var(--radius-card)] border-2 p-6 sm:p-7', TONES[tone], className)} style={tilt ? { rotate: `${tilt}deg` } : undefined}>
      {children}
    </div>
  )
}
