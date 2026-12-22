import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { spaces } from '../../data/content'
import { toFaDigits } from '../../lib/hooks'

interface RoomNavigationProps {
  activeRoom: number
  onSelectRoom: (index: number) => void
  reducedMotion: boolean
  onToggleMotion: () => void
}

/** Minimal floating navigation: room indicator, progress, prev/next, room menu. */
export function RoomNavigation({
  activeRoom,
  onSelectRoom,
  reducedMotion,
  onToggleMotion,
}: RoomNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // The progress bar is updated imperatively so scrolling never re-renders the scene.
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const value = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
      if (barRef.current) barRef.current.style.width = `${Math.round(value * 100)}%`
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const items = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])

    items()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        closeMenu(true)
        return
      }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Home' && event.key !== 'End') {
        return
      }
      const list = items()
      if (list.length === 0) return
      event.preventDefault()
      const current = list.indexOf(document.activeElement as HTMLElement)
      let next = 0
      if (event.key === 'ArrowDown') next = (current + 1) % list.length
      else if (event.key === 'ArrowUp') next = (current - 1 + list.length) % list.length
      else if (event.key === 'End') next = list.length - 1
      list[next]?.focus()
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        closeMenu(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen, closeMenu])

  const space = spaces[activeRoom]
  const previous = activeRoom > 0 ? activeRoom - 1 : null
  const next = activeRoom < spaces.length - 1 ? activeRoom + 1 : null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex flex-col items-center gap-2 px-3 sm:bottom-5">
      {menuOpen ? (
        <div
          ref={panelRef}
          id="room-menu-panel"
          className="pointer-events-auto w-full max-w-md rounded-3xl border border-brand-border bg-white/95 p-2 shadow-[0_30px_80px_-40px_rgba(11,28,61,0.6)] backdrop-blur"
          role="menu"
          aria-label="فهرست فضاهای گالری"
        >
          <div className="flex items-center justify-between px-3 py-1.5">
            <p className="text-[11px] text-brand-muted">پرش به فضای دیگر</p>
            <button
              type="button"
              className="text-[11px] text-brand-blue"
              onClick={() => closeMenu(true)}
            >
              بستن
            </button>
          </div>
          <ul className="max-h-[52vh] overflow-y-auto">
            {spaces.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectRoom(item.index)
                    closeMenu(true)
                  }}
                  aria-current={item.index === activeRoom ? 'true' : undefined}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-right transition ${
                    item.index === activeRoom
                      ? 'bg-brand-blue/10 text-brand-blue'
                      : 'text-brand-navy hover:bg-brand-soft'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[11px] text-brand-muted">
                      {toFaDigits(String(item.index + 1).padStart(2, '0'))}
                    </span>
                    <span className="text-[13px] font-medium">{item.navFa}</span>
                  </span>
                  <span className="truncate text-[11px] text-brand-muted">{item.titleFa}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-1 flex items-center justify-between border-t border-brand-border px-3 pt-2">
            <Link to="/portfolio/" className="text-[11px] text-brand-blue hover:underline">
              نمای لیستی پروژه‌ها
            </Link>
            <button type="button" onClick={onToggleMotion} className="text-[11px] text-brand-muted">
              {reducedMotion ? 'فعال‌سازی حرکت' : 'کاهش حرکت'}
            </button>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-auto w-full max-w-[560px] rounded-full border border-brand-border bg-white/90 px-2 py-1.5 shadow-[0_24px_60px_-40px_rgba(11,28,61,0.65)] backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => previous !== null && onSelectRoom(previous)}
            disabled={previous === null}
            className="btn btn-ghost btn-sm shrink-0 disabled:opacity-40"
            aria-label="فضای قبلی"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="hidden sm:inline">فضای قبلی</span>
          </button>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-controls="room-menu-panel"
            className="flex min-w-0 flex-1 flex-col items-center rounded-full px-2 py-1 transition hover:bg-brand-soft"
          >
            <span className="text-[10px] text-brand-muted">
              فضای {toFaDigits(String(activeRoom + 1).padStart(2, '0'))} از{' '}
              {toFaDigits(String(spaces.length).padStart(2, '0'))}
            </span>
            <span className="max-w-full truncate text-[12px] font-medium text-brand-navy">
              {space.navFa} — {space.titleFa}
            </span>
          </button>

          <button
            type="button"
            onClick={() => next !== null && onSelectRoom(next)}
            disabled={next === null}
            className="btn btn-ghost btn-sm shrink-0 disabled:opacity-40"
            aria-label="فضای بعدی"
          >
            <span className="hidden sm:inline">فضای بعدی</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="mx-3 mt-1.5 h-[3px] overflow-hidden rounded-full bg-brand-border">
          <div
            ref={barRef}
            className="h-full rounded-full bg-brand-blue transition-[width] duration-200 ease-out"
            style={{ width: '0%' }}
          />
        </div>
      </div>
    </div>
  )
}
