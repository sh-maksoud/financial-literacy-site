import { useEffect, useMemo, useState } from 'react'
import { units, lessons } from '../data/index.js'
import { models, buildExam, examPool, seededShuffle } from '../data/examPool.js'
import { B, useAr } from '../lang.jsx'
import SpeakBtn from '../components/SpeakBtn.jsx'

const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
const grade = (p) => (p >= 90 ? ['Excellent', 'ممتاز', '🌟'] : p >= 75 ? ['Very good', 'جيد جداً', '👏'] : p >= 65 ? ['Good', 'جيد', '👍'] : p >= 50 ? ['Pass', 'مقبول', '🙂'] : ['Needs more revision', 'محتاج مراجعة', '💪'])

export default function ModelExams({ id, go, progress, setProgress }) {
  const model = models.find((m) => m.id === id)
  const [custom, setCustom] = useState(null)
  if (custom) return <Runner key={custom.key} exam={custom} go={go} onExit={() => setCustom(null)} progress={progress} setProgress={setProgress} />
  if (!model) return <ExamList go={go} progress={progress} setProgress={setProgress} startCustom={setCustom} />
  const exam = { ...model, key: model.id, questions: buildExam(model.units, model.n, model.seed) }
  return <Runner key={model.id} exam={exam} go={go} onExit={() => go('/models')} progress={progress} setProgress={setProgress} />
}

function ExamList({ go, progress, setProgress, startCustom }) {
  const ar = useAr()
  const best = progress.models || {}
  const mistakes = Object.keys(progress.mistakes || {})
  return (
    <div>
      <h1>🧾 Mock Exams</h1>
      {ar && <p className="ar-sub" lang="ar" dir="rtl">امتحانات تجريبية بالتوقيت زي الامتحان الحقيقي</p>}
      <p className="muted">
        <B
          en="Real exam conditions: a timer, no hints while you answer, and a full report at the end with your score in every unit and the explanation of every mistake. The same exam always has the same questions, so you can retake it and watch your score improve."
          ar="ظروف امتحان حقيقية: تايمر، ومفيش تصحيح وانت بتحل، وفي الآخر تقرير كامل بدرجتك في كل وحدة وشرح كل غلطة. الامتحان نفسه بيفضل بنفس الأسئلة علشان تعيده وتشوف درجتك بتتحسن."
        />
      </p>
      <h2 className="section-title">Comprehensive exams <small className="muted">· all units</small></h2>
      <div className="tools-grid">
        {models.filter((m) => m.id.startsWith('m')).map((m) => (
          <ModelCard key={m.id} m={m} best={best[m.id]} go={go} />
        ))}
      </div>
      <h2 className="section-title">Unit tests</h2>
      <div className="tools-grid">
        {models.filter((m) => m.id.startsWith('u')).map((m) => (
          <ModelCard key={m.id} m={m} best={best[m.id]} go={go} />
        ))}
      </div>
      <div className="card">
        <h3>🔁 <B en="Retry my mistakes" ar="أعد حل أخطائي" inline /></h3>
        <p className="muted small">Every question you got wrong in a mock exam is saved here until you answer it correctly. ({mistakes.length} saved)</p>
        <button
          className="btn primary"
          disabled={!mistakes.length}
          onClick={() =>
            startCustom({
              key: 'mist-' + Date.now(),
              id: 'mistakes',
              title: 'My mistakes',
              titleAr: 'أخطائي',
              minutes: 0,
              questions: seededShuffle(examPool.filter((q) => mistakes.includes(q.key)), Date.now() % 1000).slice(0, 40),
            })
          }
        >
          ▶ Start ({Math.min(40, mistakes.length)} questions)
        </button>
      </div>
      <p className="muted small">
        Want a quick self-made test with instant marking? Use the <button className="link" onClick={() => go('/exam')}>Practice Exam</button>.
      </p>
      <button
        className="btn danger"
        disabled={!Object.keys(best).length && !mistakes.length && !(progress.exams || []).length}
        onClick={() => {
          if (window.confirm('Reset all mock exam results? Your best scores and saved mistakes will be deleted.'))
            setProgress((p) => ({ ...p, models: {}, mistakes: {}, exams: [] }))
        }}
      >
        🗑️ Reset mock exam results
      </button>
    </div>
  )
}

function ModelCard({ m, best, go }) {
  const ar = useAr()
  return (
    <button className="tool model-card" onClick={() => go(`/models/${m.id}`)}>
      <span className="ic">{m.id.startsWith('m') ? '🧾' : units.find((u) => u.id === m.units[0])?.icon}</span>
      <b>{m.title}</b>
      {ar && <small lang="ar" dir="rtl">{m.titleAr}</small>}
      <small>{m.desc}</small>
      <small className="muted">{m.n} questions · ⏱ {m.minutes} min</small>
      {best != null && <span className={'chip ' + (best >= 65 ? 'ok' : 'warn')}>Best: {best}%</span>}
    </button>
  )
}

function Runner({ exam, go, onExit, progress, setProgress }) {
  const ar = useAr()
  const qs = exam.questions
  const [answers, setAnswers] = useState({})
  const [flags, setFlags] = useState({})
  const [i, setI] = useState(0)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const [left, setLeft] = useState(exam.minutes * 60)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!started || done || paused || !exam.minutes) return
    const t = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [started, done, paused, exam.minutes])
  useEffect(() => {
    if (started && !done && exam.minutes && left <= 0) submit(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left])

  const answered = Object.keys(answers).length
  function submit(auto) {
    if (!auto && answered < qs.length && !window.confirm(`You answered ${answered} of ${qs.length} questions. Submit anyway?`)) return
    setDone(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const score = qs.filter((q, k) => answers[k] === q.correct).length
    const pct = Math.round((score / qs.length) * 100)
    setProgress((p) => {
      const mistakes = { ...(p.mistakes || {}) }
      qs.forEach((q, k) => {
        if (answers[k] === q.correct) delete mistakes[q.key]
        else mistakes[q.key] = 1
      })
      return {
        ...p,
        mistakes,
        models: exam.id === 'mistakes' ? p.models : { ...(p.models || {}), [exam.id]: Math.max(pct, p.models?.[exam.id] || 0) },
        exams: [{ date: new Date().toLocaleDateString('en-GB'), score: pct, n: qs.length, title: exam.title }, ...(p.exams || [])].slice(0, 15),
      }
    })
  }

  if (!started)
    return (
      <div className="exam-start card">
        <button className="link" onClick={onExit}>← All mock exams</button>
        <h1>🧾 {exam.title}</h1>
        {ar && <p className="ar-sub" lang="ar" dir="rtl">{exam.titleAr}</p>}
        <ul className="exam-rules">
          <li>📝 {qs.length} questions (multiple choice and True / False)</li>
          {exam.minutes ? <li>⏱ Time: {exam.minutes} minutes – the exam is submitted automatically when time is up</li> : <li>⏱ No time limit</li>}
          <li>🚩 Flag any question to come back to it; the number grid shows what is left</li>
          <li>✅ Your answers are marked only after you press <b>Submit</b></li>
        </ul>
        {ar && (
          <ul className="exam-rules" lang="ar" dir="rtl">
            <li>{qs.length} سؤال (اختيار من متعدد وصح وخطأ)</li>
            {exam.minutes ? <li>الوقت {exam.minutes} دقيقة والامتحان بيتسلم لوحده لما الوقت يخلص</li> : <li>من غير وقت</li>}
            <li>علّم على أي سؤال علشان ترجعله</li>
            <li>التصحيح بيظهر بعد ما تدوس Submit بس</li>
          </ul>
        )}
        <button className="btn primary big" onClick={() => setStarted(true)}>▶ Start the exam</button>
      </div>
    )

  const retake = () => {
    setAnswers({})
    setFlags({})
    setI(0)
    setLeft(exam.minutes * 60)
    setDone(false)
    setPaused(false)
    setStarted(false)
  }
  // ↺ Reset: clear all answers and start the same exam again from question 1 with the full time
  const reset = () => {
    if (!window.confirm('Reset the exam? All your answers will be deleted and the timer starts again.')) return
    setAnswers({})
    setFlags({})
    setI(0)
    setLeft(exam.minutes * 60)
    setPaused(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  if (done) return <Report exam={exam} qs={qs} answers={answers} go={go} onExit={onExit} onRetake={retake} />

  const q = qs[i]
  const low = exam.minutes && left <= 300
  return (
    <div className="exam-run">
      <div className="exam-bar">
        <b>{exam.title}</b>
        <span className="muted small">{answered}/{qs.length} answered</span>
        <div className="spacer" />
        {exam.minutes > 0 && <span className={'timer ' + (low ? 'low' : '')}>⏱ {fmtTime(Math.max(0, left))}</span>}
        <button className={'btn small ' + (paused ? 'primary' : 'ghost')} onClick={() => setPaused(!paused)}>{paused ? '▶ Continue' : '⏸ Stop'}</button>
        <button className="btn small ghost" onClick={reset}>↺ Reset</button>
        <button className="btn small primary" onClick={() => submit(false)}>✅ Submit</button>
      </div>
      <div className="exam-progress"><i style={{ width: `${(answered / qs.length) * 100}%` }} /></div>

      {paused ? (
        <div className="card exam-paused">
          <h2>⏸ The exam is stopped</h2>
          <p className="muted"><B en="The timer is stopped and the questions are hidden. Your answers are saved." ar="الوقت واقف والأسئلة مخفية، وإجاباتك محفوظة." /></p>
          <div className="row">
            <button className="btn primary" onClick={() => setPaused(false)}>▶ Continue the exam</button>
            <button className="btn ghost" onClick={reset}>↺ Reset</button>
            <button className="btn ghost" onClick={() => { if (window.confirm('Leave the exam? Your answers will not be saved.')) onExit() }}>← Leave the exam</button>
          </div>
        </div>
      ) : (<>
      <div className="card exam-q" key={i}>
        <div className="row between">
          <span className="chip">Question {i + 1} of {qs.length}</span>
          <button className={'btn small ' + (flags[i] ? 'warn-btn' : 'ghost')} onClick={() => setFlags((f) => ({ ...f, [i]: !f[i] }))}>
            🚩 {flags[i] ? 'Flagged' : 'Flag'}
          </button>
        </div>
        <p className="en-q big-q">
          {q.type === 'tf' && <span className="chip">True or False</span>} {q.q} <SpeakBtn text={q.q} />
        </p>
        {ar && q.qAr && <p className="ar-sub" lang="ar" dir="rtl">{q.qAr}</p>}
        {q.note && <p className="q-note">({q.note}){ar && q.noteAr && <span className="ar-sub" lang="ar" dir="rtl">({q.noteAr})</span>}</p>}
        <div className="options">
          {q.options.map((o, k) => (
            <button key={k} className={'opt ' + (answers[i] === k ? 'picked' : '')} onClick={() => setAnswers((a) => ({ ...a, [i]: k }))}>
              <b>{q.type === 'tf' ? (k ? '✘' : '✔') : String.fromCharCode(65 + k)}</b>
              <span>
                {o}
                {ar && q.optionsAr?.[k] && <span className="ar-sub" lang="ar" dir="rtl">{q.optionsAr[k]}</span>}
              </span>
            </button>
          ))}
        </div>
        <div className="row between">
          <button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>← Previous</button>
          {i < qs.length - 1 ? (
            <button className="btn primary" onClick={() => setI(i + 1)}>Next →</button>
          ) : (
            <button className="btn primary" onClick={() => submit(false)}>✅ Submit the exam</button>
          )}
        </div>
      </div>

      <div className="q-grid">
        {qs.map((_, k) => (
          <button key={k} className={(k === i ? 'cur ' : '') + (answers[k] != null ? 'ans ' : '') + (flags[k] ? 'flag' : '')} onClick={() => setI(k)}>
            {k + 1}
          </button>
        ))}
      </div>
      <p className="muted small">
        <span className="legend ans" /> answered <span className="legend flag" /> flagged <span className="legend" /> not answered
      </p>
      </>)}
    </div>
  )
}

function Report({ exam, qs, answers, go, onExit, onRetake }) {
  const ar = useAr()
  const [onlyWrong, setOnlyWrong] = useState(true)
  const score = qs.filter((q, k) => answers[k] === q.correct).length
  const pct = Math.round((score / qs.length) * 100)
  const [g, gAr, ic] = grade(pct)
  const byUnit = useMemo(
    () =>
      units
        .map((u) => {
          const list = qs.map((q, k) => [q, k]).filter(([q]) => q.unitId === u.id)
          return { u, n: list.length, ok: list.filter(([q, k]) => answers[k] === q.correct).length }
        })
        .filter((x) => x.n),
    [qs, answers],
  )
  const weakLessons = [...new Set(qs.filter((q, k) => answers[k] !== q.correct).map((q) => q.lessonId))].sort((a, b) => a - b)
  const rows = qs.map((q, k) => [q, k]).filter(([q, k]) => !onlyWrong || answers[k] !== q.correct)

  return (
    <div className="exam-report">
      <button className="link" onClick={onExit}>← All mock exams</button>
      <div className="report-head card">
        <div className="ring" style={{ '--p': pct }}><b>{pct}%</b></div>
        <div>
          <h1>{ic} {g}</h1>
          {ar && <p className="ar-sub" lang="ar" dir="rtl">{gAr}</p>}
          <p>{exam.title}: <b>{score}</b> correct out of <b>{qs.length}</b></p>
          <div className="row">
            <button className="btn primary" onClick={onRetake}>↺ Retake</button>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>📊 <B en="Score by unit" ar="الدرجة في كل وحدة" inline /></h3>
        {byUnit.map(({ u, n, ok }) => (
          <div key={u.id} className="unit-bar">
            <span>{u.icon} Unit {u.id}</span>
            <div className="bar"><i style={{ width: `${(ok / n) * 100}%` }} className={ok / n >= 0.65 ? 'good' : 'bad'} /></div>
            <b>{ok}/{n}</b>
          </div>
        ))}
        {weakLessons.length > 0 && (
          <>
            <h4>📖 <B en="Revise these lessons" ar="راجع الدروس دي" inline /></h4>
            <div className="row">
              {weakLessons.map((id) => (
                <button key={id} className="chip link-chip" onClick={() => go(`/lesson/${id}/explain`)}>
                  {id}. {lessons.find((l) => l.id === id)?.en}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="card">
        <div className="row between">
          <h3>🔎 <B en="Review" ar="المراجعة" inline /></h3>
          <label className="check">
            <input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} /> Only my mistakes
          </label>
        </div>
        {rows.length === 0 && <p>🎉 No mistakes!</p>}
        {rows.map(([q, k]) => {
          const ok = answers[k] === q.correct
          return (
            <div key={k} className={'review-item ' + (ok ? 'ok' : 'no')}>
              <p className="en-q"><b>{k + 1}.</b> {q.q}</p>
              {ar && q.qAr && <p className="ar-sub" lang="ar" dir="rtl">{q.qAr}</p>}
              {!ok && <p>❌ Your answer: <b>{answers[k] != null ? q.options[answers[k]] : '— (not answered)'}</b></p>}
              <p>✅ Correct answer: <b>{q.options[q.correct]}</b></p>
              {q.explain && <p className="why">💡 {q.explain}</p>}
              {q.explainAr && (ar || !q.explain) && <p className="why" lang="ar" dir="rtl">💡 {q.explainAr}</p>}
              <small className="muted">{q.src}</small>
            </div>
          )
        })}
      </div>
    </div>
  )
}
