import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiCode, FiLayers } from 'react-icons/fi';
import styles from './About.module.css';

const stats = [
  { value: '5+', label: 'Projects Built' },
  { value: '3+', label: 'Certifications' },
  { value: '2+', label: 'Years Learning' },
  { value: '10+', label: 'Technologies' },
];

const details = [
  { icon: <FiMail />, text: 'nidigondashivani@gmail.com' },
  { icon: <FiMapPin />, text: 'India' },
  { icon: <FiCode />, text: 'Java Full Stack' },
  { icon: <FiLayers />, text: 'Spring Boot & React' },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Who I Am</span>
          <h2 className="section-title">About Me</h2>
          <div className="section-line" />
        </motion.div>

        <div className={styles.aboutGrid}>
          {/* Left — Text */}
          <motion.div
            className={styles.textSide}
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <motion.h3 variants={item} className={styles.subheading}>
              Developing Solutions with Passion
            </motion.h3>
            <motion.p variants={item} className={styles.bio}>
              I am a dedicated software developer with a strong foundation in{' '}
              <strong>Object-Oriented Programming</strong> and Web Development. My journey
              involves mastering complex backend architectures with{' '}
              <strong>Java Spring Boot</strong> while crafting intuitive user experiences
              with <strong>HTML, CSS, and React</strong>.
            </motion.p>
            <motion.p variants={item} className={styles.bio}>
              I love solving problems and constantly learning new technologies to stay ahead
              in the ever-evolving tech landscape. Currently pursuing my B.Tech in Computer
              Science from <strong>Christu Jyothi Institute of Technology and Science</strong>.
            </motion.p>

            <motion.div variants={item} className={styles.details}>
              {details.map(({ icon, text }) => (
                <div key={text} className={styles.detailPill}>
                  <span className={styles.detailIcon}>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Stats */}
          <motion.div
            className={styles.statsSide}
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <div className={styles.statsGrid}>
              {stats.map(({ value, label }) => (
                <motion.div key={label} variants={item} className={`glass-card ${styles.statCard}`}>
                  <span className={styles.statValue}>{value}</span>
                  <span className={styles.statLabel}>{label}</span>
                </motion.div>
              ))}
            </div>

            <motion.div variants={item} className={`glass-card ${styles.quoteCard}`}>
              <p className={styles.quote}>
                &ldquo;Code is like humor. When you have to explain it, it&apos;s bad.&rdquo;
              </p>
              <span className={styles.quoteAuthor}>— Cory House</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
