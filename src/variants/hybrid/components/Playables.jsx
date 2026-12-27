import React from 'react';
import SectionHead from './SectionHead';
import useReveal from '../useReveal';
import { playables } from '../data';
import { trackEvent } from '../../../utils/analytics';

const Play = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
);

// Live top-down preview of the rover running a mission.
const RoverArena = () => (
  <svg viewBox="0 0 400 260" className="game__arena" aria-hidden="true">
    <g className="ga-grid">
      {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="260" />)}
      {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} />)}
    </g>
    <g className="ga-racks">
      <rect x="100" y="96" width="200" height="22" rx="3" />
      <rect x="100" y="142" width="200" height="22" rx="3" />
    </g>
    <g className="ga-node ga-node--cache"><circle cx="70" cy="70" r="7" /></g>
    <g className="ga-node ga-node--module"><circle cx="70" cy="190" r="7" /></g>
    <g className="ga-tower">
      <circle cx="330" cy="70" r="20" className="ga-tower__ring" />
      <circle cx="330" cy="70" r="9" className="ga-tower__core" />
    </g>
    <g className="ga-rover">
      <rect x="-13" y="-10" width="26" height="20" rx="5" className="ga-rover__body" />
      <rect x="5" y="-6" width="6" height="12" rx="2" className="ga-rover__nose" />
    </g>
  </svg>
);

const SCREENS = {
  warehouse: <RoverArena />,
  cafe: <img className="game__photo" src="/images/playables/cafe.webp" alt="" width="1200" height="780" decoding="async" />,
};

// The games on this site, side by side: an arcade-style screen each, then what you do in it.
export default function Playables() {
  const ref = useReveal();
  return (
    <section className="section" id="play" ref={ref}>
      <div className="container">
        <SectionHead index="1UP" label="Bonus level" title="Playables.">
          Don't just read it. Two 3D games I built, both playable right here in your browser.
        </SectionHead>

        <div className="playables">
          {playables.map((g, i) => {
            const track = (target) => () => trackEvent(g.event, { from: 'playables', target });
            return (
              <article className="panel playable reveal" key={g.id} style={{ '--i': i }}>
                <a href={g.url} className={`game__screen game__screen--${g.id}`} aria-label={`${g.cta} (${g.kind})`} onClick={track('screen')}>
                  <div className="game__hud">
                    <span><span className="game__rec" aria-hidden="true" /> {g.hud[0]}</span>
                    <span>{g.hud[1]}</span>
                  </div>
                  {SCREENS[g.id]}
                  <span className="game__screen-cta">Press start ▶</span>
                </a>
                <div className="playable__copy">
                  <p className="meta">
                    <span className="pill pill--accent">{g.kind}</span>
                    <span>{g.input}</span>
                  </p>
                  <h3 className="panel__title">{g.title}</h3>
                  <p className="panel__text">{g.text}</p>
                  <ul className="game__features">
                    {g.features.map((f, n) => <li key={f}><span>{String(n + 1).padStart(2, '0')}</span>{f}</li>)}
                  </ul>
                  <div className="panel__actions">
                    <a href={g.url} className="btn btn--primary" onClick={track('button')}><Play /> {g.cta}</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
