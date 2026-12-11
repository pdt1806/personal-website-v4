import { ActionIcon } from '@mantine/core';
import { socialLinks } from '../../utils';

export default function SocialLinks({
  color,
  size,
  variant,
  style,
  page,
  className,
}: {
  color: string;
  size: number | string;
  variant: string;
  style?: React.CSSProperties;
  page: string;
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
      rel="noopener noreferrer"
      c={color}
      color={color}
      className={className}
    >
      <link.icon stroke={1.5} style={style} />
    </ActionIcon>
  ));

  return <>{icons}</>;
}
