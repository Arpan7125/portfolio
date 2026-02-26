import React, { useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function MagneticButton({ children, className = '', ...props }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 }
  const xSpring = useSpring(0, springConfig)
  const ySpring = useSpring(0, springConfig)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    const distanceX = e.clientX - centerX
    const distanceY = e.clientY - centerY
    
    // Magnetic pull strength (adjust multiplier for stronger/weaker effect)
    const strength = 0.35
    
    xSpring.set(distanceX * strength)
    ySpring.set(distanceY * strength)
  }

  const handleMouseLeave = () => {
    xSpring.set(0)
    ySpring.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrapper ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: xSpring,
        y: ySpring,
        display: 'inline-block',
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
