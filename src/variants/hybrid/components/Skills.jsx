import React, { useState } from 'react';
import SectionHead from './SectionHead';
import AsciiCanvas from '../ascii/AsciiCanvas';
import { server, database, conveyor, orb } from '../ascii/solids';
import useReveal from '../useReveal';
import { skillBins, softSkills } from '../data';

const ART = { server, database, conveyor, orb };
const noHover = typeof window !== 'undefined' && window.matchMedia?.('(hover: none)').matches;

// Each skill group is a hardware module; each skill is a status tile.
// Hovering a module brings its tiles online one after another and starts its object
// turning. Touch screens have no hover, so there it turns whenever it is in view.
function Module({ bin, i: order }) {
  const [on, setOn] = useState(false);
  return (
    <article
      className="module card reveal"
      style={{ '--i': order }}
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
    >
      <header className="module__head">
        <span className="module__tag">MOD-{bin.bin}</span>
        <span className="module__status">
          <span className="module__pulse" aria-hidden="true" />
          {bin.skills.length} online
        </span>
      </header>
      <div className="module__body">
        <div>
          <h3 className="module__title card__title">{bin.title}</h3>
          <ul className="module__tiles">
            {bin.skills.map((s, i) => (
              <li className="tile" key={s} style={{ '--n': i }}>
                <span className="tile__led" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <AsciiCanvas className="module__art" scene={ART[bin.art]} live={{ on: on || noHover }} size={7} />
      </div>
    </article>
  );
}

export default function Skills() {
  const ref = useReveal();
  return (
    <section className="section" id="skills" ref={ref}>
      <div className="container">
        <SectionHead index="04" label="Server room" title="What's running on the servers." />
        <div className="modules">
          {skillBins.map((bin, b) => (
            <Module bin={bin} i={b} key={bin.bin} />
          ))}
        </div>
        <div className="soft reveal">
          <span className="soft__label">Also known for</span>
          <ul className="chips">
            {softSkills.map((s) => <li className="chip" key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
