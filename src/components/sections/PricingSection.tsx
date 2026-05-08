import { Check } from 'lucide-react';
import styles from './PricingSection.module.css';

type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
  cta: string;
};

const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Perfect for individuals and small projects just getting started.',
    features: ['Up to 3 projects', '5GB storage', 'Basic analytics', 'Email support', 'API access'],
    highlighted: false,
    cta: 'Start Free',
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/month',
    description: 'For growing teams that need more power and collaboration tools.',
    features: ['Unlimited projects', '50GB storage', 'Advanced analytics', 'Priority support', 'Custom domain', 'Team collaboration', 'Payment integrations'],
    highlighted: true,
    badge: 'Most Popular',
    cta: 'Get Started',
  },
  {
    name: 'Enterprise',
    price: '$199',
    period: '/month',
    description: 'For large organizations with advanced security and compliance needs.',
    features: ['Unlimited everything', '1TB storage', 'Custom analytics', 'Dedicated support', 'SSO & SAML', 'SLA guarantee', 'Custom contracts', 'On-premise option'],
    highlighted: false,
    cta: 'Contact Sales',
  },
];

export default function PricingSection() {
  return (
    <section className={`section ${styles.pricingSection}`} id="pricing">
      <div className="container">
        <h2 className="section-title">Simple, Transparent <span className="accent">Pricing</span></h2>
        <p className="section-subtitle">No hidden fees. No surprises. Start free and scale as you grow.</p>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`${styles.card} ${plan.highlighted ? styles.highlighted : ''}`}
            >
              {plan.badge && (
                <div className={styles.badge}>{plan.badge}</div>
              )}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>
              <p className={styles.description}>{plan.description}</p>
              <ul className={styles.featureList}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.featureItem}>
                    <span className={styles.checkIcon}><Check size={15} /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`${styles.ctaBtn} ${plan.highlighted ? styles.ctaBtnHighlighted : ''}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
