import React from 'react';
import Illustration from './Illustration';

export default function Telephony(props) {
  return (
    <Illustration {...props}>
      <path d="M41 133h158" />
      <path d="M56 126l15-70h104l15 70z" fill="var(--illustration-shade)" />
      <path d="M56 126h134v7H56z" fill="var(--illustration-paper)" />
      <path d="M74 61h26v58H74z" fill="var(--illustration-paper)" />
      <path d="M70 58q0-9 9-9h16q9 0 9 9v13H70zm0 48h34v13q0 8-8 8H78q-8 0-8-8z" fill="var(--illustration-paper)" />
      <rect x="118" y="66" width="44" height="22" rx="2" fill="var(--illustration-paper)" />
      <path d="M125 77h29m-32 23h5m10 0h5m10 0h5m-35 10h5m10 0h5m10 0h5m-35 10h5m10 0h5m10 0h5" />
      <path d="M125 45q17-18 34 0m-22 5q5-6 11 0" stroke="var(--illustration-accent)" strokeWidth="2.5" />
    </Illustration>
  );
}
