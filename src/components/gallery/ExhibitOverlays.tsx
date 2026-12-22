import type { Project } from '../../data/projects'
import { ExhibitScreen } from './ExhibitScreen'
import { registerScreenElement } from './ScreenProjector'
import { PX_PER_UNIT, type Exhibit } from './layout'

interface ExhibitOverlaysProps {
  exhibits: Exhibit[]
  focusedId: string | null
  onOpenProject: (project: Project, exhibitId: string) => void
  onHover: (id: string | null) => void
}

/**
 * DOM layer for the exhibition screens. ScreenProjector writes the projected
 * matrix straight onto each node in the same frame as the camera update, so
 * the image stays locked to its 3D bezel.
 */
export function ExhibitOverlays({
  exhibits,
  focusedId,
  onOpenProject,
  onHover,
}: ExhibitOverlaysProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {exhibits.map((exhibit) => (
        <div
          key={exhibit.id}
          ref={(element) => registerScreenElement(exhibit.id, element)}
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: exhibit.width * PX_PER_UNIT,
            height: exhibit.height * PX_PER_UNIT,
            opacity: 0,
            willChange: 'transform, opacity',
          }}
        >
          <ExhibitScreen
            exhibit={exhibit}
            focused={focusedId === exhibit.id}
            onOpenProject={(project) => onOpenProject(project, exhibit.id)}
            onHover={onHover}
          />
        </div>
      ))}
    </div>
  )
}
