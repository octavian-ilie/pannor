import React from 'react';
import Footer from '../Footer';

const navigation = [
  {
    title: 'Pannor Business',
    links: [
      { label: 'Business home', to: '/business' },
      { label: 'Why Pannor', to: '/business#why-pannor' },
      { label: 'Private', to: '/' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Business mobile', to: '/business#mobile' },
      { label: 'Business internet', to: '/business#internet' },
      { label: 'Business telephony', to: '/business#telephony' },
      { label: 'IoT & connectivity', to: '/business#iot' },
    ],
  },
  {
    title: 'Business types',
    links: [
      { label: 'Small business', to: '/business#small-business' },
      { label: 'Enterprise', to: '/business#enterprise' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Business support', to: '/business#business-support' },
      { label: 'My Pannor', to: '/signin' },
    ],
  },
];

export default function BusinessFooter() {
  return <Footer navigation={navigation} />;
}
