import React, { Suspense } from 'react'
import { motion } from 'framer-motion'
import { 
  FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt, FaDatabase,
  FaJs, FaJava, FaHtml5, FaCss3Alt, FaGoogle
} from 'react-icons/fa'
import { 
  SiMongodb, SiExpress, SiTailwindcss, SiMysql, SiPostman,
  SiGo, SiSocketdotio, SiC, SiCplusplus, SiMaterialdesign
} from 'react-icons/si'
import './Skills.css'

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', icon: FaJs, color: '#f7df1e' },
      { name: 'Python', icon: FaPython, color: '#3776ab' },
      { name: 'Java', icon: FaJava, color: '#ed8b00' },
      { name: 'Golang', icon: SiGo, color: '#00add8' },
      { name: 'C', icon: SiC, color: '#a8b9cc' },
      { name: 'C++', icon: SiCplusplus, color: '#00599c' },
    ]
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', icon: FaReact, color: '#61dafb' },
      { name: 'HTML5', icon: FaHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572b6' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#06b6d4' },
      { name: 'Material-UI', icon: SiMaterialdesign, color: '#007fff' },
    ]
  },
  {
    title: 'Backend & Database',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, color: '#68a063' },
      { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479a1' },
      { name: 'SQL', icon: FaDatabase, color: '#38bdf8' },
      { name: 'Socket.io', icon: SiSocketdotio, color: '#ffffff' },
    ]
  },
  {
    title: 'Tools, Cloud & AI',
    skills: [
      { name: 'Git', icon: FaGitAlt, color: '#f05032' },
      { name: 'Docker', icon: FaDocker, color: '#2496ed' },
      { name: 'Postman', icon: SiPostman, color: '#ff6c37' },
      { name: 'GCP', icon: FaGoogle, color: '#4285f4' },
      { name: 'REST APIs', icon: FaDatabase, color: '#34d399' },
      { name: 'NLP', icon: FaPython, color: '#f59e0b' },
      { name: 'AI Agents', icon: FaReact, color: '#ec4899' },
    ]
  }
]

// Lazy load SkillsSphere for performance
const SkillsSphere = React.lazy(() => import('../3d/SkillsSphere'))

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Skills & Technologies
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Technologies I work with to bring ideas to life
        </motion.p>

        {/* 3D Skills Visualization */}
        <motion.div
          className="skills-3d-container"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Suspense fallback={<div className="skills-3d-placeholder">Loading 3D...</div>}>
            <SkillsSphere />
          </Suspense>
        </motion.div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="skill-category glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * catIndex }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * index }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="skill-icon-wrapper" style={{ boxShadow: `0 0 0 1px ${skill.color}20` }}>
                      <skill.icon 
                        className="skill-icon" 
                        style={{ color: skill.color }}
                      />
                    </div>
                    <span className="skill-name">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
