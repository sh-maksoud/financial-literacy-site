// Builds one narrated "film" per unit from the lesson content.
// Scene: { kind, lessonId, heading, headingAr, items:[{ text, say, table? }], ar }
import { units, lessons, bookPages } from './index.js'

// what the voice should say for a piece of rich text
export function toSpeech(t) {
  return t
    .replace(/\*\*/g, '')
    .replace(/\{\{|\}\}/g, '')
    .replace(/_{2,}/g, ' blank ')
    .replace(/→/g, ', so ')
    .replace(/←/g, ' from ')
    .replace(/[↗↘✅❌⚠️💡👉✔✘➖]/gu, '')
    .replace(/−/g, ' minus ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/≈/g, ' about ')
    .replace(/ = /g, ' equals ')
    .replace(/\bvs\.?\b/g, 'versus')
    .replace(/\be\.g\.,?/g, 'for example,')
    .replace(/\bi\.e\.,?/g, 'that is,')
    .replace(/\s+/g, ' ')
    .trim()
}

// split an English section body into displayable items
function itemsOf(body) {
  const out = []
  const lines = body.split('\n')
  let i = 0
  while (i < lines.length) {
    const l = lines[i]
    if (!l.trim()) { i++; continue }
    if (l.trim().startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().slice(1, -1).split('|').map((c) => c.trim())
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells)
        i++
      }
      const say = rows.slice(0, 7).map((r) => r.filter(Boolean).join(', ')).join('. ')
      out.push({ table: rows, text: '', say: 'Look at this table. ' + toSpeech(say) })
      continue
    }
    const text = l.replace(/^\s*(- |\d+\. )/, '')
    const sub = /^\s{2,}- /.test(l)
    out.push({ text, sub, bullet: /^\s*- /.test(l), say: toSpeech(text) })
    i++
  }
  return out
}

// group items so a scene never gets too crowded
function chunkItems(items, max = 4, maxChars = 520) {
  const groups = []
  let g = []
  let n = 0
  for (const it of items) {
    const len = it.table ? 120 + it.table.length * 70 : it.text.length + 40
    if (g.length && (g.length >= max || n + len > maxChars)) {
      groups.push(g)
      g = []
      n = 0
    }
    g.push(it)
    n += len
  }
  if (g.length) {
    const prev = groups[groups.length - 1]
    const size = (a) => a.reduce((t, it) => t + (it.table ? 120 + it.table.length * 70 : it.text.length + 40), 0)
    if (prev && size(g) < 220 && size(prev) + size(g) <= maxChars * 1.35 && prev.length + g.length <= max + 1) prev.push(...g)
    else groups.push(g)
  }
  return groups
}

// complete lesson: every block of the textbook, grouped under its headings
function bookScenes(l) {
  const pages = bookPages.filter((p) => p.lesson === l.id)
  const blocks = pages.flatMap((p) => p.blocks)
  const S = []
  let head = l.en
  let headAr = l.ar
  let items = []
  let ar = []
  const flush = () => {
    if (!items.length) return
    const groups = chunkItems(items)
    groups.forEach((g, gi) => {
      S.push({
        kind: 'points',
        lessonId: l.id,
        heading: head + (groups.length > 1 ? ` (${gi + 1}/${groups.length})` : ''),
        headingAr: headAr,
        items: gi === 0 ? [{ text: '', say: toSpeech(head.replace(/^Lesson \d+\s*[–-]\s*/, '')) + '.', silent: true }, ...g] : g,
        ar: gi === 0 ? ar.join('\n') : '',
      })
    })
    items = []
    ar = []
  }
  for (const [type, en, a] of blocks) {
    if (type === 'h' && /^Lesson \d+/.test(en)) continue // the title scene already shows it
    if (type === 'h' || type === 'h3') {
      flush()
      head = en.replace(/\*\*/g, '')
      headAr = a.replace(/\*\*/g, '')
      continue
    }
    if (type === 'tbl') {
      const rows = en.split('\n').map((x) => x.trim()).filter((x) => x.startsWith('|'))
        .map((x) => x.slice(1, -1).split('|').map((c) => c.trim())).filter((r) => !r.every((c) => /^:?-+:?$/.test(c)))
      items.push({ table: rows, text: '', say: 'Look at this table. ' + toSpeech(rows.map((r) => r.filter(Boolean).join(', ')).join('. ')) })
      ar.push(a)
      continue
    }
    items.push({
      text: type === 'q' ? '✍️ ' + en : type === 'note' ? '👉 ' + en : en,
      bullet: type === 'li',
      sub: type === 'sub',
      say: toSpeech(en),
    })
    ar.push((type === 'li' || type === 'sub' ? '- ' : '') + a)
  }
  flush()
  return S
}

function lessonScenes(l, full) {
  const x = l.x || {}
  const S = []
  S.push({
    kind: 'title',
    lessonId: l.id,
    heading: l.en,
    headingAr: l.ar,
    items: [
      { text: `Lesson ${l.id}`, say: `Lesson ${l.id}. ${toSpeech(l.en)}.` },
      { text: x.overview || '', say: toSpeech(x.overview || '') },
    ],
    ar: l.overview,
  })
  if (full) S.push(...bookScenes(l))
  else l.sections.forEach((s, k) => {
    const body = x.sections?.[k]
    if (!body) return
    const groups = chunkItems(itemsOf(body))
    groups.forEach((g, gi) => {
      S.push({
        kind: 'points',
        lessonId: l.id,
        heading: s.en + (groups.length > 1 ? ` (${gi + 1}/${groups.length})` : ''),
        headingAr: s.ar,
        items: gi === 0 ? [{ text: '', say: toSpeech(s.en) + '.', silent: true }, ...g] : g,
        ar: gi === 0 ? s.body : '',
      })
    })
  })
  const terms = l.terms.slice(0, 5)
  if (terms.length)
    S.push({
      kind: 'terms',
      lessonId: l.id,
      heading: 'Key terms',
      headingAr: 'المصطلحات الأساسية',
      items: terms.map((t, k) => ({
        text: t.en,
        def: x.defs?.[k] || '',
        ar: t.ar,
        say: `${toSpeech(t.en)}. ${toSpeech(x.defs?.[k] || '')}`,
      })),
    })
  const ex = l.examples[0]
  const exEn = x.examples?.[0]
  if (ex)
    S.push({
      kind: 'example',
      lessonId: l.id,
      heading: 'Worked example: ' + (exEn?.title || ex.title),
      headingAr: ex.title,
      items: [
        { text: ex.problem, problem: true, say: 'Worked example. ' + toSpeech(ex.problem) },
        ...(exEn?.steps || ex.steps).map((s) => ({ text: s, say: toSpeech(s) })),
        { text: ex.answer, answer: true, say: 'The answer: ' + toSpeech(ex.answer) },
      ],
    })
  const tips = (x.tricks || l.tricks).slice(0, 3)
  if (tips.length)
    S.push({
      kind: 'tips',
      lessonId: l.id,
      heading: 'Remember',
      headingAr: 'افتكر',
      items: tips.map((t) => ({ text: t, say: toSpeech(t) })),
      ar: l.tricks.slice(0, 3).map((t) => '- ' + t).join('\n'),
    })
  return S
}

function build(full) {
  return units.map((u) => {
  const ls = lessons.filter((l) => l.unitId === u.id)
  const intro = {
    kind: 'unit',
    lessonId: 0,
    heading: `Unit ${u.id}: ${u.en}`,
    headingAr: `الوحدة ${u.id}: ${u.ar}`,
    items: [
      { text: '', say: `Welcome to unit ${u.id}: ${u.en}. In this film, we will go through ${ls.length} lessons${full ? ', reading every part of the textbook' : ''}.`, silent: true },
      ...ls.map((l) => ({ text: `${l.id}. ${l.en}`, say: `Lesson ${l.id}: ${toSpeech(l.en)}.` })),
    ],
  }
  const outro = {
    kind: 'end',
    lessonId: 0,
    heading: `Well done! You finished Unit ${u.id}`,
    headingAr: `برافو! خلّصت الوحدة ${u.id}`,
    items: [
      { text: 'Answer the Book Questions of each lesson', say: 'Now, answer the book questions of each lesson, and compare your answers with the model answers.' },
      { text: 'Take the Self-Test and the weekly Assessment', say: 'Then take the self-test and the weekly assessment.' },
      { text: 'Review the key terms with Flashcards', say: 'Finally, review the key terms with the flashcards. Good luck!' },
    ],
  }
  return { unit: u, scenes: [intro, ...ls.flatMap((l) => lessonScenes(l, full)), outro] }
  })
}

export const films = build(true) // complete lessons (every word of the textbook)
export const filmsShort = build(false) // quick summary
