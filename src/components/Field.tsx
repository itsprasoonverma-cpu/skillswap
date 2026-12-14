import { Check } from 'lucide-react'
import { useId, type ComponentProps, type ReactNode } from 'react'

import { cx } from '../lib/cx'
import type { Force } from './Button'

const control =
  'h-13 w-full rounded-[var(--radius-control)] border-2 bg-night-deep px-4 text-[17px] text-paper placeholder:text-faint transition-[border-color,box-shadow] duration-150 focus:outline-none focus-visible:outline-none focus:border-cyan focus:shadow-[4px_4px_0_var(--color-cyan)] data-[force=focus]:border-cyan data-[force=focus]:shadow-[4px_4px_0_var(--color-cyan)] hover:border-line-strong data-[force=hover]:border-line-strong disabled:opacity-45'

type FieldProps = ComponentProps<'input'> & { label: string; hint?: string; error?: string; force?: Force; icon?: ReactNode }

/* Label, input, hint and error, wired with ids so screen readers read them together. */
export function TextField({ label, hint, error, force, icon, className, id, ...rest }: FieldProps) {
  const auto = useId()
  const fid = id ?? auto
  const desc = [hint && `${fid}-hint`, error && `${fid}-err`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={fid} className="font-mono text-[14px] font-bold text-yellow">
        {label}
      </label>
      <div className="relative">
        {icon && <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-faint">{icon}</span>}
        <input
          id={fid}
          data-force={force}
          aria-invalid={error ? true : undefined}
          aria-describedby={desc}
          {...rest}
          className={cx(control, icon ? 'pl-11' : undefined, error ? 'border-danger' : 'border-line')}
        />
      </div>
      {hint && !error && (
        <p id={`${fid}-hint`} className="text-[14px] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${fid}-err`} className="text-[14.5px] font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

/* A chunky checkbox: a real input under a drawn box. */
export function Checkbox({ label, hint, force, className, ...rest }: ComponentProps<'input'> & { label: string; hint?: string; force?: Force }) {
  const id = useId()
  return (
    <label htmlFor={id} data-force={force} className={cx('group flex min-h-12 cursor-pointer items-center gap-3 rounded-[14px] px-2 py-1.5 hover:bg-night-2 data-[force=hover]:bg-night-2', rest.disabled && 'pointer-events-none opacity-45', className)}>
      <input id={id} type="checkbox" {...rest} className="peer sr-only" />
      <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] border-2 border-line-strong text-night transition-colors peer-checked:border-yellow peer-checked:bg-yellow peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan group-data-[force=focus]:outline-3 group-data-[force=focus]:outline-offset-2 group-data-[force=focus]:outline-cyan [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
        <Check className="size-4.5" strokeWidth={3.2} aria-hidden />
      </span>
      <span className="flex flex-col">
        <span className="text-[16.5px] font-semibold text-paper">{label}</span>
        {hint && <span className="text-[14px] text-muted">{hint}</span>}
      </span>
    </label>
  )
}
