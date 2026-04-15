import { useEffect, useMemo, useState } from 'react'

export default function Loader({ theme, onDone }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  const labelId = useMemo(() => 'site-loader-label', [])

  useEffect(() => {
    const DURATION_MS = 2000
    const FADE_MS = 500
    let raf = 0
    const start = performance.now()
    let done = false

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100)
      setProgress(pct)

      if (!done && elapsed >= DURATION_MS) {
        done = true
        setProgress(100)
        setLeaving(true)
        window.setTimeout(() => onDone?.(), FADE_MS)
        cancelAnimationFrame(raf)
        return
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <div
      className={[
        'fixed inset-0 z-70',
        'grid place-items-center',
        theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-white/90 text-slate-950',
        'transition-opacity duration-500 ease-in-out',
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100',
      ].join(' ')}
      role="status"
      aria-live="polite"
      aria-labelledby={labelId}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(124,58,237,0.35),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(236,72,153,0.18),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(16,185,129,0.18),transparent_40%)]" />
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(white_1px,transparent_1px)] bg-size-[22px_22px]" />
      </div>

      <div className="relative w-full max-w-md px-6 text-center">
        <div
          className={[
          'mx-auto w-full rounded-[2.25rem] p-8 shadow-2xl backdrop-blur-xl',
          theme === 'dark'
            ? 'border-white/10 bg-white/5 shadow-black/20'
            : 'border-slate-200/70 bg-slate-50/90 shadow-slate-900/10',
        ].join(' ')}
          aria-hidden={leaving}
        >
          <div className="mx-auto grid w-fit place-items-center">
            <div className="grid h-14 w-14 place-items-center rounded-[1.6rem] bg-linear-to-br from-violet-500 to-emerald-400 shadow-2xl shadow-violet-500/25 ring-1 ring-white/15">
              <span className="text-xl font-black text-white">A</span>
            </div>
            <div
              id={labelId}
              className={['mt-4 text-lg font-extrabold tracking-tight', theme === 'dark' ? 'text-white' : 'text-slate-950'].join(' ')}
            >
              Assim Ahmed
            </div>
            <div className={['mt-1 text-sm font-semibold', theme === 'dark' ? 'text-white/60' : 'text-slate-500'].join(' ')}>
              جاري التحميل… {Math.round(progress)}%
            </div>
          </div>

          <div className="mt-6">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 ring-1 ring-white/10">
              <div
                className="h-full rounded-full bg-linear-to-l from-emerald-400 via-violet-400 to-fuchsia-400 transition-[width] duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

