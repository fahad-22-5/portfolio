import React from 'react';
import SectionHead from './SectionHead';
import useReveal from '../useReveal';
import { fieldReports, deployLoop } from '../data';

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

// Forward deployed work: one featured go-live, the other deployments as cards,
// then the loop every deployment follows.
export default function FieldWork() {
  const ref = useReveal();
  const [lead, ...others] = fieldReports;
  return (
    <section className="section" id="field" ref={ref}>
      <div className="container">
        <SectionHead index="02" label="Field work" title="I go where the system goes.">
          Writing the code is half of it. The other half is standing next to the people who run it until it works.
        </SectionHead>

        <article className="panel field-lead reveal">
          <div>
            <p className="meta">
              <span className="pill pill--accent">{lead.mode}</span>
              <span>{lead.client}</span>
            </p>
            <h3 className="panel__title">{lead.place}</h3>
            <Report rows={lead.report} />
          </div>
          <div className="field-ticket">
            <span className="field-ticket__stamp" aria-hidden="true">Live</span>
            <p className="field-ticket__k">Time on the floor</p>
            <p className="field-ticket__stat">{lead.stat}</p>
            <p className="field-ticket__label">{lead.statLabel}</p>
            <ul className="chips">
              {lead.tags.map((t) => <li className="chip" key={t}>{t}</li>)}
            </ul>
          </div>
        </article>

        <div className="field-grid">
          {others.map((f, i) => (
            <article className="card field-card reveal" key={f.place} style={{ '--i': i }}>
              <p className="meta">
                <span className="pill">{f.mode}</span>
                <span>{f.client}</span>
              </p>
              <h3 className="field-card__title">{f.place}</h3>
              <Report rows={f.report} />
              <ul className="chips">
                {f.tags.map((t) => <li className="chip" key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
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
