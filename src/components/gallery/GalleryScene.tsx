import { useMemo, type RefObject } from 'react'
import { ExhibitionFrame } from './ExhibitionFrame'
import { CameraRig, type FocusPose } from './CameraRig'
import { ScreenProjector } from './ScreenProjector'
import {
  BACK_WALL_Z,
  CORRIDOR_HEIGHT,
  CORRIDOR_WIDTH,
  FRONT_WALL_Z,
  ROOM_COUNT,
  ROOM_LENGTH,
  exhibits,
  exhibitsForRoom,
  roomCenterZ,
  rooms,
} from './layout'

const CORRIDOR_LENGTH = FRONT_WALL_Z - BACK_WALL_Z
const CORRIDOR_MID_Z = (FRONT_WALL_Z + BACK_WALL_Z) / 2
const HALF_WIDTH = CORRIDOR_WIDTH / 2

interface GallerySceneProps {
  activeRoom: number
  focusRef: RefObject<FocusPose | null>
}

/** Matte architecture: corridor, ceiling coves, portals and room lighting. */
function Architecture() {
  const roomIndexes = useMemo(() => Array.from({ length: ROOM_COUNT }, (_, index) => index), [])
  const portals = useMemo(
    () => Array.from({ length: ROOM_COUNT - 1 }, (_, index) => -(index + 1) * ROOM_LENGTH),
    [],
  )

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, CORRIDOR_MID_Z]} receiveShadow>
        <planeGeometry args={[CORRIDOR_WIDTH, CORRIDOR_LENGTH]} />
        <meshStandardMaterial color="#e4eaf5" roughness={0.34} metalness={0.22} />
      </mesh>
      {/* ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, CORRIDOR_HEIGHT, CORRIDOR_MID_Z]}>
        <planeGeometry args={[CORRIDOR_WIDTH, CORRIDOR_LENGTH]} />
        <meshStandardMaterial color="#f7f9fe" roughness={0.95} />
      </mesh>
      {/* side walls */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-HALF_WIDTH, CORRIDOR_HEIGHT / 2, CORRIDOR_MID_Z]}>
        <planeGeometry args={[CORRIDOR_LENGTH, CORRIDOR_HEIGHT]} />
        <meshStandardMaterial color="#f1f4fb" roughness={0.96} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[HALF_WIDTH, CORRIDOR_HEIGHT / 2, CORRIDOR_MID_Z]}>
        <planeGeometry args={[CORRIDOR_LENGTH, CORRIDOR_HEIGHT]} />
        <meshStandardMaterial color="#f1f4fb" roughness={0.96} />
      </mesh>
      {/* end walls */}
      <mesh position={[0, CORRIDOR_HEIGHT / 2, BACK_WALL_Z]}>
        <planeGeometry args={[CORRIDOR_WIDTH, CORRIDOR_HEIGHT]} />
        <meshStandardMaterial color="#eef2fa" roughness={0.95} />
      </mesh>
      <mesh rotation={[0, Math.PI, 0]} position={[0, CORRIDOR_HEIGHT / 2, FRONT_WALL_Z]}>
        <planeGeometry args={[CORRIDOR_WIDTH, CORRIDOR_HEIGHT]} />
        <meshStandardMaterial color="#eef2fa" roughness={0.95} />
      </mesh>

      {roomIndexes.map((index) => {
        const z = roomCenterZ(index)
        return (
          <group key={index}>
            {/* ceiling light panel */}
            <mesh position={[0, CORRIDOR_HEIGHT - 0.04, z]}>
              <boxGeometry args={[1.7, 0.05, 10.5]} />
              <meshBasicMaterial color="#f4f8ff" />
            </mesh>
            {/* wall-top LED coves */}
            <mesh position={[-HALF_WIDTH + 0.04, CORRIDOR_HEIGHT - 0.3, z]}>
              <boxGeometry args={[0.03, 0.05, 13]} />
              <meshBasicMaterial color="#cfe3ff" />
            </mesh>
            <mesh position={[HALF_WIDTH - 0.04, CORRIDOR_HEIGHT - 0.3, z]}>
              <boxGeometry args={[0.03, 0.05, 13]} />
              <meshBasicMaterial color="#cfe3ff" />
            </mesh>
            {/* skirting */}
            <mesh position={[-HALF_WIDTH + 0.02, 0.07, z]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[ROOM_LENGTH, 0.14]} />
              <meshStandardMaterial color="#c9d5e8" roughness={0.7} />
            </mesh>
            <mesh position={[HALF_WIDTH - 0.02, 0.07, z]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[ROOM_LENGTH, 0.14]} />
              <meshStandardMaterial color="#c9d5e8" roughness={0.7} />
            </mesh>
            {/* soft room light */}
            <pointLight position={[0, CORRIDOR_HEIGHT - 0.6, z]} intensity={16} distance={30} decay={2} color="#e8f1ff" />
            <pointLight position={[0, 1.4, z - 2]} intensity={4} distance={14} decay={2} color="#5DB5FF" />
          </group>
        )
      })}

      {/* structural portals between spaces */}
      {portals.map((z, index) => (
        <group key={`portal-${index}`} position={[0, 0, z]}>
          <mesh position={[-HALF_WIDTH + 0.18, CORRIDOR_HEIGHT / 2, 0]}>
            <boxGeometry args={[0.36, CORRIDOR_HEIGHT, 0.5]} />
            <meshStandardMaterial color="#e8edf7" roughness={0.85} />
          </mesh>
          <mesh position={[HALF_WIDTH - 0.18, CORRIDOR_HEIGHT / 2, 0]}>
            <boxGeometry args={[0.36, CORRIDOR_HEIGHT, 0.5]} />
            <meshStandardMaterial color="#e8edf7" roughness={0.85} />
          </mesh>
          <mesh position={[0, CORRIDOR_HEIGHT - 0.18, 0]}>
            <boxGeometry args={[CORRIDOR_WIDTH, 0.36, 0.5]} />
            <meshStandardMaterial color="#e8edf7" roughness={0.85} />
          </mesh>
          <mesh position={[0, CORRIDOR_HEIGHT - 0.18, 0.27]}>
            <planeGeometry args={[CORRIDOR_WIDTH - 1.2, 0.05]} />
            <meshBasicMaterial color="#5DB5FF" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function GalleryScene({ activeRoom, focusRef }: GallerySceneProps) {
  // Frames and DOM overlays always cover the same set: the active room and its
  // neighbours, so no frame is ever rendered without its screen.
  const mounted = useMemo(() => {
    const ids = new Set<string>()
    for (const index of [activeRoom - 1, activeRoom, activeRoom + 1]) {
      const room = rooms[index]
      if (room) room.exhibitIds.forEach((id) => ids.add(id))
    }
    return exhibits.filter((exhibit) => ids.has(exhibit.id))
  }, [activeRoom])

  return (
    <>
      <color attach="background" args={['#eef2fa']} />
      <fog attach="fog" args={['#eef2fa', 30, 110]} />
      <ambientLight intensity={0.85} />
      <hemisphereLight args={['#ffffff', '#c6d4e8', 0.55]} />
      <Architecture />
      {mounted.map((exhibit) => (
        <ExhibitionFrame key={exhibit.id} exhibit={exhibit} />
      ))}
      {/* CameraRig runs first so the projector sees this frame's camera. */}
      <CameraRig activeRoom={activeRoom} focusRef={focusRef} />
      <ScreenProjector items={mounted} />
    </>
  )
}

export { exhibitsForRoom }
