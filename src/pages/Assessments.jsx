import { useEffect, useState } from 'react'
import { modelBook, official, getLesson } from '../data/index.js'
import SpeakBtn from '../components/SpeakBtn.jsx'
import { B, ArBlock, useAr } from '../lang.jsx'

const BOOKS = { review: modelBook, official }

export default function Assessments({ book, week, go }) {
  // keep the selected week visible in the tab bar (it scrolls sideways on phones)
  useEffect(() => {
    const el = document.querySelector('.week-tabs .on')
    const bar = el?.parentElement
    if (el && bar) bar.scrollLeft = el.offsetLeft - bar.clientWidth / 2 + el.clientWidth / 2
  }, [book, week])
  if (!book || !BOOKS[book]) return <Shelf go={go} />
  const b = BOOKS[book]
  const weeks = b.weeks || [...b.keys, ...b.full]
  const tab = b.tabLabel || 'Week'
  const w = weeks.find((x) => String(x.n) === String(week)) || null
  return (
    <div className="assess">
      <div className="row between">
        {book !== 'guide' && <button className="link" onClick={() => go('/assessments')}>← Assessments & review</button>}
      </div>
      <h1>{book === 'review' ? '📘' : book === 'guide' ? '📑' : '📒'} {b.title}</h1>
      {book === 'guide' && <B en="" ar={b.titleAr} />}
      {b.author && <p className="muted">by {b.author}</p>}
      <p className="hint">
        <B en={b.note && book !== 'review' ? b.note : 'Extra review questions with model answers, Arabic translation and explanations – these are not the official weekly assessments. ⚠️ marks a question that goes beyond the Ministry textbook — treat it as extra information.'}
          ar={b.noteAr || b.note} />
      </p>
      <div className="week-tabs">
        {weeks.map((x) => (
          <button key={x.n} className={w && w.n === x.n ? 'on' : ''} onClick={() => go(`/assessments/${book}/${x.n}`)}>
            {tab} {x.n}
          </button>
        ))}
      </div>
      {!w ? (
        <div className="week-list">
          {weeks.map((x) => (
            <button key={x.n} className="tool" onClick={() => go(`/assessments/${book}/${x.n}`)}>
              <span className="ic">🗓️</span>
              <b>{tab} {x.n}: {x.title}</b>
              <B en="" ar={x.titleAr} />
              <small>{x.keyOnly || (book === 'official' && b.keys.includes(x)) ? 'Answer key' : `${x.tests.flat().length} questions with answers`}</small>
            </button>
          ))}
        </div>
      ) : (
        <Week w={w} keyOnly={book === 'official' && b.keys.includes(w)} go={go} tab={tab} testLabel={b.testLabel || 'Test'} />
      )}
    </div>
  )
}

function Shelf({ go }) {
  const ar = useAr()
  const count = (b) => (b === modelBook ? b.weeks : [...b.keys, ...b.full]).reduce((s, w) => s + w.tests.flat().length, 0)
  return (
    <div>
      <h1>📒 Assessments & Review</h1>
      {ar && <p className="ar-sub" lang="ar" dir="rtl">التقييمات الأسبوعية والمراجعة بالحل</p>}
      <p className="muted">
        <B en="Answer every question yourself, check it instantly, and read why the answer is right." ar="جاوب كل سؤال بنفسك واعرف فوراً إجابتك صح ولا غلط وليه." />
      </p>
      <div className="tools-grid">
        <button className="tool" onClick={() => go('/assessments/official')}>
          <span className="ic">📒</span>
          <b>{official.title}</b>
          <small>The official weekly assessments · Weeks 1–10 · {count(official)} questions with answers</small>
          {ar && <small lang="ar" dir="rtl">{official.titleAr}</small>}
        </button>
        <button className="tool" onClick={() => go('/assessments/review')}>
          <span className="ic">📘</span>
          <b>{modelBook.title}</b>
          <small>Extra practice, not the assessments · Weeks 1–9 · {count(modelBook)} questions + vocabulary</small>
          {ar && <small lang="ar" dir="rtl">{modelBook.titleAr}</small>}
        </button>
      </div>
    </div>
  )
}

function Week({ w, keyOnly, go, tab, testLabel }) {
  const [reveal, setReveal] = useState(false)
  const lesson = getLesson(w.lesson)
  return (
    <div>
      <h2>
        {tab} {w.n}: {w.title}
        <B en="" ar={w.titleAr} inline />
      </h2>
      <div className="row">
        {lesson && (
          <button className="chip link-chip" onClick={() => go(`/lesson/${lesson.id}`)}>📖 Revise lesson {lesson.id}: {lesson.en}</button>
        )}
        {!keyOnly && (
          <label className="check">
            <input type="checkbox" checked={reveal} onChange={(e) => setReveal(e.target.checked)} /> Show all answers (answer-key mode)
          </label>
        )}
        <button className="btn small ghost no-print" onClick={() => window.print()}>🖨️ Print</button>
      </div>
      {w.tests.map((t, ti) => (
        <div className="card" key={`${w.n}-${ti}`}>
          <h3>{testLabel} {ti + 1}</h3>
          {keyOnly ? <KeyTable items={t} /> : t.map((q, qi) => <Question key={`${w.n}-${ti}-${qi}-${reveal}`} q={q} n={qi + 1} reveal={reveal} />)}
        </div>
      ))}
      {w.vocab?.length > 0 && (
        <div className="card">
          <h3>🔤 Vocabulary</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>English</th><th lang="ar">العربية</th><th lang="ar">المعنى</th></tr></thead>
              <tbody>
                {w.vocab.map(([e, a, m]) => (
                  <tr key={e}>
                    <td className="en-cell"><b>{e}</b> <SpeakBtn text={e} /></td>
                    <td lang="ar" dir="rtl">{a}</td>
                    <td lang="ar" dir="rtl">{m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function KeyTable({ items }) {
  const ar = useAr()
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Q</th><th>Answer</th><th>Explanation</th>{ar && <th lang="ar">الشرح</th>}</tr>
        </thead>
        <tbody>
          {items.map((k) => (
            <tr key={k.n}>
              <td><b>{k.n}</b></td>
              <td><span className="chip">{k.ans}</span></td>
              <td>{k.en}</td>
              {ar && <td lang="ar" dir="rtl">{k.ar}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Question({ q, n, reveal }) {
  const ar = useAr()
  const [pick, setPick] = useState(null)
  const [open, setOpen] = useState(false)
  const [mine, setMine] = useState('')
  const answered = reveal || open || pick !== null
  const warn = /⚠️/.test((q.expAr || '') + (q.ansAr || '') + (q.qAr || ''))

  return (
    <div className="aq">
      <p className="en-q">
        <span className="qnum">{n}</span> {q.q}
        {warn && <span className="chip warn">⚠️ beyond the textbook</span>}
        <SpeakBtn text={q.q} />
      </p>
      {q.note && (
        <p className="q-note">
          ({q.note})
          {ar && q.noteAr && <span className="ar-sub" lang="ar" dir="rtl">({q.noteAr})</span>}
        </p>
      )}
      <ArBlock><p>{q.qAr}</p></ArBlock>

      {q.t === 'mc' && (
        <div className="options">
          {q.opts.map((o, k) => {
            const [en, a] = o.split('|')
            let cls = 'opt'
            if (answered) {
              if (k === q.correct) cls += ' right'
              else if (k === pick) cls += ' wrong'
            }
            return (
              <button key={k} className={cls} onClick={() => pick === null && setPick(k)}>
                <b>{String.fromCharCode(65 + k)}</b>
                <span>
                  {en}
                  {ar && a && <span className="ar-sub" lang="ar" dir="rtl">{a}</span>}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {q.t === 'tf' && (
        <div className="row">
          {[true, false].map((v) => {
            let cls = 'btn small ghost'
            if (answered) {
              if (v === q.ans) cls = 'btn small primary'
              else if (v === pick) cls = 'btn small danger'
            }
            return (
              <button key={String(v)} className={cls} onClick={() => pick === null && setPick(v)}>
                {v ? '✔ True' : '✘ False'}
              </button>
            )
          })}
        </div>
      )}

      {(q.t === 'mc' || q.t === 'tf') && !answered && (
        <button className="btn small" onClick={() => setOpen(true)}>👀 Show the model answer</button>
      )}

      {(q.t === 'mc' || q.t === 'tf') && answered && (
        <div className={'feedback ' + (pick === null ? 'ok' : (q.t === 'mc' ? pick === q.correct : pick === q.ans) ? 'ok' : 'no')}>
          {pick !== null && <b>{(q.t === 'mc' ? pick === q.correct : pick === q.ans) ? '✅ Correct!' : '❌ Not quite'}</b>}
          <p>
            Answer: <b>{q.t === 'mc' ? `${String.fromCharCode(65 + q.correct)}) ${q.opts[q.correct].split('|')[0]}` : q.ans ? 'True' : 'False'}</b>
          </p>
          {q.exp && <p>💡 {q.exp}</p>}
          {q.expAr && (q.exp ? <ArBlock><p>{q.expAr}</p></ArBlock> : <p lang="ar" dir="rtl">💡 {q.expAr}</p>)}
        </div>
      )}

      {q.t === 'es' && (
        <>
          {!reveal && <textarea dir="auto" placeholder="Write your answer here…" value={mine} onChange={(e) => setMine(e.target.value)} />}
          {!(open || reveal) ? (
            <button className="btn small" onClick={() => setOpen(true)}>👀 Show the model answer</button>
          ) : (
            <div className="model">
              <p className="en-a">
                ✅ {q.ans}
                <SpeakBtn text={q.ans} />
              </p>
              <ArBlock><p>{q.ansAr}</p></ArBlock>
            </div>
          )}
        </>
      )}
    </div>
  )
}
