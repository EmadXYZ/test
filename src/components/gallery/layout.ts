import {
  companyProjects,
  featuredProject,
  practiceProjects,
  type Project,
  type ProjectType,
} from '../../data/projects'
import { skillAreas, spaceById, type SkillArea, type SpaceId } from '../../data/content'

export const ROOM_LENGTH = 20
export const CORRIDOR_WIDTH = 9
export const CORRIDOR_HEIGHT = 4.6
export const CAMERA_Y = 1.75
export const START_Z = 3
export const ROOM_COUNT = 7
/** How far inside a room the camera settles. */
const ROOM_INSET = 3.5
export const END_Z = -(ROOM_COUNT - 1) * ROOM_LENGTH - ROOM_INSET
export const BACK_WALL_Z = END_Z - 8
export const FRONT_WALL_Z = START_Z + 5

export const WALL_X = CORRIDOR_WIDTH / 2 - 0.06
export const SCREEN_W = 2.6
export const SCREEN_H = 1.65
/** Distance of the wall-mounted screens from the corridor axis (flush to the walls). */
export const WALL_MOUNT_X = CORRIDOR_WIDTH / 2 - 0.1

/** CSS pixels per world unit used to size the DOM screens. */
export const PX_PER_UNIT = 400

/** Local z offset of the DOM screen plane in front of the frame box centre. */
export const SCREEN_PLANE_OFFSET = 0.06

export const roomCenterZ = (index: number) => -index * ROOM_LENGTH

/** The camera settles inside room `index` at this z coordinate. */
export const roomCameraZ = (index: number) => (index === 0 ? START_Z : -index * ROOM_LENGTH - ROOM_INSET)

/** Z centre of the exhibition zone in a room (always ahead of the settled camera). */
const roomExhibitCenterZ = (index: number) => -index * ROOM_LENGTH - 12

/** Rooms are separated at the structural portals (z = -index * ROOM_LENGTH). */
export const roomIndexFromZ = (z: number) =>
  Math.min(Math.max(Math.floor(-z / ROOM_LENGTH), 0), ROOM_COUNT - 1)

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
function placeAlongRoom(roomIndex: number, count: number, options: { spread?: number; y?: number } = {}) {
  const { spread = 11, y = 2.0 } = options
  const centerZ = roomExhibitCenterZ(roomIndex)
  const offsets: number[] =
    count === 1
      ? [0]
      : Array.from({ length: count }, (_, index) => spread / 2 - index * (spread / (count - 1)))

  return offsets.map((offset, index) => {
    const side = count === 1 ? 1 : index % 2 === 0 ? 1 : -1
    return {
      position: [side * WALL_MOUNT_X, y, centerZ + offset] as [number, number, number],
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

/** Room 03 centres the featured redesign on its own wall position. */
const FEATURE_Z = roomExhibitCenterZ(3) + 3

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
  ...projectExhibits(2, companyProjects, 11),

  // Room 03 — the featured independent redesign, centred on its own wall.
  {
    kind: 'project',
    id: `feature-${featuredProject.slug}`,
    roomIndex: 3,
    project: featuredProject,
    position: [WALL_MOUNT_X, 2.05, FEATURE_Z],
    rotationY: -Math.PI / 2,
    width: 3.3,
    height: 2.1,
  },
  {
    kind: 'note',
    id: 'languages-3',
    roomIndex: 3,
    titleFa: 'ارائه چندزبانه',
    bodyFa: 'این وب‌سایت در شش زبان ارائه می‌شود.',
    chips: ['فارسی', 'English', 'Русский', 'Қазақша', 'Türkmençe', 'Azərbaycanca'],
    position: [-WALL_MOUNT_X, 2.0, FEATURE_Z - 6],
    rotationY: Math.PI / 2,
    width: 2.4,
    height: 1.6,
  },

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

export const getExhibitById = (id: string) => exhibits.find((exhibit) => exhibit.id === id)

export const projectExhibitCount = exhibits.filter((item) => item.kind === 'project').length

/** Which gallery room holds a project, by its category type. */
export const galleryRoomForProjectType: Record<ProjectType, SpaceId> = {
  company: 'company',
  independent: 'redesign',
  practice: 'lab',
}

export const galleryHashForProjectType = (type: ProjectType) =>
  `#space-${galleryRoomForProjectType[type]}`

export interface RoomConfig {
  id: SpaceId
  index: number
  titleFa: string
  /** Scroll progress range that keeps this room active. */
  scrollRange: [number, number]
  /** World z extent of the room (near boundary → far boundary). */
  worldStartZ: number
  worldEndZ: number
  /** Settled camera position and look-at target. */
  camera: [number, number, number]
  lookAt: [number, number, number]
  exhibitIds: string[]
}

/** Scroll progress that places the camera at the settled position of a room. */
export const progressForRoom = (index: number) =>
  Math.min(Math.max((START_Z - roomCameraZ(index)) / (START_Z - END_Z), 0), 1)

const roomProgressBoundary = (index: number) =>
  Math.min(Math.max((START_Z - -index * ROOM_LENGTH) / (START_Z - END_Z), 0), 1)

export const rooms: RoomConfig[] = Array.from({ length: ROOM_COUNT }, (_, index) => {
  const space = spaceById(
    (['entrance', 'about', 'company', 'redesign', 'lab', 'skills', 'contact'] as SpaceId[])[index],
  )
  const cameraZ = roomCameraZ(index)
  const isFeatureRoom = index === 3
  const camera: [number, number, number] = isFeatureRoom
    ? [-0.8, 2.05, FEATURE_Z]
    : [0, CAMERA_Y, cameraZ]
  const lookAt: [number, number, number] = isFeatureRoom
    ? [WALL_MOUNT_X, 2.05, FEATURE_Z]
    : [0, CAMERA_Y - 0.02, cameraZ - 8]

  return {
    id: space.id,
    index,
    titleFa: space.titleFa,
    scrollRange: [
      index === 0 ? 0 : roomProgressBoundary(index),
      index === ROOM_COUNT - 1 ? 1 : roomProgressBoundary(index + 1),
    ],
    worldStartZ: -index * ROOM_LENGTH,
    worldEndZ: -(index + 1) * ROOM_LENGTH,
    camera,
    lookAt,
    exhibitIds: exhibitsForRoom(index).map((exhibit) => exhibit.id),
  }
})

/** Camera pose that frames a single wall-mounted exhibit frontally. */
export const focusPoseForExhibit = (exhibit: Exhibit) => {
  const side = exhibit.position[0] >= 0 ? 1 : -1
  const distance = exhibit.width >= 3 ? 3.4 : 3.0
  return {
    camera: [exhibit.position[0] - side * distance, exhibit.position[1], exhibit.position[2]] as [
      number,
      number,
      number,
    ],
    lookAt: [exhibit.position[0], exhibit.position[1], exhibit.position[2]] as [
      number,
      number,
      number,
    ],
  }
}

/** Human-readable title for an exhibit, in Persian. */
export const exhibitTitleFa = (exhibit: Exhibit): string => {
  switch (exhibit.kind) {
    case 'project':
      return exhibit.project.titleFa
    case 'portrait':
      return 'امیر عماد صاحبی'
    case 'note':
      return exhibit.titleFa
    case 'skill':
      return exhibit.area.titleFa
  }
}

export const exhibitSubtitleFa = (exhibit: Exhibit): string => {
  switch (exhibit.kind) {
    case 'project':
      return `${exhibit.project.typeLabelFa} · ${exhibit.project.categoryFa}`
    case 'portrait':
      return 'طراح وب و متخصص وردپرس'
    case 'note':
      return exhibit.bodyFa
    case 'skill':
      return exhibit.area.captionFa
  }
}
