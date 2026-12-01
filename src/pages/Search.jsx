import { useEffect, useMemo, useRef, useState } from 'react'
import { lessons, glossary, allQuiz, bookPages, formulas, modelBook, official } from '../data/index.js'
import { useAr } from '../lang.jsx'

// ───────── search the whole site (English and Arabic) ─────────
const clean = (s) => String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()
// normalise: lower case, no Arabic diacritics, unify alef / yaa / taa marbuta
const norm = (s) =>
  clean(s)
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')

const GROUPS = [
  ['lesson', '📚', 'Lessons', 'الدروس'],
  ['term', '🔤', 'Key terms', 'المصطلحات'],
  ['formula', '📐', 'Formulas', 'القوانين'],
  ['book', '📗', 'Textbook', 'الكتاب'],
  ['weekly', '📒', 'Weekly Assessments', 'التقييمات الأسبوعية'],
  ['review', '📘', 'Review & Extra Questions', 'مراجعة وأسئلة إضافية'],
  ['try', '✍️', 'Book Questions', 'أسئلة الكتاب'],
  ['quiz', '🎯', 'Self-Test', 'اختبر نفسك'],
]

function buildIndex() {
  const out = []
  const add = (group, to, title, en, ar, where) => out.push({ group, to, title: clean(title), en: clean(en), ar: clean(ar), where, key: norm(`${title} ${en} ${ar}`) })
  for (const l of lessons) add('lesson', `/lesson/${l.id}`, `${l.id}. ${l.en}`, l.x.overview || '', `${l.ar} ${l.overview || ''}`, `Unit ${l.unitId}`)
  for (const g of glossary) add('term', `/lesson/${g.lessonId}/terms`, g.en, g.defEn, `${g.ar} – ${g.def || ''}`, `Lesson ${g.lessonId}`)
  for (const f of formulas) add('formula', '/formulas', f.name, `${f.f}  ${f.ex ? '· e.g. ' + f.ex : ''}`, f.ar, `Lesson ${f.lesson}`)
  for (const p of bookPages)
    p.blocks.forEach(([type, en, ar]) => {
      if (type === 'tbl') en = en.replace(/\|/g, ' ').replace(/-{3,}/g, ' ')
      add('book', `/book/${p.page}`, p.title, en, ar, `Page ${p.page}`)
    })
  const assess = (group, base, weeks) =>
    weeks.forEach((w) =>
      w.tests.forEach((t, ti) =>
        t.forEach((q, qi) => {
          const ans = q.t === 'mc' ? q.opts[q.correct].split('|')[0] : q.t === 'tf' ? (q.ans ? 'True' : 'False') : q.ans
          add(group, `${base}/${w.n}`, q.q, `✅ ${ans}`, q.qAr, `Week ${w.n} · Test ${ti + 1} · Q${qi + 1}`)
        }),
      ),
    )
  assess('weekly', '/assessments/official', [...official.keys, ...official.full])
  assess('review', '/assessments/review', modelBook.weeks)
  for (const l of lessons) l.tryQs.forEach((q, i) => add('try', `/lesson/${l.id}/try`, q.q, q.aEn || '', `${q.qAr || ''} ${q.a || ''}`, `Lesson ${l.id} · Q${i + 1}`))
  for (const q of allQuiz) add('quiz', `/lesson/${q.lessonId}/quiz`, q.q, `✅ ${q.options[q.correct]}`, '', `Lesson ${q.lessonId}`)
  return out
}

// text with the searched words highlighted, cut around the first match
function Hi({ text, words, max = 170 }) {
  if (!text) return null
  let s = text
  const low = norm(s)
  const first = Math.min(...words.map((w) => low.indexOf(w)).filter((i) => i >= 0), Infinity)
  if (s.length > max) {
    const start = first === Infinity ? 0 : Math.max(0, first - 50)
    s = (start > 0 ? '… ' : '') + s.slice(start, start + max) + (start + max < text.length ? ' …' : '')
  }
  const re = new RegExp('(' + words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi')
  // highlight on the plain text (Arabic diacritics are rare in the data)
  return s.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
}

export default function Search({ q = '', go }) {
  const ar = useAr()
  const index = useMemo(buildIndex, [])
  const [text, setText] = useState(q)
  const [more, setMore] = useState({})
  const input = useRef(null)
  useEffect(() => input.current?.focus(), [])
  useEffect(() => setText(q), [q])

  const words = norm(text).split(' ').filter((w) => w.length > 1 || /\d/.test(w))
  const results = useMemo(() => {
    if (!words.length) return []
    return index.filter((r) => words.every((w) => r.key.includes(w)))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words.join(' '), index])

  const update = (v) => {
    setText(v)
    setMore({})
    // keep the search in the address so the Back button returns to it
    window.history.replaceState(null, '', '#/search/' + encodeURIComponent(v))
  }

  return (
    <div className="search-page">
      <h1>🔍 Search</h1>
      <div className="search-box">
        <input
          ref={input}
          type="text"
          enterKeyHint="search"
          value={text}
          onChange={(e) => update(e.target.value)}
          placeholder="Search lessons, terms, questions… (English or عربي)"
          aria-label="Search the site"
        />
        {text && <button className="icon-btn" onClick={() => update('')} title="Clear">✕</button>}
      </div>

      {!words.length && (
        <div className="search-tips">
          <p className="muted">Type a word in English or Arabic. Try:</p>
          <div className="row">
            {['inflation', 'break-even', 'zakat', 'compound interest', 'الشمول المالي', 'ESG'].map((s) => (
              <button key={s} className="chip link-chip" onClick={() => update(s)}>{s}</button>
            ))}
          </div>
        </div>
      )}

      {words.length > 0 && (
        <p className="muted search-count">
          {results.length ? `${results.length} results` : 'No results – try another word or a shorter one.'}
          {ar && results.length > 0 && <span lang="ar"> · {results.length} نتيجة</span>}
        </p>
      )}

      {GROUPS.map(([g, ic, title, titleAr]) => {
        const list = results.filter((r) => r.group === g)
        if (!list.length) return null
        const shown = more[g] ? list : list.slice(0, 6)
        return (
          <section key={g} className="search-group">
            <h2>
              {ic} {title} <span className="count">{list.length}</span>
              {ar && <small lang="ar"> · {titleAr}</small>}
            </h2>
            {shown.map((r, i) => (
              <button key={i} className="search-hit" onClick={() => go(r.to)}>
                <span className="where">{r.where}</span>
                <b><Hi text={r.title} words={words} max={140} /></b>
                {r.en && r.en !== r.title && <span className="en"><Hi text={r.en} words={words} /></span>}
                {r.ar && (ar || /[؀-ۿ]/.test(text)) && (
                  <span className="ar" lang="ar" dir="rtl"><Hi text={r.ar} words={words} /></span>
                )}
              </button>
            ))}
            {list.length > 6 && !more[g] && (
              <button className="btn small ghost" onClick={() => setMore({ ...more, [g]: true })}>Show all {list.length}</button>
            )}
          </section>
        )
      })}
    </div>
  )
}
