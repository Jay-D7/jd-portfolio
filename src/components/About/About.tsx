import React, { useEffect, useMemo, useState } from 'react';
import Loader from 'react-loaders';

import {
  faCss3Alt,
  faGitAlt,
  faHtml5,
  faJsSquare,
  faReact,
  faSass,
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { dictionary } from '../../dictionary/dictionary';
import { AnimatedLetters } from '../AnimatedLetters/AnimatedLetters';
import './About.scss';

const cubeFaces = [
  { className: 'face1', icon: faSass },
  { className: 'face2', icon: faHtml5 },
  { className: 'face3', icon: faReact },
  { className: 'face4', icon: faJsSquare },
  { className: 'face5', icon: faCss3Alt },
  { className: 'face6', icon: faGitAlt },
];

export const About: React.FC = () => {
  const [letterClass, setLetterClass] = useState('text-animate');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1200);
  const comets = useMemo(
    () =>
      Array.from({ length: 3 }, () => {
        const animationDuration = 12 + Math.random() * 8;

        return {
          left: `${20 + Math.random() * 80}%`,
          top: `${20 + Math.random() * 80}%`,
          animationDelay: `${-Math.random() * animationDuration}s`,
          animationDuration: `${animationDuration}s`,
        };
      }),
    []
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1200);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLetterClass('text-animate-hover');
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <main
        className="container about-page"
        aria-labelledby="about-heading"
      >
        <div className="star-field" aria-hidden="true">
          <div className="stars"></div>
          <div className="stars2"></div>
          <div className="stars3"></div>
          {comets.map((comet, index) => (
            <div key={index} className="comet" style={comet} />
          ))}
        </div>

        <div className="text-zone">
          <h1 id="about-heading">
            <AnimatedLetters
              letterClass={letterClass}
              strArray={[...dictionary.aboutTitle]} // Use the correct key from the dictionary
              idx={10}
            />
          </h1>

          <p>{dictionary.aboutDescription}</p>
          <p>{dictionary.aboutDescription2}</p>
          <p>{dictionary.aboutDescription3}</p>
          <p>{dictionary.aboutOutsideWork}</p>
          <div className="tools-section">
            <h2>{dictionary.toolsTitle}</h2>
            <ul>
              {dictionary.tools.map(({ category, items }) => (
                <li key={category}>
                  <strong>{category}:</strong> {items.join(', ')}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="main-container">
          <div className="stage-cube-cont">
            <div className={isMobile ? 'cube-spinner-mobile' : 'cube-spinner'}>
              {cubeFaces.map((face, index) => (
                <div key={index} className={face.className}>
                  <FontAwesomeIcon icon={face.icon} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Loader type="ball-pulse" active />
    </>
  );
};
