import React from 'react';
import Illustration from './Illustration';

export default function Internet(props) {
  return (
    <Illustration {...props}>
      <path d="M40 132h160M68 99V59m104 40V59" />
      <rect x="49" y="94" width="142" height="34" rx="5" fill="var(--illustration-paper)" />
      <path d="M49 110h142m-131 18v4m120-4v4" />
      <circle cx="63" cy="119" r="2.5" fill="var(--illustration-accent)" stroke="none" />
      <path d="M75 119h13m7 0h13m48 0h22" />
      <path d="M81 57q39-38 78 0M94 70q26-26 52 0m-39 12q13-13 26 0" stroke="var(--illustration-accent)" strokeWidth="2.5" />
      <circle cx="120" cy="91" r="3.5" fill="var(--illustration-accent)" stroke="none" />
    </Illustration>
  );
}
