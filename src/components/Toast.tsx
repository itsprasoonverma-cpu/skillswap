import { Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type Toast = { id: number; message: string }
const Ctx = createContext<(message: string) => void>(() => {})

export function ToastView({ message, onDismiss }: { message: string; onDismiss?: () => void }) {
  return (
    <div className="pointer-events-auto flex items-center gap-3 rounded-[16px] border-2 border-night bg-yellow py-1.5 pr-1.5 pl-4 font-display text-[16px] font-extrabold text-night shadow-[4px_4px_0_var(--color-pink)]">
      <Sparkles className="size-4.5" aria-hidden />
      <span>{message}</span>
      <button type="button" onClick={onDismiss} className="inline-flex size-10 items-center justify-center rounded-[12px] hover:bg-night/10" aria-label="Dismiss">
        <X className="size-4.5" aria-hidden />
      </button>
    </div>
  )
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id))
  const push = useCallback((message: string) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t.slice(-2), { id, message }])
    setTimeout(() => dismiss(id), 4200)
  }, [])
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[90] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end" role="status" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} layout initial={{ opacity: 0, y: 16, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: 8 }}>
              <ToastView message={t.message} onDismiss={() => dismiss(t.id)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}

export const useToast = () => useContext(Ctx)
