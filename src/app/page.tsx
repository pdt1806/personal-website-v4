import { ViewTransition } from 'react';
import Home from '../views/Home';

export default function HomePage() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>
        <Home />
      </div>
    </ViewTransition>
  );
}
