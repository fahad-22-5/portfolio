import React, { useRef, useState } from 'react';
import AsciiCanvas from '../ascii/AsciiCanvas';
import { photo } from '../ascii/photo';

// The staff badge photo. Point at it (or tap / press Enter) to see it as characters.
export default function BadgePhoto(props) {
  const img = useRef(null);
  const [over, setOver] = useState(false);
  const [kept, setKept] = useState(false);
  return (
    <button
      type="button"
      className="idcard__flip"
      aria-pressed={kept}
      aria-label="Show my photo as text characters"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOver(true)}
      onPointerLeave={() => setOver(false)}
      onClick={() => { setKept((k) => !k); setOver(false); }}
    >
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes in with the props */}
      <img ref={img} className="idcard__photo" {...props} />
      <AsciiCanvas scene={photo} live={{ img: img.current, on: over || kept }} size={5} />
    </button>
  );
}
