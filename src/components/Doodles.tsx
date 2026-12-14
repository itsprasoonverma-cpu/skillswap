import { cx } from '../lib/cx'

/*
  Hand-drawn nav doodles: rough single-weight line art in the current ink, so
  each tab of the site has its own little sketch. Decorative only, hidden from
  screen readers.
*/
const base = 'pointer-events-none'
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function MarketDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} className={cx(base, className)}>
      <path d="M3.6 12.4 L11 5.2 C11.6 4.6 12.4 4.3 13.2 4.4 L18.5 5 C19.4 5.1 20.1 5.8 20.2 6.7 L20.8 12 C20.9 12.8 20.6 13.6 20 14.2 L13.1 21.1 C12.2 22 10.9 22 10 21.1 L3.3 14.2 C2.4 13.4 2.6 13.2 3.6 12.4 Z" />
      <circle cx="16.8" cy="7.7" r="1.7" />
      <path d="M7.6 12.6 L11.4 16.4" />
    </svg>
  )
}

export function SessionsDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} className={cx(base, className)}>
      <path d="M4.1 8.1 C4 7.1 4.8 6.3 5.8 6.3 L18.2 6 C19.2 6 20 6.8 20 7.8 L20.2 18.3 C20.2 19.3 19.4 20 18.4 20 L5.8 20.3 C4.8 20.3 4.1 19.5 4.1 18.5 Z" />
      <path d="M4.4 10.4 L19.9 10.2" />
      <path d="M8 4.4 L8 7.4 M16 4.1 L16 7.1" />
      <path d="M8.6 15.1 L11.1 17.4 L15.6 13" />
    </svg>
  )
}

export function MentorDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} className={cx(base, className)}>
      <path d="M12.2 3.4 C8.3 3.2 5.2 6.1 5.2 9.9 C5.2 12.1 6.2 13.4 7.5 14.6 C8.3 15.3 8.6 16 8.7 17 L8.8 17.9 C8.9 18.7 9.5 19.3 10.3 19.3 L14.2 19.2 C15 19.2 15.6 18.6 15.7 17.8 L15.8 16.9 C15.9 15.9 16.3 15.2 17 14.5 C18.3 13.3 19.2 11.8 19.2 9.8 C19.2 6.3 16 3.6 12.2 3.4 Z" />
      <path d="M9.4 21.6 L14.9 21.5" />
      <path d="M12.1 8 C11 8.3 10.5 9 10.5 9.9" />
    </svg>
  )
}

export function WalletDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke} className={cx(base, className)}>
      <path d="M12.3 3.6 C7.6 3.5 3.8 7.2 3.9 11.9 C4 16.5 7.7 20.3 12.4 20.2 C16.9 20.1 20.5 16.6 20.5 12.1 C20.5 7.5 16.9 3.8 12.3 3.6 Z" />
      <path d="M12.1 8 L12 12.2 L15.2 14" />
      <path d="M18.4 4.6 L19 3.2 M20.4 6.1 L21.7 5.5" />
    </svg>
  )
}

export const TAB_DOODLES = {
  marketplace: MarketDoodle,
  sessions: SessionsDoodle,
  mentor: MentorDoodle,
  wallet: WalletDoodle,
}
