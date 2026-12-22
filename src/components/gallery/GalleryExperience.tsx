import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { GalleryScene } from './GalleryScene'
import { ExhibitOverlays } from './ExhibitOverlays'
import { screenElements } from './ScreenProjector'
import type { FocusPose } from './CameraRig'
import { GalleryEntrance } from './GalleryEntrance'
import { AboutPanel, ContactPanel, SkillsPanel } from './SpacePanels'
import { RoomNavigation } from './RoomNavigation'
import { RoomExhibits } from './RoomExhibits'
import { GalleryHeader } from '../nav/GalleryHeader'
import { ReducedMotionFallback } from './ReducedMotionFallback'
import { ProjectDetailModal } from '../project/ProjectDetailModal'
import { spaceById, spaces } from '../../data/content'
import { getProjectBySlug, projectsByOrder, type Project } from '../../data/projects'
import {
  END_Z,
  ROOM_COUNT,
  START_Z,
  exhibits,
  exhibitsForRoom,
  focusPoseForExhibit,
  getExhibitById,
  progressForRoom,
  roomIndexFromZ,
  rooms,
  type Exhibit,
} from './layout'
import { scrollToInstant, toFaDigits, useHasWebGL, usePrefersReducedMotion } from '../../lib/hooks'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const hashForRoom = (index: number) => `#space-${spaces[index].id}`

const roomIndexFromHash = (): number | null => {
  const match = window.location.hash.match(/^#space-([a-z]+)$/)
  if (!match) return null
  const space = spaces.find((item) => item.id === match[1])
  return space ? space.index : null
}

const scrollToProgress = (progress: number, behavior: ScrollBehavior = 'auto') => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  const top = Math.max(0, progress * max)
  if (behavior === 'auto') scrollToInstant(top)
  else window.scrollTo({ top, behavior })
}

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
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)

  const progressRef = useRef(0)
  const focusRef = useRef<FocusPose | null>(null)
  const openerRef = useRef<string | null>(null)
  const activeRoomRef = useRef(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 850)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const clearFocus = useCallback(() => {
    focusRef.current = null
    setFocusedId((current) => (current === null ? current : null))
  }, [])

  const focusExhibit = useCallback((exhibit: Exhibit) => {
    focusRef.current = focusPoseForExhibit(exhibit)
    setFocusedId(exhibit.id)
  }, [])

  // Explicit room selection: pushes a history entry so Back returns here.
  const selectRoom = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      clearFocus()
      const hash = hashForRoom(index)
      const url = `${window.location.pathname}${window.location.search}${hash}`
      if (window.location.hash !== hash) {
        window.history.pushState({ room: index }, '', url)
      }
      scrollToProgress(progressForRoom(index), behavior)
    },
    [clearFocus],
  )

  // Deep-link reload: settle on the linked room before the first paint.
  useLayoutEffect(() => {
    if (!useGallery) return
    const linked = roomIndexFromHash()
    if (linked !== null && linked > 0) {
      scrollToProgress(progressForRoom(linked), 'auto')
      progressRef.current = progressForRoom(linked)
      activeRoomRef.current = linked
      setActiveRoom(linked)
      setEntranceVisible(false)
    } else {
      scrollToInstant(0)
    }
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
      if (room !== activeRoomRef.current) {
        activeRoomRef.current = room
        setActiveRoom(room)
      }
      const showEntrance = room === 0 && progress < 0.16
      setEntranceVisible((current) => (current === showEntrance ? current : showEntrance))
      // Scrolling away from a focused exhibit returns the camera to the room view.
      if (focusRef.current) clearFocus()
      // Continuous scrolling only updates the current entry, never adds new ones.
      const hash = hashForRoom(room)
      if (window.location.hash !== hash) {
        window.history.replaceState(
          window.history.state,
          '',
          `${window.location.pathname}${window.location.search}${hash}`,
        )
      }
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
  }, [useGallery, clearFocus])

  // Back / Forward restore the room stored in the history entry.
  useEffect(() => {
    if (!useGallery) return
    const onPop = () => {
      const linked = roomIndexFromHash()
      const index = linked ?? 0
      clearFocus()
      activeRoomRef.current = index
      setActiveRoom(index)
      setEntranceVisible(index === 0)
      scrollToProgress(progressForRoom(index), 'auto')
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [useGallery, clearFocus])

  // Switching to the reduced-motion standard page must not keep the gallery
  // scroll offset or a stale room hash.
  const enterReduced = useCallback(() => {
    focusRef.current = null
    setFocusedId(null)
    window.history.replaceState(null, '', window.location.pathname)
    scrollToInstant(0)
    setMotion('reduced')
  }, [])

  const openProject = useCallback((project: Project, exhibitId?: string) => {
    openerRef.current = exhibitId ?? null
    setOpenSlug(project.slug)
  }, [])

  const closeProject = useCallback(() => {
    const id = openerRef.current
    openerRef.current = null
    setOpenSlug(null)
    if (id) {
      window.setTimeout(() => {
        screenElements.get(id)?.querySelector<HTMLElement>('[role="button"]')?.focus()
      }, 0)
    }
  }, [])

  const handleHover = useCallback((id: string | null) => setHovered(id), [])

  const project = openSlug ? getProjectBySlug(openSlug) : undefined
  const hoveredProject = hovered ? getProjectBySlug(hovered) : undefined
  const space = spaceById(spaces[activeRoom].id)
  const nearbyExhibits = useMemo(() => {
    const ids = new Set<string>()
    for (const index of [activeRoom - 1, activeRoom, activeRoom + 1]) {
      const room = rooms[index]
      if (room) room.exhibitIds.forEach((id) => ids.add(id))
    }
    return [...ids].map((id) => getExhibitById(id)).filter((item): item is Exhibit => Boolean(item))
  }, [activeRoom])
  const roomExhibits = useMemo(() => exhibitsForRoom(activeRoom), [activeRoom])
  const focusedExhibit = focusedId ? getExhibitById(focusedId) : undefined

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
    const reason: 'reduced' | 'manual' | 'webgl' = !webglSupported
      ? 'webgl'
      : motion === 'reduced'
        ? 'manual'
        : 'reduced'
    return (
      <ReducedMotionFallback
        reason={reason}
        onEnterGallery={() => {
          setMotion('gallery')
          scrollToInstant(0)
        }}
      />
    )
  }

  return (
    <div className="relative bg-[#eef2fa]">
      <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Canvas
          dpr={[1, 1.8]}
          frameloop={pageVisible ? 'always' : 'never'}
          camera={{ fov: 52, position: rooms[0].camera, near: 0.1, far: 220 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          style={{ touchAction: 'pan-y' }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.1
          }}
        >
          <GalleryScene activeRoom={activeRoom} focusRef={focusRef} />
        </Canvas>
      </div>

      <ExhibitOverlays
        exhibits={nearbyExhibits}
        focusedId={focusedId}
        onOpenProject={openProject}
        onHover={handleHover}
      />

      {/* Scroll track that drives the camera. */}
      <div style={{ height: `${ROOM_COUNT * 108}vh` }} aria-hidden="true" />

      <GalleryHeader
        activeRoom={activeRoom}
        onSelectRoom={(index) => selectRoom(index)}
        onToggleMotion={enterReduced}
      />

      <GalleryEntrance visible={entranceVisible} onEnter={() => selectRoom(1)} />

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

      <RoomExhibits
        exhibits={roomExhibits}
        focused={focusedExhibit ?? null}
        onFocus={focusExhibit}
        onClearFocus={clearFocus}
        onOpenProject={openProject}
      />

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
                onClick={() =>
                  openProject(
                    hoveredProject,
                    exhibits.find(
                      (item) => item.kind === 'project' && item.project.slug === hoveredProject.slug,
                    )?.id,
                  )
                }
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
        onSelectRoom={(index) => selectRoom(index)}
        reducedMotion={reduced}
        onToggleMotion={enterReduced}
      />

      {accessibilityList}

      {!ready ? <LoadingExperience /> : null}

      {project ? (
        <ProjectDetailModal
          project={project}
          onClose={closeProject}
          onNavigate={(slug) => setOpenSlug(slug)}
        />
      ) : null}
    </div>
  )
}
