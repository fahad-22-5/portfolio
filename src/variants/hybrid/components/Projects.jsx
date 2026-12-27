import React from 'react';
import SectionHead from './SectionHead';
import Arrow from './Arrow';
import PadShot from './PadShot';
import useReveal from '../useReveal';
import { paddock } from '../paddockData';
import { trackEvent } from '../../../utils/analytics';

// Side builds. One card per project, each linking to its own page.
export default function Projects() {
  const ref = useReveal();
  return (
    <section className="section section--alt" id="projects" ref={ref}>
      <div className="container">
        <SectionHead index="03" label="Built after hours" title="Side builds.">
          Things I make for myself when the warehouse is quiet.
        </SectionHead>

        <a
          href="/paddock"
          className="panel reveal"
          onClick={() => trackEvent('project_clicked', { project: 'paddock' })}
        >
          <div className="project__copy">
            <p className="meta">
              <span className="pill pill--accent">Project 01</span>
              <span className="pill pill--outline">Vibe-coded with Claude</span>
              <span>Windows · any browser</span>
            </p>
            <h3 className="panel__title">{paddock.name}</h3>
            <p className="project__tagline">{paddock.tagline}</p>
            <p className="panel__text">{paddock.short}</p>
            <p className="project__note">
              <strong>A vibe-coded project.</strong> I built it with Claude as my pair programmer: I owned the idea,
              the product decisions and the testing on real devices, and Claude wrote the code alongside me.
            </p>
            <ul className="chips project__chips">
              {paddock.stack.slice(0, 6).map((s) => <li className="chip" key={s}>{s}</li>)}
            </ul>
            <div className="panel__actions">
              <span className="btn btn--primary project__cta">See PadDock <Arrow /></span>
            </div>
          </div>
          <div className="project__visual">
            <PadShot src={paddock.shots.home.src} alt={paddock.shots.home.alt} />
          </div>
        </a>
      </div>
    </section>
  );
}
