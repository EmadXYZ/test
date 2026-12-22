import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BrandMark } from '../ui/BrandMark'

const links = [
  { to: '/', labelFa: 'گالری دیجیتال', end: true },
  { to: '/about/', labelFa: 'درباره من' },
  { to: '/portfolio/', labelFa: 'نمونه‌کارها' },
  { to: '/services/', labelFa: 'خدمات' },
  { to: '/contact/', labelFa: 'تماس با من' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border/80 bg-[#F8FAFF]/85 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <BrandMark />

        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-[13px] transition ${
                  isActive
                    ? 'bg-brand-blue/10 font-medium text-brand-blue'
                    : 'text-brand-navy/80 hover:bg-brand-soft hover:text-brand-navy'
                }`
              }
            >
              {link.labelFa}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/" className="btn btn-primary btn-sm hidden sm:inline-flex">
            ورود به گالری
          </Link>
          <button
            type="button"
            className="btn btn-outline btn-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'بستن' : 'منو'}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-site-nav"
          aria-label="ناوبری موبایل"
          className="border-t border-brand-border bg-white md:hidden"
        >
          <ul className="shell grid gap-1 py-3">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  aria-current={location.pathname === link.to ? 'page' : undefined}
                  className="block rounded-xl px-3 py-2.5 text-[13px] text-brand-navy hover:bg-brand-soft"
                >
                  {link.labelFa}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
