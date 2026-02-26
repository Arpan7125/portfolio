import React, { useState, useEffect, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Components
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'

// Lazy load 3D Scene for better performance
const Scene3D = React.lazy(() => import('./components/3d/Scene3D'))

// Loading Screen Component
function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="loader">
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
        <span className="loader-text">Loading</span>
      </div>
    </motion.div>
  )
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          className="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* 3D Background */}
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>

          {/* Navigation */}
          <Navbar />

          {/* Main Content */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
        </motion.div>
      )}

      <style>{`
        .loading-screen {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg-primary);
          z-index: 9999;
        }

        .loader {
          position: relative;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loader-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 3px solid transparent;
          border-radius: 50%;
          animation: loaderSpin 1.5s linear infinite;
        }

        .loader-ring:nth-child(1) {
          border-top-color: #00d4ff;
          animation-delay: 0s;
        }

        .loader-ring:nth-child(2) {
          width: 80%;
          height: 80%;
          border-right-color: #7c3aed;
          animation-delay: 0.15s;
          animation-direction: reverse;
        }

        .loader-ring:nth-child(3) {
          width: 60%;
          height: 60%;
          border-bottom-color: #ec4899;
          animation-delay: 0.3s;
        }

        .loader-text {
          font-family: var(--font-display);
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        @keyframes loaderSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .app {
          position: relative;
          min-height: 100vh;
        }

        main {
          position: relative;
          z-index: 1;
        }
      `}</style>
    </>
  )
}
