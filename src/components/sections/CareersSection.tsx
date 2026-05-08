import { useState } from 'react';
import { MapPin, Briefcase, Clock, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import styles from './CareersSection.module.css';

type Job = {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
};

const jobs: Job[] = [
  {
    id: 1,
    title: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    location: 'Remote (Global)',
    type: 'Full-time',
    description: 'Build and scale our core platform using React, TypeScript, and Node.js. You\'ll work on high-impact features used by thousands of businesses.',
  },
  {
    id: 2,
    title: 'Product Designer',
    department: 'Design',
    location: 'New York, NY / Remote',
    type: 'Full-time',
    description: 'Craft beautiful, intuitive user experiences. You\'ll lead end-to-end design from research to high-fidelity prototypes and design systems.',
  },
  {
    id: 3,
    title: 'Growth Marketing Manager',
    department: 'Marketing',
    location: 'San Francisco, CA',
    type: 'Full-time',
    description: 'Own acquisition, activation, and retention strategies. Drive measurable growth through data-driven campaigns and experimentation.',
  },
  {
    id: 4,
    title: 'DevOps / Infrastructure Engineer',
    department: 'Engineering',
    location: 'Remote (Global)',
    type: 'Full-time',
    description: 'Maintain and evolve our cloud-native infrastructure on AWS and GCP. Ensure 99.99% uptime for our global customer base.',
  },
  {
    id: 5,
    title: 'Enterprise Account Executive',
    department: 'Sales',
    location: 'London, UK',
    type: 'Full-time',
    description: 'Close enterprise deals with Fortune 500 companies. Work closely with product and marketing to craft winning pitches and proposals.',
  },
  {
    id: 6,
    title: 'Data Scientist',
    department: 'Data',
    location: 'Remote (US)',
    type: 'Full-time',
    description: 'Turn complex data into business intelligence. Build ML models that power our analytics and recommendation features.',
  },
];

const deptColors: Record<string, string> = {
  Engineering: '#c0392b',
  Design: '#8e44ad',
  Marketing: '#d35400',
  Sales: '#27ae60',
  Data: '#2980b9',
};

export default function CareersSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggle = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className={`section ${styles.careersSection}`} id="careers">
      <div className="container">
        <div className={styles.header}>
          <div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Join Our <span className="accent">Team</span>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
              We're building the future of business infrastructure. Come shape it with us.
            </p>
          </div>
          <div className={styles.perks}>
            <div className={styles.perk}>
              <span className={styles.perkEmoji}>🌍</span>
              <span>Remote-first</span>
            </div>
            <div className={styles.perk}>
              <span className={styles.perkEmoji}>💰</span>
              <span>Competitive pay</span>
            </div>
            <div className={styles.perk}>
              <span className={styles.perkEmoji}>🏥</span>
              <span>Full health benefits</span>
            </div>
            <div className={styles.perk}>
              <span className={styles.perkEmoji}>📈</span>
              <span>Equity package</span>
            </div>
          </div>
        </div>

        <div className={styles.jobList}>
          {jobs.map((job) => {
            const isOpen = expandedId === job.id;
            const color = deptColors[job.department] || '#c0392b';
            return (
              <div key={job.id} className={`${styles.jobCard} ${isOpen ? styles.jobCardOpen : ''}`}>
                <button
                  className={styles.jobHeader}
                  onClick={() => toggle(job.id)}
                  aria-expanded={isOpen}
                >
                  <div className={styles.jobLeft}>
                    <span
                      className={styles.deptBadge}
                      style={{ background: `${color}22`, color: color, borderColor: `${color}44` }}
                    >
                      {job.department}
                    </span>
                    <span className={styles.jobTitle}>{job.title}</span>
                  </div>
                  <div className={styles.jobMeta}>
                    <span className={styles.metaItem}>
                      <MapPin size={13} />
                      {job.location}
                    </span>
                    <span className={styles.metaItem}>
                      <Clock size={13} />
                      {job.type}
                    </span>
                    <span className={styles.expandIcon}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className={styles.jobBody}>
                    <p className={styles.jobDesc}>{job.description}</p>
                    <div className={styles.jobFooter}>
                      <span className={styles.metaItem}>
                        <Briefcase size={13} />
                        {job.department}
                      </span>
                      <button className={styles.applyBtn}>
                        Apply Now <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.openPosition}>
          <p>Don\'t see a role that fits? We\'re always looking for exceptional talent.</p>
          <button className={styles.speculativeBtn}>Send a Speculative Application</button>
        </div>
      </div>
    </section>
  );
}
