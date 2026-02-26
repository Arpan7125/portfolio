import React, { useEffect, useState, useRef } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'
import './MouseFollower.css'

export default function MouseFollower() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  // Spring animation for smooth following
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  // Trail positions with different delays
  const trailXSpring = useSpring(cursorX, { damping: 35, stiffness: 150, mass: 1 })
  const trailYSpring = useSpring(cursorY, { damping: 35, stiffness: 150, mass: 1 })

  useEffect(() => {
    // Detect if touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseEnter = (e) => {
      const target = e.target
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('hoverable') ||
        target.closest('.hoverable') ||
        target.classList.contains('glass-card') ||
        target.closest('.glass-card')
      ) {
        setIsHovering(true)
      }
    }

    const handleMouseLeave = () => {
      setIsHovering(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.body.addEventListener('mouseover', handleMouseEnter)
    document.body.addEventListener('mouseout', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseover', handleMouseEnter)
      document.body.removeEventListener('mouseout', handleMouseLeave)
    }
  }, [cursorX, cursorY, isVisible])

  if (!isVisible) return null

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className={`cursor-dot ${isHovering ? 'hovering' : ''}`}
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
      />
      
      {/* Cursor ring */}
      <motion.div
        className={`cursor-ring ${isHovering ? 'hovering' : ''}`}
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
      />
      
      {/* Trail glow */}
      <motion.div
        className="cursor-trail"
        style={{
          left: trailXSpring,
          top: trailYSpring,
        }}
      />
    </>
  )
}
