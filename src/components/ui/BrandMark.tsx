import { useState } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'

/** Official SahebiWeb logo with a graceful wordmark fallback. */
export function BrandMark({
  className = '',
  tone = 'dark',
  showWordmark = true,
}: {
  className?: string
  tone?: 'dark' | 'light'
  showWordmark?: boolean
}) {
  const [source, setSource] = useState<string | null>(brand.identity.logo.src)

  const handleError = () => {
    if (source === brand.identity.logo.src) setSource(brand.identity.logo.localFallback)
    else setSource(null)
  }

  return (
    <Link
      to="/"
      className={`flex items-center gap-2.5 ${className}`}
      aria-label="صاحبی وب — بازگشت به ورودی"
    >
      {source ? (
        <img
          src={source}
          alt={brand.identity.logo.altFa}
          className="h-9 w-auto max-w-[132px] object-contain"
          onError={handleError}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-[15px] font-black ${
            tone === 'light' ? 'bg-white/15 text-white' : 'bg-brand-navy text-white'
          }`}
        >
          ص
        </span>
      )}
      {showWordmark ? (
        <span className="flex flex-col leading-tight">
          <span
            className={`text-[15px] font-bold ${tone === 'light' ? 'text-white' : 'text-brand-navy'}`}
          >
            {brand.nameFa}
          </span>
          <span
            className={`text-[10px] tracking-wide ${
              tone === 'light' ? 'text-white/55' : 'text-brand-muted'
            }`}
          >
            <span className="ltr">SAHEBIWEB</span>
          </span>
        </span>
      ) : null}
    </Link>
  )
}
