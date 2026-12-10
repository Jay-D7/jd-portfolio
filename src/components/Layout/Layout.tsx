import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Loader from 'react-loaders';

import { Sidebar } from '../Sidebar/Sidebar';
import './Layout.scss';

export const Layout: React.FC = () => {
  return (
    <div className="app">
      <Sidebar />
      <div className="page">
        <span className="tags top-tags">
          <span>&lt;/html&gt;</span>
          <span className="bottom-tag-html">&lt;body&gt;</span>
        </span>

        <Suspense fallback={<Loader type="cube-transition" active />}>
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
