import React from 'react';
import smallBusiness from '../../img/illustrations/small-business.webp';
import enterprise from '../../img/illustrations/enterprise.webp';
import mobile from '../../img/illustrations/mobile.webp';
import internet from '../../img/illustrations/internet.webp';
import connectedDevices from '../../img/illustrations/connected-devices.webp';
import globalConnectivity from '../../img/illustrations/global-connectivity.webp';
import styles from './EditorialIllustration.module.css';

const illustrations = {
  smallBusiness: { src: smallBusiness, width: 1536, height: 1104 },
  enterprise: { src: enterprise, width: 1536, height: 1104 },
  mobile: { src: mobile, width: 768, height: 750 },
  internet: { src: internet, width: 768, height: 750 },
  connectedDevices: { src: connectedDevices, width: 768, height: 750 },
  globalConnectivity: { src: globalConnectivity, width: 768, height: 750 },
};

export default function EditorialIllustration({ name, alt = '', className = '' }) {
  const illustration = illustrations[name];

  if (!illustration) return null;

  return (
    <img {...illustration} alt={alt} className={`${styles.illustration} ${className}`} loading="lazy" decoding="async" />
  );
}
