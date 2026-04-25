import { Mail, Menu, X, Moon, Sun } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

const navItems = [
  { id: 'home', label: 'الرئيسية', href: '#home' },
  { id: 'about', label: 'عني', href: '#about' },
  { id: 'skills', label: 'المهارات التقنية', href: '#skills' },
  { id: 'work', label: 'اعمالي', href: '#work' },
  { id: 'contact', label: 'تواصل معي', href: '#contact' },
  { id: 'follow', label: 'تابعني', href: '#follow' },
]

function getActiveFromHash() {
  const hash = window.location.hash || '#home'
  const id = hash.replace('#', '') || 'home'
  return navItems.some((x) => x.id === id) ? id : 'home'
}

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  const panelId = useMemo(() => 'mobile-nav-panel', [])
  const buttonId = useMemo(() => 'mobile-nav-button', [])

  useEffect(() => {
    setActive(getActiveFromHash())

    const onHash = () => setActive(getActiveFromHash())
    const onScroll = () => setScrolled(window.scrollY > 6)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }

    window.addEventListener('hashchange', onHash)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    onScroll()

    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onClick = (e) => {
      const t = e.target
      if (!(t instanceof Node)) return
      const panel = document.getElementById(panelId)
      const button = document.getElementById(buttonId)
      if (!panel || !button) return
      if (panel.contains(t) || button.contains(t)) return
      setMobileOpen(false)
    }
    document.addEventListener('click', onClick, { passive: true })
    return () => document.removeEventListener('click', onClick)
  }, [mobileOpen, panelId, buttonId])

  const linkBase =
    'inline-flex items-center rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-200'

  const linkClass = (id) =>
    `${linkBase} ${
      active === id
        ? 'text-slate-950 bg-slate-200/70 ring-1 ring-slate-200/70 dark:text-white dark:bg-white/10 dark:ring-white/10'
        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 dark:text-white/75 dark:hover:text-white dark:hover:bg-white/10'
    }`

  return (
    <header className="sticky top-0 z-50">
      <div
        className={[
          'relative',
          'bg-gray-300/80 backdrop-blur-xl',
          'border-b border-slate-200/70',
          'transition-shadow duration-300',
          scrolled ? 'shadow-lg shadow-slate-900/10' : 'shadow-none',
          'dark:bg-slate-950/40 dark:border-white/10 dark:shadow-black/10',
        ].join(' ')}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-2xl px-2 py-2 transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
            aria-label="الانتقال إلى الرئيسية"
          >
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-linear-to-br from-violet-500/90 to-emerald-400/80 shadow-lg shadow-violet-500/20 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-[1.03]">
              <span className="text-sm font-extrabold text-white">ع</span>
            </span>
            <span className="text-base font-extrabold tracking-tight text-white">
              عاصم احمد
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="روابط التنقل">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={linkClass(item.id)}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-2xl bg-linear-to-br from-violet-500 to-fuchsia-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-violet-500/25 ring-1 ring-white/10 transition-all duration-200 hover:brightness-110 hover:shadow-violet-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 md:inline-flex"
            >
              <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              تواصل معي
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-100/80 p-2.5 text-slate-950 shadow-sm transition-colors duration-200 hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              aria-label={theme === 'dark' ? 'الوضع الداكن مفعل' : 'الوضع الفاتح مفعل'}
              title={theme === 'dark' ? 'الوضع الداكن' : 'الوضع الفاتح'}
            >
              {theme === 'dark' ? (
                <Moon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sun className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              id={buttonId}
              type="button"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-100/80 p-2.5 text-slate-950 shadow-sm transition-colors duration-200 hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 md:hidden"
              aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-controls={panelId}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id={panelId}
          className={[
            'md:hidden',
            mobileOpen ? 'block' : 'hidden',
            'px-4 pb-4',
          ].join(' ')}
        >
          <div className="rounded-3xl border border-slate-200/70 bg-slate-50/90 p-2 shadow-lg shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-black/10">
            <nav className="grid gap-1" aria-label="روابط التنقل (جوال)">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={linkClass(item.id)}
                  aria-current={active === item.id ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-br from-violet-500 to-fuchsia-500 px-4 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-500/25 ring-1 ring-white/10 transition-all duration-200 hover:brightness-110 hover:shadow-violet-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
              onClick={() => setMobileOpen(false)}
            >
              <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              تواصل معي
            </a>
            <button
              type="button"
              onClick={() => {
                onToggleTheme()
                setMobileOpen(false)
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200/70 bg-slate-100/80 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition-colors duration-200 hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              {theme === 'dark' ? (
                <Moon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sun className="h-5 w-5" aria-hidden="true" />
              )}
              {theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

