import { ActionIcon } from '@mantine/core';
import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin } from '@tabler/icons-react';

const socialLinks = [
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
    to: 'https://instagram.com/benny_ng08',
  },
];

export default function SocialLinks({
  color,
  size,
  variant,
  style,
  page,
  className,
  stroke,
}: {
  color: string;
  size: number | string;
  variant: string;
  style?: React.CSSProperties;
  page: string;
  stroke?: number;
  className?: string;
}) {
  const icons = socialLinks.map((link) => (
    <ActionIcon
      key={`${link.name}_${page}`}
      aria-label={link.name}
      size={size}
      variant={variant}
      component="a"
      href={link.to}
      target="_blank"
      rel="noopener noreferrer me"
      c={color}
      color={color}
      className={className}
      style={{ cursor: 'pointer' }}
    >
      <link.icon stroke={stroke ?? 1.5} style={style} />
    </ActionIcon>
  ));

  return <>{icons}</>;
}
