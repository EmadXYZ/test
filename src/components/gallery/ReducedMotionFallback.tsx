import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'
import { featuredProject, projectCounts, projectsByOrder } from '../../data/projects'
import { services } from '../../data/content'
import { toFaDigits } from '../../lib/hooks'
import { SiteHeader } from '../nav/SiteHeader'
import { SiteFooter } from '../nav/SiteFooter'
import { ProjectScreenshotPreview } from '../project/ProjectScreenshotPreview'
import { AssetImage } from '../ui/AssetImage'

interface ReducedMotionFallbackProps {
  reason: 'reduced' | 'manual' | 'webgl'
  onEnterGallery: () => void
}

/**
 * The complete alternative to the spatial gallery: same content, editorial
 * layout, no camera travel. Used for prefers-reduced-motion and for devices
 * without WebGL support.
 */
export function ReducedMotionFallback({ reason, onEnterGallery }: ReducedMotionFallbackProps) {
  const highlights = projectsByOrder.filter((project) => project.featured).slice(0, 3)

  return (
    <div className="min-h-screen bg-brand-soft">
      <SiteHeader />

      <main id="main-content">
        <section className="shell grid items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <p className="eyebrow">{brand.experienceNameFa}</p>
            <h1 className="mt-3 text-[32px] font-black leading-[1.3] text-brand-navy sm:text-[44px] lg:text-[56px]">
              {brand.ownerFa}
            </h1>
            <p className="mt-3 text-[15px] font-medium leading-8 text-brand-blue">{brand.taglineFa}</p>
            <p className="mt-3 max-w-xl text-[14px] leading-8 text-brand-ink">{brand.introFa}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              {reason !== 'webgl' ? (
                <button type="button" className="btn btn-primary" onClick={onEnterGallery}>
                  ورود به تجربه سه‌بعدی
                </button>
              ) : null}
              <Link to="/portfolio/" className="btn btn-outline">
                مشاهده سریع نمونه‌کارها
              </Link>
            </div>

            <p className="mt-4 rounded-2xl border border-brand-border bg-white px-4 py-3 text-[12px] leading-6 text-brand-muted">
              {reason === 'manual'
                ? 'شما حالت «کاهش حرکت» را انتخاب کرده‌اید؛ نسخه استاندارد وب‌سایت نمایش داده می‌شود. هر زمان بخواهید می‌توانید از دکمه بالا به تجربه سه‌بعدی برگردید.'
                : reason === 'reduced'
                  ? 'بر اساس تنظیم کاهش حرکت در دستگاه شما، نسخه استاندارد وب‌سایت نمایش داده می‌شود. تمام محتوای گالری در همین صفحه و در نمای لیستی در دسترس است.'
                  : 'مرورگر شما از نمایش سه‌بعدی پشتیبانی نمی‌کند؛ نسخه استاندارد وب‌سایت با تمام محتوا نمایش داده می‌شود.'}
            </p>
          </div>

          <div className="mx-auto w-full max-w-[320px] md:max-w-none">
            <div className="overflow-hidden rounded-[26px] border border-white bg-white p-2 shadow-[0_40px_90px_-50px_rgba(11,28,61,0.7)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-brand-navy">
                <AssetImage
                  src={brand.identity.portrait.src}
                  fallbackSrc={brand.identity.portrait.localFallback}
                  alt={brand.identity.portrait.altFa}
                  label={brand.identity.portrait.altFa}
                  imgClassName="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="shell py-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">نمونه‌کارهای شاخص</p>
              <h2 className="mt-2 text-2xl font-black text-brand-navy sm:text-3xl">
                از ایده تا محصول دیجیتال
              </h2>
            </div>
            <Link to="/portfolio/" className="btn btn-outline btn-sm">
              همه {toFaDigits(projectCounts.total)} پروژه
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {highlights.map((project) => (
              <article key={project.slug} className="panel overflow-hidden p-3">
                <ProjectScreenshotPreview project={project} showControls={false} />
                <div className="px-1 pb-1 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-brand-navy">{project.titleFa}</h3>
                    <span className="chip chip-blue">{project.typeLabelFa}</span>
                  </div>
                  <p className="mt-1 text-[12px] leading-6 text-brand-muted">{project.descriptionFa}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link to={`/portfolio/${project.slug}/`} className="btn btn-outline btn-sm">
                      جزئیات پروژه
                    </Link>
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      مشاهده سایت
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="shell py-10">
          <p className="eyebrow">خدمات</p>
          <h2 className="mt-2 text-2xl font-black text-brand-navy sm:text-3xl">
            بیایید یک تجربه دیجیتال بهتر بسازیم
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.titleFa} className="rounded-2xl border border-brand-border bg-white p-4">
                <p className="text-[13px] font-medium text-brand-navy">{service.titleFa}</p>
                <p className="mt-1 text-[12px] leading-6 text-brand-muted">{service.detailFa}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact/" className="btn btn-primary">
              شروع همکاری
            </Link>
            <Link to="/about/" className="btn btn-outline">
              درباره من
            </Link>
          </div>
        </section>

        <section className="shell py-10">
          <div className="rounded-3xl border border-brand-border bg-white p-6">
            <p className="eyebrow">پروژه شاخص</p>
            <div className="mt-3 grid gap-6 md:grid-cols-[1fr_1fr]">
              <div>
                <h2 className="text-xl font-black text-brand-navy">{featuredProject.titleFa}</h2>
                <p className="mt-2 text-[13px] leading-7 text-brand-ink">
                  {featuredProject.descriptionFa}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {featuredProject.highlights?.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
                <Link to={`/portfolio/${featuredProject.slug}/`} className="btn btn-primary btn-sm mt-4">
                  جزئیات بازطراحی
                </Link>
              </div>
              <ProjectScreenshotPreview project={featuredProject} showControls={false} frameClass="aspect-[4/3]" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
