import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiCode, FiBriefcase, FiDownload, FiCheckCircle } from 'react-icons/fi';
import styles from './About.module.css';

const stats = [
  { value: '8.5', label: 'B.Tech CGPA' },
  { value: '5+', label: 'Full-Stack Projects' },
  { value: '3', label: 'Certifications' },
  { value: '60%', label: 'SQL Reduction via JPA' },
];

const details = [
  { icon: <FiMail />, text: 'nidigondashivani@gmail.com' },
  { icon: <FiMapPin />, text: 'Telangana, India' },
  { icon: <FiBriefcase />, text: 'Java Backend Intern @ Melmatech' },
  { icon: <FiCode />, text: 'Java, Python & React' },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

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
          <h2 className="section-title">About & Experience</h2>
          <div className="section-line" />
        </motion.div>

        <div className={styles.aboutGrid}>
          {/* Left — Professional Summary */}
          <motion.div
            className={styles.textSide}
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <motion.h3 variants={item} className={styles.subheading}>
              Full Stack & Software Developer (B.Tech 2026)
            </motion.h3>

            <motion.p variants={item} className={styles.bio}>
              Computer Science undergraduate (B.Tech, 2026) at <strong>Christu Jyothi Institute of Technology and Science</strong> (CGPA: 8.5/10) with hands-on full-stack development experience across <strong>Java (Spring Boot, Hibernate)</strong>, <strong>Python (Django, FastAPI)</strong>, and <strong>React.js</strong>.
            </motion.p>

            <motion.p variants={item} className={styles.bio}>
              Skilled in designing, testing, and deploying RESTful APIs and full-stack web applications with cloud-native and relational databases (Oracle, MySQL, Supabase/PostgreSQL, Redis). Eager to contribute as a Software Developer in a collaborative, fast-paced team.
            </motion.p>

            {/* Internship Highlight Card */}
            <motion.div variants={item} className={`glass-card ${styles.internshipCard}`}>
              <div className={styles.internshipHeader}>
                <span className={styles.internshipIcon}><FiBriefcase /></span>
                <div>
                  <h4 className={styles.internshipTitle}>Java Full Stack Developer Intern (Backend Role)</h4>
                  <span className={styles.internshipCompany}>Melmatech | 2026</span>
                </div>
              </div>
              <ul className={styles.internshipList}>
                <li><FiCheckCircle className={styles.check} /> Designed and developed Java backend modules using Spring Boot and REST APIs.</li>
                <li><FiCheckCircle className={styles.check} /> Exposed RESTful endpoints for React.js frontend team integration.</li>
                <li><FiCheckCircle className={styles.check} /> Participated in Agile code reviews & Postman unit/integration testing.</li>
              </ul>
            </motion.div>

            <motion.div variants={item} className={styles.details}>
              {details.map(({ icon, text }) => (
                <div key={text} className={styles.detailPill}>
                  <span className={styles.detailIcon}>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={item} style={{ marginTop: '1.5rem' }}>
              <a
                href="/assets/Shivani_Nidigonda_Resume.pdf"
                download
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <FiDownload /> Download Resume (PDF)
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Stats & Highlights */}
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
