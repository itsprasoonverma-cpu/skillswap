import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useRef, type ReactNode } from 'react'

import { useFocusTrap } from '../lib/useFocusTrap'

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  return <AnimatePresence>{open && <ModalBody onClose={onClose} title={title}>{children}</ModalBody>}</AnimatePresence>
}

function ModalBody({ onClose, title, children }: { onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()
  useFocusTrap(ref, true, onClose)
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6">
      <motion.div className="absolute inset-0 bg-night-deep/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        initial={{ opacity: 0, y: 30, rotate: -2, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[calc(100svh-24px)] w-full max-w-[520px] flex-col overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow bg-night shadow-[8px_8px_0_var(--color-pink)] focus:outline-none"
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <h2 id={id} className="font-display text-[28px] leading-tight font-extrabold text-yellow">
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="round -mt-1 -mr-2 flex size-11 items-center justify-center rounded-full text-muted hover:bg-night-2 hover:text-paper">
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <div className="overflow-y-auto px-6 pt-3 pb-6">{children}</div>
      </motion.div>
    </div>
  )
}
