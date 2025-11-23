import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaRocket } from 'react-icons/fa';
import { projectService } from '../services/projectService';
import { skillService } from '../services/skillService';
import { experienceService } from '../services/experienceService';
import { achievementService } from '../services/achievementService';
import './HomePage.css';

const HomePage = () => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, skillsRes, experiencesRes, achievementsRes] = await Promise.all([
          projectService.getProjects({ featured: true }),
          skillService.getSkills(),
          experienceService.getExperiences(),
          achievementService.getAchievements()
        ]);

        setProjects(projectsRes.data || []);
        setSkills(skillsRes.data || []);
        setExperiences(experiencesRes.data || []);
        setAchievements(achievementsRes.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        setProjects([]);
        setSkills([]);
        setExperiences([]);
        setAchievements([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="home-page">
      {/* Animated Background Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>

      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hi, I'm <span className="gradient-text">Sravan Kumar</span>
          </motion.h1>

          <div className="typewriter-container">
            <TypeAnimation
              sequence={[
                'AI & Data Science Student',
                2000,
                'Full Stack Developer',
                2000,
                'ML Engineer',
                2000,
                'Problem Solver',
                2000,
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="typewriter"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-subtitle"
          >
            B.E. in AI & DS | CMR Institute of Technology, Bengaluru | Batch of 2027
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="hero-buttons"
          >
            <a href="#contact" className="btn btn-primary">
              <FaRocket /> Get In Touch
            </a>
            <a href="/resume.docx" className="btn btn-secondary" download="Kambala_Sravan_Kumar_Resume.docx">
              <FaDownload /> Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="hero-socials"
          >
            <a href="https://github.com/dashboard" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/kambala-sravan-814a0837b" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:sravankambala2006@gmail.com">
              <FaEnvelope />
            </a>
          </motion.div>
        </motion.div>
      </section>

      <motion.section 
        className="projects-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project._id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              {project.links?.github && (
                <div className="project-links">
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <FaGithub /> View Code
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="skills-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill._id}
              className="skill-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <span>{skill.name}</span>
              <div className="skill-bar">
                <motion.div
                  className="skill-level"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="experience-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp._id}
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3>{exp.title}</h3>
              <h4>{exp.company}</h4>
              <p className="date">
                {new Date(exp.startDate).getFullYear()} - 
                {exp.current ? ' Present' : new Date(exp.endDate).getFullYear()}
              </p>
              <p>{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="achievements-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Achievements</h2>
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement._id}
              className="achievement-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: 2 }}
            >
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
              <span className="achievement-date">
                {new Date(achievement.date).toLocaleDateString()}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;
