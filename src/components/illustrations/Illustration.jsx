import React from 'react';
import styles from './Illustration.module.css';

export default function Illustration({ children, className = '', viewBox = '0 0 240 160' }) {
  return (
    <svg className={`${styles.illustration} ${className}`} viewBox={viewBox}
      aria-hidden="true" focusable="false" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
