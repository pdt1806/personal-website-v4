import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import About from '../../views/About';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>
        <About />
      </div>
    </ViewTransition>
  );
}
