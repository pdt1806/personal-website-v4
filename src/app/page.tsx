import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import Home from '../views/Home';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>
        <Home />
      </div>
    </ViewTransition>
  );
}
