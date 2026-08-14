import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import {
  FaJava, FaReact, FaHtml5, FaCss3Alt, FaJs,
  FaDatabase, FaGitAlt, FaServer, FaDocker, FaPython
} from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiPostman, SiHibernate, SiDjango, SiFastapi, SiPostgresql, SiRedis } from 'react-icons/si';
import { FiLayers, FiCode, FiCpu, FiAlertCircle, FiPackage, FiMic, FiMail, FiTerminal } from 'react-icons/fi';
import styles from './Skills.module.css';

const skillGroups = [
  {
    category: 'Backend Frameworks',
    color: '#6db33f',
    items: [
      { icon: <SiSpringboot />, name: 'Spring Boot' },
      { icon: <SiDjango />, name: 'Django' },
      { icon: <SiFastapi />, name: 'FastAPI' },
      { icon: <SiHibernate />, name: 'Hibernate / JPA' },
      { icon: <FaServer />, name: 'Servlets & JSP' },
      { icon: <FiCode />, name: 'REST APIs' },
    ],
  },
  {
    category: 'Languages & Core',
    color: '#f89820',
    items: [
      { icon: <FaJava />, name: 'Java' },
      { icon: <FaPython />, name: 'Python' },
      { icon: <FaJs />, name: 'JavaScript' },
      { icon: <FaDatabase />, name: 'SQL' },
      { icon: <FiCpu />, name: 'OOP & MVC' },
      { icon: <FiLayers />, name: 'Collections' },
    ],
  },
  {
    category: 'Databases & Cloud',
    color: '#336791',
    items: [
      { icon: <FaDatabase />, name: 'Oracle DB' },
      { icon: <SiPostgresql />, name: 'PostgreSQL (Supabase)' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiRedis />, name: 'Redis' },
    ],
  },
  {
    category: 'Frontend & UI',
    color: '#61dafb',
    items: [
      { icon: <FaReact />, name: 'React.js' },
      { icon: <FaHtml5 />, name: 'HTML5' },
      { icon: <FaCss3Alt />, name: 'CSS3' },
      { icon: <FaJs />, name: 'JavaScript ES6+' },
    ],
  },
  {
    category: 'Tools & Platforms',
    color: '#f05032',
    items: [
      { icon: <FaGitAlt />, name: 'Git & GitHub' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <FiTerminal />, name: 'VS Code & Eclipse' },
      { icon: <FaServer />, name: 'Apache Tomcat' },
    ],
  },
  {
    category: 'Python Libraries & AI',
    color: '#ffb74d',
    items: [
      { icon: <FaPython />, name: 'Pandas & NumPy' },
      { icon: <FiMic />, name: 'Google Assistant API' },
      { icon: <FiMail />, name: 'AI Thread Summarizer' },
      { icon: <FiCpu />, name: 'Rule-Based AI' },
    ],
  },
];

function SkillCard({ group, inView, idx }) {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.div
      className={`glass-card ${styles.card}`}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: idx * 0.08 }}
      style={{ '--card-color': group.color }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.categoryDot} style={{ background: group.color }} />
        <h3 className={styles.categoryName}>{group.category}</h3>
      </div>

      <div className={styles.skillsWrap}>
        {group.items.map(skill => (
          <motion.div
            key={skill.name}
            className={styles.skillPill}
            onMouseEnter={() => setHovered(skill.name)}
            onMouseLeave={() => setHovered(null)}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <span
              className={styles.skillIcon}
              style={{ color: hovered === skill.name ? group.color : undefined }}
            >
              {skill.icon}
            </span>
            <span className={styles.skillName}>{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="section">
      <div className="container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Technical Competencies</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="section-line" />
        </motion.div>

        <div className={styles.grid}>
          {skillGroups.map((group, idx) => (
            <SkillCard key={group.category} group={group} inView={inView} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
