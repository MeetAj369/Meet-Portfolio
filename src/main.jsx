import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/* Global styles — order matters */
import './styles/typography.css';
import './styles/animations.css';
import './styles/globals.css';

/* Optional privacy-friendly analytics — disabled unless configured via env vars */
function loadAnalytics() {
  if (typeof document === 'undefined' || !import.meta.env.PROD) return;

  const cfToken = import.meta.env.VITE_CF_ANALYTICS_TOKEN?.trim();
  if (cfToken) {
    const script = document.createElement('script');
    script.defer = true;
    script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    script.setAttribute('data-cf-beacon', JSON.stringify({ token: cfToken }));
    document.head.appendChild(script);
  }

  const umamiId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim();
  const umamiUrl = import.meta.env.VITE_UMAMI_SCRIPT_URL?.trim();
  if (umamiId && umamiUrl && /^https:\/\//i.test(umamiUrl)) {
    const script = document.createElement('script');
    script.defer = true;
    script.src = umamiUrl;
    script.setAttribute('data-website-id', umamiId);
    document.head.appendChild(script);
  }
}

loadAnalytics();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
