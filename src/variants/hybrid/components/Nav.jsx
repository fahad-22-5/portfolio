import React, { useEffect, useState } from 'react';
import { profile } from '../data';
import { trackEvent } from '../../../utils/analytics';

const links = [
  { id: 'work', label: 'Experience' },
  { id: 'field', label: 'Field work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'research', label: 'Publications' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

function istTime() {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata',
  }).format(new Date());
}

function readTheme() {
  try {
    return localStorage.getItem('theme');
  } catch (e) {
    return null;
  }
}

export default function Nav() {
  const [time, setTime] = useState(istTime);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const t = setInterval(() => setTime(istTime()), 15000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let current = '';
      links.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (theme) document.documentElement.setAttribute('data-theme', theme);
    else document.documentElement.removeAttribute('data-theme');
  }, [theme]);

  const toggleTheme = () => {
    const isDark = theme ? theme === 'dark' : true; // dark is the default here
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      /* storage unavailable */
    }
  };

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} aria-label="Primary">
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          <img className="nav__mark" src="/favicon.svg" alt="" width="38" height="38" aria-hidden="true" />
          <span className="nav__name">{profile.name}</span>
        </a>

        <ul className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={active === l.id ? 'is-active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__tools">
          <a href="/warehouse" className="btn btn--primary btn--sm nav__play" aria-label="Play the warehouse game" onClick={() => trackEvent('warehouse_nav_clicked', { source: 'home' })}>
            <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
            <span className="nav__play-label">Play the warehouse</span>
            <span className="nav__play-short">Play</span>
          </a>
          <span className="nav__clock mono" title="Local time in Noida">
            <span className="dot dot--live" aria-hidden="true" /> Noida {time} IST
          </span>
          <button className="btn btn--ghost btn--icon" onClick={toggleTheme} aria-label="Toggle colour theme">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
            </svg>
          </button>
          <button
            className="btn btn--ghost btn--icon nav__burger"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              {open
                ? <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
                : <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" />}
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
