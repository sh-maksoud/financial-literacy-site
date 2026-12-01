import { useMemo, useState } from 'react'
import { glossary, units } from '../data/index.js'
import SpeakBtn from '../components/SpeakBtn.jsx'
import { useAr } from '../lang.jsx'

export default function Glossary({ go }) {
  const ar = useAr()
  const [q, setQ] = useState('')
  const [unit, setUnit] = useState(0)
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return glossary.filter(
      (t) =>
        (!unit || t.unitId === unit) &&
        (!s || t.en.toLowerCase().includes(s) || t.ar.includes(s) || t.def.includes(s) || t.defEn.toLowerCase().includes(s)),
    )
  }, [q, unit])

  return (
    <div>
      <h1>📚 Glossary</h1>
      <p className="muted">All {glossary.length} key terms of the textbook, explained and translated. Search in English or Arabic.</p>
      <div className="filters">
        <input className="search" placeholder="🔍 Search… e.g. inflation / تضخم" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={unit} onChange={(e) => setUnit(Number(e.target.value))}>
          <option value={0}>All units</option>
          {units.map((u) => <option key={u.id} value={u.id}>Unit {u.id}: {u.en}</option>)}
        </select>
      </div>
      <p className="muted small">Results: {list.length}</p>
      <div className="gloss-grid">
        {list.map((t, k) => (
          <div className="gloss" key={k}>
            <div className="gloss-en">
              <b>{t.en}</b>
              <SpeakBtn text={t.en} />
            </div>
            {t.defEn && <p>{t.defEn}</p>}
            <div className="gloss-ar" lang="ar" dir="rtl">{t.ar}</div>
            {ar && <p lang="ar" dir="rtl" className="small">{t.def}</p>}
            <button className="link small" onClick={() => go(`/lesson/${t.lessonId}`)}>Lesson {t.lessonId}: {t.lessonEn}</button>
          </div>
        ))}
      </div>
    </div>
  )
}
