import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Project } from '../../data/projects'
import { AssetImage } from '../ui/AssetImage'

interface ProjectScreenshotPreviewProps {
  project: Project
  /** Aspect ratio class for the fixed frame, e.g. "aspect-[4/3]". */
  frameClass?: string
  showControls?: boolean
  onOpenFull?: () => void
  onOpenDetails?: () => void
  priority?: boolean
  compact?: boolean
  className?: string
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/**
 * Fixed-size frame that reveals a tall full-page screenshot by scrolling it
 * vertically — on hover for pointers, on tap for touch devices. The travel
 * distance is measured from the rendered image, never a fixed guess.
 */
export function ProjectScreenshotPreview({
  project,
  frameClass = 'aspect-[4/3]',
  showControls = true,
  onOpenFull,
  onOpenDetails,
  priority = false,
  compact = false,
  className = '',
}: ProjectScreenshotPreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [duration, setDuration] = useState(6)
  const [playing, setPlaying] = useState(false)
  const [hoverCapable, setHoverCapable] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setHoverCapable(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const measure = useCallback(() => {
    const frame = frameRef.current
    const content = contentRef.current
    if (!frame || !content) return
    const distance = Math.max(0, content.scrollHeight - frame.clientHeight)
    setOffset(distance)
    // ~240px of screenshot travel per second, bounded so it stays readable.
    setDuration(clamp(distance / 240, 2.5, 9))
  }, [])

  useEffect(() => {
    measure()
    const observer = new ResizeObserver(measure)
    if (frameRef.current) observer.observe(frameRef.current)
    if (contentRef.current) observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [measure])

  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  const active = playing && offset > 0 && !reduced

  return (
    <div className={className}>
      <div
        ref={frameRef}
        className={`shot-frame group/frame rounded-2xl border border-white/10 ${frameClass} ${
          active ? 'is-scrolling is-bottom' : ''
        }`}
        style={
          {
            '--shot-offset': `${-offset}px`,
            '--shot-duration': `${duration}s`,
          } as React.CSSProperties
        }
        onPointerEnter={() => {
          if (hoverCapable) setPlaying(true)
        }}
        onPointerLeave={() => {
          if (hoverCapable) setPlaying(false)
        }}
      >
        <div ref={contentRef}>
          <AssetImage
            src={project.imageUrl}
            fallbackSrc={project.localFallback}
            alt={project.altFa}
            label={`${project.titleFa} — ${project.categoryFa}`}
            imgClassName="w-full h-auto select-none"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onReady={measure}
          />
        </div>
        <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
        {!playing && offset > 0 ? (
          <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-[#0B1C3D]/75 px-2.5 py-1 text-[10px] text-white/80 opacity-0 transition-opacity group-hover/frame:opacity-100">
            اسکرول تصویر
          </span>
        ) : null}
      </div>

      {showControls ? (
        <div className={`mt-3 flex flex-wrap items-center gap-2 ${compact ? 'text-[12px]' : ''}`}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            aria-pressed={playing}
            disabled={offset === 0}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? 'توقف پیش‌نمایش' : 'مشاهده پیش‌نمایش'}
          </button>
          {onOpenFull ? (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenFull}>
              مشاهده تصویر کامل
            </button>
          ) : null}
          {onOpenDetails ? (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenDetails}>
              جزئیات پروژه
            </button>
          ) : null}
          <a
            className="btn btn-ghost btn-sm"
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            مشاهده وب‌سایت
          </a>
        </div>
      ) : null}
    </div>
  )
}
