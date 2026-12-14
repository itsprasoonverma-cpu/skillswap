import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

/* The wordmark: chunky yellow letters with a night line inside, set in type so it scales and reads. */
export function Logo({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  return (
    <Link to="/" aria-label={`${SITE.name}, home`} className={cx('group inline-flex min-h-12 items-center rounded-[12px] px-1', className)}>
      <span aria-hidden className={cx('logo-type block -rotate-2 leading-none transition-transform duration-200 group-hover:rotate-1', size === 'lg' ? 'text-[56px]' : 'text-[34px] md:text-[44px]')}>
        {SITE.name}
      </span>
    </Link>
  )
}
