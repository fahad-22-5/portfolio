import React, { useEffect } from 'react';
import { initGA, trackEvent, trackPageView } from '../../utils/analytics';
import './index.css';
import './paddock.css';
import loadFonts from '../loadFonts';
import SectionHead from './components/SectionHead';
import PadMock from './components/PadMock';
import useReveal from './useReveal';
import { profile } from './data';
import {
  paddock, paddockWidgets, paddockSteps, paddockUx, paddockConsole,
  paddockGestures, paddockSecurity, paddockArch,
} from './paddockData';

loadFonts('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');

const Arrow = ({ back }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" />
  </svg>
);

const GitHub = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.27 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

function useStoredTheme() {
  useEffect(() => {
    let theme = null;
    try { theme = localStorage.getItem('theme'); } catch (e) { /* private mode */ }
    if (theme) document.documentElement.setAttribute('data-theme', theme);
  }, []);
}

export default function Paddock() {
  const ref = useReveal();
  useStoredTheme();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${paddock.name} · ${profile.name}`;
    initGA();
    trackPageView(window.location.pathname);
    return () => { document.title = prevTitle; };
  }, []);

  const toRepo = (where) => () => trackEvent('project_repo_clicked', { project: 'paddock', where });

  return (
    <div className="pd" ref={ref}>
      <a className="skip-link" href="#features">Skip to content</a>
      <header className="pd-top">
        <div className="container pd-top__inner">
          <a href="/#projects" className="pd-top__back">
            <img className="nav__mark" src="/favicon.svg" alt="" width="38" height="38" />
            <span className="pd-top__name">{profile.name}</span>
            <span className="pd-top__crumb mono">/ Side builds / {paddock.name}</span>
          </a>
          <a href={paddock.repo} className="btn btn--ghost pd-top__gh" target="_blank" rel="noreferrer" onClick={toRepo('top')}>
            <GitHub /> <span>GitHub</span>
          </a>
        </div>
      </header>

      <main>
        <section className="pd-hero">
          <div className="container pd-hero__inner">
            <div className="pd-hero__copy reveal">
              <p className="eyebrow"><span className="dot dot--live" aria-hidden="true" /> Side build · Windows + iPad</p>
              <h1 className="pd-hero__title">{paddock.name}</h1>
              <p className="pd-hero__tagline">{paddock.tagline}</p>
              <p className="pd-hero__lede">{paddock.lede}</p>
              <div className="pd-hero__cta">
                <a href={paddock.repo} className="btn btn--primary" target="_blank" rel="noreferrer" onClick={toRepo('hero')}>
                  <GitHub /> View the source
                </a>
                <a href="#how" className="btn btn--ghost">How it works</a>
              </div>
            </div>
            <div className="pd-hero__device reveal">
              <PadMock />
              <p className="pd-hero__caption mono">Drawn mock of the dock · Home page</p>
            </div>
          </div>
          <div className="container">
            <dl className="tally pd-specs reveal">
              {paddock.specs.map((s) => (
                <div className="tally__cell" key={s.label}>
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

        <section className="section section--alt" id="features">
          <div className="container">
            <SectionHead index="01" label="On the dock" title="Ten widgets, one tap away.">
              Every tile talks to the PC over a WebSocket and only streams data while it is on screen.
            </SectionHead>
            <ul className="pd-widgets">
              {paddockWidgets.map((w, i) => (
                <li className="pd-widget card reveal" key={w.code} style={{ '--i': i }}>
                  <span className="pd-widget__code mono">{w.code}</span>
                  <h3 className="pd-widget__title">{w.title}</h3>
                  <p className="pd-widget__desc">{w.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="how">
          <div className="container">
            <SectionHead index="02" label="Setup" title="From PC to dock in four steps.">
              No Xcode and no App Store: it is a web app that the tablet installs from the PC itself.
            </SectionHead>
            <ol className="pd-steps">
              {paddockSteps.map((s, i) => (
                <li className="pd-step reveal" key={s.title}>
                  <span className="pd-step__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="pd-step__title">{s.title}</h3>
                  <p className="pd-step__desc">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--alt" id="use">
          <div className="container pd-split">
            <div>
              <SectionHead index="03" label="Using it" title="Feels like an app." />
              <ul className="pd-list">
                {paddockUx.map((u) => (
                  <li className="reveal" key={u.title}><strong>{u.title}</strong><span>{u.desc}</span></li>
                ))}
              </ul>
            </div>
            <div className="pd-gestures reveal">
              <p className="pd-gestures__head mono">Touchpad mode · gestures</p>
              <table>
                <tbody>
                  {paddockGestures.map(([g, a]) => (
                    <tr key={g}><th scope="row">{g}</th><td>{a}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section" id="console">
          <div className="container">
            <SectionHead index="04" label="On the PC" title="A console to run it all.">
              A management page in the PC's browser, opened from the tray icon. Changes save to config.json and reach the tablet instantly.
            </SectionHead>
            <div className="pd-console reveal">
              <div className="pd-console__bar mono">
                <span /><span /><span />
                <em>127.0.0.1 · PadDock console</em>
              </div>
              <ul>
                {paddockConsole.map((c) => (
                  <li key={c.title}><strong>{c.title}</strong><span>{c.desc}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--alt" id="security">
          <div className="container">
            <SectionHead index="05" label="Security model" title="It controls your PC, so it's locked down.">
              Anything that can type and launch programs on a PC has to be careful about who it listens to.
            </SectionHead>
            <ul className="pd-sec">
              {paddockSecurity.map((s, i) => (
                <li className="pd-sec__item reveal" key={s.title}>
                  <span className="pd-sec__n mono">S-{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="arch">
          <div className="container">
            <SectionHead index="06" label="Under the hood" title="How it's built.">
              Each feature is one server module and one widget file, so adding a tile means writing two small files.
            </SectionHead>
            <div className="pd-arch">
              {paddockArch.map((a) => (
                <div className="pd-arch__col card reveal" key={a.title}>
                  <p className="pd-arch__title mono">{a.title}</p>
                  <ul>{a.lines.map((l) => <li key={l}>{l}</li>)}</ul>
                </div>
              ))}
            </div>
            <ul className="chips pd-stack reveal">
              {paddock.stack.map((s) => <li className="chip" key={s}>{s}</li>)}
            </ul>
          </div>
        </section>

        <section className="pd-end">
          <div className="container">
            <div className="pd-end__card reveal">
              <div>
                <p className="pd-end__kicker mono">End of build notes</p>
                <h2 className="pd-end__title">Want the code, or someone who builds like this?</h2>
              </div>
              <div className="pd-end__cta">
                <a href={paddock.repo} className="btn btn--primary" target="_blank" rel="noreferrer" onClick={toRepo('end')}>
                  <GitHub /> Read the source
                </a>
                <a href="/#contact" className="btn btn--ghost">Get in touch <Arrow /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="/" className="mono"><Arrow back /> Back to the portfolio</a>
        </div>
      </footer>
    </div>
  );
}
