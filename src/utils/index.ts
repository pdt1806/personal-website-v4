import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin } from '@tabler/icons-react';

export const socialLinks = [
  {
    icon: IconBrandGithub,
    name: 'GitHub',
    to: 'https://github.com/pdt1806',
  },
  {
    icon: IconBrandLinkedin,
    name: 'LinkedIn',
    to: 'https://linkedin.com/in/benny-nguyen-dev/',
  },
  {
    icon: IconBrandInstagram,
    name: 'Instagram',
    to: 'https://instagram.com/benny_ng08/',
  },
  // {
  //   icon: IconBrandFacebook,
  //   name: 'Facebook',
  //   to: 'https://facebook.com/pdteggman/',
  // },
  // {
  //   icon: IconBrandX,
  //   name: 'X',
  //   to: 'https://x.com/pdteggman/',
  // },
];

export const scrollToSection = (id: string) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
};

export const getUTCOffset = (timeZone: string) => {
  const now = new Date();
  const tzDate = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'shortOffset',
  }).formatToParts(now);

  const offset = tzDate.find((part) => part.type === 'timeZoneName')?.value;
  return offset || 'UTC';
};
