import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import styles from './Header.module.css';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Payments', href: '#payments' },
  { label: 'Careers', href: '#careers' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#" className={styles.logo}>
          <span className={styles.logoIcon}><Zap size={22} /></span>
          <span className={styles.logoText}>Red<span className={styles.logoAccent}>Launch</span></span>
        </a>

        <nav className={styles.nav}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="#" className={styles.btnOutline}>Log in</a>
          <a href="#" className={styles.btnPrimary}>Get Started</a>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.mobileNavLink}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <div className={styles.mobileActions}>
            <a href="#" className={styles.btnOutline}>Log in</a>
            <a href="#" className={styles.btnPrimary}>Get Started</a>
          </div>
        </div>
      )}
    </header>
  );
}
