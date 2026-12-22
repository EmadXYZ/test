import { companyProjects, featuredProject, practiceProjects, type Project } from '../../data/projects'
import { skillAreas, type SkillArea } from '../../data/content'

export const ROOM_LENGTH = 16
export const CORRIDOR_WIDTH = 9
export const CORRIDOR_HEIGHT = 4.6
export const CAMERA_Y = 1.75
export const START_Z = 3
export const ROOM_COUNT = 7
export const END_Z = -(ROOM_COUNT - 1) * ROOM_LENGTH - 4
export const BACK_WALL_Z = END_Z - 5
export const FRONT_WALL_Z = START_Z + 5

export const WALL_X = CORRIDOR_WIDTH / 2 - 0.06
export const SCREEN_W = 2.6
export const SCREEN_H = 1.65
/** Distance of the wall-mounted screens from the corridor axis (flush to the walls). */
export const WALL_MOUNT_X = CORRIDOR_WIDTH / 2 - 0.1

/** CSS pixels per world unit used to size the DOM screens. */
export const PX_PER_UNIT = 400

export const roomCenterZ = (index: number) => -index * ROOM_LENGTH

export const roomIndexFromZ = (z: number) =>
  Math.min(Math.max(Math.round(-z / ROOM_LENGTH), 0), ROOM_COUNT - 1)

export type Exhibit = {
  id: string
  roomIndex: number
  position: [number, number, number]
  /** Y rotation: screens hang on the side walls, facing into the corridor. */
  rotationY: number
  width: number
  height: number
} & (
  | { kind: 'project'; project: Project }
  | { kind: 'portrait' }
  | { kind: 'note'; titleFa: string; bodyFa: string; chips: string[] }
  | { kind: 'skill'; area: SkillArea }
)

/** Distributes wall-mounted screens along a room, alternating sides of the corridor. */
function placeAlongRoom(
  roomIndex: number,
  count: number,
  options: { spread?: number; y?: number } = {},
) {
  const { spread = 11, y = 2.0 } = options
  const offsets: number[] =
    count === 1
      ? [0]
      : Array.from({ length: count }, (_, index) => spread / 2 - index * (spread / (count - 1)))

  return offsets.map((offset, index) => {
    const side = count === 1 ? 1 : index % 2 === 0 ? 1 : -1
    return {
      position: [side * WALL_MOUNT_X, y, roomCenterZ(roomIndex) + offset] as [number, number, number],
      rotationY: side > 0 ? -Math.PI / 2 : Math.PI / 2,
    }
  })
}

function projectExhibits(roomIndex: number, list: Project[], spread: number): Exhibit[] {
  return placeAlongRoom(roomIndex, list.length, { spread }).map((slot, index) => ({
    kind: 'project' as const,
    id: `${list[index].slug}-${roomIndex}`,
    roomIndex,
    project: list[index],
    position: slot.position,
    rotationY: slot.rotationY,
    width: SCREEN_W,
    height: SCREEN_H,
  }))
}

export const exhibits: Exhibit[] = [
  // Room 01 — about: authentic portrait plus the professional journey slate.
  ...placeAlongRoom(1, 2, { spread: 9 }).map((slot, index) =>
    index === 0
      ? ({
          kind: 'portrait',
          id: 'portrait-1',
          roomIndex: 1,
          position: [slot.position[0], 2.05, slot.position[2]],
          rotationY: slot.rotationY,
          width: 2.0,
          height: 2.5,
        } satisfies Exhibit)
      : ({
          kind: 'note',
          id: 'journey-1',
          roomIndex: 1,
          titleFa: 'مسیر حرفه‌ای',
          bodyFa: 'از HTML و CSS تا بازطراحی با هوش مصنوعی',
          chips: ['WordPress', 'Elementor', 'SEO', 'AI-Assisted Design', 'Freelance'],
          position: slot.position,
          rotationY: slot.rotationY,
          width: 2.4,
          height: 1.6,
        } satisfies Exhibit),
  ),

  // Room 02 — seven company projects.
  ...projectExhibits(2, companyProjects, 11.5),

  // Room 03 — the featured independent redesign, as a single large display.
  ...placeAlongRoom(3, 2, { spread: 9 }).map((slot, index) =>
    index === 0
      ? ({
          kind: 'project',
          id: `feature-${featuredProject.slug}`,
          roomIndex: 3,
          project: featuredProject,
          position: [slot.position[0], 2.05, slot.position[2]],
          rotationY: slot.rotationY,
          width: 3.3,
          height: 2.1,
        } satisfies Exhibit)
      : ({
          kind: 'note',
          id: 'languages-3',
          roomIndex: 3,
          titleFa: 'ارائه چندزبانه',
          bodyFa: 'این وب‌سایت در شش زبان ارائه می‌شود.',
          chips: ['فارسی', 'English', 'Русский', 'Қазақша', 'Türkmençe', 'Azərbaycanca'],
          position: slot.position,
          rotationY: slot.rotationY,
          width: 2.4,
          height: 1.6,
        } satisfies Exhibit),
  ),

  // Room 04 — nine personal practice projects.
  ...projectExhibits(4, practiceProjects, 12),

  // Room 05 — four skill areas as technology panels.
  ...placeAlongRoom(5, 4, { spread: 11 }).map((slot, index) => ({
    kind: 'skill' as const,
    id: `skill-${skillAreas[index].id}`,
    roomIndex: 5,
    area: skillAreas[index],
    position: slot.position,
    rotationY: slot.rotationY,
    width: 2.5,
    height: 1.6,
  })),
]

export const exhibitsForRoom = (roomIndex: number) => exhibits.filter((item) => item.roomIndex === roomIndex)

export const projectExhibitCount = exhibits.filter((item) => item.kind === 'project').length
