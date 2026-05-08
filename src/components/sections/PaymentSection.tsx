import { ShieldCheck, CreditCard, Globe, Lock } from 'lucide-react';
import styles from './PaymentSection.module.css';

type Gateway = {
  name: string;
  description: string;
  color: string;
  letter: string;
};

const gateways: Gateway[] = [
  {
    name: 'Stripe',
    description: 'Accept cards, wallets, ACH, and local payment methods worldwide with developer-friendly APIs.',
    color: '#635bff',
    letter: 'S',
  },
  {
    name: 'PayPal',
    description: 'Reach over 400 million PayPal users globally with one-click checkout and buyer protection.',
    color: '#003087',
    letter: 'P',
  },
  {
    name: 'Square',
    description: 'Unified in-person and online payments with powerful POS, invoicing, and inventory tools.',
    color: '#3e4348',
    letter: 'Sq',
  },
  {
    name: 'Braintree',
    description: 'A PayPal service offering card, PayPal, Venmo, and crypto acceptance in one integration.',
    color: '#1a73e8',
    letter: 'B',
  },
  {
    name: 'Razorpay',
    description: 'India\'s leading payment gateway with UPI, NEFT, netbanking, cards and wallet support.',
    color: '#3395FF',
    letter: 'R',
  },
  {
    name: 'Adyen',
    description: 'Enterprise-grade global payments platform trusted by Spotify, Uber, and Microsoft.',
    color: '#0abf53',
    letter: 'A',
  },
];

const trustItems = [
  { icon: <ShieldCheck size={20} />, label: 'PCI DSS Compliant' },
  { icon: <CreditCard size={20} />, label: '3D Secure 2.0' },
  { icon: <Globe size={20} />, label: '135+ Currencies' },
  { icon: <Lock size={20} />, label: 'AES-256 Encryption' },
];

export default function PaymentSection() {
  return (
    <section className={`section ${styles.paymentSection}`} id="payments">
      <div className="container">
        <h2 className="section-title">Flexible <span className="accent">Payment Gateways</span></h2>
        <p className="section-subtitle">
          Integrate with the world's leading payment processors in minutes. Accept payments globally with zero friction.
        </p>

        <div className={styles.grid}>
          {gateways.map((gw) => (
            <div key={gw.name} className={styles.card}>
              <div className={styles.logoCircle} style={{ background: gw.color }}>
                <span className={styles.logoLetter}>{gw.letter}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardName}>{gw.name}</h3>
                <p className={styles.cardDesc}>{gw.description}</p>
              </div>
              <button className={styles.connectBtn}>Connect</button>
            </div>
          ))}
        </div>

        <div className={styles.trustBar}>
          {trustItems.map((t, i) => (
            <div key={i} className={styles.trustItem}>
              <span className={styles.trustIcon}>{t.icon}</span>
              <span className={styles.trustLabel}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
