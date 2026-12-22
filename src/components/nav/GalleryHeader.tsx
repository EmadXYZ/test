import { Link } from 'react-router-dom'
import { spaces } from '../../data/content'
import { ViewModeSwitcher } from './ViewModeSwitcher'

interface GalleryHeaderProps {
  activeRoom: number
  onSelectRoom: (index: number) => void
  onToggleMotion: () => void
}

/** Floating navigation for the immersive experience. */
export function GalleryHeader({ activeRoom, onSelectRoom, onToggleMotion }: GalleryHeaderProps) {
  const roomLinks = spaces.filter((space) => space.index !== 0)

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-6">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-brand-border bg-white/88 px-3 py-1.5 backdrop-blur">
          <Link to="/" className="text-[13px] font-bold text-brand-navy">
            صاحبی وب
          </Link>
          <span aria-hidden="true" className="h-3 w-px bg-brand-border" />
          <span className="text-[10px] text-brand-muted">گالری دیجیتال</span>
        </div>

        <nav
          aria-label="پرش بین فضاها"
          className="pointer-events-auto hidden items-center gap-0.5 rounded-full border border-brand-border bg-white/88 p-1 backdrop-blur lg:flex"
        >
          {roomLinks.map((space) => (
            <button
              key={space.id}
              type="button"
              onClick={() => onSelectRoom(space.index)}
              aria-current={space.index === activeRoom ? 'true' : undefined}
              className={`rounded-full px-3 py-1.5 text-[12px] transition ${
                space.index === activeRoom
                  ? 'bg-brand-blue/10 font-medium text-brand-blue'
                  : 'text-brand-navy/80 hover:bg-brand-soft'
              }`}
            >
              {space.navFa}
            </button>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <ViewModeSwitcher mode="gallery" />
          <button
            type="button"
            onClick={onToggleMotion}
            className="btn btn-ghost btn-sm hidden bg-white/80 sm:inline-flex"
            aria-label="کاهش حرکت و نمایش نسخه استاندارد"
            title="کاهش حرکت"
          >
            کاهش حرکت
          </button>
        </div>
      </div>
    </div>
  )
}
