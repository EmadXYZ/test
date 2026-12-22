import { Link } from 'react-router-dom'
import { processSteps, services, skillAreas } from '../data/content'
import { toFaDigits } from '../lib/hooks'
import { useSeo } from '../lib/useSeo'

export default function Services() {
  useSeo({
    title: 'خدمات | صاحبی وب — طراحی، بازطراحی و سئو',
    description:
      'خدمات صاحبی وب: طراحی سایت وردپرسی، بازطراحی سایت، طراحی با المنتور، بازطراحی با هوش مصنوعی، بهینه‌سازی تجربه کاربری، سئو و اتصال ابزارهای تحلیل.',
    path: '/services/',
  })

  return (
    <>
      <section className="shell py-10 md:py-14">
        <p className="eyebrow">خدمات</p>
        <h1 className="mt-3 max-w-2xl text-[30px] font-black leading-[1.35] text-brand-navy sm:text-[40px]">
          بیایید یک تجربه دیجیتال بهتر بسازیم
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-8 text-brand-ink">
          خدمات من روی سه محور استوار است: ظاهر حرفه‌ای، تجربه کاربری روان و زیرساخت قابل اندازه‌گیری.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.titleFa}
              className={`panel flex flex-col justify-between p-6 ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-brand-blue">
                  {toFaDigits(String(index + 1).padStart(2, '0'))}
                </span>
                <h2 className="mt-2 text-lg font-black text-brand-navy">{service.titleFa}</h2>
                <p className="mt-2 text-[13px] leading-7 text-brand-ink">{service.detailFa}</p>
              </div>
              <Link
                to={`/contact/?service=${encodeURIComponent(service.id)}`}
                className="btn btn-ghost btn-sm mt-4 self-start"
              >
                درخواست این خدمت
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="panel p-6">
            <p className="eyebrow">فرآیند همکاری</p>
            <h2 className="mt-2 text-xl font-black text-brand-navy">از گفت‌وگو تا تحویل</h2>
            <ol className="mt-4 space-y-3">
              {processSteps.map((step, index) => (
                <li key={step.titleFa} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-alt text-[10px] text-brand-blue">
                    {toFaDigits(index + 1)}
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-brand-navy">{step.titleFa}</p>
                    <p className="text-[12px] leading-6 text-brand-muted">{step.detailFa}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="panel p-6">
            <p className="eyebrow">تخصص‌ها</p>
            <h2 className="mt-2 text-xl font-black text-brand-navy">حوزه‌های مهارتی</h2>
            <div className="mt-4 grid gap-3">
              {skillAreas.map((area) => (
                <div key={area.id} className="rounded-2xl border border-brand-border bg-brand-alt p-3">
                  <p className="text-[12px] font-medium text-brand-navy">{area.titleFa}</p>
                  <p className="text-[11px] leading-6 text-brand-muted">{area.captionFa}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-brand-border bg-white p-6 text-center">
          <h2 className="text-xl font-black text-brand-navy">آماده شروع همکاری هستید؟</h2>
          <p className="mx-auto mt-2 max-w-xl text-[13px] leading-7 text-brand-muted">
            فرم درخواست همکاری را تکمیل کنید تا درباره پروژه، بازه زمانی و بودجه گفت‌وگو کنیم.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link to="/contact/" className="btn btn-primary">
              شروع همکاری
            </Link>
            <Link to="/portfolio/" className="btn btn-outline">
              مشاهده نمونه‌کارها
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
