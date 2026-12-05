import React from 'react';

// A real PadDock screenshot in a tablet bezel.
export default function PadShot({ src, alt, className = '', eager = false }) {
  return (
    <figure className={`padshot ${className}`.trim()}>
      <div className="padshot__bezel">
        <img src={src} alt={alt} width="1770" height="1230" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
    </figure>
  );
}
