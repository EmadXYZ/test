import { Link, useSearchParams } from 'react-router-dom'
import { projectCounts, projectTypeLabels, projectsByOrder, type ProjectType } from '../data/projects'
import { toFaDigits } from '../lib/hooks'
import { useSeo } from '../lib/useSeo'
import { ProjectScreenshotPreview } from '../components/project/ProjectScreenshotPreview'
import { ViewModeSwitcher } from '../components/nav/ViewModeSwitcher'

const filterKeys: (ProjectType | 'all')[] = ['all', 'company', 'independent', 'practice']

const counts: Record<ProjectType | 'all', number> = {
  all: projectCounts.total,
  company: projectCounts.company,
  independent: projectCounts.independent,
  practice: projectCounts.practice,
}

export default function Portfolio() {
  const [params, setParams] = useSearchParams()
  const active = (params.get('type') as ProjectType | null) ?? 'all'
  const filter: ProjectType | 'all' = filterKeys.includes(active) ? active : 'all'
  const list = filter === 'all' ? projectsByOrder : projectsByOrder.filter((p) => p.projectType === filter)

  useSeo({
    title: 'نمونه‌کارها | صاحبی وب — گالری پروژه‌های طراحی وب',
    description:
      'نمونه‌کارهای واقعی امیر عماد صاحبی: پروژه‌های شرکتی، بازطراحی مستقل شهاب گستر و نمونه‌کارهای تمرینی طراحی سایت با وردپرس و المنتور.',
    path: '/portfolio/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'نمونه‌کارهای صاحبی وب',
      hasPart: list.map((project) => ({
        '@type': 'CreativeWork',
        name: project.titleFa,
        description: project.descriptionFa,
        url: project.websiteUrl,
        image: project.imageUrl,
      })),
    },
  })

  return (
    <>
      <section className="shell py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">نمونه‌کارها</p>
            <h1 className="mt-3 text-[30px] font-black leading-[1.3] text-brand-navy sm:text-[40px]">
              از ایده تا محصول دیجیتال
            </h1>
            <p className="mt-3 max-w-2xl text-[14px] leading-8 text-brand-ink">
              {toFaDigits(projectCounts.total)} پروژه در این مجموعه نمایش داده شده است؛{' '}
              {toFaDigits(projectCounts.company)} پروژه شرکتی،{' '}
              {toFaDigits(projectCounts.independent)} بازطراحی مستقل و{' '}
              {toFaDigits(projectCounts.practice)} نمونه‌کار تمرینی. تصاویر، اسکرین‌شات واقعی
              وب‌سایت‌ها هستند.
            </p>
          </div>
          <ViewModeSwitcher mode="list" />
        </div>

        <div role="group" aria-label="فیلتر پروژه‌ها" className="mt-6 flex flex-wrap gap-2">
          {filterKeys.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => {
                const next = new URLSearchParams(params)
                if (key === 'all') next.delete('type')
                else next.set('type', key)
                setParams(next, { replace: true })
              }}
              className={`rounded-full border px-4 py-2 text-[12px] transition ${
                filter === key
                  ? 'border-brand-blue bg-brand-blue text-white'
                  : 'border-brand-border bg-white text-brand-navy hover:border-brand-blue/40'
              }`}
            >
              {projectTypeLabels[key]}
              <span className={`mr-1.5 text-[10px] ${filter === key ? 'text-white/70' : 'text-brand-muted'}`}>
                {toFaDigits(counts[key])}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((project, index) => (
            <article
              key={project.slug}
              className={`panel flex flex-col overflow-hidden p-3 ${
                filter === 'all' && index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <ProjectScreenshotPreview
                project={project}
                showControls={false}
                priority={index < 2}
                frameClass={filter === 'all' && index === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
              />
              <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-bold text-brand-navy">{project.titleFa}</h2>
                    <p className="mt-0.5 text-[11px] text-brand-muted">{project.categoryFa}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] ${
                      project.projectType === 'company'
                        ? 'border-brand-blue/25 bg-brand-blue/10 text-brand-blue'
                        : project.projectType === 'independent'
                          ? 'border-brand-navy/15 bg-brand-navy/5 text-brand-navy'
                          : 'border-brand-border bg-brand-alt text-brand-muted'
                    }`}
                  >
                    {project.typeLabelFa}
                  </span>
                </div>
                <p className="mt-2 text-[12px] leading-7 text-brand-ink">{project.descriptionFa}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-3">
                  <Link to={`/portfolio/${project.slug}/`} className="btn btn-outline btn-sm">
                    جزئیات پروژه
                  </Link>
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    مشاهده وب‌سایت
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filter === 'practice' ? (
          <p className="mt-6 rounded-2xl border border-brand-border bg-white px-4 py-3 text-[12px] leading-6 text-brand-muted">
            نمونه‌کارهای تمرینی، پروژه‌های شخصی برای تمرین و توسعه مهارت هستند و سفارش‌کار واقعی
            نبوده‌اند.
          </p>
        ) : null}
      </section>
    </>
  )
}
