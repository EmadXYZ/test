import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProjectBySlug, getProjectNeighbours, projectsByOrder } from '../data/projects'
import { useSeo } from '../lib/useSeo'
import { galleryHashForProjectType } from '../components/gallery/layout'
import { ProjectScreenshotPreview } from '../components/project/ProjectScreenshotPreview'
import { FullScreenshotViewer } from '../components/project/FullScreenshotViewer'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined
  const [fullView, setFullView] = useState(false)
  const closeFullView = useCallback(() => setFullView(false), [])

  useSeo({
    title: project
      ? `${project.titleFa} | نمونه‌کار صاحبی وب`
      : 'پروژه یافت نشد | صاحبی وب',
    description: project
      ? `${project.descriptionFa} — ${project.typeLabelFa}، ${project.categoryFa}.`
      : 'این پروژه در گالری صاحبی وب یافت نشد.',
    path: project ? `/portfolio/${project.slug}/` : '/portfolio/',
    image: project?.imageUrl,
    type: 'article',
    jsonLd: project
      ? {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.titleFa,
          description: project.descriptionFa,
          image: project.imageUrl,
          url: project.websiteUrl,
          creator: { '@type': 'Person', name: 'امیر عماد صاحبی' },
        }
      : undefined,
  })

  if (!project) return <NotFound />

  const { previous, next } = getProjectNeighbours(project.slug)
  const related = projectsByOrder
    .filter((item) => item.slug !== project.slug && item.projectType === project.projectType)
    .slice(0, 3)

  return (
    <>
      <section className="shell py-8 md:py-12">
        <nav aria-label="مسیر صفحه" className="text-[11px] text-brand-muted">
          <Link to="/portfolio/" className="hover:text-brand-blue">
            نمونه‌کارها
          </Link>
          <span aria-hidden="true"> / </span>
          <span className="text-brand-navy">{project.titleFa}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip chip-blue">{project.typeLabelFa}</span>
              <span className="chip">{project.categoryFa}</span>
            </div>
            <h1 className="mt-3 text-[30px] font-black leading-[1.3] text-brand-navy sm:text-[40px]">
              {project.titleFa}
            </h1>
            <p className="mt-2 max-w-2xl text-[14px] leading-8 text-brand-ink">
              {project.descriptionFa}
            </p>
          </div>
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            مشاهده وب‌سایت
          </a>
        </div>

        <div className="mt-7 grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <ProjectScreenshotPreview
              project={project}
              frameClass="aspect-[4/5]"
              showControls={false}
              priority
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={(event) => {
                  event.currentTarget.focus()
                  setFullView(true)
                }}
              >
                نمایش تصویر کامل
              </button>
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                مشاهده سایت
              </a>
              <Link to="/portfolio/" className="btn btn-ghost btn-sm">
                بازگشت به نمونه‌کارها
              </Link>
              <Link to={`/${galleryHashForProjectType(project.projectType)}`} className="btn btn-outline btn-sm">
                بازگشت به گالری سه‌بعدی
              </Link>
            </div>
          </div>

          <div className="panel p-6">
            <p className="eyebrow">جزئیات پروژه</p>
            <dl className="mt-4 space-y-3 text-[13px]">
              <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-2">
                <dt className="text-brand-muted">نوع پروژه</dt>
                <dd className="font-medium text-brand-navy">{project.typeLabelFa}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-2">
                <dt className="text-brand-muted">دسته‌بندی</dt>
                <dd className="font-medium text-brand-navy">{project.categoryFa}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-2">
                <dt className="text-brand-muted">نقش</dt>
                <dd className="font-medium text-brand-navy">{project.roleFa}</dd>
              </div>
              {project.technologies?.length ? (
                <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-2">
                  <dt className="text-brand-muted">فناوری‌ها</dt>
                  <dd className="flex flex-wrap justify-end gap-1">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="chip">
                        <span className="ltr">{technology}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              ) : null}
              <div className="flex items-start justify-between gap-4">
                <dt className="text-brand-muted">آدرس سایت</dt>
                <dd>
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue hover:underline"
                  >
                    <span className="ltr">{project.websiteUrl.replace(/^https?:\/\//, '')}</span>
                  </a>
                </dd>
              </div>
            </dl>

            {project.highlights?.length ? (
              <ul className="mt-5 space-y-2 text-[12px] leading-7 text-brand-ink">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {project.noteFa ? (
              <p className="mt-4 rounded-2xl border border-brand-border bg-brand-alt px-4 py-3 text-[11px] leading-6 text-brand-muted">
                {project.noteFa}
              </p>
            ) : null}

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-brand-border pt-4">
              <Link to={`/portfolio/${previous.slug}/`} className="btn btn-ghost btn-sm">
                پروژه قبلی
              </Link>
              <Link to={`/portfolio/${next.slug}/`} className="btn btn-ghost btn-sm">
                پروژه بعدی
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="shell pb-12">
          <p className="eyebrow">پروژه‌های مرتبط</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/portfolio/${item.slug}/`}
                className="panel overflow-hidden p-2 transition hover:-translate-y-0.5"
              >
                <ProjectScreenshotPreview project={item} showControls={false} frameClass="aspect-[16/10]" />
                <div className="px-2 py-3">
                  <p className="text-[13px] font-bold text-brand-navy">{item.titleFa}</p>
                  <p className="text-[11px] text-brand-muted">{item.categoryFa}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {fullView ? <FullScreenshotViewer project={project} onClose={closeFullView} /> : null}
    </>
  )
}
