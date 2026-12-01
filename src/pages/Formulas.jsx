import { formulas } from '../data/index.js'

export default function Formulas({ go }) {
  const sorted = [...formulas].sort((a, b) => a.lesson - b.lesson)
  return (
    <div>
      <div className="row between">
        <h1>📐 Formula Sheet</h1>
        <button className="btn ghost small no-print" onClick={() => window.print()}>🖨️ Print</button>
      </div>
      <p className="muted">Every formula of the course in one place. Learn each formula in English exactly as written — the exam is in English.</p>
      <div className="formula-grid">
        {sorted.map((f, k) => (
          <div className="formula" key={k}>
            <div className="f-head">
              <b>{f.name}</b>
              <button className="chip link-chip" onClick={() => go(`/lesson/${f.lesson}`)}>Lesson {f.lesson}</button>
            </div>
            <div className="f-ar" lang="ar" dir="rtl">{f.ar}</div>
            <code>{f.f}</code>
            {f.ex && <div className="f-ex">e.g. {f.ex}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
