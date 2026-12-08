import React from 'react';
import PageSection from '../reusable/PageSection';
import styles from './Business.module.css';

const benefits = [
  ['01', 'One connected business', 'Mobile, internet and communications in one place.'],
  ['02', 'Room to grow', 'Connectivity for the changing needs of your business.'],
  ['03', 'Made for the way you work', 'From the office to the road, keep your team in touch.'],
];

export default function BusinessBenefits() {
  return (
    <PageSection id="why-pannor" eyebrow="Why Pannor Business" title="Less complexity. More possibilities." className={styles.benefits}>
      <div className={styles.benefitGrid}>
        {benefits.map(([number, title, description]) => (
          <article key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </PageSection>
  );
}
