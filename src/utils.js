import { useEffect, useState } from 'react'

// localStorage آمن (قد لا يكون متاحاً في بعض المتصفحات)
export function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}
export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* تجاهل */
  }
}

export function useStored(key, fallback) {
  const [v, setV] = useState(() => load(key, fallback))
  useEffect(() => save(key, v), [key, v])
  return [v, setV]
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const fmt = (n, d = 2) =>
  Number.isFinite(n) ? Number(n).toLocaleString('en-US', { maximumFractionDigits: d }) : '—'

// تقدم الطالب
export const PROGRESS_KEY = 'fl-progress-v1'
export const emptyProgress = { done: {}, quiz: {}, tryq: {}, cards: {}, models: {}, mistakes: {} }
