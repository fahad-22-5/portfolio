import React, { useState } from 'react';
import SectionHead from './SectionHead';
import BadgePhoto from './BadgePhoto';
import Barcode from './Barcode';
import Arrow from './Arrow';
import AsciiCanvas from '../ascii/AsciiCanvas';
import { cup } from '../ascii/solids';
import useReveal from '../useReveal';
import { highlights, education, offShift } from '../data';
import { trackEvent } from '../../../utils/analytics';

export default function About() {
  const ref = useReveal();
  const [brewing, setBrewing] = useState(false);
  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <SectionHead index="06" label="The person behind the packets" title="Hi, I'm Fahad." />

        <div className="about">
          <figure className="about__portrait idcard reveal" aria-label="Staff badge">
            <div className="idcard__card">
              <div className="idcard__top">
                <span>Staff badge</span>
                <span>Noida · IN</span>
              </div>
              <BadgePhoto src="/images/fahad-badge.jpg" alt="Fahad Eqbal Hashmi on a rooftop above Madrid at night" width="960" height="720" loading="lazy" decoding="async" />
              <p className="idcard__name">Fahad Eqbal Hashmi</p>
              <p className="idcard__role">Software Engineer · Noida, India</p>
              <div className="idcard__code"><Barcode value="FAHAD-EQBAL-HASHMI" height={40} /></div>
            </div>
            <figcaption className="idcard__caption">Backend engineer by day, superhero nerd by night.</figcaption>
          </figure>

          <div className="about__body reveal">
            <p className="about__intro">
              Ok, let's do this one last time! My name is <strong>Fahad Eqbal Hashmi</strong>. I'm a
              backend-focused software engineer with 2.5 years of real-world experience building
              high-throughput, critical backend systems in <strong>.NET/C#</strong>.
            </p>
            <p>
              Today I architect core sortation services processing over <strong>100,000 parcels a
              day</strong> (peaks of 10,000+ an hour) — PLC communication layers, PTL (Put-to-Light)
              systems, conveyors, RESTful APIs, RabbitMQ and optimised SQL data flows.
            </p>
            <p>
              I don't stop at the merge. I've delivered automation across India and 2+ systems
              internationally for major FMCG/quick-commerce, e-commerce, retail and logistics players —
              and I've usually been there for the go-live: running integration tests and UAT with the
              client's team, training the people who'll use it, and fixing things on the spot when the
              floor shows us something the spec didn't. That includes <strong>2.5 months on-site in
              Madrid</strong>.
            </p>
            <p>
              I also work with AI-assisted workflows — <strong>Claude Code, Antigravity, Cursor and
              Codex</strong> — to ship faster.
            </p>

            <dl className="facts">
              {highlights.map((h, i) => (
                <div key={h.label} style={{ '--n': i }}>
                  <dt>{h.label}</dt>
                  <dd>{h.detail}</dd>
                </div>
              ))}
            </dl>

            <h3 className="sub">Education</h3>
            <ul className="edu">
              {education.map((e, i) => (
                <li key={e.school} style={{ '--n': i }}>
                  <span className="edu__period">{e.period}</span>
                  <div>
                    <p className="edu__school">{e.school}</p>
                    <p className="edu__detail">{e.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="offshift" id="off-shift">
          <h3 className="sub reveal">Off shift</h3>
          <div className="offshift__grid">
            {offShift.map((f, i) => {
              const number = <span className="offshift__n">{String(i + 1).padStart(2, '0')}</span>;
              // A card with something to play is a link as a whole.
              return f.play ? (
                <a
                  className="offshift__card offshift__card--play card reveal"
                  key={f.title}
                  style={{ '--i': i }}
                  href={f.play.url}
                  onClick={() => trackEvent('cafe_opened', { from: 'caffeine_powered' })}
                  onPointerEnter={() => setBrewing(true)}
                  onPointerLeave={() => setBrewing(false)}
                  onFocus={() => setBrewing(true)}
                  onBlur={() => setBrewing(false)}
                >
                  <AsciiCanvas className="offshift__cup" scene={cup} live={{ on: brewing }} size={6.5} />
                  <span className="offshift__top meta">{number}<span className="pill pill--accent">{f.play.note}</span></span>
                  <h4 className="card__title">{f.title}</h4>
                  <p>{f.desc}</p>
                  <span className="offshift__go">{f.play.label} <Arrow /></span>
                </a>
              ) : (
                <article className="offshift__card card reveal" key={f.title} style={{ '--i': i }}>
                  {number}
                  <h4 className="card__title">{f.title}</h4>
                  <p>{f.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
