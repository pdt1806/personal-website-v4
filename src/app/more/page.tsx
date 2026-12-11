import type { Metadata } from 'next';
import MoreAboutMe from '../../views/MoreAboutMe';

export const metadata: Metadata = {
  title: 'More About Me',
};

export default function MorePage() {
  return <MoreAboutMe />;
}
