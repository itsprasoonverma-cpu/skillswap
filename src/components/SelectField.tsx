import { useId, type ReactNode } from 'react'

import { cx } from '../lib/cx'

/* A labelled native select, styled like the text fields. */
export function SelectField({
  label,
  children,
  className,
  hint,
  error,
  ...rest
}: { label: string; children: ReactNode; className?: string; hint?: string; error?: string } & React.ComponentProps<'select'>) {
  const auto = useId()
  const id = rest.id ?? auto
  const desc = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="font-mono text-[14px] font-bold text-yellow">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={desc}
        {...rest}
        className={cx(
          'h-13 w-full rounded-[var(--radius-control)] border-2 bg-night-deep px-3 text-[17px] text-paper transition-[border-color,box-shadow] duration-150 hover:border-line-strong focus:border-cyan focus:shadow-[4px_4px_0_var(--color-cyan)] focus:outline-none',
          error ? 'border-danger' : 'border-line',
        )}
      >
        {children}
      </select>
      {hint && !error && <p id={`${id}-hint`} className="text-[14px] text-muted">{hint}</p>}
      {error && <p id={`${id}-err`} className="text-[14.5px] font-semibold text-danger">{error}</p>}
    </div>
  )
}
