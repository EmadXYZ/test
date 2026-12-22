import { useEffect, useRef, useState } from 'react'
import type { Project } from '../../data/projects'
import { AssetImage } from '../ui/AssetImage'
import { useDialogA11y } from '../../lib/useDialogA11y'

const ZOOMS = [
  { label: 'تناسب با عرض', value: 1 },
  { label: 'بزرگ‌نمایی', value: 1.4 },
  { label: 'بزرگ‌نمایی بیشتر', value: 1.9 },
]

/** Full-page screenshot reader with vertical scrolling, zoom and keyboard navigation. */
export function FullScreenshotViewer({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)
  useDialogA11y(true, onClose, panelRef)

  // Keyboard scrolling while the viewer is open.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const container = scrollRef.current
      if (!container) return
      const page = container.clientHeight * 0.9
      if (event.key === 'ArrowDown') container.scrollBy({ top: 120, behavior: 'smooth' })
      else if (event.key === 'ArrowUp') container.scrollBy({ top: -120, behavior: 'smooth' })
      else if (event.key === 'PageDown' || event.key === ' ') container.scrollBy({ top: page, behavior: 'smooth' })
      else if (event.key === 'PageUp') container.scrollBy({ top: -page, behavior: 'smooth' })
      else if (event.key === 'Home') container.scrollTo({ top: 0, behavior: 'smooth' })
      else if (event.key === 'End') container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' })
      else return
      event.preventDefault()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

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
            {ZOOMS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setZoom(option.value)}
                aria-pressed={zoom === option.value}
                className={`rounded-full border px-3 py-1.5 text-[11px] transition ${
                  zoom === option.value
                    ? 'border-[#5DB5FF] bg-[#5DB5FF]/15 text-[#BFE0FF]'
                    : 'border-white/15 text-white/70 hover:border-white/35'
                }`}
              >
                {option.label}
              </button>
            ))}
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

        <div
          ref={scrollRef}
          tabIndex={0}
          aria-label="پیمایش تصویر کامل"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#061024]"
        >
          <div style={{ width: `${zoom * 100}%` }} className="mx-auto transition-[width] duration-300">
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
          <span>
            برای پیمایش از اسکرول یا کلیدهای جهت‌دار استفاده کنید · کلید Esc پنجره را می‌بندد
          </span>
          <span>{project.typeLabelFa}</span>
        </footer>
      </div>
    </div>
  )
}
