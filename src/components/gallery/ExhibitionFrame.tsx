import type { Exhibit } from './layout'

/**
 * The architectural bezel for a floating exhibition slate. The screen itself is
 * a DOM layer (see ExhibitOverlays) that sits exactly on top of this frame.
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
        <meshBasicMaterial color="#08101f" />
      </mesh>
    </group>
  )
}
