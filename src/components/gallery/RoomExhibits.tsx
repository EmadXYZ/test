import { useEffect, useRef, useState } from 'react'
import type { Project } from '../../data/projects'
import { toFaDigits } from '../../lib/hooks'
import { exhibitSubtitleFa, exhibitTitleFa, type Exhibit } from './layout'

interface RoomExhibitsProps {
  exhibits: Exhibit[]
  focused: Exhibit | null
  onFocus: (exhibit: Exhibit) => void
  onClearFocus: () => void
  onOpenProject: (project: Project, exhibitId: string) => void
}

/**
 * Room-specific exhibition navigation. Every exhibit of the current room can
 * be focused with the camera from here, and the focused exhibit gets an
 * accessible screen-space label with its details.
 */
export function RoomExhibits({
  exhibits,
  focused,
  onFocus,
  onClearFocus,
  onOpenProject,
}: RoomExhibitsProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [exhibits])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  if (exhibits.length === 0 && !focused) return null

  const focusedProject = focused?.kind === 'project' ? focused.project : null

  return (
    <>
      {focused ? (
        <aside
          aria-label="نمایشگر انتخاب‌شده"
          className="fixed inset-x-3 bottom-[168px] z-30 rounded-3xl border border-brand-border bg-white/95 p-4 shadow-[0_30px_80px_-45px_rgba(11,28,61,0.65)] backdrop-blur animate-fade-up md:inset-x-auto md:bottom-auto md:right-6 md:top-24 md:w-[340px] md:p-5"
        >
          <p className="eyebrow">نمایشگر فعال</p>
          <h2 className="mt-2 text-xl font-black leading-relaxed text-brand-navy">
            {exhibitTitleFa(focused)}
          </h2>
          <p className="mt-1 text-[12px] leading-6 text-brand-muted">{exhibitSubtitleFa(focused)}</p>
          {focusedProject ? (
            <p className="mt-2 text-[12px] leading-6 text-brand-ink">{focusedProject.descriptionFa}</p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-2">
            {focusedProject ? (
              <>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onOpenProject(focusedProject, focused.id)}
                >
                  جزئیات پروژه
                </button>
                <a
                  className="btn btn-outline btn-sm"
                  href={focusedProject.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  مشاهده سایت
                </a>
              </>
            ) : null}
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClearFocus}>
              بازگشت به نمای فضا
            </button>
          </div>
        </aside>
      ) : null}

      {exhibits.length > 0 ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-[96px] z-40 flex flex-col items-center gap-2 px-3">
          {open ? (
            <div
              ref={panelRef}
              id="room-exhibits-panel"
              className="pointer-events-auto w-full max-w-md rounded-3xl border border-brand-border bg-white/95 p-2 shadow-[0_30px_80px_-40px_rgba(11,28,61,0.6)] backdrop-blur animate-soft-in"
            >
              <div className="flex items-center justify-between px-3 py-1.5">
                <p className="text-[11px] text-brand-muted">
                  نمایشگرهای این فضا ({toFaDigits(exhibits.length)})
                </p>
                <button
                  type="button"
                  className="text-[11px] text-brand-blue"
                  onClick={() => {
                    setOpen(false)
                    triggerRef.current?.focus()
                  }}
                >
                  بستن
                </button>
              </div>
              <ul className="max-h-[38vh] overflow-y-auto">
                {exhibits.map((exhibit) => {
                  const isFocused = focused?.id === exhibit.id
                  return (
                    <li key={exhibit.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onFocus(exhibit)
                          setOpen(false)
                        }}
                        aria-current={isFocused ? 'true' : undefined}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-right transition ${
                          isFocused
                            ? 'bg-brand-blue/10 text-brand-blue'
                            : 'text-brand-navy hover:bg-brand-soft'
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium">
                            {exhibitTitleFa(exhibit)}
                          </span>
                          <span className="block truncate text-[11px] text-brand-muted">
                            {exhibitSubtitleFa(exhibit)}
                          </span>
                        </span>
                        <span className="shrink-0 text-[11px] text-brand-blue">تمرکز دوربین</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null}

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="room-exhibits-panel"
            className="pointer-events-auto rounded-full border border-brand-border bg-white/92 px-4 py-2 text-[12px] font-medium text-brand-navy shadow-[0_18px_40px_-28px_rgba(11,28,61,0.6)] backdrop-blur hover:border-brand-blue/40"
          >
            نمایشگرهای این فضا
            <span className="mr-1.5 text-[10px] text-brand-blue">{toFaDigits(exhibits.length)}</span>
          </button>
        </div>
      ) : null}
    </>
  )
}
