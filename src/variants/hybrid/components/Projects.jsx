import React from 'react';
import SectionHead from './SectionHead';
import PadShot from './PadShot';
import useReveal from '../useReveal';
import { paddock } from '../paddockData';
import { trackEvent } from '../../../utils/analytics';

// Side builds. One card per project, each linking to its own page.
export default function Projects() {
  const ref = useReveal();
  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        <SectionHead index="02" label="Built after hours" title="Side builds.">
          Things I make for myself when the warehouse is quiet.
        </SectionHead>

        <a
          href="/paddock"
          className="project reveal"
          onClick={() => trackEvent('project_clicked', { project: 'paddock' })}
        >
          <div className="project__copy">
            <p className="project__eyebrow">
              <span className="project__badge">Project 01</span>
              <span className="project__vibe">Vibe-coded with Claude</span>
              <span>Windows · any browser</span>
            </p>
            <h3 className="project__title">{paddock.name}</h3>
            <p className="project__tagline">{paddock.tagline}</p>
            <p className="project__text">{paddock.short}</p>
            <p className="project__note">
              <strong>A vibe-coded project.</strong> I built it with Claude as my pair programmer: I owned the idea,
              the product decisions and the testing on real devices, and Claude wrote the code alongside me.
            </p>
            <ul className="chips project__chips">
              {paddock.stack.slice(0, 6).map((s) => <li className="chip" key={s}>{s}</li>)}
            </ul>
            <span className="project__cta">
              See PadDock
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </span>
          </div>
          <div className="project__visual">
            <PadShot src={paddock.shots.home.src} alt={paddock.shots.home.alt} />
          </div>
        </a>
      </div>
    </section>
  );
}
