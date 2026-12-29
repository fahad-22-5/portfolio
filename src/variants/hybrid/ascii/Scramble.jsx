import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = '#%*+=:@$<>/|';

// Heading text that resolves out of random characters the first time it is seen.
// The real letters stay in the layout throughout, so nothing reflows.
export default function Scramble({ text, delay = 260 }) {
  const ref = useRef(null);
  const [frame, setFrame] = useState(-1); // -1 = plain text

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return undefined;
    let id = 0;
    let wait = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      wait = setTimeout(() => {
        const start = performance.now();
        setFrame(0);
        id = setInterval(() => {
          const f = (performance.now() - start) / 45;
          if (f > 22) { clearInterval(id); setFrame(-1); } else setFrame(f);
        }, 45);
      }, delay);
    }, { rootMargin: '0px 0px -40px 0px' });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(wait); clearInterval(id); };
  }, [delay]);

  if (frame < 0) return <span ref={ref}>{text}</span>;
  const words = text.split(' ');
  let n = 0;
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <React.Fragment key={`${word}-${w}`}>
            {w > 0 && ' '}
            <span className="scr__word">
              {[...word].map((c, i) => {
                const at = n; n += 1;
                const done = frame > 4 + (at / text.length) * 16;
                return done
                  ? <span key={i}>{c}</span> // eslint-disable-line react/no-array-index-key
                  : <span key={i} className="scr__c" data-g={GLYPHS[Math.floor(Math.random() * GLYPHS.length)]}>{c}</span>; // eslint-disable-line react/no-array-index-key
              })}
            </span>
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}
