import React, { useEffect, useState } from 'react';
import Arrow from './Arrow';
import Barcode from './Barcode';
import HeroFloor from './HeroFloor';
import AnimatedCounter, { localeGrouping } from './AnimatedCounter';
import { profile, stats } from '../data';

// Simulated: where a 100K/day sorter's running count would be since the
// visitor's own local midnight (Date uses the browser's time zone).
function parcelsSinceMidnight() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const secs = (now.getTime() - midnight.getTime()) / 1000;
  return Math.floor(Math.min(secs, 86400) * (100000 / 86400));
}

const LOCALE_GROUPING = localeGrouping();

// The hero is one shipping label. After the intro it feeds out of a printer
// (sideways on wide screens, downwards on upright ones), gets scanned and stamped
// "In transit", and then the stub with the address and the buttons tears off
// along its dashed line.
export default function Hero() {
  const [count, setCount] = useState(parcelsSinceMidnight);

  useEffect(() => {
    const t = setInterval(() => setCount(parcelsSinceMidnight()), 400);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top">
      <HeroFloor />
      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow">
          <span className="dot dot--live" aria-hidden="true" />
          {profile.role} · {profile.location}
        </p>

        <div className="biglabel-wrap">
          <div className="printer" aria-hidden="true">
            <span className="printer__led" />
            <span className="printer__brand">FEH · Thermal 4×6</span>
            <span className="printer__status">
              <span className="printer__status-run">Printing…</span>
              <span className="printer__status-done">Done ✓</span>
            </span>
            <span className="printer__slot" />
            <span className="printer__head" />
            <span className="printer__cut" />
          </div>
          <article className="biglabel">
            <span className="biglabel__stamp" aria-hidden="true">In transit</span>
            <div className="biglabel__piece biglabel__body">
              <header className="biglabel__head">
                <span className="biglabel__priority">P1</span>
                <div>
                  <p className="biglabel__tiny">Priority dispatch</p>
                  <p className="biglabel__service">Engineer · Express</p>
                </div>
              </header>
              <div className="biglabel__main">
                <h1 className="hero__title">
                  I build the software that sorts <span className="accent-text">100,000 parcels</span> a day.
                </h1>
                <p className="biglabel__pitch">
                  I write the code, then go <span className="nowrap">on-site</span> and take it live with the people who'll run it.
                </p>
                <p className="biglabel__lede">
                  Backend engineer for warehouse systems, from PLC handshakes to RabbitMQ queues and APIs.
                </p>
              </div>
            </div>

            <div className="biglabel__piece biglabel__stub">
              <div className="biglabel__addr">
                <p className="biglabel__tiny">From</p>
                <p className="biglabel__value">
                  {profile.name}
                  <span>Backend &amp; warehouse automation</span>
                </p>
              </div>
              <div className="biglabel__addr">
                <p className="biglabel__tiny">Deliver to</p>
                <p className="biglabel__value">
                  Your next engineering team
                  <span>Signature on go-live</span>
                </p>
              </div>
              <div className="biglabel__barcode">
                <Barcode value="FAHAD-EQBAL-HASHMI" />
                <span className="biglabel__laser" aria-hidden="true" />
                <p className="biglabel__tiny biglabel__code">
                  <span>FEH · 2024 · SD · 100K</span>
                  <span aria-hidden="true">Scanned ✓ cleared to ship</span>
                </p>
              </div>
              <div className="hero__cta">
                <a href="#contact" className="btn btn--primary">
                  Start a conversation
                  <Arrow />
                </a>
                <a href="#work" className="btn btn--ghost">See the route history</a>
              </div>
            </div>
          </article>
        </div>

        <dl className="tally">
          <div className="tally__cell tally__cell--live">
            <dt className="tally__head">
              <span className="dot dot--live" aria-hidden="true" /> Live · simulated
            </dt>
            <dd>
              <AnimatedCounter className="tally__value tabular" value={count} duration={0.5} {...LOCALE_GROUPING} />
              <span className="tally__label">parcels sorted today, so far</span>
            </dd>
          </div>
          {stats.map((s) => (
            <div className="tally__cell" key={s.value}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="tally__value">{s.value}</span>
                <span className="tally__label">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
