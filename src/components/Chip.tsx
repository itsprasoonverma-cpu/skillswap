import type { ComponentProps } from 'react'

import { cx } from '../lib/cx'
import type { Force } from './Button'

/* A toggle chip for filters. aria-pressed carries the selected state. */
export function Chip({ selected, force, className, children, ...rest }: ComponentProps<'button'> & { selected?: boolean; force?: Force }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-force={force}
      {...rest}
      className={cx(
        'inline-flex h-11 items-center gap-2 rounded-[14px] border-2 px-4 font-mono text-[14px] font-bold transition-[background-color,color,border-color,transform] duration-150',
        selected
          ? 'border-yellow bg-yellow text-night'
          : 'border-line-strong text-paper hover:border-yellow hover:text-yellow data-[force=hover]:border-yellow data-[force=hover]:text-yellow',
        'active:scale-[0.97] data-[force=pressed]:scale-[0.97] data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-cyan',
        'disabled:pointer-events-none disabled:opacity-40',
        className,
      )}
    >
      {children}
    </button>
  )
}
