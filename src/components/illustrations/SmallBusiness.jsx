import React from 'react';
import Illustration from './Illustration';

export default function SmallBusiness(props) {
  return (
    <Illustration {...props}>
      <path d="M23 137h194M48 137V65h128v72" />
      <path d="M176 65l21 12v60h-21" fill="var(--illustration-shade)" />
      <path d="M49 65V43h126v22" fill="var(--illustration-paper)" />
      <path d="M175 43l21 12v22l-21-12" fill="var(--illustration-shade)" />
      <path d="M43 66h139l12 24H32z" fill="var(--illustration-paper)" />
      <path d="M59 66L52 90h20l5-24m17 0-2 24h20V66m17 0 2 24h20l-5-24m17 0 8 24h23l-12-24" fill="var(--illustration-accent)" stroke="none" />
      <path d="M32 90h162M48 90v47M175 90v47" />
      <path d="M61 101h57v26H61z" fill="var(--illustration-shade)" />
      <path d="M89 101v26m-28-13h57M132 137v-36h28v36m-7-18h1M77 55h69" />
      <path d="M13 137h15m-7 0v-19m-9 2c0-9 9-17 9-17s10 8 10 17c0 7-19 7-19 0z" fill="var(--illustration-shade)" />
      <path d="M161 31q15-16 30 0m-23 6q8-9 16 0" stroke="var(--illustration-accent)" strokeWidth="2.4" />
      <circle cx="176" cy="43" r="2.5" fill="var(--illustration-accent)" stroke="none" />
    </Illustration>
  );
}
