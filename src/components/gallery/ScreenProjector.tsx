import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { PX_PER_UNIT } from './layout'

export interface ScreenTransform {
  x: number
  y: number
  scale: number
  opacity: number
  visible: boolean
}

/** Screen-space placement of each exhibit slate, written by the projector. */
export const screenTransforms = new Map<string, ScreenTransform>()

/**
 * Projects the world position of every mounted exhibit to screen space.
 * The slates are parallel to the image plane, so a uniform scale plus an
 * offset reproduces the 3D placement exactly while keeping the screenshots as
 * real DOM images (no cross-origin texture restrictions) with crisp Persian text.
 */
export function ScreenProjector({
  items,
}: {
  items: { id: string; position: [number, number, number] }[]
}) {
  const { camera, size } = useThree()
  const world = useMemo(() => new THREE.Vector3(), [])
  const camSpace = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    const viewportHeight = size.height || 1
    const perspective = camera as THREE.PerspectiveCamera
    const fovScale = viewportHeight / (2 * Math.tan((perspective.fov * Math.PI) / 360))

    for (const item of items) {
      world.set(item.position[0], item.position[1], item.position[2])
      camSpace.copy(world).applyMatrix4(camera.matrixWorldInverse)
      const depth = -camSpace.z

      if (depth < 0.8) {
        screenTransforms.set(item.id, { x: 0, y: 0, scale: 0, opacity: 0, visible: false })
        continue
      }

      world.project(camera)
      const x = (world.x * 0.5 + 0.5) * size.width
      const y = (-world.y * 0.5 + 0.5) * viewportHeight
      const scale = fovScale / (depth * PX_PER_UNIT)
      const nearFade = Math.min(1, Math.max(0, (depth - 0.8) / 1.4))
      const farFade = Math.min(1, Math.max(0, (52 - depth) / 12))

      screenTransforms.set(item.id, {
        x,
        y,
        scale,
        opacity: nearFade * farFade,
        visible: true,
      })
    }
  })

  return null
}
