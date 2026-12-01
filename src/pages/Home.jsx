import { useState } from 'react'
import { units, lessons, glossary, allQuiz, bookPages, modelBook, official } from '../data/index.js'
import { B, useAr } from '../lang.jsx'

// Home sections follow the same order as the sidebar
const EXAMS = [
  ['/assessments/official', '📒', 'Weekly Assessments', 'Weeks 1–10, every question solved', 'التقييمات الأسبوعية'],
  ['/assessments/review', '📘', 'Review & Extra Questions', 'Extra practice for weeks 1–9', 'مراجعة وأسئلة إضافية'],
  ['/models', '🧾', 'Mock Exams', 'Timed exams + a full report', 'امتحانات تجريبية'],
]
const MORE = [
  ['/films', '🎬', 'Unit Films', 'A narrated film for every unit', 'فيلم شرح لكل وحدة'],
  ['/exam', '📝', 'Quick Practice', 'Random questions, instant marking', 'تدريب سريع'],
  ['/flashcards', '🃏', 'Flashcards', 'Terms English ↔ Arabic', 'البطاقات'],
  ['/glossary', '📚', 'Glossary', 'Search any term and hear it', 'القاموس'],
  ['/formulas', '📐', 'Formula Sheet', 'All formulas on one page', 'ورقة القوانين'],
  ['/calculators', '🧮', 'Calculators', 'Interest, break-even, PER… with steps', 'الحاسبات'],
  ['/guide', '🧭', 'Study Guide', 'How to study and answer', 'دليل المذاكرة'],
  ['/progress', '📊', 'My Progress', 'Your scores and lessons', 'تقدمي'],
]

export default function Home({ go, progress }) {
  const ar = useAr()
  const doneCount = Object.values(progress.done).filter(Boolean).length
  const pct = Math.round((doneCount / lessons.length) * 100)
  const nextLesson = lessons.find((l) => !progress.done[l.id]) || lessons[0]
  const [unitId, setUnitId] = useState(nextLesson.unitId || 1)
  const unit = units.find((u) => u.id === unitId) || units[0]
  const assessQs =
    modelBook.weeks.reduce((s, w) => s + w.tests.flat().length, 0) +
    official.keys.reduce((s, w) => s + w.tests.flat().length, 0) +
    official.full.reduce((s, w) => s + w.tests.flat().length, 0)

  const stats = [
    [bookPages.length, 'pages', 'صفحة'],
    [lessons.length, 'lessons', 'درس'],
    [glossary.length, 'terms', 'مصطلح'],
    [lessons.reduce((s, l) => s + l.tryQs.length, 0), 'model answers', 'إجابة'],
    [allQuiz.length + assessQs, 'solved questions', 'سؤال'],
  ]

  const Tabs = ({ items }) => (
    <div className="home-tabs">
      {items.map(([to, ic, t, d, a]) => (
        <button key={to} className="home-tab" onClick={() => go(to)}>
          <span className="ic">{ic}</span>
          <span className="txt">
            <b>{t}</b>
            <small>{d}</small>
            {ar && <small lang="ar" dir="rtl">{a}</small>}
          </span>
        </button>
      ))}
    </div>
  )

  return (
    <div className="home">
      <section className="hero">
        <div>
          <p className="eyebrow">Financial Literacy · Second Year Baccalaureate</p>
          <h1>
            Understand it on your own, <span>step by step.</span>
          </h1>
          {ar && <p className="ar-sub big" lang="ar" dir="rtl">افهم المادة لوحدك… خطوة بخطوة</p>}
          <p className="lead">
            <B
              en="The full textbook with audio and translation, every lesson explained, solved assessments and mock exams."
              ar="الكتاب كامل بالصوت والترجمة، وشرح كل درس، والتقييمات محلولة، وامتحانات تجريبية."
            />
          </p>
          <div className="row">
            <button className="btn primary" onClick={() => go(`/lesson/${nextLesson.id}`)}>
              {doneCount ? `▶ Continue with lesson ${nextLesson.id}` : '▶ Start with lesson 1'}
            </button>
            <button className="btn ghost" onClick={() => go('/book')}>📗 The Whole Textbook</button>
          </div>
        </div>
        <button className="progress-card" onClick={() => go('/progress')} title="My progress">
          <div className="ring" style={{ '--p': pct }}>
            <b>{pct}%</b>
          </div>
          <span>{doneCount}/{lessons.length} lessons</span>
        </button>
      </section>

      <section className="stats-strip">
        {stats.map(([n, en, a]) => (
          <div key={en}>
            <b>{n}</b>
            <span>{en}{ar && <i lang="ar"> · {a}</i>}</span>
          </div>
        ))}
      </section>

      <h2 className="home-h">📗 <B en="The Whole Textbook" ar="الكتاب كامل" inline /></h2>
      <Tabs items={[['/book', '📗', 'The Whole Textbook', 'Read & listen · tap any word to translate', 'الكتاب كامل بالصوت والترجمة']]} />

      <h2 className="home-h">📚 <B en="Units & lessons" ar="الوحدات والدروس" inline /></h2>
      <div className="unit-tabs" role="tablist">
        {units.map((u) => (
          <button key={u.id} role="tab" aria-selected={u.id === unitId} className={u.id === unitId ? 'on' : ''} onClick={() => setUnitId(u.id)}>
            <span>{u.icon}</span> Unit {u.id}
          </button>
        ))}
      </div>
      <div className="unit-panel">
        <h3>
          {unit.icon} Unit {unit.id}: {unit.en}
          {ar && <span className="ar-sub" lang="ar" dir="rtl">الوحدة {unit.id}: {unit.ar}</span>}
        </h3>
        <div className="lesson-grid">
          {unit.lessons.map((l) => (
            <button key={l.id} className="lesson-link" onClick={() => go(`/lesson/${l.id}`)}>
              <span className={'dot ' + (progress.done[l.id] ? 'on' : '')}>{progress.done[l.id] ? '✓' : l.id}</span>
              <span>
                {l.en}
                {ar && <small lang="ar" dir="rtl">{l.ar}</small>}
              </span>
              {progress.quiz[l.id] != null && <span className="chip">{progress.quiz[l.id]}%</span>}
            </button>
          ))}
        </div>
      </div>

      <h2 className="home-h">📝 <B en="Exams" ar="الامتحانات" inline /></h2>
      <Tabs items={EXAMS} />

      <h2 className="home-h">🧰 <B en="More" ar="المزيد" inline /></h2>
      <Tabs items={MORE} />
    </div>
  )
}
