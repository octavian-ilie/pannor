import React from 'react';
import Illustration from './Illustration';

export default function Enterprise(props) {
  return (
    <Illustration {...props}>
      <path d="M17 138h206M76 138V31l48-19 38 20v106" />
      <path d="M76 31l48-19v126H76z" fill="var(--illustration-paper)" />
      <path d="M124 12l38 20v106h-38z" fill="var(--illustration-shade)" />
      <path d="M45 138V68l31-13v83z" fill="var(--illustration-shade)" />
      <path d="M162 76l32-12 21 12v62h-53z" fill="var(--illustration-paper)" />
      <path d="M194 64v74m-149-53 31-13m-31 28 31-13m-31 28 31-13M84 42l31-12m-31 28 31-12m-31 28 31-12m-31 28 31-12m-31 28 31-12m19-63 19 10m-19 6 19 10m-19 6 19 10m-19 6 19 10m-19 6 19 10m10-27 26-10m-26 27 26-10m-26 27 26-10m10-33 12 7m-12 10 12 7m-12 10 12 7" />
      <path d="M95 138v-25l17-6v31m26 0v-24l14 7v17" />
      <path d="M32 56C50 17 175 3 205 44" stroke="var(--illustration-accent)" strokeWidth="2.2" strokeDasharray="3 5" />
      <circle cx="32" cy="56" r="4" fill="var(--illustration-accent)" stroke="none" />
      <circle cx="205" cy="44" r="4" fill="var(--illustration-accent)" stroke="none" />
    </Illustration>
  );
}
