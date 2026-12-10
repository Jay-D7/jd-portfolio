import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

import 'loaders.css/loaders.min.css';

import './App.scss';
import { Layout } from './components/Layout/Layout';

const About = lazy(() =>
  import('./components/About/About').then(({ About }) => ({ default: About }))
);
const Contact = lazy(() =>
  import('./components/Contact/Contact').then(({ Contact }) => ({
    default: Contact,
  }))
);
const Home = lazy(() =>
  import('./components/Home/Home').then(({ Home }) => ({ default: Home }))
);
const Portfolio = lazy(() =>
  import('./components/Portfolio/Portfolio').then(({ Portfolio }) => ({
    default: Portfolio,
  }))
);

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
