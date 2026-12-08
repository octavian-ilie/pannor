import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import defaultTitle from '../rules/defaultTitle';
import BusinessHero from '../components/business/BusinessHero';
import BusinessSolutions from '../components/business/BusinessSolutions';
import BusinessSegments from '../components/business/BusinessSegments';
import BusinessBenefits from '../components/business/BusinessBenefits';
import BusinessContact from '../components/business/BusinessContact';
import BusinessFooter from '../components/business/BusinessFooter';

export default function Business() {
  const { hash, key } = useLocation();

  useEffect(() => {
    document.title = defaultTitle + 'Business connectivity';
    const frame = requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
      } else {
        window.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, key]);

  return (
    <>
      <main>
        <BusinessHero />
        <BusinessSolutions />
        <BusinessSegments />
        <BusinessBenefits />
        <BusinessContact />
      </main>
      <BusinessFooter />
    </>
  );
}
