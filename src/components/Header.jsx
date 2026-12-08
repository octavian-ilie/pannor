import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useOnClickOutside } from './hooks';

import { 
  HeaderContainer, 
  PrivBusWrapper, 
  NavLink,
  TriggerLink,
  HeaderIconLink, 
  HeaderWrapper, 
  NavContainer, 
  LogoContainer, 
  BrandLogo, 
  IconsContainer 
} from './HeaderStyling';

import HeaderMobileMenu from './HeaderMobileMenu';
import PrivBusLink from './HeaderLinks';
import logo from '../img/pannor_transparent.png';
import { MyPannor } from './MyPannor';
import { SearchIcon } from './SearchIcon';

import MobileNavigation from './MobileNavigation';
import { businessLinks } from './business/businessNavigation';
import { device } from '../rules/device';
import './MobileMenu.css';

function Header() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const node = useRef();
  const toggle = useRef();
  const location = useLocation();
  const isBusiness = location.pathname === '/business' || location.pathname.startsWith('/business/');
  useOnClickOutside(node, () => setOpen(false));

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    setOpen(false);
    setMobileOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!mobileOpen) return;

    const media = window.matchMedia(device.laptop);
    const overflow = document.body.style.overflow;
    const content = node.current.nextElementSibling;
    const wasInert = content?.inert;
    if (content) content.inert = true;
    document.body.style.overflow = 'hidden';

    const onResize = () => {
      if (!media.matches) setMobileOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggle.current?.focus();
      }
    };

    media.addEventListener('change', onResize);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      if (content) content.inert = wasInert;
      media.removeEventListener('change', onResize);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <HeaderContainer ref={node} className={mobileOpen ? "mobile-navigation-open" : undefined}>
      <PrivBusWrapper>
        <PrivBusLink end to="/" onClick={closeMobileMenu}>Private</PrivBusLink>
        <PrivBusLink end to="/business" onClick={closeMobileMenu}>Business</PrivBusLink>
      </PrivBusWrapper>
      <HeaderWrapper className="header-bar">
        <NavContainer>
          {isBusiness ? businessLinks.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={closeMobileMenu}>{label}</NavLink>
          )) : <>
            <NavLink to="/shop" onClick={closeMobileMenu}>Shop</NavLink>
            <TriggerLink $open={open} onClick={() => setOpen(!open)}>Mobile</TriggerLink>
            <NavLink to="/landline" onClick={closeMobileMenu}>Internet & TV</NavLink>
            <NavLink to="/support" onClick={closeMobileMenu}>Support</NavLink>
          </>}
          <button
            type="button"
            className="menu-toggle"
            ref={toggle}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(value => !value)}
          >
            <span className="navicon" aria-hidden="true" />
          </button>
        </NavContainer>
        <LogoContainer>
          <Link to={isBusiness ? "/business" : "/"} onClick={closeMobileMenu}>
            <BrandLogo src={logo} alt="Pannor"/>
          </Link>
        </LogoContainer>
        <IconsContainer>
          {!isBusiness && <HeaderIconLink to="/search" onClick={closeMobileMenu}>
            <SearchIcon/>
          </HeaderIconLink>}
          <HeaderIconLink to="/signin" aria-label="My Pannor" onClick={closeMobileMenu}>
            <MyPannor/>
          </HeaderIconLink>
        </IconsContainer>
      </HeaderWrapper>
      {!isBusiness && <HeaderMobileMenu open={open} />}
      {mobileOpen && <div className="mobile-menu-backdrop" aria-hidden="true" onClick={closeMobileMenu} />}
      <MobileNavigation open={mobileOpen} onNavigate={closeMobileMenu} isBusiness={isBusiness} />
    </HeaderContainer>
  )
}

export default Header;
