import { ArrowRight, Mail } from 'lucide-react';
import { useState } from 'react';
import styles from './CtaSection.module.css';

export default function CtaSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className={`section ${styles.ctaSection}`}>
      <div className={styles.gradientOrb} />
      <div className={`container ${styles.inner}`}>
        <div className={styles.eyebrow}>Start Today — It's Free</div>
        <h2 className={styles.title}>
          Ready to <span className={styles.titleAccent}>Launch?</span>
        </h2>
        <p className={styles.subtitle}>
          Join over 10,000 businesses that use RedLaunch to accept payments, manage teams, and grow faster.
        </p>

        {!submitted ? (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputWrap}>
              <Mail size={18} className={styles.inputIcon} />
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                className={styles.input}
                required
              />
            </div>
            <button type="submit" className={styles.submitBtn}>
              Get Started Free
              <ArrowRight size={17} />
            </button>
          </form>
        ) : (
          <div className={styles.successMsg}>
            🎉 You're on the list! We'll be in touch shortly.
          </div>
        )}

        <p className={styles.finePrint}>No credit card required. Free forever on the Starter plan.</p>
      </div>
    </section>
  );
}
