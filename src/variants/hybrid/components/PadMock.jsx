import React, { useEffect, useState } from 'react';

// A drawn PadDock screen on a tablet: system monitor with a live sparkline,
// clock, now playing, volume and launcher tiles. Decorative only.
function clockNow() {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
}

// Two copies of the same wave side by side so the line can slide forever.
const WAVE = [14, 22, 18, 30, 24, 34, 20, 26, 16, 28, 22, 36, 26, 18, 24, 14];
const wavePath = (() => {
  const pts = [...WAVE, ...WAVE, WAVE[0]];
  const step = 100 / WAVE.length; // one copy spans the 100-unit viewBox
  return pts.map((y, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)} ${y}`).join(' ');
})();

export default function PadMock({ className = '' }) {
  const [time, setTime] = useState(clockNow);
  useEffect(() => {
    const t = setInterval(() => setTime(clockNow()), 15000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={`padmock ${className}`.trim()} aria-hidden="true">
      <div className="padmock__screen">
        <div className="padmock__bar">
          <span className="padmock__conn" /> PadDock
          <span className="padmock__bar-right">Desk PC · 3 ms</span>
        </div>

        <div className="padmock__grid">
          <div className="pm-tile pm-sys">
            <div className="pm-tile__head"><span>System</span><span>GPU 61°C</span></div>
            <div className="pm-sys__big"><span>34</span><small>% CPU</small></div>
            <svg className="pm-spark" viewBox="0 0 100 40" preserveAspectRatio="none">
              <path d={wavePath} />
            </svg>
            <div className="pm-meters">
              <div><span>RAM</span><i style={{ '--v': 0.58 }} /></div>
              <div><span>GPU</span><i style={{ '--v': 0.72 }} /></div>
              <div><span>NET</span><i style={{ '--v': 0.3 }} /></div>
            </div>
          </div>

          <div className="pm-tile pm-clock">
            <span className="pm-clock__time">{time}</span>
            <span className="pm-tile__head"><span>Clear · 24°</span></span>
          </div>

          <div className="pm-tile pm-media">
            <span className="pm-media__art" />
            <div className="pm-media__meta">
              <span className="pm-media__title">Night Shift</span>
              <span className="pm-media__artist">Spotify</span>
              <span className="pm-media__track"><i /></span>
            </div>
            <span className="pm-media__btns">
              <svg viewBox="0 0 24 24"><path d="M6 5h3v14H6zM14 5h3v14h-3z" /></svg>
            </span>
          </div>

          <div className="pm-tile pm-vol">
            <span className="pm-vol__fill" />
            <span className="pm-tile__head"><span>Vol</span></span>
          </div>

          <div className="pm-tile pm-apps">
            {['VS', 'Sp', '>_', 'DL'].map((a) => <span key={a}>{a}</span>)}
          </div>

          <div className="pm-tile pm-key">
            <span className="pm-key__combo">Ctrl ⇧ M</span>
            <span className="pm-tile__head"><span>Mute call</span></span>
          </div>
        </div>

        <div className="padmock__tabs">
          <span className="is-on">Home</span><span>Media</span><span>Work</span><span>Touchpad</span>
        </div>
      </div>
    </div>
  );
}
