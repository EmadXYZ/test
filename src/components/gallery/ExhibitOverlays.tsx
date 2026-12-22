import { useEffect, useMemo, useRef } from 'react'
import type { Project } from '../../data/projects'
import { ExhibitScreen } from './ExhibitScreen'
import { screenTransforms } from './ScreenProjector'
import { PX_PER_UNIT, type Exhibit } from './layout'

interface ExhibitOverlaysProps {
  exhibits: Exhibit[]
  onOpenProject: (project: Project) => void
  onHover: (id: string | null) => void
}

/**
 * DOM layer for the exhibition screens. Each slate is positioned every frame
 * from the projected 3D coordinates, so it always lines up with its bezel.
 */
export function ExhibitOverlays({ exhibits, onOpenProject, onHover }: ExhibitOverlaysProps) {
  const nodes = useRef(new Map<string, HTMLDivElement>())
  const sizes = useMemo(
    () =>
      new Map(
        exhibits.map((exhibit) => [
          exhibit.id,
          { width: exhibit.width * PX_PER_UNIT, height: exhibit.height * PX_PER_UNIT },
        ]),
      ),
    [exhibits],
  )

  useEffect(() => {
    let frame = 0
    const tick = () => {
      nodes.current.forEach((element, id) => {
        const transform = screenTransforms.get(id)
        const size = sizes.get(id)
        if (!transform || !size || !transform.visible || transform.opacity < 0.02) {
          if (element.style.opacity !== '0') {
            element.style.opacity = '0'
            element.style.pointerEvents = 'none'
          }
          return
        }
        const offsetX = transform.x - (size.width * transform.scale) / 2
        const offsetY = transform.y - (size.height * transform.scale) / 2
        element.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${transform.scale})`
        element.style.opacity = String(transform.opacity)
        element.style.pointerEvents = transform.opacity > 0.45 ? 'auto' : 'none'
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [sizes])

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {exhibits.map((exhibit) => (
        <div
          key={exhibit.id}
          ref={(element) => {
            if (element) nodes.current.set(exhibit.id, element)
            else nodes.current.delete(exhibit.id)
          }}
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: exhibit.width * PX_PER_UNIT,
            height: exhibit.height * PX_PER_UNIT,
            opacity: 0,
            willChange: 'transform, opacity',
          }}
        >
          <ExhibitScreen exhibit={exhibit} onOpenProject={onOpenProject} onHover={onHover} />
        </div>
      ))}
    </div>
  )
}
