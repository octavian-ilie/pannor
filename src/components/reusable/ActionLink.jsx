import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ActionLink.module.css';

export default function ActionLink({ to, children, variant = 'primary', arrow = false }) {
  return (
    <Link to={to} className={styles[variant]}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </Link>
  );
}
