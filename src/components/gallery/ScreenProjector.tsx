import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { PX_PER_UNIT, SCREEN_PLANE_OFFSET, type Exhibit } from './layout'

/** DOM elements for each exhibit, registered by ExhibitOverlays. */
export const screenElements = new Map<string, HTMLDivElement>()

export function registerScreenElement(id: string, element: HTMLDivElement | null) {
  if (element) screenElements.set(id, element)
  else screenElements.delete(id)
}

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

const CORNERS: [number, number][] = [
  [-1, 1],
  [1, 1],
  [1, -1],
  [-1, -1],
]

/**
 * Projects each wall-mounted exhibit plane to screen space and writes the
 * matching transform straight onto the DOM element in the same frame as the
 * camera update, so the screenshot can never drift from its frame. The plane
 * can be rotated about Y, so its four corners are projected and fitted with a
 * projective (matrix3d) transform — this keeps the screenshots as real DOM
 * images (no cross-origin texture restrictions) with crisp Persian text.
 */
export function ScreenProjector({ items }: { items: Exhibit[] }) {
  const { camera, size } = useThree()
  const world = useMemo(() => new THREE.Vector3(), [])
  const camSpace = useMemo(() => new THREE.Vector3(), [])
  const projected = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    const viewportHeight = size.height || 1

    for (const item of items) {
      const element = screenElements.get(item.id)
      if (!element) continue

      const [px, py, pz] = item.position
      const cos = Math.cos(item.rotationY)
      const sin = Math.sin(item.rotationY)
      const halfW = item.width / 2
      const halfH = item.height / 2
      // Local +x axis rotated about Y: (cos, 0, -sin); normal: (sin, 0, cos).
      const rx = cos * halfW
      const rz = -sin * halfW
      const ox = px + sin * SCREEN_PLANE_OFFSET
      const oz = pz + cos * SCREEN_PLANE_OFFSET

      camSpace.set(px, py, pz).applyMatrix4(camera.matrixWorldInverse)
      const centerDepth = -camSpace.z

      const points: [number, number][] = []
      let behind = false

      for (let i = 0; i < CORNERS.length; i++) {
        const [su, sv] = CORNERS[i]
        world.set(ox + su * rx, py + sv * halfH, oz + su * rz)
        camSpace.copy(world).applyMatrix4(camera.matrixWorldInverse)
        if (-camSpace.z < 0.15) {
          behind = true
          break
        }
        projected.copy(world).project(camera)
        points.push([(projected.x * 0.5 + 0.5) * size.width, (-projected.y * 0.5 + 0.5) * viewportHeight])
      }

      const matrix = behind || centerDepth < 0.4 ? null : quadMatrix(item.width * PX_PER_UNIT, item.height * PX_PER_UNIT, points)
      if (!matrix) {
        if (element.style.opacity !== '0') {
          element.style.opacity = '0'
          element.style.pointerEvents = 'none'
        }
        continue
      }

      const nearFade = Math.min(1, Math.max(0, (centerDepth - 0.4) / 1.2))
      const farFade = Math.min(1, Math.max(0, (64 - centerDepth) / 14))
      const opacity = nearFade * farFade

      if (opacity < 0.02) {
        element.style.opacity = '0'
        element.style.pointerEvents = 'none'
        continue
      }

      element.style.transform = matrix
      element.style.opacity = String(opacity)
      element.style.pointerEvents = opacity > 0.45 ? 'auto' : 'none'
    }
  })

  return null
}
