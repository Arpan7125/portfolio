import React from 'react'
import { motion } from 'framer-motion'
import {
  FiCalendar,
  FiMapPin,
  FiBriefcase,
  FiAward,
  FiUsers,
  FiMic,
  FiSettings,
  FiShield,
  FiCloud
} from 'react-icons/fi'
import { FaRobot } from 'react-icons/fa'
import './Experience.css'

const experiences = [
  {
    title: 'Industrial Intern – SECL HQ System',
    company: 'South Eastern Coalfields Limited',
    location: 'Bilaspur',
    period: 'Jun 2024 – Jul 2024',
    description: [
      'Applied object-oriented programming and data structures to analyze and optimize enterprise system workflows',
      'Collaborated with departmental teams to gather requirements, streamline documentation, and align processes',
      'Gained hands-on exposure to large-scale enterprise IT environments and learned new engineering methods quickly'
    ],
    type: 'internship'
  }
]

const achievements = [
  {
    title: 'Winner – Internal Smart India Hackathon',
    organization: 'Amity University',
    description: 'AI-Powered Chatbot for Ministry of Mining Law',
    icon: FiAward,
    color: '#f59e0b'
  },
  {
    title: 'Team Leader',
    organization: 'Mining Law Chatbot Project',
    description: 'Led development and final project presentation',
    icon: FiUsers,
    color: '#22d3ee'
  },
  {
    title: 'Event Coordinator',
    organization: 'Saints International Conference 2026, CHRIST University',
    icon: FiMic,
    color: '#ec4899'
  },
  {
    title: 'Technical Event Coordinator',
    organization: 'Tech Fest 2024, Amity University',
    icon: FiSettings,
    color: '#8b5cf6'
  },
  {
    title: 'Student Representative',
    organization: 'Computer Science Department (2023–24)',
    icon: FiUsers,
    color: '#38bdf8'
  },
  {
    title: 'AI Agents 101 Certification',
    organization: 'Xilinx/OpenSource Inference',
    description: 'Building AI Agents with MCP and Open-Source Inference',
    icon: FaRobot,
    color: '#06b6d4'
  },
  {
    title: 'Cyber Job Simulation',
    organization: 'Deloitte Australia (Forage)',
    description: 'Hands-on cybersecurity risk assessment',
    icon: FiShield,
    color: '#f97316'
  },
  {
    title: 'Cybersecurity Analyst Simulation',
    organization: 'Tata Group (Forage)',
    description: 'IAM fundamentals and security strategy',
    icon: FiShield,
    color: '#10b981'
  },
  {
    title: 'Google Cloud Study Program',
    organization: 'Google Study Camp',
    description: 'Cloud computing and web development training',
    icon: FiCloud,
    color: '#3b82f6'
  }
]

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience & Achievements
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          My professional journey and accomplishments
        </motion.p>

        {/* Experience Timeline */}
        <div className="experience-section">
          <h3 className="subsection-title gradient-text">
            <FiBriefcase /> Professional Experience
          </h3>
          
          <div className="timeline">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="timeline-item glass-card"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>{exp.title}</h4>
                  <p className="company">{exp.company}</p>
                  <div className="timeline-meta">
                    <span><FiMapPin /> {exp.location}</span>
                    <span><FiCalendar /> {exp.period}</span>
                  </div>
                  <ul className="exp-description">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="achievements-section">
          <h3 className="subsection-title gradient-text">
            🏅 Certifications & Achievements
          </h3>
          
          <div className="achievements-grid">
            {achievements.map((achievement, index) => {
              const AchievementIcon = achievement.icon
              return (
              <motion.div
                key={index}
                className="achievement-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <span className="achievement-icon" style={{ '--achievement-color': achievement.color }}>
                  <AchievementIcon />
                </span>
                <h4>{achievement.title}</h4>
                <p className="achievement-org">{achievement.organization}</p>
                {achievement.description && (
                  <p className="achievement-desc">{achievement.description}</p>
                )}
              </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
