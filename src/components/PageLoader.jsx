import React from 'react';
import DotReason from './DotReason';
import './PageLoader.css';

/**
 * Full-screen Night Shift loader with the dot-orb. Used as the route Suspense
 * fallback; public/index.html carries a static copy of the card as the
 * first-paint splash, so keep the two in step.
 */
function PageLoader({ label = 'Loading' }) {
  return (
    <div className="page-loader" role="status" aria-live="polite" aria-label={label}>
      <div className="page-loader__card">
        <DotReason className="page-loader__orb" aria-hidden="true" size={72} dotSize={3} density={10} tilt={20} backOpacity={0.18} />
        <span className="page-loader__tag">Stand by</span>
        <h2 className="page-loader__title">{label}</h2>
      </div>
    </div>
  );
}

export default PageLoader;
