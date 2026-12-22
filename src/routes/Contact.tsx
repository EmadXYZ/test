import { Link, useSearchParams } from 'react-router-dom'
import { ContactForm } from '../components/contact/ContactForm'
import { resolveServiceTitle, services } from '../data/content'
import { brand, hasContactChannel } from '../data/brand'
import { useSeo } from '../lib/useSeo'

export default function Contact() {
  const [params] = useSearchParams()
  const preselected = resolveServiceTitle(params.get('service') ?? '')
  const channels = [
    { key: 'email' as const, labelFa: 'ایمیل', href: (value: string) => `mailto:${value}` },
    { key: 'phone' as const, labelFa: 'تلفن', href: (value: string) => `tel:${value}` },
    { key: 'whatsapp' as const, labelFa: 'واتس‌اپ', href: (value: string) => `https://wa.me/${value}` },
    { key: 'linkedin' as const, labelFa: 'لینکدین', href: (value: string) => value },
  ].filter((channel) => hasContactChannel(channel.key))

  useSeo({
    title: 'تماس با من | صاحبی وب',
    description:
      'فرم درخواست همکاری صاحبی وب برای طراحی سایت، بازطراحی، سئو و بهینه‌سازی تجربه کاربری. درخواست شما به‌صورت خصوصی بررسی می‌شود.',
    path: '/contact/',
  })

  return (
    <section className="shell py-10 md:py-14">
      <p className="eyebrow">تماس با من</p>
      <h1 className="mt-3 max-w-2xl text-[30px] font-black leading-[1.35] text-brand-navy sm:text-[40px]">
        بیایید یک تجربه دیجیتال بهتر بسازیم
      </h1>
      <p className="mt-3 max-w-2xl text-[14px] leading-8 text-brand-ink">
        اگر به طراحی سایت، بازطراحی یا بهبود تجربه کاربری فکر می‌کنید، فرم زیر را تکمیل کنید. هر
        درخواست به‌صورت خصوصی بررسی می‌شود.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <ContactForm defaultService={preselected} />

        <aside className="space-y-4">
          <div className="panel p-5">
            <p className="eyebrow">خدمات قابل درخواست</p>
            <ul className="mt-3 space-y-2 text-[12px] leading-6 text-brand-ink">
              {services.map((service) => (
                <li key={service.titleFa} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
                  <span>{service.titleFa}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel p-5">
            <p className="eyebrow">اطلاعات تماس</p>
            {channels.length > 0 ? (
              <ul className="mt-3 space-y-2 text-[12px]">
                {channels.map((channel) => (
                  <li key={channel.key}>
                    <a
                      href={channel.href(brand.contact[channel.key] as string)}
                      className="text-brand-blue hover:underline"
                      target={channel.key === 'linkedin' ? '_blank' : undefined}
                      rel={channel.key === 'linkedin' ? 'noopener noreferrer' : undefined}
                    >
                      {channel.labelFa}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[12px] leading-7 text-brand-muted">
                برای شروع همکاری، فرم درخواست را تکمیل کنید؛ درخواست شما به‌صورت خصوصی بررسی می‌شود و
                در اولین فرصت پاسخ داده می‌شود.
              </p>
            )}
            <p className="mt-3 text-[11px] leading-6 text-brand-muted">
              محل فعالیت: {brand.locationFa}
            </p>
          </div>

          <div className="panel p-5">
            <p className="eyebrow">سریع‌تر شروع کنید</p>
            <p className="mt-2 text-[12px] leading-7 text-brand-muted">
              می‌توانید ابتدا نمونه‌کارها را ببینید و سپس با دید بازتر درخواست خود را ثبت کنید.
            </p>
            <Link to="/portfolio/" className="btn btn-outline btn-sm mt-3 w-full">
              مشاهده نمونه‌کارها
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
