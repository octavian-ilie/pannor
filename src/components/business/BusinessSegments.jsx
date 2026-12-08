import React from 'react';
import { Link } from 'react-router-dom';
import PageSection from '../reusable/PageSection';
import EditorialIllustration from '../illustrations/EditorialIllustration';
import styles from './Business.module.css';

const segments = [
  { id: 'small-business', illustration: 'smallBusiness', title: 'Small business', description: 'For independent professionals and growing teams. Discover straightforward connectivity that fits the way you work.' },
  { id: 'enterprise', illustration: 'enterprise', title: 'Enterprise', description: 'For larger organizations with multiple teams and locations. Bring your people and operations together with connected solutions.' },
];

export default function BusinessSegments() {
  return (
    <PageSection id="business-types" title="Your size. Your ambition."
      className={styles.segments}>
      <div className={styles.segmentGrid}>
        {segments.map(({ id, illustration, title, description }) => (
          <article key={id} id={id} className={styles.segment}>
            <div className={styles.segmentArt}><EditorialIllustration name={illustration} /></div>
            <div className={styles.segmentCopy}>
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
