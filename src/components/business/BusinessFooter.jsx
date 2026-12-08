import React from 'react';
import { Link } from 'react-router-dom';
import symbol from '../../img/pannor-symbol_color.svg';
import styles from './Business.module.css';

export default function BusinessFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <Link to="/business" aria-label="Pannor Business home"><img src={symbol} alt="" width="38" height="38" /></Link>
        <nav aria-label="Business footer">
          <Link to="/business#solutions">Solutions</Link>
          <Link to="/business#business-types">Business types</Link>
          <Link to="/business#business-support">Support</Link>
          <Link to="/">Private</Link>
        </nav>
        <p>Pannor is a demonstration website.</p>
      </div>
    </footer>
  );
}
