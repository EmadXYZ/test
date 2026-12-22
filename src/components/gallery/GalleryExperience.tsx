import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { GalleryScene } from './GalleryScene'
import { ExhibitOverlays } from './ExhibitOverlays'
import { GalleryEntrance } from './GalleryEntrance'
import { AboutPanel, ContactPanel, SkillsPanel } from './SpacePanels'
import { RoomNavigation } from './RoomNavigation'
import { GalleryHeader } from '../nav/GalleryHeader'
import { ReducedMotionFallback } from './ReducedMotionFallback'
import { ProjectDetailModal } from '../project/ProjectDetailModal'
import { spaceById, spaces } from '../../data/content'
import { getProjectBySlug, projectsByOrder, type Project } from '../../data/projects'
import { END_Z, ROOM_COUNT, START_Z, exhibits, roomCenterZ, roomIndexFromZ } from './layout'
import { toFaDigits, useHasWebGL, usePrefersReducedMotion } from '../../lib/hooks'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

function LoadingExperience() {
  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-[#eef2fa]">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-sm font-black text-white">
        ص
      </span>
      <p className="text-[13px] text-brand-navy">در حال آماده‌سازی گالری دیجیتال…</p>
      <span className="h-[2px] w-40 overflow-hidden rounded-full bg-brand-border">
        <span className="block h-full w-1/3 animate-[lightSweep_1.2s_ease-in-out_infinite] rounded-full bg-brand-blue" />
      </span>
    </div>
  )
}

export function GalleryExperience() {
  const prefersReduced = usePrefersReducedMotion()
  const webglSupported = useHasWebGL()
  const [motion, setMotion] = useState<'auto' | 'gallery' | 'reduced'>('auto')
  const reduced = motion === 'reduced' || (motion === 'auto' && prefersReduced)
  const useGallery = webglSupported && !reduced

  const [activeRoom, setActiveRoom] = useState(0)
  const [entranceVisible, setEntranceVisible] = useState(true)
  const [hovered, setHovered] = useState<string | null>(null)
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const progressRef = useRef(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 850)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Entering the gallery always starts at the entrance lobby.
  useEffect(() => {
    if (!useGallery) return
    if (/^#space-/.test(window.location.hash)) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [useGallery])

  useEffect(() => {
    if (!useGallery) return
    let frame = 0
    const read = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0
      progressRef.current = progress
      const z = START_Z + (END_Z - START_Z) * progress
      const room = roomIndexFromZ(z)
      setActiveRoom((current) => (current === room ? current : room))
      const showEntrance = room === 0 && progress < 0.095
      setEntranceVisible((current) => (current === showEntrance ? current : showEntrance))
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    read()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [useGallery])

  const scrollToRoom = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    if (index === 0) {
      window.scrollTo({ top: 0, behavior })
      return
    }
    const progress = (START_Z - roomCenterZ(index)) / (START_Z - END_Z)
    const max = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: Math.max(0, progress * max), behavior })
  }, [])

  // Keep the active space in the URL so a room can be linked and reloaded.
  useEffect(() => {
    if (!useGallery) return
    const hash = `#space-${spaces[activeRoom].id}`
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
  }, [activeRoom, useGallery])

  useEffect(() => {
    if (!useGallery) return
    const match = window.location.hash.match(/^#space-([a-z]+)$/)
    if (!match) return
    const target = spaces.find((space) => space.id === match[1])
    if (!target || target.index === 0) return
    const timer = window.setTimeout(() => scrollToRoom(target.index, 'auto'), 80)
    return () => window.clearTimeout(timer)
  }, [useGallery, scrollToRoom])

  const openProject = useCallback((project: Project) => setOpenSlug(project.slug), [])
  const handleHover = useCallback((id: string | null) => setHovered(id), [])

  const project = openSlug ? getProjectBySlug(openSlug) : undefined
  const hoveredProject = hovered ? getProjectBySlug(hovered) : undefined
  const space = spaceById(spaces[activeRoom].id)
  const nearbyExhibits = useMemo(
    () => exhibits.filter((exhibit) => Math.abs(exhibit.roomIndex - activeRoom) <= 1),
    [activeRoom],
  )

  const accessibilityList = useMemo(
    () => (
      <div className="sr-only">
        <h2>فهرست کامل نمونه‌کارها</h2>
        <ul>
          {projectsByOrder.map((item) => (
            <li key={item.slug}>
              <a href={`/portfolio/${item.slug}/`}>
                {item.titleFa} — {item.categoryFa} — {item.typeLabelFa} — {item.descriptionFa}
              </a>
            </li>
          ))}
        </ul>
      </div>
    ),
    [],
  )

  if (!useGallery) {
    return (
      <ReducedMotionFallback
        reason={webglSupported ? 'reduced' : 'webgl'}
        onEnterGallery={() => setMotion('gallery')}
      />
    )
  }

  return (
    <div className="relative bg-[#eef2fa]">
      <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Canvas
          dpr={[1, 1.8]}
          frameloop={pageVisible ? 'always' : 'never'}
          camera={{ fov: 52, position: [0, 1.75, START_Z], near: 0.1, far: 180 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          style={{ touchAction: 'pan-y' }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.1
          }}
        >
          <GalleryScene progressRef={progressRef} activeRoom={activeRoom} />
        </Canvas>
      </div>

      <ExhibitOverlays
        exhibits={nearbyExhibits}
        onOpenProject={openProject}
        onHover={handleHover}
      />

      {/* Scroll track that drives the camera dolly. */}
      <div style={{ height: `${ROOM_COUNT * 108}vh` }} aria-hidden="true" />

      <GalleryHeader
        activeRoom={activeRoom}
        onSelectRoom={scrollToRoom}
        onToggleMotion={() => setMotion('reduced')}
      />

      <GalleryEntrance visible={entranceVisible} onEnter={() => scrollToRoom(1)} />

      {activeRoom > 0 ? (
        <div className="pointer-events-none fixed inset-x-0 top-[74px] z-20 flex justify-center px-4">
          <div className="max-w-md rounded-2xl border border-white/70 bg-white/80 px-4 py-2 text-center backdrop-blur animate-soft-in">
            <p className="text-[10px] text-brand-muted">
              فضای {toFaDigits(String(activeRoom + 1).padStart(2, '0'))} از{' '}
              {toFaDigits(String(spaces.length).padStart(2, '0'))}
            </p>
            <p className="text-[13px] font-bold leading-6 text-brand-navy">{space.titleFa}</p>
            {space.subtitleFa ? (
              <p className="text-[11px] leading-5 text-brand-muted">{space.subtitleFa}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {activeRoom === 1 ? <AboutPanel /> : null}
      {activeRoom === 5 ? <SkillsPanel /> : null}
      {activeRoom === 6 ? <ContactPanel /> : null}

      {hoveredProject && !project ? (
        <div className="pointer-events-auto fixed bottom-[124px] left-4 z-30 hidden w-[320px] md:block">
          <div className="rounded-2xl border border-brand-border bg-white/95 p-4 shadow-float backdrop-blur animate-soft-in">
            <p className="text-[10px] text-brand-muted">
              {hoveredProject.typeLabelFa} · {hoveredProject.categoryFa}
            </p>
            <p className="mt-1 text-base font-bold text-brand-navy">{hoveredProject.titleFa}</p>
            <p className="mt-1 text-[12px] leading-6 text-brand-ink">
              {hoveredProject.descriptionFa}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setOpenSlug(hoveredProject.slug)}
              >
                جزئیات پروژه
              </button>
              <a
                className="btn btn-ghost btn-sm"
                href={hoveredProject.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                مشاهده سایت
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <RoomNavigation
        activeRoom={activeRoom}
        onSelectRoom={scrollToRoom}
        reducedMotion={reduced}
        onToggleMotion={() => setMotion('reduced')}
      />

      {accessibilityList}

      {!ready ? <LoadingExperience /> : null}

      {project ? (
        <ProjectDetailModal
          project={project}
          onClose={() => setOpenSlug(null)}
          onNavigate={(slug) => setOpenSlug(slug)}
        />
      ) : null}
    </div>
  )
}
