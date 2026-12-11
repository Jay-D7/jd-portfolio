import { Suspense, useLayoutEffect } from 'react';
import Loader from 'react-loaders';
import { Outlet, useLocation } from 'react-router-dom';

import { Sidebar } from '../Sidebar/Sidebar';
import './Layout.scss';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Sidebar />
      <div className="page">
        <span className="tags top-tags">
          <span>&lt;/html&gt;</span>
          <span className="bottom-tag-html">&lt;body&gt;</span>
        </span>

        <Suspense
          fallback={
            <div role="status" aria-label="Loading page">
              <Loader type="ball-pulse" active />
            </div>
          }
        >
          <Outlet />
        </Suspense>

        <span className="tags bottom-tags">
          <span className="bottom-tag-html">&lt;/body&gt;</span>
          <span>&lt;/html&gt;</span>
        </span>
      </div>
    </div>
  );
};
