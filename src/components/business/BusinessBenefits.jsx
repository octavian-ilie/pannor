import React from 'react';
import PageSection from '../reusable/PageSection';
import styles from './Business.module.css';

const benefits = [
  ['One connected business', 'Mobile, internet and communications in one place.'],
  ['Room to grow', 'Connectivity for the changing needs of your business.'],
  ['Made for the way you work', 'From the office to the road, keep your team in touch.'],
];

export default function BusinessBenefits() {
  return (
    <PageSection id="why-pannor" title="Less complexity. More possibilities." className={styles.benefits}>
      <div className={styles.benefitGrid}>
        {benefits.map(([title, description]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </PageSection>
  );
}
