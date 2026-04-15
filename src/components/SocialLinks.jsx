import { useInViewOnce } from '../hooks/useInViewOnce.js'
import { FaFacebook, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'

const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/assim-ahmed',
    Icon: FaGithub,
    style: 'from-slate-200/25 to-slate-400/10',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1VCK276bxw/?mibextid=wwXIfr',
    Icon: FaFacebook,
    style: 'from-sky-400/25 to-blue-500/10',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/201116594056',
    sub: '01116594056',
    Icon: FaWhatsapp,
    style: 'from-emerald-400/25 to-emerald-600/10',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/assim-ahmed-615988273/',
    Icon: FaLinkedin,
    style: 'from-indigo-400/25 to-sky-500/10',
  },
]

function SocialCard({ label, href, sub, Icon, style, delayClass, visible }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={[
        'group block surface-base p-5',
        'transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-slate-100/80 dark:hover:bg-white/[0.07] hover:shadow-2xl dark:hover:shadow-black/20',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
        'transition-[opacity,transform] duration-700 ease-out',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        delayClass,
      ].join(' ')}
      aria-label={`الانتقال إلى ${label}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={[
              'grid h-11 w-11 place-items-center rounded-2xl',
              'bg-linear-to-br ring-1 ring-white/10',
              style,
              'shadow-lg shadow-black/15',
              'transition-transform duration-300 group-hover:scale-[1.03]',
            ].join(' ')}
          >
            <Icon className="h-5 w-5 text-white/90" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-black text-slate-950 dark:text-white">{label}</div>
            {sub ? (
              <div className="mt-1 text-xs font-semibold text-slate-700 dark:text-white/60">{sub}</div>
            ) : (
              <div className="mt-1 text-xs font-semibold text-slate-700 dark:text-white/60">
                اضغط للفتح
              </div>
            )}
          </div>
        </div>
        <span className="text-sm font-black text-slate-500 transition-colors group-hover:text-slate-950 dark:text-white/50 dark:group-hover:text-white/80">
          ←
        </span>
      </div>
    </a>
  )
}

export default function SocialLinks() {
  const { ref, inView } = useInViewOnce()
  return (
    <div ref={ref} className="grid gap-4 md:grid-cols-2">
      {links.map((l, idx) => (
        <SocialCard
          key={l.label}
          {...l}
          visible={inView}
          delayClass={
            idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : idx === 2 ? 'delay-300' : 'delay-400'
          }
        />
      ))}
    </div>
  )
}

