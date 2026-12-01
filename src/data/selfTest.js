// Self-Test question bank for one lesson: the lesson quiz + the assessments of the same lesson + key-term questions
import { getLesson, glossary, modelBook, official } from './index.js'
import { shuffle } from '../utils.js'

const en = (o) => String(o).split('|')[0].trim()

function fromAssessments(lessonId) {
  const out = []
  const weeks = [...official.full, ...modelBook.weeks].filter((w) => w.lesson === lessonId)
  for (const w of weeks)
    for (const t of w.tests)
      for (const q of t) {
        if (q.t === 'mc')
          out.push({ q: q.q, options: q.opts.map(en), correct: q.correct, whyEn: q.exp || '', why: q.expAr || '', src: 'Assessment' })
        else if (q.t === 'tf')
          out.push({ q: 'True or False: ' + q.q, options: ['True', 'False'], correct: q.ans ? 0 : 1, keepOrder: true, whyEn: q.exp || '', why: q.expAr || '', src: 'Assessment' })
      }
  return out
}

function fromTerms(lessonId) {
  const lesson = getLesson(lessonId)
  const mine = glossary.filter((g) => g.lessonId === lessonId && g.defEn)
  const sameUnit = glossary.filter((g) => g.unitId === lesson.unitId && g.lessonId !== lessonId && g.defEn)
  const pickOthers = (g, key) => {
    const seen = new Set([g[key].toLowerCase()])
    const res = []
    for (const o of [...shuffle(mine), ...shuffle(sameUnit)]) {
      const v = o[key]
      if (o === g || seen.has(v.toLowerCase())) continue
      seen.add(v.toLowerCase())
      res.push(v)
      if (res.length === 3) break
    }
    return res
  }
  return mine.flatMap((g, i) => {
    const others = pickOthers(g, i % 2 ? 'defEn' : 'en')
    if (others.length < 3) return []
    const why = `${g.en} = ${g.ar}: ${g.def}`
    const whyEn = `${g.en}: ${g.defEn}`
    return i % 2
      ? [{ q: `What does “${g.en}” mean?`, options: [g.defEn, ...others], correct: 0, why, whyEn, src: 'Key term' }]
      : [{ q: `Which term means: “${g.defEn}”?`, options: [g.en, ...others], correct: 0, why, whyEn, src: 'Key term' }]
  })
}

// a new mixed set every time: all the lesson-quiz questions + random questions from the other banks
export function makeSelfTest(lessonId, size = 15) {
  const lesson = getLesson(lessonId)
  const x = lesson.x || {}
  const base = lesson.quiz.map((q, k) => ({ ...q, whyEn: x.why?.[k] || '', src: 'Lesson quiz' }))
  const extra = shuffle([...fromAssessments(lessonId), ...fromTerms(lessonId)])
  return shuffle([...base, ...extra].slice(0, Math.max(size, base.length)))
}

export const selfTestBankSize = (lessonId) => getLesson(lessonId).quiz.length + fromAssessments(lessonId).length + fromTerms(lessonId).length
