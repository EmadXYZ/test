import { useRef } from 'react'
import type { Project } from '../../data/projects'
import { AssetImage } from '../ui/AssetImage'
import { useDialogA11y } from '../../lib/useDialogA11y'

/** Full-page screenshot reader with vertical scrolling. */
export function FullScreenshotViewer({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  useDialogA11y(true, onClose, panelRef)

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#061024]/95 p-3 sm:p-6">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`تصویر کامل ${project.titleFa}`}
        className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B1C3D]"
      >
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] text-white/50">تصویر کامل صفحه</p>
            <h2 className="truncate text-base font-bold text-white sm:text-lg">
              {project.titleFa}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-white/80 hover:border-[#5DB5FF] hover:text-white"
            >
              مشاهده وب‌سایت
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] text-white hover:bg-white/20"
            >
              بستن
            </button>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#061024]">
          <div className="mx-auto w-full">
            <AssetImage
              src={project.imageUrl}
              fallbackSrc={project.localFallback}
              alt={project.altFa}
              label={`${project.titleFa} — ${project.categoryFa}`}
              imgClassName="block h-auto w-full"
              loading="eager"
            />
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2 text-[11px] text-white/45 sm:px-6">
          <span>برای پیمایش تصویر اسکرول کنید · کلید Esc پنجره را می‌بندد</span>
          <span>{project.typeLabelFa}</span>
        </footer>
      </div>
    </div>
  )
}
