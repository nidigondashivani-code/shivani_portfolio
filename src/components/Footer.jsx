import { FiLinkedin, FiGithub, FiMail, FiHeart } from 'react-icons/fi';
import { Link } from 'react-scroll';
import styles from './Footer.module.css';

const socials = [
  { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/shivani-nidigonda', label: 'LinkedIn' },
  { icon: <FiGithub />, href: 'https://github.com/shivaninidigonda-code', label: 'GitHub' },
  { icon: <FiMail />, href: 'mailto:nidigondashivani@gmail.com', label: 'Email' },
];

const links = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="home" smooth duration={500} className={styles.logo}>
              <span className={styles.logoAccent}>S</span>HIVANI
            </Link>
            <p className={styles.tagline}>Java Full Stack Developer crafting elegant solutions.</p>
          </div>

          <nav className={styles.footerNav}>
            <h4 className={styles.navTitle}>Quick Links</h4>
            <ul>
              {links.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} smooth duration={500} className={styles.footerLink}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.socialsBlock}>
            <h4 className={styles.navTitle}>Connect</h4>
            <div className={styles.socials}>
              {socials.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className={styles.socialIcon}
                  title={label}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Shivani Nidigonda. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with <FiHeart className={styles.heart} /> using React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
