import { useState } from 'react'
import { allQuiz, units } from '../data/index.js'
import { shuffle } from '../utils.js'
import Quiz from '../components/Quiz.jsx'

export default function Exam({ progress, setProgress }) {
  const [sel, setSel] = useState(units.map((u) => u.id))
  const [count, setCount] = useState(20)
  const [qs, setQs] = useState(null)
  const [runId, setRunId] = useState(0)

  const pool = allQuiz.filter((q) => sel.includes(q.unitId))
  const start = () => {
    setQs(shuffle(pool).slice(0, Math.min(count, pool.length)))
    setRunId((r) => r + 1)
  }
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const history = progress.exams || []

  if (qs) {
    return (
      <div>
        <div className="row between">
          <h1>📝 Practice Exam</h1>
          <button className="btn ghost small" onClick={() => setQs(null)}>✖ End exam</button>
        </div>
        <Quiz
          key={runId}
          questions={qs}
          showSource
          onFinish={(s, n) =>
            setProgress((p) => ({
              ...p,
              exams: [{ date: new Date().toLocaleDateString('en-GB'), score: Math.round((s / n) * 100), n }, ...(p.exams || [])].slice(0, 10),
            }))
          }
        />
      </div>
    )
  }

  return (
    <div>
      <h1>📝 Practice Exam</h1>
      <p className="muted">Choose the units and the number of questions. Questions and options are shuffled every time, and each answer is marked instantly with an explanation.</p>
      <div className="card">
        <h3>Units</h3>
        <div className="unit-pick">
          {units.map((u) => (
            <label key={u.id} className={'pick ' + (sel.includes(u.id) ? 'on' : '')}>
              <input type="checkbox" checked={sel.includes(u.id)} onChange={() => toggle(u.id)} />
              {u.icon} Unit {u.id}: {u.en}
            </label>
          ))}
        </div>
        <h3>Number of questions</h3>
        <div className="row">
          {[10, 20, 30, 50].map((c) => (
            <button key={c} className={'btn small ' + (count === c ? 'primary' : 'ghost')} onClick={() => setCount(c)}>{c}</button>
          ))}
          <span className="muted small">({pool.length} available)</span>
        </div>
        <button className="btn primary big" disabled={!pool.length} onClick={start}>🚀 Start the exam</button>
      </div>
      {history.length > 0 && (
        <div className="card">
          <h3>Your recent attempts</h3>
          <ul className="history">
            {history.map((h, k) => (
              <li key={k}><span>{h.date}</span> <b>{h.score}%</b> <small>({h.n} questions)</small></li>
            ))}
          </ul>
        </div>
      )}
      <div className="card tricks">
        <h3>💡 Exam tips</h3>
        <ul>
          <li>Read the whole question and find the <b>key word</b> (e.g. payment → Medium of exchange).</li>
          <li>Eliminate the wrong options first — usually two of them are clearly wrong.</li>
          <li>Words like <b>always / guaranteed / no risk / eliminates</b> usually appear in wrong answers.</li>
          <li>In calculations: write the formula, substitute the numbers, then add the unit (EGP / % / units).</li>
        </ul>
      </div>
    </div>
  )
}
