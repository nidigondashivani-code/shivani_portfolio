import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import styles from './Education.module.css';

const timeline = [
  {
    period: '2022 – 2026',
    degree: 'Bachelor of Technology (B.Tech)',
    school: 'Christu Jyothi Institute Of Technology and Science',
    detail: 'Specialization in Computer Science and Engineering. Graduated with honors.',
    icon: '🎓',
  },
  {
    period: '2020 – 2022',
    degree: 'Higher Secondary Education',
    school: 'ABV Junior College',
    detail: 'Completed major in Physics, Chemistry, and Mathematics (MPC).',
    icon: '📚',
  },
  {
    period: '2019',
    degree: 'Secondary School Certificate (SSC)',
    school: "St. Mary's High School",
    detail: 'Foundation schooling completion with distinction.',
    icon: '🏫',
  },
];

export default function Education() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="education" className={`section ${styles.edu}`}>
      <div className="container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">My Journey</span>
          <h2 className="section-title">Education</h2>
          <div className="section-line" />
        </motion.div>

        <div className={styles.timeline}>
          {/* Vertical line */}
          <motion.div
            className={styles.line}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          />

          {timeline.map((item, idx) => (
            <motion.div
              key={item.degree}
              className={styles.item}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.2 }}
            >
              {/* Dot */}
              <motion.div
                className={styles.dot}
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.3 + idx * 0.2 }}
              >
                <span className={styles.dotIcon}>{item.icon}</span>
              </motion.div>

              {/* Content */}
              <div className={`glass-card ${styles.content}`}>
                <span className={styles.period}>{item.period}</span>
                <h3 className={styles.degree}>{item.degree}</h3>
                <p className={styles.school}>{item.school}</p>
                <p className={styles.detail}>{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
