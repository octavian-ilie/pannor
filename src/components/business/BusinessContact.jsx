import React from 'react';
import ActionLink from '../reusable/ActionLink';
import PageSection from '../reusable/PageSection';
import styles from './Business.module.css';

export default function BusinessContact() {
  return (
    <PageSection id="business-support" className={styles.contact}>
      <div className={styles.contactInner}>
        <div>
          <p className={styles.kicker}><span /> Let's get connected</p>
          <h2>Ready for what's next?</h2>
          <p>Explore the possibilities for your business, or visit My Pannor.</p>
        </div>
        <div className={styles.contactActions}>
          <ActionLink to="/business#solutions" arrow>Explore solutions</ActionLink>
          <ActionLink to="/signin" variant="secondary">My Pannor</ActionLink>
        </div>
      </div>
    </PageSection>
  );
}
