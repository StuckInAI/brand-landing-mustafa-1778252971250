import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.gradientOrb1} />
      <div className={styles.gradientOrb2} />
      <div className={`container ${styles.inner}`}>
        <div className={styles.badge}>
          <Star size={13} fill="currentColor" />
          <span>Trusted by 10,000+ businesses worldwide</span>
        </div>

        <h1 className={styles.title}>
          Launch Your Business
          <br />
          <span className={styles.titleAccent}>Faster Than Ever</span>
        </h1>

        <p className={styles.subtitle}>
          RedLaunch gives you everything you need — powerful features, seamless payments,
          and a world-class team — to build and grow your business at scale.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.btnPrimary}>
            Start for Free
            <ArrowRight size={18} />
          </a>
          <a href="#features" className={styles.btnSecondary}>
            <span className={styles.playIcon}><Play size={14} fill="currentColor" /></span>
            Watch Demo
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>10K+</span>
            <span className={styles.statLabel}>Businesses</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNumber}>$2.4B</span>
            <span className={styles.statLabel}>Processed</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNumber}>99.9%</span>
            <span className={styles.statLabel}>Uptime</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNumber}>150+</span>
            <span className={styles.statLabel}>Countries</span>
          </div>
        </div>
      </div>
    </section>
  );
}
