import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'
import { projectCounts } from '../../data/projects'
import { toFaDigits } from '../../lib/hooks'
import { BrandMark } from '../ui/BrandMark'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-brand-border bg-white">
      <div className="shell grid gap-8 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <BrandMark />
          <p className="mt-3 max-w-sm text-[12px] leading-7 text-brand-muted">
            {brand.taglineFa}. {brand.experienceNameFa} در {brand.locationFa}.
          </p>
          <p className="mt-3 text-[11px] leading-6 text-brand-muted">
            {toFaDigits(projectCounts.total)} پروژه در این مجموعه نمایش داده شده است؛{' '}
            {toFaDigits(projectCounts.company)} پروژه شرکتی،{' '}
            {toFaDigits(projectCounts.independent)} بازطراحی مستقل و{' '}
            {toFaDigits(projectCounts.practice)} نمونه‌کار تمرینی.
          </p>
        </div>

        <nav aria-label="ناوبری پانوشت">
          <p className="text-[12px] font-medium text-brand-navy">مسیرها</p>
          <ul className="mt-3 grid gap-1.5 text-[12px] text-brand-muted">
            <li>
              <Link to="/" className="hover:text-brand-blue">
                گالری دیجیتال
              </Link>
            </li>
            <li>
              <Link to="/about/" className="hover:text-brand-blue">
                درباره من
              </Link>
            </li>
            <li>
              <Link to="/portfolio/" className="hover:text-brand-blue">
                نمونه‌کارها
              </Link>
            </li>
            <li>
              <Link to="/services/" className="hover:text-brand-blue">
                خدمات
              </Link>
            </li>
            <li>
              <Link to="/contact/" className="hover:text-brand-blue">
                تماس با من
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-[12px] font-medium text-brand-navy">درباره این تجربه</p>
          <p className="mt-3 text-[12px] leading-7 text-brand-muted">
            این وب‌سایت یک گالری دیجیتال سه‌بعدی است و نمای لیستی کامل آن نیز برای دسترس‌پذیری و
            سرعت بارگذاری در دسترس است.
          </p>
          <Link to="/portfolio/" className="btn btn-outline btn-sm mt-3">
            نمای لیستی پروژه‌ها
          </Link>
        </div>
      </div>

      <div className="border-t border-brand-border">
        <div className="shell flex flex-wrap items-center justify-between gap-2 py-4 text-[11px] text-brand-muted">
          <span>© {brand.nameFa} — تمامی نمونه‌کارهای این سایت واقعی هستند.</span>
          <span>{brand.locationFa}</span>
        </div>
      </div>
    </footer>
  )
}
