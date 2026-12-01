import { useEffect, useState } from 'react'
import { hasTTS, onSpeaking, speakingOwner, play, splitSentences, stopAll } from '../tts.js'

// ▶ Read aloud ↔ ⏸ Stop for any part of a page: reads the English text inside `target` (a ref),
// skipping Arabic, buttons and anything marked .no-read
const SKIP = '[lang="ar"], [dir="rtl"], .ar-block, .ar-sub, .ar, button, select, input, .no-read, .hint, .chip, th, svg, script, style'
const BLOCKS = 'h1, h2, h3, h4, h5, p, li, td, th, dt, dd, figcaption, .en-q, .read-me'

export function collectEnglish(root) {
  if (!root) return []
  const els = [...root.querySelectorAll(BLOCKS)].filter((el) => !el.closest(SKIP) && !el.querySelector(BLOCKS))
  const out = []
  for (const el of els) {
    const c = el.cloneNode(true)
    c.querySelectorAll(SKIP).forEach((n) => n.remove())
    const t = c.textContent
      .replace(/[\u0600-\u06FF]+/g, ' ')
      .replace(/\p{Extended_Pictographic}|\uFE0F/gu, '')
      .replace(/→/g, ', ')
      .replace(/\s+/g, ' ')
      .trim()
    if (/[A-Za-z]/.test(t)) out.push(t)
  }
  return out
}

export default function ReadAloud({ target, id, label = 'Read aloud', className = '' }) {
  const key = 'page:' + id
  const [on, setOn] = useState(speakingOwner() === key)
  useEffect(() => onSpeaking((o) => setOn(o === key)), [key])
  useEffect(() => () => speakingOwner() === key && stopAll(), [key])
  if (!hasTTS) return null
  return (
    <button
      type="button"
      className={'btn small read-aloud ' + (on ? 'danger ' : 'primary ') + className}
      onClick={() => {
        if (on) return stopAll()
        const texts = collectEnglish(target.current).flatMap((t) => splitSentences(t))
        if (texts.length) play(texts, { owner: key })
      }}
    >
      {on ? '⏸ Stop' : `🔊 ${label}`}
    </button>
  )
}
