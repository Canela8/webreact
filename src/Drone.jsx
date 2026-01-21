
import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF, useScroll } from "@react-three/drei"
import * as THREE from "three"

// useGLTF.preload("/drone.glb") // opcional

export default function Drone() {
  const ref = useRef()
  const { scene } = useGLTF("/drone.glb")
  const scroll = useScroll()
  const drone = useMemo(() => scene.clone(true), [scene])

useFrame((state, delta) => {
  const pages = 4
  const s = scroll.offset * pages   // 0 → 4

  // ========= POSICIONES POR SECCIÓN =========
  const positions = [
    new THREE.Vector3(0, 1.0, 2.5),    // Hero
    new THREE.Vector3(-1.2, 0.2, 0.5), // Inspección
    new THREE.Vector3(1.0, -0.2, 0.2), // Mapeo
    new THREE.Vector3(0, -0.5, 0.8),   // CTA
  ]

  // ========= ROTACIONES =========
  const rotations = [
    new THREE.Euler(0, Math.PI, 0),               // espalda
    new THREE.Euler(-0.1, Math.PI * 0.5, 0.05),   // giro FPV
    new THREE.Euler(-0.05, -0.3, 0.08),
    new THREE.Euler(-0.05, 0, 0),
  ]

  // sección actual
  const i = Math.floor(s)
  const t = s - i

  const fromPos = positions[i] || positions[3]
  const toPos = positions[i + 1] || positions[3]

  const fromRot = rotations[i] || rotations[3]
  const toRot = rotations[i + 1] || rotations[3]

  // interpolación SUAVE
  const pos = fromPos.clone().lerp(toPos, t)
  const rot = new THREE.Euler(
    THREE.MathUtils.lerp(fromRot.x, toRot.x, t),
    THREE.MathUtils.lerp(fromRot.y, toRot.y, t),
    THREE.MathUtils.lerp(fromRot.z, toRot.z, t),
  )

  // flotación sutil FPV
  
// movimiento más visible
const time = state.clock.elapsedTime

// flotación fuerte
pos.y += Math.sin(time * 1.6) * 0.18

// flotación lateral
pos.x += Math.sin(time * 1.3) * 0.10

// micro giros FPV estéticos (roll + pitch)
rot.x += Math.sin(time * 1.8) * 0.03
rot.z += Math.cos(time * 1.4) * 0.03


  ref.current.position.lerp(pos, 0.1)
  ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, rot.x, 6, delta)
  ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, rot.y, 6, delta)
  ref.current.rotation.z = THREE.MathUtils.damp(ref.current.rotation.z, rot.z, 6, delta)

  // cámara siguiendo al dron (look cinematográfico)
  const cam = new THREE.Vector3(
    ref.current.position.x * 0.3,
    ref.current.position.y + 0.8,
    ref.current.position.z + 4
  )
  state.camera.position.lerp(cam, 0.08)
  state.camera.lookAt(ref.current.position)
})


  return (
    <primitive
      ref={ref}
      object={drone}
      position={[0, 0, 0]}
      scale={1.2}
    />
  )
}
