import { Link } from 'react-router-dom'
import { brand } from '../data/brand'
import { aboutParagraphs, experience, journey, skillAreas, skillLevelLabels } from '../data/content'
import { projectCounts } from '../data/projects'
import { toFaDigits } from '../lib/hooks'
import { useSeo } from '../lib/useSeo'
import { AssetImage } from '../components/ui/AssetImage'

export default function About() {
  useSeo({
    title: 'درباره من | امیر عماد صاحبی — صاحبی وب',
    description:
      'درباره امیر عماد صاحبی؛ طراح وب و علاقه‌مند به ساخت تجربه‌ها و محصولات دیجیتال. مسیر حرفه‌ای از HTML و CSS تا وردپرس، المنتور، سئو و هوش مصنوعی.',
    path: '/about/',
    image: brand.identity.portrait.src,
    type: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      mainEntity: {
        '@type': 'Person',
        name: brand.ownerFa,
        jobTitle: brand.taglineFa,
        address: { '@type': 'PostalAddress', addressLocality: 'مشهد', addressCountry: 'IR' },
      },
    },
  })

  return (
    <>
      <section className="shell grid items-start gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div>
          <p className="eyebrow">درباره من</p>
          <h1 className="mt-3 text-[30px] font-black leading-[1.3] text-brand-navy sm:text-[40px]">
            پشت طراحی‌ها
          </h1>
          <div className="mt-4 space-y-3 text-[14px] leading-8 text-brand-ink sm:text-[15px]">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {brand.positioningFa.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/portfolio/" className="btn btn-primary">
              مشاهده نمونه‌کارها
            </Link>
            <Link to="/contact/" className="btn btn-outline">
              شروع همکاری
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px] md:max-w-none">
          <div className="overflow-hidden rounded-[26px] border border-white bg-white p-2 shadow-[0_40px_90px_-50px_rgba(11,28,61,0.7)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-brand-navy">
              <AssetImage
                src={brand.identity.portrait.src}
                fallbackSrc={brand.identity.portrait.localFallback}
                alt={brand.identity.portrait.altFa}
                label={brand.identity.portrait.altFa}
                imgClassName="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-2xl border border-brand-border bg-white px-3 py-3">
              <dt className="text-[10px] text-brand-muted">پروژه در گالری</dt>
              <dd className="text-lg font-black text-brand-navy">
                {toFaDigits(projectCounts.total)}
              </dd>
            </div>
            <div className="rounded-2xl border border-brand-border bg-white px-3 py-3">
              <dt className="text-[10px] text-brand-muted">محل فعالیت</dt>
              <dd className="text-[12px] font-medium text-brand-navy">{brand.locationFa}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="shell py-10">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="panel p-6">
            <p className="eyebrow">مسیر حرفه‌ای</p>
            <h2 className="mt-2 text-2xl font-black text-brand-navy">از HTML تا هوش مصنوعی</h2>
            <ol className="mt-5 space-y-4">
              {journey.map((step, index) => (
                <li key={step.titleFa} className="relative flex gap-4 pb-4 last:pb-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-alt text-[11px] font-medium text-brand-blue">
                    {toFaDigits(index + 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-brand-navy">{step.titleFa}</p>
                    <p className="text-[12px] leading-6 text-brand-muted">{step.detailFa}</p>
                  </div>
                  {index < journey.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-[15px] top-8 h-[calc(100%-1.5rem)] w-px bg-brand-border"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-4">
            <div className="panel p-6">
              <p className="eyebrow">تجربه حرفه‌ای</p>
              <h2 className="mt-2 text-lg font-black text-brand-navy">{experience.companyFa}</h2>
              <p className="mt-1 text-[12px] text-brand-muted">{experience.periodFa}</p>
              <span className="chip chip-blue mt-2">{experience.labelFa}</span>
              <ul className="mt-3 space-y-1.5 text-[12px] leading-6 text-brand-ink">
                {experience.responsibilitiesFa.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel p-6">
              <p className="eyebrow">مهارت‌ها</p>
              <div className="mt-3 grid gap-3">
                {skillAreas.map((area) => (
                  <div key={area.id}>
                    <p className="text-[12px] font-medium text-brand-navy">{area.titleFa}</p>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {area.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className={`rounded-full border px-2.5 py-1 text-[10px] ${
                            skill.level === 'professional'
                              ? 'border-brand-blue/25 bg-brand-blue/10 text-brand-blue'
                              : 'border-brand-border bg-brand-alt text-brand-muted'
                          }`}
                          title={skillLevelLabels[skill.level]}
                        >
                          <span className="ltr">{skill.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-6 text-brand-muted">
                مهارت‌های مشخص‌شده با رنگ آبی در پروژه‌های واقعی به کار گرفته شده‌اند؛ سایر موارد در
                حال توسعه و تمرین هستند.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
