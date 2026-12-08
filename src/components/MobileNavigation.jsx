import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { mobileGroups } from './mobileGroups';
import { businessLinks } from './business/businessNavigation';

function MobileNavigation({ open, onNavigate, isBusiness }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!open) setExpanded(false);
  }, [open]);

  return (
    <nav id="mobile-navigation" aria-label="Mobile navigation" inert={!open} className={open ? 'is-open' : ''}>
      <div className="mobile-audience">
        <NavLink end to="/" onClick={onNavigate}>Private</NavLink>
        <NavLink end to="/business" onClick={onNavigate}>Business</NavLink>
      </div>
      {isBusiness ? <>
        {businessLinks.map(([label, path]) => (
          <Link key={path} className="mobile-nav-row" to={path} onClick={onNavigate}>{label} <span className="nav-chevron" /></Link>
        ))}
        <Link className="mobile-nav-row" to="/signin" onClick={onNavigate}>My Pannor <span className="nav-chevron" /></Link>
      </> : <>
        <Link className="mobile-nav-row" to="/shop" onClick={onNavigate}>Shop <span className="nav-chevron" /></Link>
        <button type="button" className="mobile-nav-row" aria-expanded={expanded} aria-controls="mobile-submenu" onClick={() => setExpanded(value => !value)}>
          Mobile <span className="nav-chevron" />
        </button>
        <div id="mobile-submenu" hidden={!expanded}>
          {mobileGroups.map(({ title, links }) => (
            <section key={title} className="mobile-nav-group">
              <h3>{title}</h3>
              {links.map(([label, path]) => <Link key={path} to={path} onClick={onNavigate}>{label}</Link>)}
            </section>
          ))}
        </div>
        <Link className="mobile-nav-row" to="/landline" onClick={onNavigate}>Internet &amp; TV <span className="nav-chevron" /></Link>
        <Link className="mobile-nav-row" to="/support" onClick={onNavigate}>Support <span className="nav-chevron" /></Link>
        <Link className="mobile-nav-row" to="/signin" onClick={onNavigate}>My Pannor <span className="nav-chevron" /></Link>
        <div className="mobile-quick-links">
          <Link to="/pay" onClick={onNavigate}>Pay your invoice</Link>
          <Link to="/topup" onClick={onNavigate}>Top up</Link>
        </div>
      </>}
    </nav>
  );
}

export default MobileNavigation;
