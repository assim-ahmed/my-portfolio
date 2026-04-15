import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { CheckCircle2, AlertTriangle, X } from 'lucide-react'

const ToastCtx = createContext(null)

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function ToastItem({ toast, onClose }) {
  const Icon = toast.type === 'success' ? CheckCircle2 : AlertTriangle
  return (
    <div
      className={[
        'pointer-events-auto w-[min(420px,calc(100vw-2rem))]',
        'rounded-3xl border border-slate-200/70 bg-slate-50/90 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-xl',
        'ring-1 ring-slate-200/70 dark:border-white/10 dark:bg-white/5 dark:shadow-black/30',
        'transition-all duration-300 ease-out',
        toast.leaving ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0',
      ].join(' ')}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <span
          className={[
            'grid h-10 w-10 place-items-center rounded-2xl',
            'ring-1 ring-white/10',
            toast.type === 'success'
              ? 'bg-emerald-500/15 text-emerald-200'
              : 'bg-amber-500/15 text-amber-200',
          ].join(' ')}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-extrabold text-slate-950 dark:text-white">{toast.title}</div>
          {toast.message ? (
            <div className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-white/70">
              {toast.message}
            </div>
          ) : null}
        </div>
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50/90 text-slate-950/80 transition-colors hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
          aria-label="إغلاق الإشعار"
          onClick={() => onClose(toast.id)}
        >
          <X className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const notify = useCallback(
    ({ type = 'success', title, message, durationMs = 2600 }) => {
      const id = uid()
      const toast = { id, type, title, message, leaving: false }
      setToasts((prev) => [toast, ...prev].slice(0, 3))

      window.setTimeout(() => {
        setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)))
      }, Math.max(0, durationMs - 280))

      window.setTimeout(() => remove(id), durationMs)
      return id
    },
    [remove]
  )

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-80 flex flex-col gap-3">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onClose={remove} />
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastCtx)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

