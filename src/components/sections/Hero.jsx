import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowDown } from 'react-icons/fi'
import './Hero.css'

const roles = [
  'Software Engineer Intern',
  'Full Stack Developer',
  'MERN Stack Developer',
  'AI Chatbot Builder',
  'Problem Solver'
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = isDeleting ? 50 : 100

    if (!isDeleting && displayText === currentRole) {
      setTimeout(() => setIsDeleting(true), 2000)
      return
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1)
      )
    }, timeout)

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge-dot"></span>
          Available for opportunities
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Hi, I'm{' '}
          <span className="gradient-text">Arpan Mukherjee</span>
        </motion.h1>

        <motion.div
          className="hero-role"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="role-text">{displayText}</span>
          <span className="cursor">|</span>
        </motion.div>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          MCA student at CHRIST (Deemed to be University) with hands-on full-stack
          development and cloud exposure. I build practical products, from real-time
          ride-sharing apps to AI-powered chatbot systems.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="#projects" className="btn btn-primary">
            View My Work
            <FiArrowDown />
          </a>
          <a href="/RESUME.pdf" download className="btn btn-secondary">
            Download CV
            <FiDownload />
          </a>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="stat">
            <span className="stat-number">3+</span>
            <span className="stat-label">Major Projects</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">8.56</span>
            <span className="stat-label">CGPA</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <span>Scroll Down</span>
        <div className="scroll-line">
          <div className="scroll-dot"></div>
        </div>
      </motion.div>
    </section>
  )
}
