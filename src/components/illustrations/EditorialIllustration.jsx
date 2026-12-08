import React from 'react';
import smallBusiness from '../../img/illustrations/small-business.svg';
import enterprise from '../../img/illustrations/enterprise.svg';
import mobile from '../../img/illustrations/mobile.svg';
import internet from '../../img/illustrations/internet.svg';
import connectedDevices from '../../img/illustrations/connected-devices.svg';
import globalConnectivity from '../../img/illustrations/global-connectivity.svg';
import styles from './EditorialIllustration.module.css';

const illustrations = {
  smallBusiness: { src: smallBusiness, width: 768, height: 552 },
  enterprise: { src: enterprise, width: 768, height: 552 },
  mobile: { src: mobile, width: 384, height: 375 },
  internet: { src: internet, width: 384, height: 375 },
  connectedDevices: { src: connectedDevices, width: 384, height: 375 },
  globalConnectivity: { src: globalConnectivity, width: 384, height: 375 },
};

export default function EditorialIllustration({ name, alt = '', className = '' }) {
  const illustration = illustrations[name];

  if (!illustration) return null;

  return (
    <img {...illustration} alt={alt} className={`${styles.illustration} ${className}`} loading="lazy" decoding="async" />
  );
}
