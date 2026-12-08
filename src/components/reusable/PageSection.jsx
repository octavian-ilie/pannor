import React from 'react';
import styles from './PageSection.module.css';

export default function PageSection({ id, title, description, children, className = '' }) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <div className={styles.container}>
        {title && (
          <header className={styles.heading}>
            <h2>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
