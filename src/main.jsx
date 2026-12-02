import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import { Analytics } from '@vercel/analytics/react';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)

// No offline mode: remove any service worker and cache left by older versions
if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.unregister())).catch(() => {})
if (window.caches) caches.keys().then((ks) => ks.forEach((k) => caches.delete(k))).catch(() => {})

// If the page was opened from an old cached copy whose CSS/JS files no longer exist,
// reload once from the server instead of showing the page without styles.
const RELOAD_KEY = 'fl-style-reload'
function reloadFresh() {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0)
    if (Date.now() - last < 30000) return // avoid a reload loop
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
  } catch { /* storage blocked: still reload once */ }
  const url = new URL(location.href)
  url.searchParams.set('r', Date.now().toString(36))
  location.replace(url.toString())
}
function stylesMissing() {
  return !getComputedStyle(document.documentElement).getPropertyValue('--brand').trim()
}
window.addEventListener('vite:preloadError', (e) => { e.preventDefault(); reloadFresh() })
window.addEventListener('load', () => setTimeout(() => { if (stylesMissing()) reloadFresh() }, 300))
// Tab restored from the back/forward cache after a long time
window.addEventListener('pageshow', (e) => { if (e.persisted && stylesMissing()) reloadFresh() })
