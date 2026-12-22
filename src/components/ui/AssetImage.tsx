import { useEffect, useRef, useState } from 'react'

export interface AssetImageProps {
  src: string
  alt: string
  fallbackSrc?: string
  label?: string
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
  decoding?: 'async' | 'sync' | 'auto'
  sizes?: string
  onReady?: (naturalWidth: number, naturalHeight: number) => void
}

type Status = 'remote' | 'local' | 'failed'

/**
 * Renders an owner-supplied original image. If the remote host cannot be
 * reached it tries the local copy in /assets/uploads, and finally shows an
 * explicit, honest placeholder instead of a fabricated screenshot.
 */
export function AssetImage({
  src,
  alt,
  fallbackSrc,
  label,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  decoding = 'async',
  sizes,
  onReady,
}: AssetImageProps) {
  const [status, setStatus] = useState<Status>('remote')

  useEffect(() => {
    setStatus('remote')
  }, [src])

  const currentSrc = status === 'remote' ? src : status === 'local' ? fallbackSrc : undefined

  if (!currentSrc) {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}>
        <AssetPlaceholder label={label ?? alt} />
      </div>
    )
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      sizes={sizes}
      className={imgClassName || className}
      onLoad={(event) => {
        const image = event.currentTarget
        onReady?.(image.naturalWidth, image.naturalHeight)
      }}
      onError={() => {
        if (status === 'remote' && fallbackSrc) setStatus('local')
        else setStatus('failed')
      }}
    />
  )
}

/** Honest, designed fallback used when an original asset cannot be loaded. */
export function AssetPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 py-6 text-center"
      style={{
        background:
          'radial-gradient(120% 120% at 20% 0%, #16305c 0%, #0B1C3D 45%, #071227 100%)',
      }}
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-sm font-bold text-[#5DB5FF]"
      >
        ص
      </span>
      <p className="max-w-[24ch] text-[13px] leading-6 text-white/80">{label}</p>
      <p className="max-w-[26ch] text-[11px] leading-5 text-white/45">
        تصویر اصلی در این محیط بارگذاری نشد؛ فایل اصلی می‌تواند در پوشه assets قرار گیرد.
      </p>
    </div>
  )
}

/** Tracks whether a media element has finished loading, for reveal animations. */
export function useLoadedState() {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if ((node as HTMLImageElement).complete) setLoaded(true)
  }, [])
  return { loaded, setLoaded, ref }
}
