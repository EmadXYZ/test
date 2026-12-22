import { Link } from 'react-router-dom'

/** Toggles between the immersive gallery and the accessible list view. */
export function ViewModeSwitcher({ mode }: { mode: 'gallery' | 'list' }) {
  const base = 'rounded-full px-3.5 py-1.5 text-[12px] transition'
  return (
    <div
      role="group"
      aria-label="حالت نمایش"
      className="inline-flex items-center gap-0.5 rounded-full border border-brand-border bg-white/90 p-1 backdrop-blur"
    >
      <Link
        to="/"
        aria-current={mode === 'gallery' ? 'page' : undefined}
        className={`${base} ${
          mode === 'gallery' ? 'bg-brand-blue text-white' : 'text-brand-navy hover:bg-brand-soft'
        }`}
      >
        نمای گالری
      </Link>
      <Link
        to="/portfolio/"
        aria-current={mode === 'list' ? 'page' : undefined}
        className={`${base} ${
          mode === 'list' ? 'bg-brand-blue text-white' : 'text-brand-navy hover:bg-brand-soft'
        }`}
      >
        نمای لیستی
      </Link>
    </div>
  )
}
