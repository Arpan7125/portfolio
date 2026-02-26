import React from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiCalendar, FiAward } from 'react-icons/fi'
import './About.css'

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "CHRIST (Deemed to be University)",
    location: "Bangalore, Karnataka",
    period: "July 2025 – Present",
    icon: "🎓"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Amity University",
    location: "Raipur, Chhattisgarh",
    period: "Aug 2022 – Jun 2025",
    cgpa: "8.56/10",
    icon: "📚"
  }
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Get to know me and my journey
        </motion.p>

        <div className="about-grid">
          {/* About Text */}
          <motion.div
            className="about-text glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about-intro">
              <h3>Hello! 👋</h3>
              <p>
                I'm <strong>Arpan Mukherjee</strong>, a passionate Full Stack Developer 
                currently pursuing my Master's degree at CHRIST University, Bangalore.
              </p>
              <p>
                I have over one year of programming experience across Java, Python,
                and JavaScript, with practical exposure to enterprise systems,
                full-stack development, and cloud platforms.
              </p>
              <p>
                I enjoy solving complex engineering problems, learning new methods quickly,
                and collaborating with teams to ship useful software. I actively take part in
                hackathons, technical events, and applied AI projects.
              </p>
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <FiAward className="highlight-icon" />
                <span>Internal Smart India Hackathon Winner</span>
              </div>
              <div className="highlight-item">
                <FiMapPin className="highlight-icon" />
                <span>Bangalore, India</span>
              </div>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            className="education-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="education-title">
              <span className="gradient-text">Education</span>
            </h3>
            
            <div className="education-timeline">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="education-card glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.15 }}
                >
                  <div className="education-icon">{edu.icon}</div>
                  <div className="education-content">
                    <h4>{edu.degree}</h4>
                    <p className="institution">{edu.institution}</p>
                    <div className="education-meta">
                      <span><FiMapPin /> {edu.location}</span>
                      <span><FiCalendar /> {edu.period}</span>
                    </div>
                    {edu.cgpa && (
                      <div className="cgpa-badge">
                        CGPA: {edu.cgpa}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
