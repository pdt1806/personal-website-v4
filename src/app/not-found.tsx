import { ViewTransition } from 'react';
import { Error404 } from '../views/404';

export default function NotFound() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>
        <Error404 />
      </div>
    </ViewTransition>
  );
}
