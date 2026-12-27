import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import PageLoader from './components/PageLoader';
import DotReason from './components/DotReason';
import reportWebVitals from './reportWebVitals';

// Routing at the entry point (each page is its own lazy chunk, so a page only
// loads its own global CSS):
//   /                 -> the current design (variants/hybrid)
//   /old-portfolio/*  -> the previous site, with its routes under that prefix
//   /paddock          -> the PadDock project page (variants/hybrid/Paddock)
//   /warehouse        -> the 3D warehouse game (served by the previous site's router)
//   /preview/*        -> unlisted design previews (noindex)
//   /hammersmith      -> unlisted: the Hammersmith cat's-eye tour, a static page in public/hammersmith/
//   /cafe             -> the 3D barista game, a static page in public/cafe/ (opened from the "Caffeine powered" card)
//                        (Vercel rewrites both to their pages; the redirect below covers the dev server)
const Home = lazy(() => import('./variants/hybrid/App'));
const OldSite = lazy(() => import('./App'));
const PaddockPage = lazy(() => import('./variants/hybrid/Paddock'));

const PREVIEWS = {
  '/preview/manifest-730665': lazy(() => import('./variants/manifest/App')),
  '/preview/comic-2e53ab': lazy(() => import('./variants/comic/App')),
  '/preview/hybrid-f84e5b': Home,
};

const OLD_BASE = '/old-portfolio';
const path = window.location.pathname.replace(/\/+$/, '');
const Preview = PREVIEWS[path];
const isHome = path === '';
const isPaddock = path === '/paddock';
const isOld = path === OLD_BASE || path.startsWith(`${OLD_BASE}/`);
const isStaticPage = path === '/hammersmith' || path === '/cafe';
if (isStaticPage) window.location.replace(`${path}/${window.location.search}`);

if (Preview) {
  const robots = document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex, nofollow';
  document.head.appendChild(robots);
}

let page;
if (isStaticPage) page = null;
else if (Preview) page = <Preview />;
else if (isHome) page = <Home />;
else if (isPaddock) page = <PaddockPage />;
else if (isOld) page = <BrowserRouter basename={OLD_BASE}><OldSite /></BrowserRouter>;
else page = <BrowserRouter><OldSite /></BrowserRouter>;

// Pages with their own intro get a plain dark hold screen instead of the
// previous site's "Loading portfolio" splash.
const fallback = Preview || isHome || isStaticPage
  ? (
    <div style={{ position: 'fixed', inset: 0, background: '#0d0d0a', display: 'grid', placeItems: 'center' }} role="status" aria-label="Loading">
      <DotReason size={64} dotSize={2.8} density={10} tilt={20} backOpacity={0.18} aria-hidden="true" />
    </div>
  )
  : <PageLoader label={isPaddock ? 'Loading PadDock' : 'Loading portfolio'} />;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Suspense fallback={fallback}>{page}</Suspense>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
