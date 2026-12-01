import { units, glossary } from '../data/index.js'
import { emptyProgress } from '../utils.js'

export default function Progress({ progress, setProgress, go }) {
  const allL = units.flatMap((u) => u.lessons)
  const done = allL.filter((l) => progress.done[l.id]).length
  const cards = glossary.filter((t) => progress.cards[t.en] === 'ok').length
  const tryVals = Object.values(progress.tryq)
  const weak = allL.filter((l) => progress.quiz[l.id] != null && progress.quiz[l.id] < 70)

  return (
    <div>
      <h1>📊 My Progress</h1>
      <div className="stats">
        <div><b>{done}/{allL.length}</b><span>lessons completed</span></div>
        <div><b>{cards}/{glossary.length}</b><span>terms learned</span></div>
        <div><b>{tryVals.filter((v) => v === 'ok').length}</b><span>Try questions right</span></div>
        <div><b>{tryVals.filter((v) => v === 'no').length}</b><span>questions to review</span></div>
      </div>

      {units.map((u) => (
        <div className="card" key={u.id}>
          <h3>{u.icon} Unit {u.id}: {u.en}</h3>
          <div className="prog-list">
            {u.lessons.map((l) => {
              const s = progress.quiz[l.id]
              return (
                <button key={l.id} className="prog-row" onClick={() => go(`/lesson/${l.id}/quiz`)}>
                  <span className={'dot ' + (progress.done[l.id] ? 'on' : '')}>{progress.done[l.id] ? '✓' : l.id}</span>
                  <span className="grow">{l.en}</span>
                  <span className="bar small"><i style={{ width: `${s ?? 0}%` }} className={s >= 85 ? 'g' : s >= 60 ? 'm' : 'b'} /></span>
                  <b>{s != null ? s + '%' : '—'}</b>
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {weak.length > 0 && (
        <div className="card mistakes">
          <h3>🎯 Lessons that need attention (self-test below 70%)</h3>
          <div className="row">
            {weak.map((l) => (
              <button key={l.id} className="chip link-chip" onClick={() => go(`/lesson/${l.id}/quiz`)}>{l.id} · {l.en} ({progress.quiz[l.id]}%)</button>
            ))}
          </div>
        </div>
      )}

      <button
        className="btn danger"
        onClick={() => {
          if (window.confirm('Are you sure you want to delete all your progress?')) {
            setProgress({ ...emptyProgress })
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
        }}
      >
        🗑️ Reset progress
      </button>
    </div>
  )
}
