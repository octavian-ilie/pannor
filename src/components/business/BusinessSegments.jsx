import React from 'react';
import { Link } from 'react-router-dom';
import PageSection from '../reusable/PageSection';
import SmallBusiness from '../illustrations/SmallBusiness';
import Enterprise from '../illustrations/Enterprise';
import styles from './Business.module.css';

const segments = [
  { Illustration: SmallBusiness, label: 'Small business', title: 'Big ambitions start small.', description: 'For independent professionals and growing teams. Discover straightforward connectivity that fits the way you work.' },
  { Illustration: Enterprise, label: 'Enterprise', title: 'Built for what comes next.', description: 'For larger organizations with multiple teams and locations. Bring your people and operations together with connected solutions.' },
];

export default function BusinessSegments() {
  return (
    <PageSection id="business-types" eyebrow="For every business" title="Your size. Your ambition."
      className={styles.segments}>
      <div className={styles.segmentGrid}>
        {segments.map(({ Illustration, label, title, description }) => (
          <article key={label} className={styles.segment}>
            <div className={styles.segmentArt}><Illustration /></div>
            <div className={styles.segmentCopy}>
              <p className={styles.segmentLabel}>{label}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className={styles.textLink} to="/business#solutions">Explore solutions <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </div>
    </PageSection>
  );
}
