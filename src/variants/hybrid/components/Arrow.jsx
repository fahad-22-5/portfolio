import React from 'react';

// The one arrow used in buttons and links; nudges on hover (see .arrow in index.css).
export default function Arrow({ back = false }) {
  return (
    <svg className={`arrow ${back ? 'arrow--back' : ''}`.trim()} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
