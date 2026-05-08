import { Quote } from 'lucide-react';
import styles from './TestimonialsSection.module.css';

type Testimonial = {
  name: string;
  role: string;
  initials: string;
  color: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechFlow Inc.',
    initials: 'SJ',
    color: '#c0392b',
    quote: 'RedLaunch transformed how we handle payments. We cut checkout abandonment by 40% within the first month. The integration was seamless and support was world-class.',
  },
  {
    name: 'Marcus Chen',
    role: 'CTO, Orbital Labs',
    initials: 'MC',
    color: '#8e44ad',
    quote: 'The developer experience is exceptional. We went from zero to production in under a week. The API is clean, the docs are thorough, and the team is incredibly responsive.',
  },
  {
    name: 'Priya Sharma',
    role: 'Founder, Bloom Commerce',
    initials: 'PS',
    color: '#27ae60',
    quote: 'We scaled from $10K to $2M monthly revenue while using RedLaunch. The platform never skipped a beat and the analytics gave us insights we never had before.',
  },
  {
    name: 'James Whitfield',
    role: 'VP Engineering, NovaSpark',
    initials: 'JW',
    color: '#d35400',
    quote: 'Security and compliance were our biggest concerns. RedLaunch handled all the heavy lifting — PCI DSS, GDPR, everything. Our auditors were impressed.',
  },
  {
    name: 'Aisha Okoye',
    role: 'Head of Product, Nimbus AI',
    initials: 'AO',
    color: '#2980b9',
    quote: 'The careers and hiring tools built into the platform helped us grow our team from 5 to 50 in six months. Incredible value for everything you get.',
  },
  {
    name: 'Lucas Fernandez',
    role: 'COO, Meridian Group',
    initials: 'LF',
    color: '#16a085',
    quote: 'Global payment support in 135+ currencies was a game-changer for our international expansion. We now sell in 28 countries with zero payment headaches.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className={`section ${styles.testimonialsSection}`} id="testimonials">
      <div className="container">
        <h2 className="section-title">Loved by <span className="accent">Thousands</span></h2>
        <p className="section-subtitle">Don't just take our word for it. Here's what our customers say.</p>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <Quote size={24} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
