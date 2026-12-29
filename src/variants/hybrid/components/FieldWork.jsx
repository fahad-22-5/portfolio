import React, { useEffect, useRef, useState } from 'react';
import SectionHead from './SectionHead';
import AsciiCanvas from '../ascii/AsciiCanvas';
import { globe, distanceKm } from '../ascii/globe';
import useReveal from '../useReveal';
import { fieldReports, fieldHome, deployLoop } from '../data';

const PINS = [fieldHome, ...fieldReports.filter((f) => f.geo).map((f) => f.geo)];

function Report({ rows }) {
  return (
    <dl className="field-report">
      {rows.map(([k, v], n) => (
        <div key={k} style={{ '--n': n }}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

// Forward deployed work: each deployment as a field report next to a globe that
// turns to wherever the report you are reading (or pointing at) happened.
export default function FieldWork() {
  const ref = useReveal();
  const listRef = useRef(null);
  const [reading, setReading] = useState(0);
  const [pointed, setPointed] = useState(null);

  useEffect(() => {
    const cards = [...listRef.current.children];
    if (typeof IntersectionObserver === 'undefined') return undefined;
    // On small screens the globe sits above the reports, so it tours them by itself.
    if (window.matchMedia('(max-width: 900px)').matches) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
      const id = setInterval(() => setReading((r) => (r + 1) % cards.length), 5000);
      return () => clearInterval(id);
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setReading(cards.indexOf(e.target)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const to = fieldReports[pointed ?? reading].geo || fieldHome;
  const km = Math.round(distanceKm(fieldHome, to) / 10) * 10;

  return (
    <section className="section" id="field" ref={ref}>
      <div className="container">
        <SectionHead index="02" label="Field work" title="I go where the system goes.">
          Writing the code is half of it. The other half is standing next to the people who run it until it works.
        </SectionHead>

        <div className="field-map">
          <div className="field-map__reports" ref={listRef}>
            {fieldReports.map((f, i) => (
              <article
                className={`${f.stat ? 'panel field-lead' : 'card'} field-card reveal`}
                key={f.place}
                onMouseEnter={() => setPointed(i)}
                onMouseLeave={() => setPointed(null)}
              >
                <p className="meta">
                  <span className={`pill ${f.stat ? 'pill--accent' : ''}`}>{f.mode}</span>
                  <span>{f.client}</span>
                </p>
                <h3 className={f.stat ? 'panel__title' : 'field-card__title'}>{f.place}</h3>
                <Report rows={f.report} />
                {f.stat && (
                  <div className="field-ticket">
                    <span className="field-ticket__stamp" aria-hidden="true">Live</span>
                    <p className="field-ticket__stat">{f.stat}</p>
                    <p className="field-ticket__label">{f.statLabel}</p>
                  </div>
                )}
                <ul className="chips">
                  {f.tags.map((t) => <li className="chip" key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <figure className="field-map__globe reveal">
            <AsciiCanvas scene={globe} live={{ pins: PINS, home: fieldHome, to }} size={9} draggable />
            <figcaption className="meta">
              <span className="pill">{fieldHome.name}</span>
              {km > 0 ? <span>→ {to.name} · {km.toLocaleString('en-US')} km from my desk</span> : <span>India · home ground</span>}
            </figcaption>
          </figure>
        </div>

        <h3 className="sub reveal">How I run a deployment</h3>
        <ol className="field-loop">
          {deployLoop.map((s, i) => (
            <li className="field-loop__stop reveal" key={s.title} style={{ '--i': i }}>
              <h4 className="card__title">{s.title}</h4>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
