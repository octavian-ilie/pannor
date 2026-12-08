import React from 'react';
import PageSection from '../reusable/PageSection';
import EditorialIllustration from '../illustrations/EditorialIllustration';
import styles from './Business.module.css';

const solutions = [
  { id: 'mobile', illustration: 'mobile', title: 'Business mobile', description: 'Keep your team connected wherever work takes them.' },
  { id: 'internet', illustration: 'internet', title: 'Business internet', description: 'A connected workplace, from the first call to the last upload.' },
  { id: 'telephony', illustration: 'globalConnectivity', title: 'Business telephony', description: 'Make it easier for customers and colleagues to reach you.' },
  { id: 'iot', illustration: 'connectedDevices', title: 'IoT & connectivity', description: 'Bring your devices, locations and operations together.' },
];

export default function BusinessSolutions() {
  return (
    <PageSection id="solutions" title="Everything your business needs to stay connected."
      description="Find the right connections for the way your team works." className={styles.solutions}>
      <div className={styles.solutionGrid}>
        {solutions.map(({ id, illustration, title, description }) => (
          <article className={styles.solution} id={id} key={id}>
            <EditorialIllustration name={illustration} />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </PageSection>
  );
}
