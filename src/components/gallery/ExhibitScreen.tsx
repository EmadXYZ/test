import { useCallback, useEffect, useRef, useState } from 'react'
import type { Project } from '../../data/projects'
import { brand } from '../../data/brand'
import { skillLevelLabels } from '../../data/content'
import { AssetImage } from '../ui/AssetImage'
import { PX_PER_UNIT, type Exhibit } from './layout'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

function useScreenshotScroll() {
  const frameRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [duration, setDuration] = useState(6)
  const [playing, setPlaying] = useState(false)

  const measure = useCallback(() => {
    const frame = frameRef.current
    const content = contentRef.current
    if (!frame || !content) return
    const distance = Math.max(0, content.scrollHeight - frame.clientHeight)
    setOffset(distance)
    setDuration(clamp(distance / 240, 2.5, 9))
  }, [])

  useEffect(() => {
    measure()
    const observer = new ResizeObserver(measure)
    if (frameRef.current) observer.observe(frameRef.current)
    if (contentRef.current) observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [measure])

  const vars = {
    '--shot-offset': `${-offset}px`,
    '--shot-duration': `${duration}s`,
  } as React.CSSProperties

  return { frameRef, contentRef, offset, playing, setPlaying, vars, measure }
}

function ProjectScreen({
  project,
  width,
  height,
  onOpen,
  onHover,
}: {
  project: Project
  width: number
  height: number
  onOpen: () => void
  onHover: (id: string | null) => void
}) {
  const { frameRef, contentRef, offset, playing, setPlaying, vars, measure } = useScreenshotScroll()

  return (
    <div
      className="relative select-none"
      style={{ width, height }}
      onPointerEnter={() => {
        setPlaying(true)
        onHover(project.slug)
      }}
      onPointerLeave={() => {
        setPlaying(false)
        onHover(null)
      }}
    >
      <div
        ref={frameRef}
        role="button"
        aria-label={`${project.titleFa} — ${project.typeLabelFa}`}
        onClick={onOpen}
        className={`shot-frame h-full w-full cursor-pointer rounded-[14px] ${
          playing && offset > 0 ? 'is-scrolling is-bottom' : ''
        }`}
        style={vars}
      >
        <div ref={contentRef}>
          <AssetImage
            src={project.imageUrl}
            fallbackSrc={project.localFallback}
            alt={project.altFa}
            label={`${project.titleFa} — ${project.categoryFa}`}
            imgClassName="w-full h-auto"
            loading="lazy"
            onReady={measure}
          />
        </div>
        <span className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-white/15" />
      </div>

      <div className="absolute inset-x-0 top-full mt-[12px] flex items-center justify-between gap-3 rounded-[12px] border border-white/15 bg-[#0B1C3D]/85 px-[16px] py-[12px] text-white">
        <div className="min-w-0">
          <p className="truncate text-[34px] font-bold leading-[1.25]">{project.titleFa}</p>
          <p className="truncate text-[23px] leading-[1.5] text-white/60">{project.categoryFa}</p>
        </div>
        <span className="shrink-0 rounded-full border border-[#5DB5FF]/40 bg-[#5DB5FF]/10 px-[14px] py-[6px] text-[21px] text-[#BFE0FF]">
          {project.typeLabelFa}
        </span>
      </div>
    </div>
  )
}

function PortraitScreen({ width, height }: { width: number; height: number }) {
  return (
    <div className="relative select-none" style={{ width, height }}>
      <div className="h-full w-full overflow-hidden rounded-[10px] bg-[#0B1C3D]">
        <AssetImage
          src={brand.identity.portrait.src}
          fallbackSrc={brand.identity.portrait.localFallback}
          alt={brand.identity.portrait.altFa}
          label={brand.identity.portrait.altFa}
          imgClassName="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-x-0 top-full mt-[12px] rounded-[12px] border border-white/15 bg-[#0B1C3D]/85 px-[16px] py-[12px] text-white">
        <p className="text-[32px] font-bold leading-[1.3]">{brand.ownerFa}</p>
        <p className="text-[22px] leading-[1.5] text-white/60">طراح وب و متخصص وردپرس</p>
      </div>
    </div>
  )
}

function NoteScreen({
  titleFa,
  bodyFa,
  chips,
  width,
  height,
}: {
  titleFa: string
  bodyFa: string
  chips: string[]
  width: number
  height: number
}) {
  return (
    <div
      className="flex select-none flex-col justify-center gap-[14px] rounded-[14px] border border-white/15 bg-[#0B1C3D]/90 px-[22px] py-[18px] text-white"
      style={{ width, height }}
    >
      <p className="text-[34px] font-bold leading-[1.3]">{titleFa}</p>
      <p className="text-[23px] leading-[1.6] text-white/65">{bodyFa}</p>
      <ul className="flex flex-wrap gap-[8px]">
        {chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-white/20 px-[12px] py-[4px] text-[19px] text-white/80"
          >
            {chip}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SkillScreen({
  area,
  width,
  height,
}: {
  area: { titleFa: string; captionFa: string; skills: { name: string; level: 'professional' | 'developing' }[] }
  width: number
  height: number
}) {
  return (
    <div
      className="flex select-none flex-col gap-[10px] overflow-hidden rounded-[14px] border border-white/15 bg-white/95 px-[20px] py-[16px] text-[#0B1C3D]"
      style={{ width, height }}
    >
      <p className="text-[30px] font-bold leading-[1.3]">{area.titleFa}</p>
      <p className="text-[21px] leading-[1.5] text-[#5A6172]">{area.captionFa}</p>
      <ul className="mt-[2px] flex flex-wrap gap-[6px]">
        {area.skills.map((skill) => (
          <li
            key={skill.name}
            className={`rounded-full border px-[10px] py-[3px] text-[18px] ${
              skill.level === 'professional'
                ? 'border-[#0756C7]/25 bg-[#0756C7]/10 text-[#0756C7]'
                : 'border-[#0B1C3D]/15 bg-[#0B1C3D]/5 text-[#5A6172]'
            }`}
            title={skillLevelLabels[skill.level]}
          >
            <span className="ltr">{skill.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ExhibitScreen({
  exhibit,
  onOpenProject,
  onHover,
}: {
  exhibit: Exhibit
  onOpenProject: (project: Project) => void
  onHover: (id: string | null) => void
}) {
  const width = exhibit.width * PX_PER_UNIT
  const height = exhibit.height * PX_PER_UNIT

  switch (exhibit.kind) {
    case 'project':
      return (
        <ProjectScreen
          project={exhibit.project}
          width={width}
          height={height}
          onOpen={() => onOpenProject(exhibit.project)}
          onHover={onHover}
        />
      )
    case 'portrait':
      return <PortraitScreen width={width} height={height} />
    case 'note':
      return (
        <NoteScreen
          titleFa={exhibit.titleFa}
          bodyFa={exhibit.bodyFa}
          chips={exhibit.chips}
          width={width}
          height={height}
        />
      )
    case 'skill':
      return <SkillScreen area={exhibit.area} width={width} height={height} />
    default:
      return null
  }
}
