import { useRef, useState } from 'react'
import { serviceOptions } from '../../data/content'

type Status = 'idle' | 'submitting' | 'success' | 'error'

interface FormValues {
  name: string
  contact: string
  website: string
  service: string
  budget: string
  message: string
  company: string
}

const emptyValues: FormValues = {
  name: '',
  contact: '',
  website: '',
  service: '',
  budget: '',
  message: '',
  company: '',
}

const fieldBase =
  'w-full rounded-2xl border border-brand-border bg-white px-3.5 py-2.5 text-[13px] text-brand-navy outline-none transition placeholder:text-brand-muted/60 focus:border-brand-blue aria-[invalid=true]:border-red-400'

const toLatinDigits = (value: string) =>
  value.replace(/[\u06F0-\u06F9]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))

function validate(values: FormValues) {
  const errors: Record<string, string> = {}

  if (values.name.trim().length < 3) errors.name = 'نام و نام خانوادگی را کامل وارد کنید.'

  const contact = values.contact.trim()
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)
  const phoneDigits = toLatinDigits(contact).replace(/[\s\-()]/g, '')
  const isPhone = /^\+?\d{10,15}$/.test(phoneDigits)
  if (!contact) errors.contact = 'ایمیل یا شماره تماس الزامی است.'
  else if (!isEmail && !isPhone) errors.contact = 'ایمیل یا شماره تماس معتبر نیست.'

  const website = values.website.trim()
  if (website && !/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}([/?#]\S*)?$/i.test(website)) {
    errors.website = 'آدرس وب‌سایت معتبر نیست؛ مانند example.com'
  }

  if (values.message.trim().length < 10) errors.message = 'توضیحات پروژه را کمی کامل‌تر بنویسید.'
  return errors
}

/** Persian RTL contact form with real validation, loading and error states. */
export function ContactForm({ defaultService = '' }: { defaultService?: string }) {
  const [values, setValues] = useState<FormValues>({
    ...emptyValues,
    service: serviceOptions.includes(defaultService) ? defaultService : '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const inFlightRef = useRef(false)

  const update =
    (key: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [key]: event.target.value }))
      setErrors((current) => {
        if (!current[key]) return current
        const next = { ...current }
        delete next[key]
        return next
      })
    }

  const focusFirstInvalid = (fieldErrors: Record<string, string>) => {
    const firstKey = Object.keys(fieldErrors)[0]
    if (!firstKey) return
    const field = formRef.current?.querySelector<HTMLElement>(`#${firstKey}`)
    field?.focus()
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (inFlightRef.current) return
    const clientErrors = validate(values)
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      setStatus('error')
      setServerError('لطفاً خطاهای فرم را بررسی کنید.')
      focusFirstInvalid(clientErrors)
      return
    }
    inFlightRef.current = true
    setStatus('submitting')
    setServerError(null)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; errors?: Record<string, string>; error?: string }
        | null
      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors)
          focusFirstInvalid(data.errors)
        }
        setServerError(data?.error ?? 'ارسال درخواست ممکن نشد. لطفاً دوباره تلاش کنید.')
        setStatus('error')
        return
      }
      setStatus('success')
      setValues({ ...emptyValues })
    } catch {
      setServerError('ارتباط با سرور برقرار نشد. اتصال اینترنت خود را بررسی کنید.')
      setStatus('error')
    } finally {
      inFlightRef.current = false
    }
  }

  if (status === 'success') {
    return (
      <div className="panel p-8 text-center" role="status" aria-live="polite">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="mt-4 text-xl font-black text-brand-navy">درخواست شما ثبت شد</h2>
        <p className="mx-auto mt-2 max-w-md text-[13px] leading-7 text-brand-muted">
          درخواست همکاری شما ذخیره شد و در اولین فرصت بررسی می‌شود. اطلاعات ارسالی به‌صورت خصوصی
          نگهداری می‌شود و در سایت منتشر نمی‌شود.
        </p>
        <button
          type="button"
          className="btn btn-outline btn-sm mt-4"
          onClick={() => {
            setStatus('idle')
            setErrors({})
          }}
        >
          ارسال درخواست دیگر
        </button>
      </div>
    )
  }

  const submitting = status === 'submitting'
  const requiredMark = (
    <span aria-hidden="true" className="text-red-600">
      *
    </span>
  )

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="panel p-5 sm:p-7">
      <p className="mb-4 text-[11px] text-brand-muted">
        فیلدهای دارای <span className="text-red-600">*</span> الزامی هستند.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[12px] font-medium text-brand-navy">
            نام و نام خانوادگی {requiredMark}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            className={fieldBase}
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            disabled={submitting}
          />
          {errors.name ? (
            <p id="name-error" role="alert" className="mt-1 text-[11px] text-red-600">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact" className="mb-1.5 block text-[12px] font-medium text-brand-navy">
            ایمیل یا شماره تماس {requiredMark}
          </label>
          <input
            id="contact"
            name="contact"
            type="text"
            inputMode="email"
            autoComplete="email"
            required
            aria-required="true"
            className={fieldBase}
            value={values.contact}
            onChange={update('contact')}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? 'contact-error' : undefined}
            disabled={submitting}
          />
          {errors.contact ? (
            <p id="contact-error" role="alert" className="mt-1 text-[11px] text-red-600">
              {errors.contact}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="website" className="mb-1.5 block text-[12px] font-medium text-brand-navy">
            آدرس وب‌سایت فعلی
          </label>
          <input
            id="website"
            name="website"
            type="text"
            inputMode="url"
            className={`${fieldBase} ltr text-left`}
            placeholder="example.com"
            value={values.website}
            onChange={update('website')}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={errors.website ? 'website-error' : undefined}
            disabled={submitting}
          />
          {errors.website ? (
            <p id="website-error" role="alert" className="mt-1 text-[11px] text-red-600">
              {errors.website}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-[12px] font-medium text-brand-navy">
            نوع خدمات موردنیاز
          </label>
          <select
            id="service"
            name="service"
            className={fieldBase}
            value={values.service}
            onChange={update('service')}
            disabled={submitting}
          >
            <option value="">انتخاب کنید</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="mb-1.5 block text-[12px] font-medium text-brand-navy">
            بودجه تقریبی (اختیاری)
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            className={fieldBase}
            value={values.budget}
            onChange={update('budget')}
            disabled={submitting}
          />
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="company">شرکت</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={update('company')}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-[12px] font-medium text-brand-navy">
          توضیحات پروژه {requiredMark}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-required="true"
          className={`${fieldBase} resize-y leading-7`}
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          disabled={submitting}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-1 text-[11px] text-red-600">
            {errors.message}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <p role="alert" className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] leading-6 text-red-700">
          {serverError}
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={submitting} aria-busy={submitting}>
          {submitting ? 'در حال ارسال…' : 'ارسال درخواست همکاری'}
        </button>
        <p className="text-[11px] text-brand-muted">
          اطلاعات شما فقط برای بررسی همین درخواست استفاده می‌شود.
        </p>
      </div>
    </form>
  )
}
