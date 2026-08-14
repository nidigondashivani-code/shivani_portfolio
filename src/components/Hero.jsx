import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import { FiLinkedin, FiGithub, FiMail, FiArrowDown, FiDownload } from 'react-icons/fi';
import { Link } from 'react-scroll';
import styles from './Hero.module.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero() {
  const canvasRef = useRef(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(252, 70%, 75%, ${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <canvas ref={canvasRef} className={styles.canvas} />

      <div className={`container ${styles.heroContent}`}>
        {/* Text Side */}
        <div className={styles.heroText}>
          <motion.span className={styles.greeting} {...fadeUp(0.1)}>
            👋 Hello, I&apos;m
          </motion.span>

          <motion.h1 className={styles.name} {...fadeUp(0.25)}>
            Shivani Nidigonda
          </motion.h1>

          <motion.div className={styles.roleWrap} {...fadeUp(0.4)}>
            <span className={styles.rolePrefix}>I&apos;m a </span>
            <span className={styles.typewriter}>
              <Typewriter
                options={{
                  strings: [
                    'Full Stack Web Developer',
                    'Django & AI Solutions Developer',
                    'Java Spring Boot Engineer',
                    'React.js Specialist',
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 55,
                  deleteSpeed: 35,
                }}
              />
            </span>
          </motion.div>

          <motion.p className={styles.description} {...fadeUp(0.55)}>
            Passionate software developer specializing in <strong>Django & AI Integration</strong>,{' '}
            <strong>Java Spring Boot Microservices</strong>, and interactive <strong>Bento Web Applications</strong>.
          </motion.p>

          <motion.div className={styles.heroBtns} {...fadeUp(0.7)}>
            <a href="/assets/Shivani_Nidigonda_Resume.pdf" download target="_blank" rel="noreferrer" className="btn btn-primary">
              <FiDownload /> Resume
            </a>
            <Link to="projects" smooth duration={600} className="btn btn-outline">
              View Work
            </Link>
            <Link to="contact" smooth duration={600} className="btn btn-outline">
              Contact
            </Link>
          </motion.div>

          <motion.div className={styles.socials} {...fadeUp(0.85)}>
            <a
              href="https://www.linkedin.com/in/shivani-nidigonda"
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              title="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href="https://github.com/shivaninidigonda-code"
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              title="GitHub"
            >
              <FiGithub />
            </a>
            <a
              href="mailto:nidigondashivani@gmail.com"
              className={styles.socialIcon}
              title="Email"
            >
              <FiMail />
            </a>
          </motion.div>
        </div>

        {/* Image Side */}
        <motion.div
          className={styles.heroImage}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
        >
          <div className={styles.imgRing}>
            <div className={styles.imgGlow} />
            <img
              src="/assets/img/profile-new.jpg"
              alt="Shivani Nidigonda"
              className={styles.profileImg}
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentElement.classList.add(styles.imgFallback);
              }}
            />
          </div>

          {/* Floating badges */}
          <motion.div
            className={`${styles.badge} ${styles.badge1}`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>🐍</span> Django & AI
          </motion.div>
          <motion.div
            className={`${styles.badge} ${styles.badge2}`}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span>☕</span> Java & Spring Boot
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <Link to="about" smooth duration={600} className={styles.scrollDown}>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown />
        </motion.div>
      </Link>
    </section>
  );
}
