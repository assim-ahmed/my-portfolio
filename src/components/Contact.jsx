import { useMemo, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Send, User, MessageSquare, Loader2 } from 'lucide-react'
import { useToast } from './ToastHost.jsx'

const EMAIL_RE =
  // Basic, pragmatic email format check
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate({ name, email, message }) {
  const errors = {}
  const n = name.trim()
  const e = email.trim()
  const m = message.trim()

  if (!n) errors.name = 'الاسم مطلوب'
  else if (n.length < 2) errors.name = 'الاسم قصير جدًا'

  if (!e) errors.email = 'البريد الإلكتروني مطلوب'
  else if (!EMAIL_RE.test(e)) errors.email = 'صيغة البريد الإلكتروني غير صحيحة'

  if (!m) errors.message = 'الرسالة مطلوبة'
  else if (m.length < 10) errors.message = 'اكتب رسالة أوضح (10 أحرف على الأقل)'

  return errors
}

function envOrEmpty(key) {
  return (import.meta.env?.[key] ?? '').trim()
}

export default function Contact({ theme }) {
  const { notify } = useToast()
  const formRef = useRef(null)

  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const ids = useMemo(
    () => ({
      name: 'contact-name',
      email: 'contact-email',
      message: 'contact-message',
    }),
    []
  )

  const serviceId = envOrEmpty('VITE_EMAILJS_SERVICE_ID')
  const templateId = envOrEmpty('VITE_EMAILJS_TEMPLATE_ID')
  const publicKey = envOrEmpty('VITE_EMAILJS_PUBLIC_KEY')

  const configured = Boolean(serviceId && templateId && publicKey)
  const supportEmail = 'assimahmed031@gmail.com'

  const onChange = (field) => (e) => {
    const v = e.target.value
    setValues((prev) => ({ ...prev, [field]: v }))
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (sending) return

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      notify({
        type: 'error',
        title: 'تحقق من البيانات',
        message: 'يرجى تصحيح الحقول المظللة ثم المحاولة مرة أخرى.',
      })
      return
    }

    if (!configured) {
      notify({
        type: 'error',
        title: 'EmailJS غير مُعد',
        message:
          'أضف القيم إلى ملف .env ثم أعد تشغيل السيرفر (VITE_EMAILJS_SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY).',
        durationMs: 3600,
      })
      return
    }

    setSending(true)
    try {
      // Map to your EmailJS template variables:
      // name -> {{name}}, email -> {{email}}, message -> {{message}}
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          // Extra common EmailJS variables (safe if unused in template)
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          reply_to: values.email.trim(),
        },
        { publicKey }
      )

      notify({
        type: 'success',
        title: 'تم الإرسال بنجاح',
        message: 'شكرًا لك! سأرد عليك في أقرب وقت ممكن.',
      })
      setValues({ name: '', email: '', message: '' })
      setErrors({})
    } catch (err) {
      notify({
        type: 'error',
        title: 'فشل الإرسال',
        message:
          'حدث خطأ أثناء إرسال الرسالة. تأكد من إعداد EmailJS بشكل صحيح ثم حاول مرة أخرى.',
        durationMs: 3600,
      })
    } finally {
      setSending(false)
    }
  }

  const placeholderColor = theme === 'dark' ? 'placeholder:text-white/70' : 'placeholder:text-black'
  const inputBase =
    'w-full rounded-2xl border border-slate-200/70 bg-slate-50/90 px-4 py-3 text-sm font-semibold text-slate-950 outline-none transition-all duration-200 dark:border-white/10 dark:bg-white/5 dark:text-white'
  const inputOk =
    'focus:border-violet-400/40 focus:ring-2 focus:ring-violet-400/20'
  const inputBad =
    'border-rose-500/35 ring-2 ring-rose-500/15 focus:border-rose-400/60 focus:ring-2 focus:ring-rose-400/20'

  return (
    <div className="grid gap-7 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <div className="surface-base p-6 md:p-8">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-linear-to-br from-violet-500/80 to-fuchsia-500/70 shadow-lg shadow-violet-500/15 ring-1 ring-white/10">
            <Mail className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-black text-slate-950 dark:text-white">دعنا نبني شيئًا رائعًا</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-white/70">
              اكتب رسالتك وسأتواصل معك خلال وقت قصير. أحب المشاريع التي تهتم بالتفاصيل وتجربة
              المستخدم.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          <div className="surface-soft p-4">
            <div className="text-xs font-extrabold text-slate-700 dark:text-white/70">البريد</div>
            <a
              href={`mailto:${supportEmail}`}
              className="mt-1 inline-flex items-center gap-2 text-sm font-black text-slate-950 transition-colors hover:text-slate-900 dark:text-white/90 dark:hover:text-white"
            >
              <Send className="h-4.5 w-4.5 opacity-80" aria-hidden="true" />
              {supportEmail}
            </a>
          </div>
          <div className="surface-soft p-4">
            <div className="text-xs font-extrabold text-slate-700 dark:text-white/70">نصائح سريعة</div>
            <ul className="mt-2 space-y-2 text-sm font-semibold text-slate-700 dark:text-white/70">
              <li>اذكر فكرة المشروع والهدف والموعد المتوقع.</li>
              <li>إذا لديك رابط أو مثال، أرسله ضمن الرسالة.</li>
            </ul>
          </div>
        </div>
      </div>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        className="surface-base p-6 md:p-8"
        aria-label="نموذج التواصل"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-slate-950 dark:text-white">أرسل رسالة</h3>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-white/60">
              سيتم إرسالها مباشرة إلى بريدك عبر EmailJS
            </p>
          </div>
          <span
            className={[
              'hidden rounded-full border px-3 py-1 text-xs font-extrabold md:inline-flex',
              configured
                ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                : 'border-amber-400/25 bg-amber-500/10 text-amber-200',
            ].join(' ')}
          >
            {configured ? 'جاهز للإرسال' : 'يلزم إعداد EmailJS'}
          </span>
        </div>

        <div className="mt-6 grid gap-4">
          <div>
            <label htmlFor={ids.name} className="text-xs font-extrabold text-slate-700 dark:text-white/70">
              الاسم
            </label>
            <div className="relative mt-2">
              <User
                className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400 dark:text-white/45"
                aria-hidden="true"
              />
              <input
                id={ids.name}
                name="name"
                value={values.name}
                onChange={onChange('name')}
                className={[inputBase, placeholderColor, errors.name ? inputBad : inputOk, 'pr-12'].join(' ')}
                placeholder="اكتب اسمك"
                autoComplete="name"
                disabled={sending}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${ids.name}-error` : undefined}
              />
            </div>
            {errors.name ? (
              <p id={`${ids.name}-error`} className="mt-2 text-xs font-bold text-rose-200">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={ids.email} className="text-xs font-extrabold text-slate-700 dark:text-white/70">
              البريد الإلكتروني
            </label>
            <div className="relative mt-2">
              <Mail
                className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400 dark:text-white/45"
                aria-hidden="true"
              />
              <input
                id={ids.email}
                name="email"
                value={values.email}
                onChange={onChange('email')}
                className={[inputBase, placeholderColor, errors.email ? inputBad : inputOk, 'pr-12'].join(' ')}
                placeholder="name@example.com"
                autoComplete="email"
                inputMode="email"
                disabled={sending}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${ids.email}-error` : undefined}
              />
            </div>
            {errors.email ? (
              <p id={`${ids.email}-error`} className="mt-2 text-xs font-bold text-rose-200">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={ids.message} className="text-xs font-extrabold text-slate-700 dark:text-white/70">
              الرسالة
            </label>
            <div className="relative mt-2">
              <MessageSquare
                className="pointer-events-none absolute right-4 top-4 h-4.5 w-4.5 text-slate-400 dark:text-white/45"
                aria-hidden="true"
              />
              <textarea
                id={ids.message}
                name="message"
                value={values.message}
                onChange={onChange('message')}
                rows={6}
                className={[
                  inputBase,
                  placeholderColor,
                  errors.message ? inputBad : inputOk,
                  'pr-12 resize-none',
                ].join(' ')}
                placeholder="اكتب رسالتك هنا…"
                disabled={sending}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${ids.message}-error` : undefined}
              />
            </div>
            {errors.message ? (
              <p
                id={`${ids.message}-error`}
                className="mt-2 text-xs font-bold text-rose-200"
              >
                {errors.message}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={sending}
            className={[
              'inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold',
              'bg-linear-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/25 ring-1 ring-white/10',
              'transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-violet-500/35',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
              sending ? 'opacity-80 cursor-not-allowed hover:translate-y-0' : '',
            ].join(' ')}
          >
            {sending ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                جاري الإرسال…
              </>
            ) : (
              <>
                <Send className="h-4.5 w-4.5" aria-hidden="true" />
                إرسال الرسالة
              </>
            )}
          </button>

          <p className="text-center text-xs font-semibold text-slate-500 dark:text-white/50">
            بالضغط على “إرسال الرسالة” أنت توافق على إرسال البيانات إلى EmailJS لمعالجة البريد.
          </p>
        </div>
      </form>
    </div>
  )
}

