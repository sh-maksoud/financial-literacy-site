// One pool of exam questions (MCQ + True/False) from the lesson self-tests the weekly assessments and the review questions.
import { allQuiz, modelBook, official, lessons, units } from './index.js'

const unitOf = (lessonId) => lessons.find((l) => l.id === lessonId)?.unitId || 0
const beyond = (q) => /⚠️/.test((q.expAr || '') + (q.qAr || '') + (q.ansAr || ''))

function fromAssess(book, weeks) {
  const out = []
  for (const w of weeks)
    w.tests.forEach((t, ti) =>
      t.forEach((q, qi) => {
        if (beyond(q)) return
        const base = { note: q.note || '', noteAr: q.noteAr || '', lessonId: w.lesson, unitId: unitOf(w.lesson), q: q.q, qAr: q.qAr, src: `${book} · Week ${w.n} · Test ${ti + 1}`, key: `${book}-${w.n}-${ti}-${qi}` }
        if (q.t === 'mc')
          out.push({ ...base, type: 'mc', options: q.opts.map((o) => o.split('|')[0]), optionsAr: q.opts.map((o) => o.split('|')[1] || ''), correct: q.correct, explain: q.exp || '', explainAr: q.expAr || '' })
        else if (q.t === 'tf')
          out.push({ ...base, type: 'tf', options: ['True', 'False'], optionsAr: ['صح', 'خطأ'], correct: q.ans ? 0 : 1, explain: q.exp || '', explainAr: q.expAr || '' })
      }),
    )
  return out
}

export const examPool = [
  ...allQuiz.map((q) => ({
    type: 'mc', q: q.q, options: q.options, correct: q.correct, explain: q.whyEn || '', explainAr: q.why || '',
    lessonId: q.lessonId, unitId: q.unitId, src: `Lesson ${q.lessonId} self-test`, key: 'quiz-' + q.key,
  })),
  ...fromAssess('Review Questions', modelBook.weeks),
  ...fromAssess('Weekly Assessment', official.full),
]

// small seeded random generator so "Mock Exam 2" is always the same exam
function rng(seed) {
  let s = seed * 9301 + 49297
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return s / 2147483648
  }
}
export function seededShuffle(arr, seed) {
  const r = rng(seed)
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// pick n questions spread fairly over the chosen units
export function buildExam(unitIds, n, seed) {
  const per = unitIds.map((u) => seededShuffle(examPool.filter((q) => q.unitId === u), seed + u * 17))
  // each unit gets questions in proportion to its number of lessons
  const weight = unitIds.map((u) => lessons.filter((l) => l.unitId === u).length)
  const total = weight.reduce((a, b) => a + b, 0)
  const out = []
  per.forEach((p, k) => out.push(...p.slice(0, Math.max(1, Math.round((weight[k] / total) * n)))))
  // fix rounding: top up or trim
  const rest = seededShuffle(per.flat().filter((q) => !out.includes(q)), seed + 5)
  while (out.length < n && rest.length) out.push(rest.pop())
  const picked = seededShuffle(out.slice(0, n), seed + 11)
  // shuffle MCQ options (keep True/False in order)
  return picked.map((q, i) => {
    if (q.type !== 'mc') return q
    const order = seededShuffle(q.options.map((_, k) => k), seed * 31 + i)
    return {
      ...q,
      options: order.map((k) => q.options[k]),
      optionsAr: q.optionsAr ? order.map((k) => q.optionsAr[k]) : undefined,
      correct: order.indexOf(q.correct),
    }
  })
}

const all = units.map((u) => u.id)
export const models = [
  ...[1, 2, 3, 4].map((n) => ({ id: `m${n}`, title: `Mock Exam ${n}`, titleAr: `الامتحان التجريبي ${n}`, desc: 'Comprehensive – all units', units: all, n: 40, minutes: 50, seed: n * 101 })),
  ...units.map((u) => ({ id: `u${u.id}`, title: `Unit ${u.id} Test`, titleAr: `اختبار الوحدة ${u.id}`, desc: u.en, units: [u.id], n: 15, minutes: 20, seed: 700 + u.id })),
]
