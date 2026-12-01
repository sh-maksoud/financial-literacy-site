import { useEffect, useState } from 'react'
import { onSpeaking, speakingOwner, speak, speakAr, stopAll } from '../tts.js'

// 🔊 button that turns into ⏹ while its own text is being read; press again to stop.
export default function SpeakBtn({ text, ar, title, className = '' }) {
  const key = (ar ? 'ar:' : 'say:') + text
  const [on, setOn] = useState(speakingOwner() === key)
  useEffect(() => onSpeaking((o) => setOn(o === key)), [key])
  if (!text) return null
  return (
    <button
      type="button"
      className={'icon-btn speak-btn ' + (on ? 'on ' : '') + className}
      title={on ? 'Stop' : title || 'Listen'}
      aria-label={on ? 'Stop' : 'Listen'}
      onClick={(e) => {
        e.stopPropagation()
        if (on) stopAll()
        else (ar ? speakAr : speak)(text, key)
      }}
    >
      {on ? '⏹' : '🔊'}
    </button>
  )
}
