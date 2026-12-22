import { Link, useLocation } from 'react-router-dom'
import { brand } from '../data/brand'
import { projectsByOrder } from '../data/projects'
import { useSeo } from '../lib/useSeo'

export default function NotFound() {
  const location = useLocation()
  const suggestions = projectsByOrder.slice(0, 3)

  useSeo({
    title: 'صفحه یافت نشد | صاحبی وب',
    description: 'این صفحه در وب‌سایت صاحبی وب یافت نشد. از گالری دیجیتال یا نمای لیستی نمونه‌کارها استفاده کنید.',
    path: location.pathname,
  })

  return (
    <section className="shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-[64px] font-black leading-none text-brand-blue/15">۴۰۴</p>
      <h1 className="mt-2 text-2xl font-black text-brand-navy sm:text-3xl">
        این صفحه در گالری پیدا نشد
      </h1>
      <p className="mt-3 max-w-md text-[13px] leading-7 text-brand-muted">
        ممکن است نشانی تغییر کرده باشد. می‌توانید به ورودی گالری برگردید یا از نمای لیستی نمونه‌کارها
        استفاده کنید.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-primary">
          بازگشت به ورودی گالری
        </Link>
        <Link to="/portfolio/" className="btn btn-outline">
          نمای لیستی نمونه‌کارها
        </Link>
        <Link to="/contact/" className="btn btn-ghost">
          تماس با من
        </Link>
      </div>

      <div className="mt-10 w-full max-w-2xl text-right">
        <p className="text-[11px] text-brand-muted">پیشنهاد مشاهده</p>
        <ul className="mt-2 grid gap-2 sm:grid-cols-3">
          {suggestions.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/portfolio/${project.slug}/`}
                className="block rounded-2xl border border-brand-border bg-white px-3 py-3 text-[12px] text-brand-navy transition hover:border-brand-blue/40"
              >
                {project.titleFa}
                <span className="mt-0.5 block text-[10px] text-brand-muted">{project.categoryFa}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 text-[11px] text-brand-muted">{brand.nameFa} — {brand.locationFa}</p>
    </section>
  )
}
