import { useCallback, useRef, useState } from 'react'
import type { Project } from '../../data/projects'
import { getProjectNeighbours } from '../../data/projects'
import { ProjectScreenshotPreview } from './ProjectScreenshotPreview'
import { FullScreenshotViewer } from './FullScreenshotViewer'
import { useDialogA11y } from '../../lib/useDialogA11y'

interface ProjectDetailModalProps {
  project: Project
  onClose: () => void
  onNavigate: (slug: string) => void
}

/** Premium RTL project detail panel. Escape closes, focus is contained. */
export function ProjectDetailModal({ project, onClose, onNavigate }: ProjectDetailModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [fullView, setFullView] = useState(false)
  const closeFullView = useCallback(() => setFullView(false), [])
  const { previous, next } = getProjectNeighbours(project.slug)
  // While the nested full-screen viewer is open, it owns focus and Escape.
  useDialogA11y(!fullView, onClose, panelRef, { restoreFocus: !fullView })

  return (
    <>
      <div className="fixed inset-0 z-[80] flex items-stretch justify-center bg-[#061024]/70 p-0 backdrop-blur-sm sm:items-center sm:p-6">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-${project.slug}-title`}
          className="relative flex h-full w-full max-w-6xl flex-col overflow-y-auto rounded-none bg-[#F8FAFF] shadow-[0_40px_120px_-40px_rgba(6,16,36,0.8)] sm:h-auto sm:max-h-[92vh] sm:rounded-[28px]"
        >
          <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-brand-border bg-[#F8FAFF]/95 px-4 py-3 backdrop-blur sm:px-7">
            <div className="flex items-center gap-2">
              <span className="chip chip-blue">{project.typeLabelFa}</span>
              <span className="chip">{project.categoryFa}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline btn-sm"
              aria-label="بستن جزئیات پروژه و بازگشت به گالری"
            >
              بازگشت به گالری
            </button>
          </header>

          <div className="grid gap-6 px-4 py-5 sm:px-7 sm:py-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-9">
            <div>
              <ProjectScreenshotPreview
                project={project}
                frameClass="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]"
                showControls={false}
                priority
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={(event) => {
                    event.currentTarget.focus()
                    setFullView(true)
                  }}
                >
                  نمایش تصویر کامل
                </button>
                <a
                  className="btn btn-outline btn-sm"
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  مشاهده سایت
                </a>
              </div>
              <p className="mt-3 text-[12px] leading-6 text-brand-muted">
                با نگه‌داشتن نشانگر روی تصویر، صفحه کامل سایت به‌صورت عمودی پیمایش می‌شود.
              </p>
            </div>

            <div className="min-w-0">
              <p className="eyebrow">جزئیات پروژه</p>
              <h2
                id={`project-${project.slug}-title`}
                className="mt-2 text-3xl font-black text-brand-navy"
              >
                {project.titleFa}
              </h2>
              <p className="mt-3 text-[15px] leading-8 text-brand-ink">{project.descriptionFa}</p>

              <dl className="mt-5 space-y-3 text-[13px]">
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
                <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-2">
                  <dt className="text-brand-muted">وب‌سایت</dt>
                  <dd>
                    <a
                      className="font-medium text-brand-blue hover:underline"
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="ltr">{project.websiteUrl.replace(/^https?:\/\//, '')}</span>
                    </a>
                  </dd>
                </div>
              </dl>

              {project.highlights?.length ? (
                <ul className="mt-5 space-y-2 text-[13px] leading-7 text-brand-ink">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {project.noteFa ? (
                <p className="mt-5 rounded-2xl border border-brand-border bg-white px-4 py-3 text-[12px] leading-6 text-brand-muted">
                  {project.noteFa}
                </p>
              ) : null}

              <nav className="mt-6 flex items-center justify-between gap-3 border-t border-brand-border pt-4">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onNavigate(previous.slug)}
                  disabled={!previous}
                >
                  پروژه قبلی
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onNavigate(next.slug)}
                  disabled={!next}
                >
                  پروژه بعدی
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {fullView ? <FullScreenshotViewer project={project} onClose={closeFullView} /> : null}
    </>
  )
}
