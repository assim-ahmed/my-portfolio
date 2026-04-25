import { useEffect, useMemo, useState } from 'react'
import { useInViewOnce } from '../hooks/useInViewOnce.js'
import { ArrowLeft, Mail } from 'lucide-react'
import slide1 from '../assets/hero-1.jpeg'
import slide2 from '../assets/hero-2.jpeg'
import slide3 from '../assets/hero-3.jpeg'
import slide4 from '../assets/hero-4.jpeg'
import slide5 from '../assets/hero.png'
import CV from '../assets/Assim_Ahmed_FullStack_CV_Updated.pdf'

export default function Hero() {
  const left = useInViewOnce()
  const right = useInViewOnce()
  const slides = useMemo(() => [slide1, slide2, slide3,slide4,slide5], [])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length)
    }, 2000)
    return () => window.clearInterval(id)
  }, [slides.length])

  return (
    <section id="home" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-6 md:py-20">
        <div
          ref={left.ref}
          className={[
            'order-2 md:order-1',
            'transition-all duration-700 ease-out',
            left.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          ].join(' ')}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50/90 px-3 py-1 text-xs font-semibold text-slate-950 shadow-sm shadow-slate-900/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:shadow-black/10">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.15)]" />
            متاح لفرص عمل ومشاريع جديدة
          </div>

          <h1 className="mt-4 text-balance text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl dark:text-white">
            مرحباً، أنا <span className="text-slate-950/95 dark:text-white/95">عاصم احمد</span>
            <span className="block bg-linear-to-l from-violet-300 via-fuchsia-200 to-emerald-200 bg-clip-text text-transparent">
              مطوّر واجهات وتجارب رقمية
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-700 md:text-lg dark:text-white/70">
            أساعد الشركات والأفراد على بناء صفحات ومواقع حديثة وسريعة الاستجابة بتصميم نظيف،
            وتجربة استخدام سلسة، واهتمام كبير بالتفاصيل.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-br from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-500/25 ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-violet-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
            >
              <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              تواصل معي
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200/70 bg-slate-50/90 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm shadow-slate-900/10 transition-colors duration-200 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:border-white/10 dark:bg-white/5 dark:text-white/90 dark:shadow-black/10 dark:hover:bg-white/10"
            >
              شاهد اعمالي
              <ArrowLeft className="h-4.5 w-4.5 opacity-80" aria-hidden="true" />
            </a>

             <a
              download
              href={CV}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200/70 bg-slate-50/90 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm shadow-slate-900/10 transition-colors duration-200 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:border-white/10 dark:bg-white/5 dark:text-white/90 dark:shadow-black/10 dark:hover:bg-white/10"
            >
               السيرة الذاتية
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-big-down-dash-icon lucide-arrow-big-down-dash"><path d="M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z"/><path d="M9 4h6"/></svg>
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { k: '5+', v: 'سنوات خبرة' },
              { k: '30+', v: 'مشروع مكتمل' },
              { k: '100%', v: 'تركيز على الجودة' },
            ].map((x) => (
              <div
                key={x.v}
                className="surface-soft p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-slate-100/80 dark:hover:bg-white/[0.07]"
              >
                <dt className="text-lg font-black text-slate-950 dark:text-white">{x.k}</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-700 dark:text-white/70">{x.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          ref={right.ref}
          className={[
            'order-1 md:order-2',
            'transition-all duration-700 ease-out',
            right.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
            'delay-150',
          ].join(' ')}
        >
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 -z-10 rounded-[2.25rem] bg-linear-to-br from-violet-500/20 via-fuchsia-400/10 to-emerald-400/15 blur-2xl" />

            <div className="surface-base p-6">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-linear-to-br from-slate-900/50 to-slate-800/30 ring-1 ring-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.35),transparent_40%),radial-gradient(circle_at_90%_30%,rgba(16,185,129,0.25),transparent_45%)]" />
                <div className="relative grid aspect-square place-items-center p-7 sm:p-10">
                  <div className="relative h-64 w-64 overflow-hidden rounded-[2.2rem] shadow-2xl shadow-violet-500/25 ring-1 ring-white/15 sm:h-72 sm:w-72">
                    {slides.map((src, idx) => (
                      <img
                        key={src}
                        src={src}
                        alt={`صورة شخصية ${idx + 1}`}
                        className={[
                          'absolute inset-0 h-full w-full object-cover',
                          'transition-all duration-700 ease-in-out',
                          idx === active
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-[1.03]',
                        ].join(' ')}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        draggable="false"
                      />
                    ))}
                  </div>
                  <div className="pointer-events-none absolute -right-12 top-8 h-36 w-36 rounded-full bg-fuchsia-400/15 blur-2xl" />
                  <div className="pointer-events-none absolute -left-12 bottom-6 h-36 w-36 rounded-full bg-emerald-400/15 blur-2xl" />
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-700 dark:text-white/75">نبذة عني</p>
                <p className="mt-1 text-base font-black text-slate-950 dark:text-white">
                  مطوّر ويب متكامل (Full Stack Developer)
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-white/70">
                  محاضر ومدرب في إحدى أكبر الأكاديميات لتدريس البرمجة والذكاء الاصطناعي.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

