import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import {
  FaJava, FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs,
  FaDatabase, FaGitAlt, FaLeaf, FaServer, FaDocker
} from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiPostman, SiHibernate } from 'react-icons/si';
import { FiLayers, FiCode, FiCpu, FiAlertCircle, FiPackage } from 'react-icons/fi';
import styles from './Skills.module.css';

const skillGroups = [
  {
    category: 'Java Core',
    color: '#f89820',
    items: [
      { icon: <FaJava />, name: 'Java' },
      { icon: <FiCpu />, name: 'OOP Concepts' },
      { icon: <FiLayers />, name: 'Collections' },
      { icon: <FiAlertCircle />, name: 'Exception Handling' },
      { icon: <FiCode />, name: 'Multithreading' },
      { icon: <FiCode />, name: 'Streams & Lambda' },
    ],
  },
  {
    category: 'Java Backend',
    color: '#6db33f',
    items: [
      { icon: <SiSpringboot />, name: 'Spring Boot' },
      { icon: <FaServer />, name: 'Servlets & JSP' },
      { icon: <SiHibernate />, name: 'Hibernate/JPA' },
      { icon: <FaDatabase />, name: 'RESTful APIs' },
      { icon: <FiPackage />, name: 'Maven' },
      { icon: <FaDocker />, name: 'Microservices' },
    ],
  },
  {
    category: 'Web Frontend',
    color: '#61dafb',
    items: [
      { icon: <FaHtml5 />, name: 'HTML5' },
      { icon: <FaCss3Alt />, name: 'CSS3' },
      { icon: <FaJs />, name: 'JavaScript' },
      { icon: <FaReact />, name: 'React.js' },
      { icon: <FaNodeJs />, name: 'Node.js' },
    ],
  },
  {
    category: 'Databases & Tools',
    color: '#f05032',
    items: [
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <FaGitAlt />, name: 'Git & GitHub' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <FaDatabase />, name: 'JDBC' },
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
      transition={{ duration: 0.6, delay: idx * 0.1 }}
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
            whileHover={{ scale: 1.08, y: -4 }}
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
          <span className="section-tag">What I Know</span>
          <h2 className="section-title">Technical Skills</h2>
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
