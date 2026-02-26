import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './Terminal.css'

const commands = [
  { prompt: '~', command: 'whoami', output: 'arpan-mukherjee' },
  { prompt: '~', command: 'cat skills.json', output: '["React", "Node.js", "MongoDB", "Python", "Three.js"]' },
  { prompt: '~', command: 'npm run build-future', output: '✓ Compiling dreams into reality...' },
  { prompt: '~', command: 'git status', output: 'On branch: innovation\nEverything up to date ✨' },
]

export default function Terminal() {
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const [lines, setLines] = useState([])
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    // Cursor blink
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)
    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    if (currentLine >= commands.length) {
      setIsTyping(false)
      return
    }

    const current = commands[currentLine]
    const fullCommand = current.command

    if (currentChar < fullCommand.length) {
      // Typing command
      const timeout = setTimeout(() => {
        setCurrentChar(prev => prev + 1)
      }, 50 + Math.random() * 50) // Random typing speed for realism
      return () => clearTimeout(timeout)
    } else {
      // Command typed, show output and move to next
      const timeout = setTimeout(() => {
        setLines(prev => [
          ...prev,
          { type: 'command', prompt: current.prompt, text: fullCommand },
          { type: 'output', text: current.output }
        ])
        setCurrentLine(prev => prev + 1)
        setCurrentChar(0)
      }, 500)
      return () => clearTimeout(timeout)
    }
  }, [currentLine, currentChar])

  const currentCommand = commands[currentLine]
  const typedText = currentCommand ? currentCommand.command.slice(0, currentChar) : ''

  return (
    <motion.div 
      className="terminal"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Terminal header */}
      <div className="terminal-header">
        <div className="terminal-buttons">
          <span className="terminal-btn close"></span>
          <span className="terminal-btn minimize"></span>
          <span className="terminal-btn maximize"></span>
        </div>
        <span className="terminal-title">arpan@portfolio ~ zsh</span>
      </div>

      {/* Terminal body */}
      <div className="terminal-body">
        {/* Previous lines */}
        {lines.map((line, index) => (
          <div key={index} className={`terminal-line ${line.type}`}>
            {line.type === 'command' ? (
              <>
                <span className="terminal-prompt">{line.prompt}</span>
                <span className="terminal-arrow">❯</span>
                <span className="terminal-text">{line.text}</span>
              </>
            ) : (
              <span className="terminal-output">{line.text}</span>
            )}
          </div>
        ))}

        {/* Current typing line */}
        {isTyping && currentCommand && (
          <div className="terminal-line command">
            <span className="terminal-prompt">{currentCommand.prompt}</span>
            <span className="terminal-arrow">❯</span>
            <span className="terminal-text">{typedText}</span>
            <span className={`terminal-cursor ${showCursor ? 'visible' : ''}`}>▊</span>
          </div>
        )}

        {/* Final cursor */}
        {!isTyping && (
          <div className="terminal-line command">
            <span className="terminal-prompt">~</span>
            <span className="terminal-arrow">❯</span>
            <span className={`terminal-cursor ${showCursor ? 'visible' : ''}`}>▊</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
