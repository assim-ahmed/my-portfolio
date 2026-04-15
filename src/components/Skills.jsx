import {
  Brain,
  Code2,
  Database,
  Globe,
  Layers3,
  Server,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  SiBootstrap,
  SiClaude,
  SiCss,
  SiGithub,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'
import { useInViewOnce } from '../hooks/useInViewOnce.js'

const groups = [
  {
    title: 'Frontend',
    icon: Layers3,
    skills: [
      { label: 'HTML', icon: SiHtml5 },
      { label: 'CSS', icon: SiCss },
      { label: 'JavaScript', icon: SiJavascript },
      { label: 'Bootstrap', icon: SiBootstrap },
      { label: 'Tailwind CSS', icon: SiTailwindcss },
      { label: 'React', icon: SiReact },
      { label: 'Next.js', icon: SiNextdotjs },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
      { label: 'PHP', icon: SiPhp },
      { label: 'Laravel', icon: SiLaravel },
      { label: 'MySQLi', icon: SiMysql },
      { label: 'PostgreSQL', icon: SiPostgresql },
      { label: 'REST API', icon: Globe },
    ],
  },
  {
    title: 'Other Skills',
    icon: Sparkles,
    skills: [
      { label: 'AI Tools (Cursor)', icon: Brain },
      { label: 'AI Tools (Claude)', icon: SiClaude },
      { label: 'OOP', icon: Code2 },
      { label: 'Git', icon: SiGit },
      { label: 'GitHub', icon: SiGithub },
    ],
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: [
      { label: 'Communication', icon: Users },
      { label: 'Teamwork', icon: Users },
      { label: 'Problem Solving', icon: Brain },
    ],
  },
]

function SkillPill({ label, Icon, delayClass, visible, theme }) {
  return (
    <div
      className={[
        'flex items-center gap-2 rounded-2xl border px-3 py-2',
        'transition-all duration-300 ease-out',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
        delayClass,
        theme === 'dark'
          ? 'border-white/10 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-black/20'
          : 'border-slate-200/70 bg-slate-50/90 text-slate-950 shadow-sm shadow-slate-900/10 hover:-translate-y-0.5 hover:bg-slate-100/80',
      ].join(' ')}
    >
      <span
        className={[
          'grid h-8 w-8 place-items-center rounded-2xl ring-1',
          theme === 'dark'
            ? 'bg-white/5 ring-white/10'
            : 'bg-slate-50/90 ring-slate-200/70',
        ].join(' ')}
      >
        <Icon
          className={['h-4.5 w-4.5', theme === 'dark' ? 'text-white/85' : 'text-slate-950'].join(' ')}
          aria-hidden="true"
        />
      </span>
      <span className={['text-sm font-bold', theme === 'dark' ? 'text-white' : 'text-slate-950'].join(' ')}>
        {label}
      </span>
    </div>
  )
}

function GroupCard({ title, Icon, skills, index, visible, theme }) {
  return (
    <article
      className={[
        'surface-base p-6',
        'transition-all duration-700 ease-out',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        index === 0 ? 'delay-100' : index === 1 ? 'delay-200' : index === 2 ? 'delay-300' : 'delay-400',
        theme === 'dark'
          ? 'hover:-translate-y-1 dark:hover:bg-white/[0.07] hover:shadow-black/20 text-white'
          : 'hover:-translate-y-1 hover:bg-slate-100/80 hover:shadow-2xl text-slate-950',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-linear-to-br from-violet-500/80 to-emerald-400/70 shadow-lg shadow-violet-500/15 ring-1 ring-white/10">
            <Icon className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <h3 className={['text-base font-black', theme === 'dark' ? 'text-white' : 'text-slate-950'].join(' ')}>{title}</h3>
        </div>
        <Database className={['h-5 w-5', theme === 'dark' ? 'text-white' : 'text-slate-600'].join(' ')} aria-hidden="true" />
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {skills.map((s, i) => (
          <SkillPill
            key={s.label}
            label={s.label}
            Icon={s.icon}
            visible={visible}
            theme={theme}
            delayClass={
              i % 6 === 0
                ? 'delay-150'
                : i % 6 === 1
                  ? 'delay-200'
                  : i % 6 === 2
                    ? 'delay-250'
                    : i % 6 === 3
                      ? 'delay-300'
                      : i % 6 === 4
                        ? 'delay-350'
                        : 'delay-400'
            }
          />
        ))}
      </div>
    </article>
  )
}

export default function Skills({ theme }) {
  const { ref, inView } = useInViewOnce()

  return (
    <div ref={ref}>
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((g, idx) => (
          <GroupCard
            key={g.title}
            title={g.title}
            Icon={g.icon}
            skills={g.skills}
            index={idx}
            visible={inView}
            theme={theme}
          />
        ))}
      </div>
    </div>
  )
}

