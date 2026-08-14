import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { Link } from 'react-scroll';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Certifications', to: 'certifications' },
  { label: 'Projects', to: 'projects' },
  { label: 'Education', to: 'education' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <nav className={`${styles.nav} container`}>
        {/* Logo */}
        <Link to="home" smooth duration={500} className={styles.logo}>
          <span className={styles.logoMark}>
            <span className={styles.logoBracket}>&lt;</span>
            <span className={styles.logoInitial}>S</span>
            <span className={styles.logoBracket}>/&gt;</span>
          </span>
          <span className={styles.logoName}>
            SHIVANI<span className={styles.logoTag}>.DEV</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className={styles.navList}>
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                smooth
                duration={500}
                spy
                offset={-70}
                onSetActive={() => setActive(to)}
                className={`${styles.navLink} ${active === to ? styles.navLinkActive : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className={styles.controls}>
          <button
            className={styles.themeBtn}
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {theme === 'dark' ? <FiSun /> : <FiMoon />}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href="/assets/Shivani_Nidigonda_Resume.pdf"
            download
            target="_blank"
            rel="noreferrer"
            className={`btn btn-primary ${styles.ctaBtn}`}
          >
            <FiDownload /> Resume
          </a>

          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                smooth
                duration={500}
                offset={-70}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <a
              href="/assets/Shivani_Nidigonda_Resume.pdf"
              download
              target="_blank"
              rel="noreferrer"
              className={`btn btn-primary ${styles.mobileCta}`}
              onClick={() => setMenuOpen(false)}
            >
              <FiDownload /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
