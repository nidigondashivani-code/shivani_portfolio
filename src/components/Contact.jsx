import { useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiSend, FiMail, FiLinkedin, FiGithub, FiCheck, FiAlertCircle } from 'react-icons/fi';
import styles from './Contact.module.css';

export default function Contact() {
  const formRef = useRef(null);
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  const [formData, setFormData] = useState({ user_name: '', user_email: '', user_mobile: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formRef.current,
        'YOUR_PUBLIC_KEY'
      );
      setStatus('success');
      setFormData({ user_name: '', user_email: '', user_mobile: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Say Hello</span>
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-line" />
        </motion.div>

        <div className={styles.grid}>
          {/* Info Side */}
          <motion.div
            className={styles.infoSide}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <h3 className={styles.infoHeading}>Let&apos;s talk about everything!</h3>
            <p className={styles.infoText}>
              Don&apos;t like forms? Send me an email directly. I&apos;m always open to new
              opportunities and collaborations. 👋
            </p>

            <div className={styles.contactLinks}>
              <a href="mailto:nidigondashivani@gmail.com" className={`glass-card ${styles.linkCard}`}>
                <span className={styles.linkIcon}><FiMail /></span>
                <div>
                  <span className={styles.linkLabel}>Email</span>
                  <span className={styles.linkValue}>nidigondashivani@gmail.com</span>
                </div>
              </a>
              <a href="tel:+917815863866" className={`glass-card ${styles.linkCard}`}>
                <span className={styles.linkIcon}><FiSend /></span>
                <div>
                  <span className={styles.linkLabel}>Phone</span>
                  <span className={styles.linkValue}>+91-7815863866</span>
                </div>
              </a>
              <a
                href="https://www.linkedin.com/in/shivani-nidigonda"
                target="_blank"
                rel="noreferrer"
                className={`glass-card ${styles.linkCard}`}
              >
                <span className={styles.linkIcon}><FiLinkedin /></span>
                <div>
                  <span className={styles.linkLabel}>LinkedIn</span>
                  <span className={styles.linkValue}>shivani-nidigonda</span>
                </div>
              </a>
              <a
                href="https://github.com/nidigondashivani-code"
                target="_blank"
                rel="noreferrer"
                className={`glass-card ${styles.linkCard}`}
              >
                <span className={styles.linkIcon}><FiGithub /></span>
                <div>
                  <span className={styles.linkLabel}>GitHub</span>
                  <span className={styles.linkValue}>nidigondashivani-code</span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            className={`glass-card ${styles.formCard}`}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="user_name">Your Name</label>
                  <input
                    id="user_name"
                    type="text"
                    name="user_name"
                    placeholder="John Doe"
                    value={formData.user_name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="user_email">Email Address</label>
                  <input
                    id="user_email"
                    type="email"
                    name="user_email"
                    placeholder="john@example.com"
                    value={formData.user_email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="user_mobile">Mobile Number</label>
                <input
                  id="user_mobile"
                  type="tel"
                  name="user_mobile"
                  placeholder="+91 98765 43210"
                  value={formData.user_mobile}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or just say hi!"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <span className={styles.spinner} />
                ) : (
                  <><FiSend /> Send Message</>
                )}
              </button>
            </form>

            {/* Status Toast */}
            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  className={`${styles.toast} ${styles.toastSuccess}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                >
                  <FiCheck /> Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  className={`${styles.toast} ${styles.toastError}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                >
                  <FiAlertCircle /> Something went wrong. Please email me directly.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
