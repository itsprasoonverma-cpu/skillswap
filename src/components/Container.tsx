import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Container({ children, className, narrow }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={cx('mx-auto w-full px-4 sm:px-8 lg:px-12', narrow ? 'max-w-[880px]' : 'max-w-[1440px] xl:px-[120px]', className)}>{children}</div>
}
