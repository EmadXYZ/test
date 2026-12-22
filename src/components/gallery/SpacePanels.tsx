import { Link } from 'react-router-dom'
import { aboutParagraphs, experience, journey, services, skillAreas, skillLevelLabels } from '../../data/content'
import { toFaDigits } from '../../lib/hooks'

function SidePanel({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <aside
      aria-label={label}
      className="pointer-events-auto fixed inset-x-3 bottom-[112px] z-30 max-h-[44vh] overflow-y-auto rounded-3xl border border-brand-border bg-white/95 p-4 shadow-[0_30px_80px_-45px_rgba(11,28,61,0.65)] backdrop-blur animate-fade-up md:inset-x-auto md:left-6 md:top-24 md:bottom-auto md:w-[400px] md:max-h-[64vh] md:p-6"
    >
      {children}
    </aside>
  )
}

export function AboutPanel() {
  return (
    <SidePanel label="درباره من">
      <p className="eyebrow">درباره من</p>
      <h2 className="mt-2 text-2xl font-black text-brand-navy">پشت طراحی‌ها</h2>
      <div className="mt-3 space-y-2.5 text-[13px] leading-7 text-brand-ink">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-brand-border bg-brand-alt p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] font-bold text-brand-navy">{experience.companyFa}</p>
          <span className="chip chip-blue">{experience.labelFa}</span>
        </div>
        <p className="mt-1 text-[11px] text-brand-muted">{experience.periodFa}</p>
        <ul className="mt-2 space-y-1 text-[12px] leading-6 text-brand-ink">
          {experience.responsibilitiesFa.map((item) => (
            <li key={item} className="flex gap-1.5">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <ol className="mt-5 space-y-2.5">
        {journey.map((step, index) => (
          <li key={step.titleFa} className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand-border bg-white text-[10px] text-brand-blue">
              {toFaDigits(index + 1)}
            </span>
            <div>
              <p className="text-[12px] font-medium text-brand-navy">{step.titleFa}</p>
              <p className="text-[11px] leading-6 text-brand-muted">{step.detailFa}</p>
            </div>
          </li>
        ))}
      </ol>

      <Link to="/about/" className="btn btn-outline btn-sm mt-4 w-full">
        مشاهده صفحه کامل درباره من
      </Link>
    </SidePanel>
  )
}

export function SkillsPanel() {
  return (
    <SidePanel label="مهارت‌ها">
      <p className="eyebrow">مهارت‌ها</p>
      <h2 className="mt-2 text-2xl font-black text-brand-navy">ابزارهای خلق تجربه دیجیتال</h2>
      <p className="mt-2 text-[12px] leading-7 text-brand-muted">
        هر پنل روی دیوارهای این فضا به یکی از چهار حوزه تخصصی من اختصاص دارد. سطح هر مهارت با
        رنگ مشخص شده است:
      </p>
      <ul className="mt-3 space-y-2 text-[12px]">
        <li className="flex items-center gap-2">
          <span className="chip chip-blue">{skillLevelLabels.professional}</span>
          <span className="text-brand-muted">مهارت‌هایی که در پروژه‌های واقعی به کار گرفته شده‌اند.</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="chip">{skillLevelLabels.developing}</span>
          <span className="text-brand-muted">مهارت‌هایی که در حال توسعه و تمرین هستند.</span>
        </li>
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {skillAreas.map((area) => (
          <div key={area.id} className="rounded-2xl border border-brand-border bg-brand-alt px-3 py-2">
            <p className="text-[12px] font-medium text-brand-navy">{area.titleFa}</p>
            <p className="text-[10px] text-brand-muted">{toFaDigits(area.skills.length)} مهارت</p>
          </div>
        ))}
      </div>
    </SidePanel>
  )
}

export function ContactPanel() {
  return (
    <SidePanel label="خدمات و تماس">
      <p className="eyebrow">خدمات و همکاری</p>
      <h2 className="mt-2 text-2xl font-black leading-relaxed text-brand-navy">
        بیایید یک تجربه دیجیتال بهتر بسازیم
      </h2>
      <ul className="mt-3 grid gap-1.5">
        {services.map((service) => (
          <li key={service.titleFa} className="flex items-start gap-2 text-[12px] leading-6 text-brand-ink">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
            <span>
              <span className="font-medium text-brand-navy">{service.titleFa}</span>
              <span className="text-brand-muted"> — {service.detailFa}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-col gap-2">
        <Link to="/contact/" className="btn btn-primary btn-sm">
          شروع همکاری
        </Link>
        <Link to="/contact/?service=بازطراحی%20سایت" className="btn btn-outline btn-sm">
          درخواست بررسی و بازطراحی سایت
        </Link>
      </div>
      <p className="mt-3 text-[11px] leading-6 text-brand-muted">
        اطلاعات تماس مستقیم تنها در صورت تأیید مالک سایت نمایش داده می‌شود؛ فعلاً فرم درخواست همکاری
        در دسترس است.
      </p>
    </SidePanel>
  )
}
