// Text-to-speech helpers (Web Speech API)
import { useEffect, useState } from 'react'
import { load, save } from './utils.js'

// Novelty / comic voices that ship with macOS and some browsers – never offered
const FUNNY = [
  'albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'deranged', 'good news',
  'hysterical', 'jester', 'junior', 'organ', 'pipe organ', 'ralph', 'fred', 'kathy', 'superstar',
  'trinoids', 'whisper', 'wobble', 'zarvox', 'grandma', 'grandpa', 'rocko', 'shelley', 'sandy', 'flo', 'eddy', 'reed',
]
const isFunny = (v) => FUNNY.some((f) => v.name.toLowerCase().replace(/\s*\(.*\)/, '').trim() === f)

export const hasTTS = typeof window !== 'undefined' && 'speechSynthesis' in window

function rank(v) {
  const n = v.name.toLowerCase()
  let r = 0
  if (/natural|neural|online/.test(n)) r += 50 // Edge/Windows natural voices
  if (/google/.test(n)) r += 30
  if (/premium|enhanced/.test(n)) r += 25
  if (/samantha|daniel|karen|moira|serena|aria|jenny|guy|libby|ryan|sonia/.test(n)) r += 10
  if (v.lang === 'en-US') r += 5
  if (v.lang === 'en-GB') r += 4
  return r
}

export function englishVoices() {
  if (!hasTTS) return []
  return window.speechSynthesis
    .getVoices()
    .filter((v) => /^en[-_]/i.test(v.lang) && !isFunny(v))
    .sort((a, b) => rank(b) - rank(a) || a.name.localeCompare(b.name))
}

export function useVoices() {
  const [voices, setVoices] = useState(englishVoices)
  useEffect(() => {
    if (!hasTTS) return
    const on = () => setVoices(englishVoices())
    on()
    window.speechSynthesis.addEventListener?.('voiceschanged', on)
    const t = setTimeout(on, 600)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', on)
      clearTimeout(t)
    }
  }, [])
  return voices
}

export const getVoiceName = () => load('fl-voice', '')
export const setVoiceName = (n) => save('fl-voice', n)
export const getRate = () => load('fl-rate', 0.9)
export const setRate = (r) => save('fl-rate', r)

export function pickVoice() {
  const vs = englishVoices()
  const name = getVoiceName()
  return vs.find((v) => v.name === name) || vs[0] || null
}

// Build an utterance with the chosen voice and speed
export function utter(text, extra = {}) {
  const u = new SpeechSynthesisUtterance(text)
  const v = pickVoice()
  if (v) u.voice = v
  u.lang = v?.lang || 'en-US'
  u.rate = extra.rate ?? getRate()
  return u
}

// ───────── Speech engine ─────────
// Speaks a list of short texts one after another. Robust against the common browser bugs:
//  • utterances garbage-collected before "end" fires (we keep references)
//  • speak() right after cancel() being dropped (small delay + resume())
//  • a voice that never starts (watchdog retries the same sentence)
// Only one "owner" speaks at a time; listeners are told who is speaking.
let job = 0
let keep = []
let owner = null
const listeners = new Set()
const emit = () => listeners.forEach((f) => f(owner))
export const speakingOwner = () => owner
export function onSpeaking(f) {
  listeners.add(f)
  return () => listeners.delete(f)
}

// split text into sentences of reasonable length (very long utterances get cut off)
export function splitSentences(t, max = 200) {
  const parts = String(t).match(/[^.!?;:]+[.!?;:]*["')\]]*\s*/g) || [t]
  const out = []
  let cur = ''
  for (const p of parts) {
    if (cur && (cur + p).length > max) {
      out.push(cur.trim())
      cur = ''
    }
    if (p.length > max * 1.6) {
      // a very long sentence without punctuation: cut at commas / spaces
      const words = p.split(/(?<=,)\s+|\s+/)
      for (const w of words) {
        if (cur && (cur + ' ' + w).length > max) {
          out.push(cur.trim())
          cur = ''
        }
        cur += (cur ? ' ' : '') + w
      }
      continue
    }
    cur += p
  }
  if (cur.trim()) out.push(cur.trim())
  return out.filter((x) => /[A-Za-z0-9؀-ۿ]/.test(x))
}

/**
 * play(texts, opts) → returns a job id
 * opts: { owner, rate, lang ('en'|'ar'), onStart(i), onBoundary(i, charIndex), onDone(), startAt }
 */
export function play(texts, opts = {}) {
  stopAll(true)
  const id = ++job
  owner = opts.owner ?? 'x'
  emit()
  const list = texts.filter((t) => t && String(t).trim())
  if (!hasTTS || !list.length) {
    // no speech available: advance on a timer so things still move
    let i = opts.startAt || 0
    const step = () => {
      if (id !== job) return
      if (i >= list.length) return finish(id, opts)
      opts.onStart?.(i)
      const ms = Math.max(1200, (String(list[i]).split(/\s+/).length / (2.4 * (opts.rate || 1))) * 1000)
      i++
      setTimeout(step, ms)
    }
    setTimeout(step, 50)
    return id
  }
  const synth = window.speechSynthesis
  const sayOne = (i, tries = 0) => {
    if (id !== job) return
    if (i >= list.length) return finish(id, opts)
    const u = opts.lang === 'ar' ? arUtter(list[i]) : utter(list[i], { rate: opts.rate })
    keep.push(u)
    if (keep.length > 30) keep = keep.slice(-30)
    let started = false
    let ended = false
    const dog = setTimeout(() => {
      if (id !== job || started) return
      // voice never started: try again, then skip
      synth.cancel()
      if (tries < 2) setTimeout(() => sayOne(i, tries + 1), 120)
      else sayOne(i + 1)
    }, 4000)
    u.onstart = () => {
      started = true
      clearTimeout(dog)
      if (id === job) opts.onStart?.(i)
    }
    u.onboundary = (e) => {
      if (id === job && e.name !== 'sentence') opts.onBoundary?.(i, e.charIndex)
    }
    u.onend = () => {
      clearTimeout(dog)
      if (ended) return
      ended = true
      if (id === job) setTimeout(() => sayOne(i + 1), 60)
    }
    u.onerror = (e) => {
      clearTimeout(dog)
      if (ended || id !== job) return
      ended = true
      // our own cancel → ignore; any other error → retry once, then go on
      if ((e.error === 'interrupted' || e.error === 'canceled') && tries < 1) setTimeout(() => sayOne(i, tries + 1), 150)
      else setTimeout(() => sayOne(i + 1), 60)
    }
    try {
      synth.resume() // clears a stuck "paused" state (Chrome / Edge)
      synth.speak(u)
    } catch {
      sayOne(i + 1)
    }
  }
  // give the browser a moment after cancel(), otherwise the first sentence can be dropped
  setTimeout(() => sayOne(opts.startAt || 0), 180)
  return id
}

function finish(id, opts) {
  if (id !== job) return
  owner = null
  emit()
  opts.onDone?.()
}

export function stopAll(silent) {
  job++
  if (hasTTS) {
    try {
      window.speechSynthesis.cancel()
    } catch {
      /* ignore */
    }
  }
  if (!silent && owner !== null) {
    owner = null
    emit()
  }
}
export const isCurrent = (id) => id === job

function arUtter(text) {
  const v = window.speechSynthesis.getVoices().find((x) => /^ar/i.test(x.lang))
  const u = new SpeechSynthesisUtterance(text)
  u.lang = v?.lang || 'ar-EG'
  if (v) u.voice = v
  u.rate = 0.95
  return u
}

// Speak one piece of text (stops anything already playing)
export function speak(text, ownerKey) {
  if (!text) return
  play(splitSentences(text), { owner: ownerKey ?? 'say:' + text })
}
export const stopSpeech = () => stopAll()
export function speakAr(text, ownerKey) {
  if (!text) return
  play(splitSentences(text), { owner: ownerKey ?? 'ar:' + text, lang: 'ar' })
}
