import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'
import * as THREE from 'three'

const skills = [
  { name: 'React', color: '#61dafb' },
  { name: 'Node.js', color: '#68a063' },
  { name: 'Python', color: '#ffd43b' },
  { name: 'MongoDB', color: '#47a248' },
  { name: 'JavaScript', color: '#f7df1e' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Go', color: '#00add8' },
  { name: 'MySQL', color: '#4479a1' },
]

function OrbitingSkill({ name, color, index, total }) {
  const meshRef = useRef()
  const angle = (index / total) * Math.PI * 2
  const radius = 3
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime * 0.3
      meshRef.current.position.x = Math.cos(angle + time) * radius
      meshRef.current.position.z = Math.sin(angle + time) * radius
      meshRef.current.position.y = Math.sin(time * 2 + index) * 0.5
      meshRef.current.lookAt(0, 0, 0)
    }
  })

  return (
    <Float speed={2} floatIntensity={0.5}>
      <group ref={meshRef}>
        <mesh>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <Text
          position={[0, 0.5, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </group>
    </Float>
  )
}

function CentralSphere() {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.2, 1]} />
      <meshStandardMaterial
        color="#7c3aed"
        wireframe
        emissive="#00d4ff"
        emissiveIntensity={0.3}
      />
    </mesh>
  )
}

function ConnectionLines() {
  const linesRef = useRef()
  
  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2
      pts.push(new THREE.Vector3(
        Math.cos(angle) * 3,
        Math.sin(i * 0.5) * 0.5,
        Math.sin(angle) * 3
      ))
    }
    pts.push(pts[0])
    return pts
  }, [])

  return (
    <line ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#00d4ff" transparent opacity={0.3} />
    </line>
  )
}

export default function SkillsSphere() {
  return (
    <div style={{ width: '100%', height: '400px' }}>
      <Canvas camera={{ position: [0, 2, 6], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#7c3aed" intensity={0.5} />
        
        <CentralSphere />
        <ConnectionLines />
        
        {skills.map((skill, index) => (
          <OrbitingSkill
            key={skill.name}
            name={skill.name}
            color={skill.color}
            index={index}
            total={skills.length}
          />
        ))}
      </Canvas>
    </div>
  )
}
