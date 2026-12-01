import { useMemo, useState } from 'react'
import { shuffle } from '../utils.js'
import { Inline } from './Rich.jsx'
import { ArBlock } from '../lang.jsx'
import SpeakBtn from './SpeakBtn.jsx'

function Why({ q }) {
  return (
    <>
      <p className="why">💡 <Inline text={q.whyEn || q.why} /></p>
      {q.whyEn && <ArBlock><p><Inline text={q.why} /></p></ArBlock>}
    </>
  )
}

// اختبار اختيار من متعدد: يعرض سؤالاً سؤالاً مع تصحيح فوري وشرح
export default function Quiz({ questions, onFinish, title, showSource }) {
  // خلط الاختيارات مع الاحتفاظ بالإجابة الصحيحة
  const prepared = useMemo(
    () =>
      questions.map((q) => {
        const all = q.options.map((o, i) => ({ o, ok: i === q.correct }))
        const opts = q.keepOrder ? all : shuffle(all)
        return { ...q, opts }
      }),
    [questions],
  )
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [answers, setAnswers] = useState([])
  const done = answers.length === prepared.length && prepared.length > 0

  if (!prepared.length) return <p className="muted">No questions.</p>

  if (done) {
    const score = answers.filter((a) => a.ok).length
    const pct = Math.round((score / prepared.length) * 100)
    const wrong = answers.filter((a) => !a.ok)
    return (
      <div className="quiz-result">
        <div className={'score-circle ' + (pct >= 85 ? 'good' : pct >= 60 ? 'mid' : 'bad')}>
          <b>{pct}%</b>
          <span>{score} / {prepared.length}</span>
        </div>
        <p className="center big">
          {pct >= 85 ? 'Excellent! 🌟 You understand this well.' : pct >= 60 ? 'Good 👍 Review your mistakes below and try again.' : 'Review the explanation and tips, then try again 💪'}
        </p>
        {wrong.length > 0 && (
          <div className="review">
            <h4>Review your mistakes</h4>
            {wrong.map((a, k) => (
              <div className="review-item" key={k}>
                <p className="en-q">{a.q.q}</p>
                <p>❌ Your answer: <span className="en">{a.chosen}</span></p>
                <p>✅ Correct: <span className="en">{a.q.options[a.q.correct]}</span></p>
                <Why q={a.q} />
              </div>
            ))}
          </div>
        )}
        <div className="row center">
          <button
            className="btn"
            onClick={() => {
              setIdx(0)
              setPicked(null)
              setAnswers([])
            }}
          >
            🔁 Try again
          </button>
        </div>
      </div>
    )
  }

  const q = prepared[idx]
  const choose = (k) => {
    if (picked !== null) return
    setPicked(k)
  }
  const next = () => {
    const ok = q.opts[picked].ok
    const newAns = [...answers, { q, ok, chosen: q.opts[picked].o }]
    setAnswers(newAns)
    setPicked(null)
    if (idx + 1 < prepared.length) setIdx(idx + 1)
    else onFinish && onFinish(newAns.filter((a) => a.ok).length, prepared.length)
  }

  return (
    <div className="quiz">
      {title && <h3>{title}</h3>}
      <div className="quiz-top">
        <span>Question {idx + 1} of {prepared.length}</span>
        {showSource && <span className="chip">Lesson {q.lessonId}</span>}
        {q.src && <span className="chip">{q.src}</span>}
      </div>
      <div className="bar"><i style={{ width: `${(idx / prepared.length) * 100}%` }} /></div>
      <p className="en-q">{q.q} <SpeakBtn text={[q.q, ...q.opts.map((o, k) => `${String.fromCharCode(65 + k)}: ${o.o}.`)].join(' ')} /></p>
      <div className="options">
        {q.opts.map((op, k) => {
          let cls = 'opt'
          if (picked !== null) {
            if (op.ok) cls += ' right'
            else if (k === picked) cls += ' wrong'
          }
          return (
            <button key={k} className={cls} onClick={() => choose(k)}>
              <b>{String.fromCharCode(65 + k)}</b> {op.o}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className={'feedback ' + (q.opts[picked].ok ? 'ok' : 'no')}>
          <b>{q.opts[picked].ok ? '✅ Correct!' : '❌ Not quite'}</b>
          <Why q={q} />
          <button className="btn" onClick={next}>
            {idx + 1 < prepared.length ? 'Next question →' : 'See my result 🏁'}
          </button>
        </div>
      )}
    </div>
  )
}
