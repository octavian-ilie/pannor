import React from 'react';
import Illustration from './Illustration';

export default function ConnectedDevices(props) {
  return (
    <Illustration {...props}>
      <path d="M120 80L57 45m63 35 63-35m-63 35-63 38m63-38 63 38" stroke="var(--illustration-accent)" strokeDasharray="4 5" strokeWidth="2" />
      <rect x="94" y="56" width="52" height="48" rx="4" fill="var(--illustration-shade)" />
      <rect x="105" y="67" width="30" height="26" rx="2" fill="var(--illustration-paper)" />
      <path d="M101 51v5m12-5v5m14-5v5m12-5v5m-38 48v5m12-5v5m14-5v5m12-5v5m-50-47h5m-5 12h5m-5 13h5m52-25h5m-5 12h5m-5 13h5" />
      <circle cx="57" cy="45" r="19" fill="var(--illustration-paper)" />
      <path d="M47 45q10-10 20 0m-14 5q4-4 8 0" stroke="var(--illustration-accent)" />
      <circle cx="183" cy="45" r="19" fill="var(--illustration-paper)" />
      <path d="M174 38h18v14h-18zM178 43h10m-6 9v4" />
      <circle cx="57" cy="118" r="19" fill="var(--illustration-paper)" />
      <path d="M46 119h22v-12H46zm5 0v6m12-6v6m-21-6h30" />
      <circle cx="183" cy="118" r="19" fill="var(--illustration-paper)" />
      <path d="M176 122v-14h14v14m-17 0h20m-10 0v5" />
      <circle cx="120" cy="80" r="4" fill="var(--illustration-accent)" stroke="none" />
    </Illustration>
  );
}
