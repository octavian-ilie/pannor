import React from 'react';
import ActionLink from '../reusable/ActionLink';
import hero from '../../img/business/hero.webp';
import styles from './Business.module.css';

export default function BusinessHero() {
  return (
    <section className={styles.hero} aria-labelledby="business-title">
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}><span /> Pannor Business</p>
          <h1 id="business-title">Better connected.<br />Better together.</h1>
          <p>From your first employee to your next big idea. Keep your people, places and possibilities connected.</p>
          <ActionLink to="/business#solutions" arrow>Explore our solutions</ActionLink>
        </div>
        <div className={styles.heroMedia}>
          <img src={hero} alt="" width="1599" height="900" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
