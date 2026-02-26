import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Torus, Box, Octahedron } from '@react-three/drei'
import * as THREE from 'three'

// Floating Geometric Shape Component
function FloatingShape({ geometry, position, color, speed = 1, distort = 0.3 }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3
      meshRef.current.rotation.y += 0.005 * speed
    }
  })

  const Geometry = {
    sphere: Sphere,
    torus: Torus,
    box: Box,
    octahedron: Octahedron
  }[geometry] || Sphere

  return (
    <Float
      speed={speed}
      rotationIntensity={0.5}
      floatIntensity={1}
      floatingRange={[-0.2, 0.2]}
    >
      <Geometry ref={meshRef} args={geometry === 'torus' ? [1, 0.4, 32, 32] : [1, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.8}
        />
      </Geometry>
    </Float>
  )
}

// Particle Field Background
function ParticleField({ count = 500 }) {
  const points = useRef()
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 25
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25
      positions[i * 3 + 2] = (Math.random() - 0.5) * 25
    }
    return positions
  }, [count])

  const particleColors = useMemo(() => {
    const colors = new Float32Array(count * 3)
    const color1 = new THREE.Color('#00d4ff')
    const color2 = new THREE.Color('#7c3aed')
    
    for (let i = 0; i < count; i++) {
      const mixedColor = color1.clone().lerp(color2, Math.random())
      colors[i * 3] = mixedColor.r
      colors[i * 3 + 1] = mixedColor.g
      colors[i * 3 + 2] = mixedColor.b
    }
    return colors
  }, [count])

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particleColors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Mouse-following light
function MovingLight() {
  const lightRef = useRef()
  
  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime) * 5
      lightRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.5) * 3
    }
  })

  return (
    <pointLight
      ref={lightRef}
      color="#00d4ff"
      intensity={2}
      distance={15}
    />
  )
}

// Main Scene Component
export default function Scene3D() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={0.5} />
        <MovingLight />
        
        {/* Floating Shapes */}
        <FloatingShape geometry="sphere" position={[-4, 2, -2]} color="#00d4ff" speed={1} distort={0.4} />
        <FloatingShape geometry="octahedron" position={[4, -1, -3]} color="#7c3aed" speed={0.8} distort={0.3} />
        <FloatingShape geometry="torus" position={[-3, -2, -4]} color="#ec4899" speed={1.2} distort={0.2} />
        <FloatingShape geometry="box" position={[3, 2.5, -5]} color="#3b82f6" speed={0.6} distort={0.5} />
        <FloatingShape geometry="sphere" position={[0, -3, -6]} color="#00d4ff" speed={0.9} distort={0.35} />
        
        {/* Particle Field */}
        <ParticleField count={400} />
      </Canvas>
    </div>
  )
}
