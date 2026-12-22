import { useEffect, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CAMERA_Y, END_Z, START_Z } from './layout'

const targetPosition = new THREE.Vector3()
const lookTarget = new THREE.Vector3()
const currentLook = new THREE.Vector3(0, CAMERA_Y, START_Z - 8)

/** Scroll-driven camera dolly with damped acceleration and deceleration. */
export function CameraRig({ progressRef }: { progressRef: RefObject<number> }) {
  const { camera, size } = useThree()
  const fovApplied = useRef(0)

  useEffect(() => {
    const camera_ = camera as THREE.PerspectiveCamera
    const fov = size.width < 720 ? 66 : size.width < 1100 ? 58 : 52
    if (fovApplied.current !== fov) {
      camera_.fov = fov
      camera_.updateProjectionMatrix()
      fovApplied.current = fov
    }
  }, [camera, size.width])

  useFrame((_, delta) => {
    const progress = Math.min(Math.max(progressRef.current ?? 0, 0), 1)
    const z = THREE.MathUtils.lerp(START_Z, END_Z, progress)
    const drift = Math.sin(progress * Math.PI * 1.6) * 0.55

    targetPosition.set(drift, CAMERA_Y + Math.sin(progress * Math.PI * 2.2) * 0.05, z)
    lookTarget.set(drift * 0.35, CAMERA_Y - 0.02, z - 7)

    const damping = 1 - Math.exp(-6 * Math.min(delta, 0.1))
    camera.position.lerp(targetPosition, damping)
    currentLook.lerp(lookTarget, damping)
    camera.lookAt(currentLook)
  })

  return null
}
