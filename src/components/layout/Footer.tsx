import { Zap, Twitter, Github, Linkedin, Instagram, Youtube, Facebook } from 'lucide-react';
import styles from './Footer.module.css';

const socialLinks = [
  { name: 'Twitter', href: 'https://twitter.com', icon: <Twitter size={18} /> },
  { name: 'GitHub', href: 'https://github.com', icon: <Github size={18} /> },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: <Linkedin size={18} /> },
  { name: 'Instagram', href: 'https://instagram.com', icon: <Instagram size={18} /> },
  { name: 'YouTube', href: 'https://youtube.com', icon: <Youtube size={18} /> },
  { name: 'Facebook', href: 'https://facebook.com', icon: <Facebook size={18} /> },
];

const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Roadmap'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  },
  {
    title: 'Support',
    links: ['Documentation', 'Help Center', 'Community', 'Status', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}><Zap size={20} /></span>
              <span className={styles.logoText}>Red<span className={styles.logoAccent}>Launch</span></span>
            </div>
            <p className={styles.tagline}>
              Build, launch, and scale your business with confidence. Trusted by thousands worldwide.
            </p>
            <div className={styles.socials}>
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.links}>
            {footerLinks.map((group) => (
              <div key={group.title} className={styles.linkGroup}>
                <h4 className={styles.linkGroupTitle}>{group.title}</h4>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.footerLink}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} RedLaunch, Inc. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Privacy</a>
            <a href="#" className={styles.bottomLink}>Terms</a>
            <a href="#" className={styles.bottomLink}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
