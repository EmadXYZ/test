import { useEffect, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { rooms, type RoomConfig } from './layout'

export interface FocusPose {
  camera: [number, number, number]
  lookAt: [number, number, number]
}

const targetPosition = new THREE.Vector3()
const lookTarget = new THREE.Vector3()
const currentLook = new THREE.Vector3(...rooms[0].lookAt)

/**
 * Camera controller. It settles on the centralised pose of the active room
 * (or on a focused exhibit's pose) with damped motion, and updates its world
 * matrix before the screen projector runs in the same frame.
 */
export function CameraRig({
  activeRoom,
  focusRef,
}: {
  activeRoom: number
  focusRef: RefObject<FocusPose | null>
}) {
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
    const room: RoomConfig = rooms[Math.min(Math.max(activeRoom, 0), rooms.length - 1)]
    const focus = focusRef.current
    const pose = focus ?? room

    targetPosition.set(pose.camera[0], pose.camera[1], pose.camera[2])
    lookTarget.set(pose.lookAt[0], pose.lookAt[1], pose.lookAt[2])

    const damping = 1 - Math.exp(-6 * Math.min(delta, 0.1))
    camera.position.lerp(targetPosition, damping)
    currentLook.lerp(lookTarget, damping)
    camera.lookAt(currentLook)
    // Keep matrixWorldInverse in sync so the projector uses this frame's camera.
    camera.updateMatrixWorld()
  })

  return null
}
