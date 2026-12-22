import type { Exhibit } from './layout'

/**
 * The architectural bezel for a wall-mounted exhibition screen. The screen
 * itself is a DOM layer (see ExhibitOverlays) that sits exactly on top of this
 * frame; the inner plane is wall-toned so no black void shows through.
 */
export function ExhibitionFrame({ exhibit }: { exhibit: Exhibit }) {
  const { position, rotationY, width, height } = exhibit

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <boxGeometry args={[width + 0.16, height + 0.16, 0.09]} />
        <meshStandardMaterial color="#12203b" metalness={0.55} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#e9eef8" roughness={0.9} />
      </mesh>
    </group>
  )
}
