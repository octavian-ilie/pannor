import React from 'react';
import PageSection from '../reusable/PageSection';
import Mobile from '../illustrations/Mobile';
import Internet from '../illustrations/Internet';
import Telephony from '../illustrations/Telephony';
import ConnectedDevices from '../illustrations/ConnectedDevices';
import styles from './Business.module.css';

const solutions = [
  { id: 'mobile', Illustration: Mobile, title: 'Business mobile', description: 'Keep your team connected wherever work takes them.' },
  { id: 'internet', Illustration: Internet, title: 'Business internet', description: 'A connected workplace, from the first call to the last upload.' },
  { id: 'telephony', Illustration: Telephony, title: 'Business telephony', description: 'Make it easier for customers and colleagues to reach you.' },
  { id: 'iot', Illustration: ConnectedDevices, title: 'IoT & connectivity', description: 'Bring your devices, locations and operations together.' },
];

export default function BusinessSolutions() {
  return (
    <PageSection id="solutions" eyebrow="Our solutions" title="Everything your business needs to stay connected."
      description="Find the right connections for the way your team works." className={styles.solutions}>
      <div className={styles.solutionGrid}>
        {solutions.map(({ id, Illustration, title, description }) => (
          <article className={styles.solution} id={id} key={id}>
            <Illustration />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </PageSection>
  );
}
