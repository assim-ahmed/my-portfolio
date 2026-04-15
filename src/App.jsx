import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Loader from './components/Loader.jsx'
import Skills from './components/Skills.jsx'
import { useInViewOnce } from './hooks/useInViewOnce.js'
import { useEffect, useState } from 'react'
import Contact from './components/Contact.jsx'
import SocialLinks from './components/SocialLinks.jsx'

function SectionShell({ id, title, children }) {
  const { ref, inView } = useInViewOnce()
  return (
    <section
      id={id}
      ref={ref}
      className={[
        'mx-auto max-w-6xl px-4 py-14 md:px-6',
        'transition-all duration-700 ease-out',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ].join(' ')}
    >
      <div className="surface-base p-6 md:p-10">
        <h2 className="text-xl font-black tracking-tight text-slate-950 transition-all duration-700 ease-out delay-75 md:text-2xl dark:text-white">
          {title}
        </h2>
        <div className="mt-4 text-sm leading-relaxed text-slate-700 transition-all duration-700 ease-out delay-150 md:text-base dark:text-white/70">
          {children}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [pageReady, setPageReady] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = window.localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    if (!loading) {
      const t = window.setTimeout(() => setPageReady(true), 40)
      return () => window.clearTimeout(t)
    }
  }, [loading])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('theme', theme)
  }, [theme])

  return (
<div className={['min-h-dvh transition-colors duration-300',
        theme === 'dark'
          ? 'bg-slate-950 text-white selection:bg-violet-500/35 selection:text-white'
          : 'bg-slate-50 text-slate-950 selection:bg-slate-200 selection:text-slate-950',
      ].join(' ')}>
      {loading ? <Loader theme={theme} onDone={() => setLoading(false)} /> : null}

      <div className="pointer-events-none fixed inset-0 -z-10 dark:bg-black/40 transition-colors duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(124,58,237,0.35),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(236,72,153,0.18),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(16,185,129,0.18),transparent_40%)]" />
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(white_1px,transparent_1px)] bg-size-[22px_22px]" />
      </div>

      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-60 focus:rounded-2xl focus:bg-white/10 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:ring-2 focus:ring-violet-400/70"
      >
        الانتقال إلى المحتوى
      </a>

      <div
        className={[
          'transition-all duration-700 ease-out',
          pageReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
        ].join(' ')}
      >
          <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />

        <main>
          <Hero />

          <SectionShell id="about" title="عني">
            <div className="grid gap-3 md:grid-cols-2 md:gap-5">
              <div className="surface-soft p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100/80 dark:hover:bg-white/[0.07]">
                <p className="text-sm font-extrabold text-slate-600 dark:text-white/75">التخصص</p>
                <p className="mt-2 text-base font-black text-slate-950 dark:text-white">
                  مطوّر ويب متكامل (Full Stack Developer)
                </p>
              </div>
              <div className="surface-soft p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100/80 dark:hover:bg-white/[0.07]">
                <p className="text-sm font-extrabold text-slate-600 dark:text-white/75">التعليم والتدريب</p>
                <p className="mt-2 text-base font-black text-slate-950 dark:text-white">
                  محاضر ومدرب في إحدى أكبر الأكاديميات لتدريس البرمجة والذكاء الاصطناعي
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-3xl text-sm font-semibold leading-relaxed text-slate-700 dark:text-white/70">
              أقدّم حلولًا عملية تجمع بين الأداء، التصميم النظيف، وتجربة استخدام مريحة—من الفكرة
              حتى الإطلاق، مع اهتمام بالتفاصيل وقابلية التوسع والصيانة.
            </p>
          </SectionShell>

          <SectionShell id="skills" title="المهارات التقنية">
            <p className="transition-all duration-700 ease-out delay-200">
              تقنيات وأدوات أستخدمها لبناء واجهات حديثة وخلفيات موثوقة، مع اهتمام بجودة الكود
              وإمكانية الصيانة.
            </p>
            <div className="mt-6">
              <Skills theme={theme} />
            </div>
          </SectionShell>

          <SectionShell id="work" title="اعمالي">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { t: 'صفحة هبوط', d: 'تصميم حديث مع تأثيرات زجاجية وتدرجات ناعمة.' },
                { t: 'لوحة تحكم', d: 'واجهات منظمة مع مكونات قابلة لإعادة الاستخدام.' },
                { t: 'موقع شخصي', d: 'أداء عالي واستجابة ممتازة على مختلف الشاشات.' },
              ].map((x, idx) => (
                <article
                  key={x.t}
                  className={[
                    'group surface-soft p-5',
                    'transition-all duration-300 ease-out',
                    'hover:-translate-y-0.5 hover:bg-slate-100/80 dark:hover:bg-white/[0.07]',
                    idx === 0 ? 'delay-150' : idx === 1 ? 'delay-200' : 'delay-250',
                  ].join(' ')}
                >
                  <h3 className="text-base font-black text-slate-950 dark:text-white">{x.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-white/70">{x.d}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-white/80 transition-colors group-hover:text-slate-950 dark:group-hover:text-white">
                    عرض التفاصيل
                    <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                      ←
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="contact" title="تواصل معي">
            <div className="mt-4">
              <Contact theme={theme} />
            </div>
          </SectionShell>

          <SectionShell id="follow" title="تابعني على حساباتي">
            <p className="text-sm font-semibold leading-relaxed text-slate-700 dark:text-white/70">
              روابط رسمية للتواصل والمتابعة—اختَر المنصة الأنسب لك.
            </p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </SectionShell>

          <footer className="mx-auto max-w-6xl px-4 pb-10 pt-2 text-center text-xs font-semibold text-slate-500 dark:text-white/50 md:px-6">
            © {new Date().getFullYear()} عاصم احمد — جميع الحقوق محفوظة
          </footer>
        </main>
      </div>
    </div>
  )
}
