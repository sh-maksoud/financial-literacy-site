import { useEffect, useState } from 'react'

// "Install app" button (Progressive Web App). Chrome / Edge / Android fire `beforeinstallprompt`;
// on iPhone / iPad we show how to add it from the Share menu.
let deferred = null
if (typeof window !== 'undefined')
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e
    window.dispatchEvent(new Event('fl-can-install'))
  })

const standalone = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent)

export default function InstallButton() {
  const [can, setCan] = useState(!!deferred)
  const [help, setHelp] = useState(false)
  useEffect(() => {
    const on = () => setCan(true)
    window.addEventListener('fl-can-install', on)
    window.addEventListener('appinstalled', () => setCan(false))
    return () => window.removeEventListener('fl-can-install', on)
  }, [])
  if (standalone()) return null
  const web = location.protocol.startsWith('http')
  if (!can && !(isIOS() && web) && web) return null
  return (
    <>
      <button
        className="btn small install-btn"
        title="Install the site as an app (works offline)"
        onClick={async () => {
          if (deferred) {
            deferred.prompt()
            await deferred.userChoice
            deferred = null
            setCan(false)
          } else setHelp(true)
        }}
      >
        ⬇️ <span className="hide-sm">Install app</span>
      </button>
      {help && (
        <div className="modal-back" onClick={() => setHelp(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>⬇️ Install the app</h3>
            {web ? (
              <ol>
                <li>Tap the <b>Share</b> button (□↑) in Safari.</li>
                <li>Choose <b>Add to Home Screen</b>.</li>
                <li>Open it from the home screen – it works offline.</li>
              </ol>
            ) : (
              <p>
                The app can be installed when the site is opened from a web address (for example after uploading it to Netlify or GitHub Pages),
                not from a file on the computer. Then press <b>Install app</b> in Chrome / Edge, or <b>Add to Home Screen</b> on a phone.
              </p>
            )}
            <p lang="ar" dir="rtl" className="ar-sub">
              التطبيق بيتثبت لما الموقع يتفتح من لينك على الإنترنت. بعد التثبيت بيشتغل من غير نت.
            </p>
            <button className="btn primary" onClick={() => setHelp(false)}>OK</button>
          </div>
        </div>
      )}
    </>
  )
}
