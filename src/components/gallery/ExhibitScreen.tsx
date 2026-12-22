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

function ScreenLoading() {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#eef2fa] text-[22px] text-[#5A6172]">
      در حال بارگذاری تصویر…
    </span>
  )
}

function ProjectScreen({
  project,
  width,
  height,
  focused,
  onOpen,
  onHover,
}: {
  project: Project
  width: number
  height: number
  focused: boolean
  onOpen: () => void
  onHover: (id: string | null) => void
}) {
  const { frameRef, contentRef, offset, playing, setPlaying, vars, measure } = useScreenshotScroll()
  const [ready, setReady] = useState(false)
  const [landscape, setLandscape] = useState(false)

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
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label={`${project.titleFa} — ${project.typeLabelFa}`}
        onClick={onOpen}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpen()
          }
        }}
        className={`shot-frame h-full w-full cursor-pointer rounded-[14px] ${
          playing && offset > 0 ? 'is-scrolling is-bottom' : ''
        } ${focused ? 'ring-4 ring-[#5DB5FF] ring-offset-2 ring-offset-[#0B1C3D]' : ''}`}
        style={{ ...vars, background: landscape ? '#eef2fa' : undefined }}
      >
        <div
          ref={contentRef}
          className={landscape ? 'flex h-full w-full items-center justify-center' : 'h-full w-full'}
        >
          <AssetImage
            src={project.imageUrl}
            fallbackSrc={project.localFallback}
            alt={project.altFa}
            label={`${project.titleFa} — ${project.categoryFa}`}
            imgClassName={landscape ? 'h-full w-full object-contain' : 'w-full h-auto'}
            loading="lazy"
            onReady={(naturalWidth, naturalHeight) => {
              setReady(true)
              setLandscape(naturalWidth / naturalHeight > width / height)
              measure()
            }}
          />
        </div>
        {!ready ? <ScreenLoading /> : null}
        <span className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-white/15" />
      </div>

      <div className="absolute inset-x-0 top-full mt-[14px] flex items-center justify-between gap-3 rounded-[14px] border border-white/20 bg-[#0B1C3D] px-[18px] py-[14px] text-white shadow-[0_18px_40px_-20px_rgba(6,16,36,0.9)]">
        <div className="min-w-0">
          <p className="truncate text-[40px] font-bold leading-[1.3]">{project.titleFa}</p>
          <p className="truncate text-[27px] leading-[1.5] text-white/75">{project.categoryFa}</p>
        </div>
        <span className="shrink-0 rounded-full border border-[#5DB5FF]/50 bg-[#5DB5FF]/15 px-[16px] py-[7px] text-[24px] text-[#D6ECFF]">
          {project.typeLabelFa}
        </span>
      </div>
    </div>
  )
}

function PortraitScreen({ width, height, focused }: { width: number; height: number; focused: boolean }) {
  const [ready, setReady] = useState(false)

  return (
    <div className="relative select-none" style={{ width, height }}>
      <div
        className={`relative h-full w-full overflow-hidden rounded-[10px] bg-[#0B1C3D] ${
          focused ? 'ring-4 ring-[#5DB5FF]' : ''
        }`}
      >
        <AssetImage
          src={brand.identity.portrait.src}
          fallbackSrc={brand.identity.portrait.localFallback}
          alt={brand.identity.portrait.altFa}
          label={brand.identity.portrait.altFa}
          imgClassName="h-full w-full object-cover"
          loading="lazy"
          onReady={() => setReady(true)}
        />
        {!ready ? <ScreenLoading /> : null}
      </div>
      <div className="absolute inset-x-0 top-full mt-[14px] rounded-[14px] border border-white/20 bg-[#0B1C3D] px-[18px] py-[14px] text-white shadow-[0_18px_40px_-20px_rgba(6,16,36,0.9)]">
        <p className="text-[38px] font-bold leading-[1.3]">{brand.ownerFa}</p>
        <p className="text-[26px] leading-[1.5] text-white/75">طراح وب و متخصص وردپرس</p>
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
  focused,
}: {
  titleFa: string
  bodyFa: string
  chips: string[]
  width: number
  height: number
  focused: boolean
}) {
  return (
    <div
      className={`flex select-none flex-col justify-center gap-[14px] rounded-[14px] border border-white/15 bg-[#0B1C3D] px-[22px] py-[18px] text-white ${
        focused ? 'ring-4 ring-[#5DB5FF]' : ''
      }`}
      style={{ width, height }}
    >
      <p className="text-[40px] font-bold leading-[1.3]">{titleFa}</p>
      <p className="text-[27px] leading-[1.6] text-white/75">{bodyFa}</p>
      <ul className="flex flex-wrap gap-[8px]">
        {chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-white/25 px-[12px] py-[4px] text-[23px] text-white/85"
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
  focused,
}: {
  area: { titleFa: string; captionFa: string; skills: { name: string; level: 'professional' | 'developing' }[] }
  width: number
  height: number
  focused: boolean
}) {
  return (
    <div
      className={`flex select-none flex-col gap-[10px] overflow-hidden rounded-[14px] border border-white/15 bg-white/95 px-[20px] py-[16px] text-[#0B1C3D] ${
        focused ? 'ring-4 ring-[#5DB5FF]' : ''
      }`}
      style={{ width, height }}
    >
      <p className="text-[34px] font-bold leading-[1.3]">{area.titleFa}</p>
      <p className="text-[24px] leading-[1.5] text-[#5A6172]">{area.captionFa}</p>
      <ul className="mt-[2px] flex flex-wrap gap-[6px]">
        {area.skills.map((skill) => (
          <li
            key={skill.name}
            className={`rounded-full border px-[10px] py-[3px] text-[21px] ${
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
  focused = false,
  onOpenProject,
  onHover,
}: {
  exhibit: Exhibit
  focused?: boolean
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
          focused={focused}
          onOpen={() => onOpenProject(exhibit.project)}
          onHover={onHover}
        />
      )
    case 'portrait':
      return <PortraitScreen width={width} height={height} focused={focused} />
    case 'note':
      return (
        <NoteScreen
          titleFa={exhibit.titleFa}
          bodyFa={exhibit.bodyFa}
          chips={exhibit.chips}
          width={width}
          height={height}
          focused={focused}
        />
      )
    case 'skill':
      return <SkillScreen area={exhibit.area} width={width} height={height} focused={focused} />
    default:
      return null
  }
}
