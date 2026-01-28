'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleFieldProps {
  count?: number
  mouse: React.MutableRefObject<{ x: number; y: number }>
}

export default function ParticleField({ count = 2000, mouse }: ParticleFieldProps) {
  const points = useRef<THREE.Points>(null)
  const { viewport } = useThree()

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 15
      positions[i3 + 1] = (Math.random() - 0.5) * 15
      positions[i3 + 2] = (Math.random() - 0.5) * 10

      // Color gradient from cyan to blue
      const t = Math.random()
      colors[i3] = t * 0 + (1 - t) * 0 // R
      colors[i3 + 1] = t * 0.83 + (1 - t) * 0.4 // G
      colors[i3 + 2] = t * 1 + (1 - t) * 1 // B
    }

    return [positions, colors]
  }, [count])

  useFrame((state) => {
    if (!points.current) return

    const positionArray = points.current.geometry.attributes.position.array as Float32Array
    const time = state.clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // Base movement
      positionArray[i3 + 1] += Math.sin(time * 0.5 + i * 0.01) * 0.002

      // Mouse interaction
      const mouseX = (mouse.current.x * viewport.width) / 2
      const mouseY = (mouse.current.y * viewport.height) / 2

      const dx = positionArray[i3] - mouseX
      const dy = positionArray[i3 + 1] - mouseY
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < 2) {
        const force = (2 - dist) * 0.02
        positionArray[i3] += dx * force * 0.1
        positionArray[i3 + 1] += dy * force * 0.1
      }
    }

    points.current.geometry.attributes.position.needsUpdate = true
    points.current.rotation.y = time * 0.02
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
