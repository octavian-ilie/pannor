import React from 'react';
import Illustration from './Illustration';

export default function Mobile(props) {
  return (
    <Illustration {...props}>
      <path d="M46 139h148" />
      <rect x="79" y="18" width="78" height="121" rx="9" fill="var(--illustration-paper)" />
      <rect x="85" y="29" width="66" height="94" rx="2" fill="var(--illustration-shade)" />
      <path d="M108 24h20m-16 107h12" />
      <path d="M98 91l12-12 12 7 17-22" stroke="var(--illustration-accent)" strokeWidth="2.5" />
      <path d="M129 64h10v10" stroke="var(--illustration-accent)" />
      <path d="M141 93h34l15 15v24h-49z" fill="var(--illustration-paper)" />
      <rect x="150" y="105" width="22" height="18" rx="3" fill="var(--illustration-accent)" />
      <path d="M157 105v18m8-18v18m-15-9h22" />
      <path d="M161 42q13-13 26 0m-19 6q6-6 12 0" stroke="var(--illustration-accent)" strokeWidth="2.3" />
      <circle cx="174" cy="54" r="2" fill="var(--illustration-accent)" stroke="none" />
    </Illustration>
  );
}
