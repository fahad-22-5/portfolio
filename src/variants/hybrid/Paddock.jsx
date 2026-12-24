import React, { useEffect } from 'react';
import { initGA, trackEvent, trackPageView } from '../../utils/analytics';
import './index.css';
import './paddock.css';
import loadFonts from '../loadFonts';
import SectionHead from './components/SectionHead';
import PadShot from './components/PadShot';
import Arrow from './components/Arrow';
import useReveal from './useReveal';
import { profile } from './data';
import { paddock, paddockShowcase, paddockPerks, paddockSteps, paddockPrivacy } from './paddockData';

loadFonts('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');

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
      <a className="skip-link" href="#tour">Skip to content</a>
      <header className="pd-top">
        <div className="container pd-top__inner">
          <a href="/#projects" className="pd-top__back">
            <img className="nav__mark" src="/favicon.svg" alt="" width="38" height="38" />
            <span className="pd-top__name">{profile.name}</span>
            <span className="pd-top__crumb mono">/ Side builds / {paddock.name}</span>
          </a>
          <div className="pd-top__actions">
            <a href="/#projects" className="btn btn--primary btn--sm" aria-label="Back to portfolio">
              <Arrow back /> <span className="pd-top__long">Back to portfolio</span><span className="pd-top__short">Portfolio</span>
            </a>
            <a href={paddock.repo} className="btn btn--ghost btn--sm pd-top__gh" aria-label="PadDock on GitHub" target="_blank" rel="noreferrer" onClick={toRepo('top')}>
              <GitHub /> <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="pd-hero">
          <div className="container">
            <div className="pd-hero__copy reveal">
              <p className="eyebrow"><span className="dot dot--live" aria-hidden="true" /> For Windows PCs · made for tablets, works in any browser</p>
              <h1 className="pd-hero__title">{paddock.name}</h1>
              <p className="pd-hero__tagline">{paddock.tagline}</p>
              <p className="pd-hero__lede">{paddock.lede}</p>
              <div className="pd-hero__cta">
                <a href={paddock.repo} className="btn btn--primary" target="_blank" rel="noreferrer" onClick={toRepo('hero')}>
                  <GitHub /> Get it on GitHub
                </a>
                <a href="#tour" className="btn btn--ghost">Take the tour</a>
              </div>
            </div>
            <PadShot className="pd-hero__shot reveal" src={paddock.shots.home.src} alt={paddock.shots.home.alt} eager />
            <dl className="pd-highlights reveal">
              {paddock.highlights.map((h) => (
                <div key={h.label}>
                  <dt className="pd-highlights__value">{h.value}</dt>
                  <dd className="pd-highlights__label">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section section--alt pd-tour" id="tour">
          <div className="container">
            <SectionHead index="01" label="The tour" title="One dock, five pages." />
            <div className="pd-tour__list">
              {paddockShowcase.map((s, i) => (
                <article className={`pd-feature ${i % 2 ? 'pd-feature--flip' : ''}`} key={s.id} id={s.id}>
                  <div className="pd-feature__copy reveal">
                    <p className="meta"><span className="pill pill--accent">{String(i + 1).padStart(2, '0')}</span> {s.kicker}</p>
                    <h3 className="panel__title">{s.title}</h3>
                    <p className="panel__text">{s.text}</p>
                    <ul className="pd-feature__points">
                      {s.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </div>
                  <PadShot className="pd-feature__shot reveal" src={s.img} alt={s.alt} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="yours">
          <div className="container">
            <SectionHead index="02" label="Make it yours" title="Set it up the way you work." />
            <ul className="pd-perks">
              {paddockPerks.map((p, i) => (
                <li className="pd-perk card reveal" key={p.title} style={{ '--i': i }}>
                  <h3 className="card__title">{p.title}</h3>
                  <p>{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--alt" id="setup">
          <div className="container">
            <SectionHead index="03" label="Getting started" title="Docked in three steps." />
            <ol className="pd-steps">
              {paddockSteps.map((s, i) => (
                <li className="pd-step reveal" key={s.title} style={{ '--i': i }}>
                  <span className="pd-step__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="pd-step__title card__title">{s.title}</h3>
                  <p className="pd-step__desc">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="privacy">
          <div className="container pd-privacy">
            <div className="reveal">
              <SectionHead index="04" label="Private by design" title="Your desk, your network." />
            </div>
            <ul className="pd-privacy__list">
              {paddockPrivacy.map((p, i) => (
                <li className="reveal" key={p.title} style={{ '--i': i }}>
                  <h3 className="card__title">{p.title}</h3>
                  <p>{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pd-end">
          <div className="container">
            <div className="pd-end__card reveal">
              <div>
                <p className="pd-end__kicker mono">Source on GitHub</p>
                <h2 className="panel__title">Put that spare tablet to work.</h2>
                <p className="pd-end__note">Vibe-coded by {profile.name.split(' ')[0]} with Claude.</p>
              </div>
              <div className="pd-end__cta">
                <a href={paddock.repo} className="btn btn--primary" target="_blank" rel="noreferrer" onClick={toRepo('end')}>
                  <GitHub /> Get it on GitHub
                </a>
                <a href="/#contact" className="btn btn--ghost">Talk to me <Arrow /></a>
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
