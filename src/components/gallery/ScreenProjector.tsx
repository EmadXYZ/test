import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { PX_PER_UNIT } from './layout'

export interface ScreenTransform {
  /** CSS matrix3d mapping the DOM screen rect onto its projected quad. */
  matrix: string | null
  opacity: number
  visible: boolean
}

/** Screen-space placement of each exhibit slate, written by the projector. */
export const screenTransforms = new Map<string, ScreenTransform>()

/**
 * Builds a CSS matrix3d for the homography that maps a w×h rectangle onto the
 * projected quad (top-left, top-right, bottom-right, bottom-left).
 */
function quadMatrix(w: number, h: number, points: [number, number][]): string | null {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = points
  const dx1 = x1 - x2
  const dx2 = x3 - x2
  const dx3 = x0 - x1 + x2 - x3
  const dy1 = y1 - y2
  const dy2 = y3 - y2
  const dy3 = y0 - y1 + y2 - y3

  let a: number, b: number, c: number, d: number, e: number, f: number, g: number, k: number

  if (Math.abs(dx3) < 1e-6 && Math.abs(dy3) < 1e-6) {
    a = x1 - x0
    b = x3 - x0
    c = x0
    d = y1 - y0
    e = y3 - y0
    f = y0
    g = 0
    k = 0
  } else {
    const den = dx1 * dy2 - dx2 * dy1
    if (Math.abs(den) < 1e-6) return null
    g = (dx3 * dy2 - dx2 * dy3) / den
    k = (dx1 * dy3 - dx3 * dy1) / den
    a = x1 - x0 + g * x1
    b = x3 - x0 + k * x3
    c = x0
    d = y1 - y0 + g * y1
    e = y3 - y0 + k * y3
    f = y0
  }

  // Fold the element's pixel size into the unit-square homography.
  const h11 = a * h
  const h12 = b * w
  const h13 = c * w * h
  const h21 = d * h
  const h22 = e * w
  const h23 = f * w * h
  const h31 = g * h
  const h32 = k * w
  const h33 = w * h

  return `matrix3d(${h11}, ${h21}, 0, ${h31}, ${h12}, ${h22}, 0, ${h32}, 0, 0, 1, 0, ${h13}, ${h23}, 0, ${h33})`
}

export interface ProjectorItem {
  id: string
  position: [number, number, number]
  rotationY: number
  width: number
  height: number
}

/**
 * Projects each wall-mounted exhibit plane to screen space. The plane can be
 * rotated about Y, so its four corners are projected and fitted with a
 * projective (matrix3d) transform — this keeps the screenshots as real DOM
 * images (no cross-origin texture restrictions) with crisp Persian text.
 */
export function ScreenProjector({ items }: { items: ProjectorItem[] }) {
  const { camera, size } = useThree()
  const world = useMemo(() => new THREE.Vector3(), [])
  const camSpace = useMemo(() => new THREE.Vector3(), [])
  const projected = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    const viewportHeight = size.height || 1

    for (const item of items) {
      const [px, py, pz] = item.position
      const cos = Math.cos(item.rotationY)
      const sin = Math.sin(item.rotationY)
      const halfW = item.width / 2
      const halfH = item.height / 2
      // Local +x axis rotated about Y: (cos, 0, -sin); local +y stays (0, 1, 0).
      const rx = cos * halfW
      const rz = -sin * halfW

      const corners: [number, number][] = [
        [-1, 1],
        [1, 1],
        [1, -1],
        [-1, -1],
      ]
      const points: [number, number][] = []
      let behind = false
      let centerDepth = 0

      camSpace.set(px, py, pz).applyMatrix4(camera.matrixWorldInverse)
      centerDepth = -camSpace.z

      for (let i = 0; i < corners.length; i++) {
        const [su, sv] = corners[i]
        world.set(px + su * rx, py + sv * halfH, pz + su * rz)
        camSpace.copy(world).applyMatrix4(camera.matrixWorldInverse)
        if (-camSpace.z < 0.2) {
          behind = true
          break
        }
        projected.copy(world).project(camera)
        points.push([(projected.x * 0.5 + 0.5) * size.width, (-projected.y * 0.5 + 0.5) * viewportHeight])
      }

      if (behind || centerDepth < 0.8) {
        screenTransforms.set(item.id, { matrix: null, opacity: 0, visible: false })
        continue
      }

      const matrix = quadMatrix(item.width * PX_PER_UNIT, item.height * PX_PER_UNIT, points)
      if (!matrix) {
        screenTransforms.set(item.id, { matrix: null, opacity: 0, visible: false })
        continue
      }

      const nearFade = Math.min(1, Math.max(0, (centerDepth - 0.8) / 1.4))
      const farFade = Math.min(1, Math.max(0, (52 - centerDepth) / 12))

      screenTransforms.set(item.id, {
        matrix,
        opacity: nearFade * farFade,
        visible: true,
      })
    }
  })

  return null
}
