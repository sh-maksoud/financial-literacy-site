import { units, lessons, glossary, allQuiz, bookPages, modelBook, official } from '../data/index.js'
import { B, useAr } from '../lang.jsx'

export default function Home({ go, progress }) {
  const ar = useAr()
  const doneCount = Object.values(progress.done).filter(Boolean).length
  const pct = Math.round((doneCount / lessons.length) * 100)
  const nextLesson = lessons.find((l) => !progress.done[l.id]) || lessons[0]
  const assessQs =
    modelBook.weeks.reduce((s, w) => s + w.tests.flat().length, 0) +
    official.keys.reduce((s, w) => s + w.tests.flat().length, 0) +
    official.full.reduce((s, w) => s + w.tests.flat().length, 0)

  return (
    <div className="home">
      <section className="hero">
        <div>
          <p className="eyebrow">Financial Literacy · Second Year Baccalaureate</p>
          <h1>
            Understand it on your own,<br /><span>step by step.</span>
          </h1>
          {ar && <p className="ar-sub big" lang="ar" dir="rtl">افهم المادة لوحدك… خطوة بخطوة</p>}
          <p className="lead">
            <B
              en="The full textbook with audio and word-by-word translation, a detailed explanation of every lesson, model answers to every Try question, the weekly assessments and review questions with solutions, calculators, flashcards and practice exams."
              ar="نص الكتاب كامل بالصوت وترجمة كل كلمة، وشرح مفصل لكل درس، وإجابات نموذجية لكل أسئلة Try، والتقييمات الأسبوعية والمراجعة بالحل، وحاسبات وبطاقات وامتحانات تجريبية."
            />
          </p>
          <div className="row">
            <button className="btn primary big" onClick={() => go(`/lesson/${nextLesson.id}`)}>
              {doneCount ? `▶ Continue with lesson ${nextLesson.id}` : '▶ Start with lesson 1'}
            </button>
            <button className="btn ghost big" onClick={() => go('/book')}>📗 Read & listen to the textbook</button>
          </div>
        </div>
        <div className="progress-card">
          <div className="ring" style={{ '--p': pct }}>
            <b>{pct}%</b>
          </div>
          <p>{doneCount} of {lessons.length} lessons completed</p>
          <button className="link" onClick={() => go('/progress')}>My progress →</button>
        </div>
      </section>

      <section className="stats">
        <div><b>{bookPages.length}</b><span>textbook pages</span></div>
        <div><b>{lessons.length}</b><span>lessons</span></div>
        <div><b>{glossary.length}</b><span>key terms</span></div>
        <div><b>{lessons.reduce((s, l) => s + l.tryQs.length, 0)}</b><span>model answers</span></div>
        <div><b>{allQuiz.length + assessQs}</b><span>solved questions</span></div>
      </section>

      <section className="tools-grid">
        {[
          ['/book', '📗', 'The Textbook', 'Full text · listen · tap any word to translate', 'نص الكتاب: استماع وترجمة أي كلمة'],
          ['/models', '🧾', 'Mock Exams', 'Timed exams like the real one + a full report', 'امتحانات تجريبية بالتوقيت'],
          ['/films', '🎬', 'Unit Films', 'A narrated, animated film for every unit', 'فيلم شرح لكل وحدة'],
          ['/assessments/official', '📒', 'Weekly Assessments', 'Weeks 1–10, every question solved', 'التقييمات الأسبوعية بالحل'],
          ['/assessments/review', '📘', 'Review & Extra Questions', 'Extra practice for weeks 1–9', 'مراجعة وأسئلة إضافية'],
          ['/flashcards', '🃏', 'Flashcards', 'Memorise the terms English ↔ Arabic', 'احفظ المصطلحات'],
          ['/exam', '📝', 'Practice Exam', 'Random questions from the units you choose', 'امتحان تجريبي'],
          ['/calculators', '🧮', 'Calculators', 'Interest, break-even, PER, CAC, BNPL… with steps', 'الحاسبات بالخطوات'],
          ['/formulas', '📐', 'Formula Sheet', 'All formulas on one page', 'كل القوانين'],
          ['/glossary', '📚', 'Glossary', 'Search any term and hear it', 'القاموس'],
          ['/guide', '🧭', 'Study Guide', 'How to answer “Explain” questions', 'إزاي تذاكر وتجاوب'],
        ].map(([to, ic, t, d, a]) => (
          <button key={to} className="tool" onClick={() => go(to)}>
            <span className="ic">{ic}</span>
            <b>{t}</b>
            <small>{d}</small>
            {ar && <small lang="ar" dir="rtl">{a}</small>}
          </button>
        ))}
      </section>

      <h2 className="section-title">Units and lessons</h2>
      <div className="units">
        {units.map((u) => (
          <div className="unit-card" key={u.id}>
            <h3>
              <span className="u-ic">{u.icon}</span> Unit {u.id}: {u.en}
            </h3>
            {ar && <p className="ar-sub" lang="ar" dir="rtl">الوحدة {u.id}: {u.ar}</p>}
            <ul>
              {u.lessons.map((l) => (
                <li key={l.id}>
                  <button className="lesson-link" onClick={() => go(`/lesson/${l.id}`)}>
                    <span className={'dot ' + (progress.done[l.id] ? 'on' : '')}>{progress.done[l.id] ? '✓' : l.id}</span>
                    <span>
                      {l.en}
                      {ar && <small lang="ar" dir="rtl">{l.ar}</small>}
                    </span>
                    {progress.quiz[l.id] != null && <span className="chip">{progress.quiz[l.id]}%</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
