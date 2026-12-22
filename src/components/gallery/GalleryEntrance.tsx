import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'
import { AssetImage } from '../ui/AssetImage'
import { BrandMark } from '../ui/BrandMark'

interface GalleryEntranceProps {
  visible: boolean
  onEnter: () => void
}

/** Room 00 — the architectural lobby with the authentic portrait and brand. */
export function GalleryEntrance({ visible, onEnter }: GalleryEntranceProps) {
  return (
    <section
      aria-hidden={!visible}
      className={`fixed inset-0 z-20 flex items-center transition-opacity duration-700 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-l from-white via-white/88 to-white/25" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/95 to-transparent" />

      <div className="shell relative grid max-h-full items-center gap-6 overflow-y-auto py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:py-20">
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-3">
            <BrandMark showWordmark={false} />
            <span aria-hidden="true" className="h-4 w-px bg-brand-border" />
            <span className="text-[11px] font-medium text-brand-muted">گالری دیجیتال</span>
          </div>

          <div className="flex items-center gap-3 sm:hidden">
            <div className="h-14 w-14 overflow-hidden rounded-2xl border border-white bg-brand-navy">
              <AssetImage
                src={brand.identity.portrait.src}
                fallbackSrc={brand.identity.portrait.localFallback}
                alt={brand.identity.portrait.altFa}
                label={brand.identity.portrait.altFa}
                imgClassName="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <div>
              <p className="text-[11px] font-medium text-brand-navy">{brand.ownerFa}</p>
              <p className="text-[10px] text-brand-muted">{brand.locationFa}</p>
            </div>
          </div>

          <p className="eyebrow mt-3 sm:mt-0">{brand.experienceNameFa}</p>
          <h1 className="mt-2 text-[28px] font-black leading-[1.25] text-brand-navy sm:mt-3 sm:text-[44px] lg:text-[56px]">
            {brand.ownerFa}
          </h1>
          <p className="mt-2 text-[14px] font-medium leading-7 text-brand-blue sm:mt-3 sm:text-[17px] sm:leading-8">
            {brand.taglineFa}
          </p>
          <p className="mt-2 max-w-lg text-[12.5px] leading-7 text-brand-ink sm:mt-3 sm:text-[15px] sm:leading-8">
            {brand.introFa}
          </p>

          <div className="mt-4 flex flex-col items-stretch gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <button type="button" className="btn btn-primary" onClick={onEnter}>
              ورود به گالری دیجیتال
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <Link to="/portfolio/" className="btn btn-outline">
              مشاهده سریع نمونه‌کارها
            </Link>
          </div>

          <p className="mt-3 hidden text-[12px] text-brand-muted sm:mt-5 sm:block">
            برای حرکت در گالری اسکرول کنید.
          </p>
          <p className="mt-3 text-[11px] text-brand-muted sm:hidden">
            برای حرکت در گالری، صفحه را لمس کنید و بکشید.
          </p>
          <button
            type="button"
            onClick={onEnter}
            className="mt-1 text-[11px] text-brand-blue underline decoration-brand-blue/30 underline-offset-4 sm:mt-2 sm:text-[12px]"
          >
            رد کردن مقدمه
          </button>
        </div>

        <div className="relative mx-auto hidden w-full max-w-[320px] sm:block md:max-w-none">
          <div className="relative overflow-hidden rounded-[26px] border border-white/70 bg-white p-2 shadow-[0_40px_90px_-50px_rgba(11,28,61,0.7)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-brand-navy">
              <AssetImage
                src={brand.identity.portrait.src}
                fallbackSrc={brand.identity.portrait.localFallback}
                alt={brand.identity.portrait.altFa}
                label={brand.identity.portrait.altFa}
                imgClassName="h-full w-full object-cover"
                loading="eager"
                decoding="sync"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1C3D]/55 via-transparent to-transparent" />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-[#0B1C3D]/70 px-3 py-2 backdrop-blur">
                <p className="text-[12px] font-medium text-white">{brand.ownerFa}</p>
                <p className="text-[10px] text-white/60">{brand.locationFa}</p>
              </div>
            </div>
          </div>
          <span className="pointer-events-none absolute -left-3 -top-3 h-16 w-16 rounded-full border border-brand-blue/20" />
          <span className="pointer-events-none absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-brand-blue/5" />
        </div>
      </div>
    </section>
  )
}
