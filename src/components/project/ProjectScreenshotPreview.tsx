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
 * vertically — on hover for pointers, on tap for touch devices. Landscape
 * screenshots (wider than tall) are shown at their own aspect ratio without a
 * fixed viewport, so no empty space is left below them. The travel distance is
 * measured from the rendered image, never a fixed guess.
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
  const [natural, setNatural] = useState<{ width: number; height: number } | null>(null)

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

  // Landscape screenshots are contained at their natural aspect ratio.
  const landscape = Boolean(natural && natural.width > natural.height)

  const active = playing && offset > 0 && !reduced && !landscape

  return (
    <div className={className}>
      <div
        ref={frameRef}
        tabIndex={offset > 0 && !landscape ? 0 : -1}
        role={offset > 0 && !landscape ? 'button' : undefined}
        aria-label={offset > 0 && !landscape ? `پیش‌نمایش تصویر ${project.titleFa}` : undefined}
        aria-pressed={offset > 0 && !landscape ? playing : undefined}
        onKeyDown={(event) => {
          if (offset === 0 || landscape) return
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setPlaying((value) => !value)
          }
        }}
        className={`shot-frame group/frame rounded-2xl border border-white/10 ${
          landscape ? '' : frameClass
        } ${active ? 'is-scrolling is-bottom' : ''}`}
        style={
          {
            '--shot-offset': `${-offset}px`,
            '--shot-duration': `${duration}s`,
            ...(landscape && natural
              ? { aspectRatio: `${natural.width} / ${natural.height}`, background: '#eef2fa' }
              : {}),
          } as React.CSSProperties
        }
        onPointerEnter={() => {
          if (hoverCapable && !landscape) setPlaying(true)
        }}
        onPointerLeave={() => {
          if (hoverCapable) setPlaying(false)
        }}
        onClick={() => {
          if (!hoverCapable && !landscape && offset > 0) setPlaying((value) => !value)
        }}
      >
        <div ref={contentRef}>
          <AssetImage
            src={project.imageUrl}
            fallbackSrc={project.localFallback}
            alt={project.altFa}
            label={`${project.titleFa} — ${project.categoryFa}`}
            imgClassName="block w-full h-auto select-none"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onReady={(width, height) => {
              setNatural({ width, height })
              measure()
            }}
          />
        </div>
        <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
        {!playing && offset > 0 && !landscape ? (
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
            disabled={offset === 0 || landscape}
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
