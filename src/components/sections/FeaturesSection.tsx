import { ShieldCheck, Zap, Globe, BarChart3, Lock, HeadphonesIcon } from 'lucide-react';
import styles from './FeaturesSection.module.css';

const features = [
  {
    icon: <Zap size={28} />,
    title: 'Lightning Fast',
    description: 'Optimized infrastructure delivers blazing-fast performance so your customers never wait.',
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Enterprise Security',
    description: 'SOC2 Type II certified with end-to-end encryption and advanced threat detection built in.',
  },
  {
    icon: <Globe size={28} />,
    title: 'Global Scale',
    description: 'Deploy to 150+ countries with multi-region redundancy and local compliance out of the box.',
  },
  {
    icon: <BarChart3 size={28} />,
    title: 'Advanced Analytics',
    description: 'Real-time dashboards and deep insights to drive data-informed business decisions.',
  },
  {
    icon: <Lock size={28} />,
    title: 'Compliance Ready',
    description: 'GDPR, CCPA, PCI DSS, and HIPAA compliant by default. Stay audit-ready at all times.',
  },
  {
    icon: <HeadphonesIcon size={28} />,
    title: '24/7 Support',
    description: 'World-class support team available around the clock with a sub-2-hour response SLA.',
  },
];

export default function FeaturesSection() {
  return (
    <section className={`section ${styles.featuresSection}`} id="features">
      <div className="container">
        <h2 className="section-title">Everything You Need to <span className="accent">Succeed</span></h2>
        <p className="section-subtitle">Built for modern businesses that demand reliability, speed, and global reach.</p>

        <div className={styles.grid}>
          {features.map((f, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.iconWrap}>{f.icon}</div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
