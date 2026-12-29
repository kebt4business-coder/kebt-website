import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { AppScreen } from './app/AppScreen.tsx';
import './index.css';
import './app/app.css';

// The app build ships the phone app at the root and keeps the long marketing page under /old.
const isOld = window.location.pathname.startsWith('/old');
if (isOld) {
  import('./pwa-theme.css');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isOld ? <App /> : <AppScreen />}
  </StrictMode>,
);

// PWA: register the service worker so the app opens offline and can be installed.
// updateViaCache 'none' keeps the browser from serving an old sw.js from its HTTP cache,
// and a changed controller reloads once so a new publish shows up without any user action.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});
        setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') reg.update().catch(() => {});
        });
      })
      .catch(() => {
        /* registration is a progressive enhancement */
      });
  });

  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return;
    reloading = true;
    window.location.reload();
  });
}

// Drop the launch splash once the app has painted its first frame.
requestAnimationFrame(() => {
  const splash = document.getElementById('boot-splash');
  if (!splash) return;
  splash.style.opacity = '0';
  setTimeout(() => splash.remove(), 300);
});
