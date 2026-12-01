import { useMemo, useState } from 'react'
import { glossary, units } from '../data/index.js'
import { shuffle } from '../utils.js'
import SpeakBtn from '../components/SpeakBtn.jsx'

export default function Flashcards({ progress, setProgress }) {
  const [unit, setUnit] = useState(0)
  const [front, setFront] = useState('en') // الوجه الأمامي
  const [onlyWeak, setOnlyWeak] = useState(false)
  const [seed, setSeed] = useState(0)

  const deck = useMemo(() => {
    let d = glossary.filter((t) => !unit || t.unitId === unit)
    if (onlyWeak) d = d.filter((t) => progress.cards[t.en] !== 'ok')
    return shuffle(d)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit, onlyWeak, seed])

  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const card = deck[i % Math.max(deck.length, 1)]
  const known = glossary.filter((t) => progress.cards[t.en] === 'ok').length

  const mark = (v) => {
    setProgress((p) => ({ ...p, cards: { ...p.cards, [card.en]: v } }))
    setFlip(false)
    setI((x) => x + 1)
  }
  const reset = () => {
    setI(0)
    setFlip(false)
    setSeed((s) => s + 1)
  }

  return (
    <div>
      <h1>🃏 Flashcards</h1>
      <p className="muted">Say the meaning to yourself, then tap the card to flip it. You know {known} of {glossary.length} terms.</p>
      <div className="filters">
        <select value={unit} onChange={(e) => { setUnit(Number(e.target.value)); reset() }}>
          <option value={0}>All units</option>
          {units.map((u) => <option key={u.id} value={u.id}>Unit {u.id}: {u.en}</option>)}
        </select>
        <select value={front} onChange={(e) => setFront(e.target.value)}>
          <option value="en">Front: English → Arabic</option>
          <option value="ar">Front: Arabic → English</option>
        </select>
        <label className="check">
          <input type="checkbox" checked={onlyWeak} onChange={(e) => { setOnlyWeak(e.target.checked); reset() }} /> Only cards I don't know yet
        </label>
        <button className="btn small ghost" onClick={reset}>🔀 Shuffle</button>
      </div>

      {!deck.length ? (
        <p className="center big">🎉 You know all the cards here! Untick “Only cards I don't know yet” to review them again.</p>
      ) : (
        <>
          <p className="center muted">Card {(i % deck.length) + 1} of {deck.length}</p>
          <div className={'flash ' + (flip ? 'flipped' : '')} onClick={() => setFlip(!flip)}>
            <div className="face front">
              {front === 'en' ? (
                <span className="big-en">{card.en}</span>
              ) : (
                <span className="big-ar" lang="ar">{card.ar}</span>
              )}
              <small>Tap to flip</small>
            </div>
            <div className="face back">
              <span className="big-en">{card.en}</span>
              <span className="big-ar" lang="ar">{card.ar}</span>
              {card.defEn && <p>{card.defEn}</p>}
              <p lang="ar" dir="rtl" className="small">{card.def}</p>
              <small>Lesson {card.lessonId}</small>
            </div>
          </div>
          <div className="row center">
            <SpeakBtn text={card.en} />
            <button className="btn danger" onClick={() => mark('no')}>🤔 Not yet</button>
            <button className="btn primary" onClick={() => mark('ok')}>😎 I know it</button>
          </div>
        </>
      )}
    </div>
  )
}
