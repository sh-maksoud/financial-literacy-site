import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { films, filmsShort } from '../data/films.js'
import Rich, { Inline } from '../components/Rich.jsx'
import { useVoices, getVoiceName, setVoiceName, getRate, setRate, hasTTS, play as playTexts, stopAll, splitSentences, onSpeaking, speakingOwner } from '../tts.js'
import { useStored } from '../utils.js'
import { useAr } from '../lang.jsx'

export default function Films({ unit, lesson, go }) {
  const [mode, setMode] = useStored('fl-film-mode', 'full')
  const list = mode === 'short' ? filmsShort : films
  if (!unit) return <FilmList go={go} list={list} mode={mode} setMode={setMode} />
  const f = list.find((x) => String(x.unit.id) === String(unit))
  if (!f) return <FilmList go={go} list={list} mode={mode} setMode={setMode} />
  return <Player key={f.unit.id + mode} film={f} startLesson={Number(lesson) || 0} go={go} mode={mode} setMode={setMode} />
}

function ModeSwitch({ mode, setMode }) {
  return (
    <div className="seg">
      <button className={mode !== 'short' ? 'on' : ''} onClick={() => setMode('full')}>📗 Complete lessons</button>
      <button className={mode === 'short' ? 'on' : ''} onClick={() => setMode('short')}>⚡ Quick summary</button>
    </div>
  )
}

function FilmList({ go, list, mode, setMode }) {
  const ar = useAr()
  return (
    <div>
      <h1>🎬 Unit Films</h1>
      {ar && <p className="ar-sub" lang="ar" dir="rtl">فيلم شرح لكل وحدة</p>}
      <p className="muted">
        One narrated, animated film for every unit. <b>Complete lessons</b> reads and shows every part of the textbook, then the key terms, a worked
        example and the points to remember. <b>Quick summary</b> gives the main ideas only — ideal for revision the night before the exam.
        Switch Arabic ON to see the Arabic beside every scene.
      </p>
      <ModeSwitch mode={mode} setMode={setMode} />
      <div className="film-grid">
        {list.map((f) => {
          const mins = Math.round(f.scenes.reduce((s, sc) => s + sc.items.reduce((a, it) => a + it.say.split(' ').length, 0), 0) / 150)
          return (
            <button key={f.unit.id} className="film-card" onClick={() => go(`/films/${f.unit.id}`)}>
              <span className="film-thumb">
                <span className="ic">{f.unit.icon}</span>
                <span className="play">▶</span>
              </span>
              <b>Unit {f.unit.id}: {f.unit.en}</b>
              {ar && <small lang="ar" dir="rtl">{f.unit.ar}</small>}
              <small className="muted">
                {f.unit.lessons.length} lessons · {f.scenes.length} scenes · about {mins} min
              </small>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Player({ film, startLesson, go, mode, setMode }) {
  const showAr = useAr()
  const scenes = film.scenes
  const chapters = useMemo(() => {
    const c = []
    scenes.forEach((s, i) => {
      if (s.kind === 'title' || s.kind === 'unit' || s.kind === 'end') c.push({ i, label: s.kind === 'unit' ? 'Introduction' : s.kind === 'end' ? 'Summary' : `Lesson ${s.lessonId}: ${s.heading}` })
    })
    return c
  }, [scenes])
  const startScene = Math.max(0, scenes.findIndex((s) => s.kind === 'title' && s.lessonId === startLesson))
  const [sc, setSc] = useState(startLesson ? startScene : 0)
  const [item, setItem] = useState(-1) // highlighted / revealed item
  const [state, setState] = useState('idle') // idle | playing | paused | done
  const voices = useVoices()
  const [voice, setVoice] = useState(getVoiceName())
  const [rate, setRateS] = useState(getRate())
  const run = useRef(0)
  const timer = useRef(null)
  const stage = useRef(null)
  const scene = scenes[sc]
  const body = useRef(null)

  // shrink the text until the whole scene fits on the screen
  useLayoutEffect(() => {
    const el = body.current
    if (!el) return
    const fit = () => {
      let f = scene.kind === 'title' || scene.kind === 'unit' || scene.kind === 'end' ? 2.4 : 2.1
      el.style.fontSize = f + 'cqw'
      while (el.scrollHeight - el.clientHeight > 2 && f > 1.2) {
        f -= 0.08
        el.style.fontSize = f + 'cqw'
      }
    }
    fit()
    window.addEventListener('resize', fit)
    document.addEventListener('fullscreenchange', fit)
    return () => {
      window.removeEventListener('resize', fit)
      document.removeEventListener('fullscreenchange', fit)
    }
  }, [sc, showAr, scene.kind])

  const OWNER = 'film'
  const clear = () => {
    run.current++
    clearTimeout(timer.current)
    if (speakingOwner() === OWNER) stopAll()
  }
  useEffect(() => clear, [])
  // another 🔊 button started speaking → the film pauses
  useEffect(() => onSpeaking((o) => { if (o && o !== OWNER) setState((st) => (st === 'playing' ? 'paused' : st)) }), [])

  function playScene(s, i, id) {
    if (id !== run.current) return
    if (s >= scenes.length) {
      setState('done')
      return
    }
    const S = scenes[s]
    if (i >= S.items.length) {
      timer.current = setTimeout(() => playScene(s + 1, 0, id), 700)
      return
    }
    setSc(s)
    setItem(i)
    const parts = splitSentences(S.items[i].say)
    if (!parts.length) return playScene(s, i + 1, id)
    playTexts(parts, {
      owner: OWNER,
      rate,
      onDone: () => {
        if (id === run.current) timer.current = setTimeout(() => playScene(s, i + 1, id), 250)
      },
    })
  }

  const play = (s = sc, i = 0) => {
    clear()
    const id = run.current
    setState('playing')
    playScene(s, i, id)
  }
  const pause = () => {
    clear()
    stopAll()
    setState('paused')
  }
  const resume = () => play(sc, Math.max(0, item))
  // one button: play ↔ stop (continues from the same place)
  const toggle = () => (state === 'playing' ? pause() : state === 'paused' ? resume() : play(state === 'done' ? 0 : sc))
  const stop = () => {
    clear()
    stopAll()
    setState('idle')
    setItem(-1)
    setSc(0)
  }
  const jump = (s) => {
    if (s < 0 || s >= scenes.length) return
    if (state === 'playing') play(s, 0)
    else {
      clear()
      setSc(s)
      setItem(scenes[s].items.length - 1) // show the whole scene when browsing
      if (state === 'done') setState('paused')
    }
  }

  useEffect(() => {
    if (state === 'playing') resume()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, voice])

  const fullscreen = () => {
    const el = stage.current
    if (!document.fullscreenElement) el?.requestFullscreen?.()
    else document.exitFullscreen?.()
  }

  const chapterIdx = chapters.filter((c) => c.i <= sc).length - 1
  const visible = state === 'idle' ? 99 : item

  return (
    <div className="film-page">
      <div className="row between">
        <button className="link" onClick={() => { clear(); go('/films') }}>← All unit films</button>
        <select value={chapters[chapterIdx]?.i ?? 0} onChange={(e) => jump(Number(e.target.value))} className="chapter-sel">
          {chapters.map((c) => (
            <option key={c.i} value={c.i}>{c.label}</option>
          ))}
        </select>
      </div>
      <ModeSwitch mode={mode} setMode={setMode} />
      <h1>
        🎬 Unit {film.unit.id}: {film.unit.en}
        {showAr && <span className="ar-sub" lang="ar" dir="rtl">{film.unit.ar}</span>}
      </h1>

      <div className={'film-wrap ' + (showAr && scene.ar ? 'with-ar' : '')}>
        <div className="stage" ref={stage}>
          <div className={`scene scene-${scene.kind}`} key={sc}>
            <div className="scene-top">
              <span className="badge">{scene.lessonId ? `Lesson ${scene.lessonId}` : `Unit ${film.unit.id}`}</span>
              <span className="u-ic">{film.unit.icon}</span>
            </div>
            <h2 className="scene-h">
              {scene.heading}
              {showAr && scene.headingAr && <span className="scene-ar" lang="ar" dir="rtl">{scene.headingAr}</span>}
            </h2>
            <div className="scene-body" ref={body}>
              {scene.items.map((it, k) =>
                it.silent || (!it.text && !it.table) ? null : (
                  <SceneItem key={k} it={it} kind={scene.kind} shown={k <= visible} now={k === visible && state === 'playing'} showAr={showAr} />
                ),
              )}
            </div>
            {state === 'idle' && (
              <button className="big-play" onClick={() => play(sc)}>
                ▶<small>{sc === 0 ? 'Play the film' : 'Play from here'}</small>
              </button>
            )}
            <div className="scene-progress">
              <i style={{ width: `${((sc + 1) / scenes.length) * 100}%` }} />
            </div>
          </div>
        </div>
        {showAr && scene.ar && (
          <aside className="film-ar" lang="ar" dir="rtl">
            <h4>الشرح بالعربي</h4>
            <Rich text={scene.ar} />
          </aside>
        )}
      </div>

      <div className="film-controls">
        <button className="icon-btn" onClick={() => jump(sc - 1)} title="Previous scene">⏮</button>
        <button className={'btn ' + (state === 'playing' ? 'danger' : 'primary')} onClick={toggle}>
          {state === 'playing' ? '⏸ Stop' : state === 'paused' ? '▶ Continue' : state === 'done' ? '↺ Play again' : '▶ Play'}
        </button>
        <button className="icon-btn" onClick={() => jump(sc + 1)} title="Next scene">⏭</button>
        <span className="muted small">Scene {sc + 1} / {scenes.length}</span>
        <div className="spacer" />
        {hasTTS && (
          <select value={voice} onChange={(e) => { setVoice(e.target.value); setVoiceName(e.target.value) }} className="voice-sel">
            {!voices.length && <option value="">(loading voices…)</option>}
            {voices.map((v) => (
              <option key={v.name} value={v.name}>{v.name.replace(/Microsoft |Google |\(Natural\)| - English.*$/g, '').trim()} · {v.lang}</option>
            ))}
          </select>
        )}
        <label className="mini">Speed {rate.toFixed(2)}×</label>
        <input type="range" min="0.6" max="1.4" step="0.05" value={rate} onChange={(e) => { setRateS(Number(e.target.value)); setRate(Number(e.target.value)) }} />
        <button className="icon-btn" onClick={fullscreen} title="Full screen">⛶</button>
      </div>

      <div className="scene-dots">
        {scenes.map((s, i) => (
          <button
            key={i}
            className={(i === sc ? 'on ' : '') + (s.kind === 'title' ? 'chap' : '')}
            title={s.heading}
            onClick={() => jump(i)}
          />
        ))}
      </div>
      {!hasTTS && <p className="chip warn">Your browser cannot read aloud, so the film plays silently with timed scenes.</p>}
    </div>
  )
}

function SceneItem({ it, kind, shown, now, showAr }) {
  const cls = 'sitem ' + (shown ? 'in ' : '') + (now ? 'now ' : '') + (it.sub ? 'sub ' : '') + (it.bullet ? 'bul ' : '') + (it.problem ? 'problem ' : '') + (it.answer ? 'answer ' : '')
  if (it.table)
    return (
      <div className={cls}>
        <table>
          <tbody>
            {it.table.map((r, k) => (
              <tr key={k}>{r.map((c, j) => (k === 0 ? <th key={j}><Inline text={c} /></th> : <td key={j}><Inline text={c} /></td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  if (kind === 'terms')
    return (
      <div className={cls + 'term'}>
        <b>{it.text}</b>
        <span>{it.def}</span>
        {showAr && <em lang="ar" dir="rtl">{it.ar}</em>}
      </div>
    )
  if (kind === 'title' && it.text.startsWith('Lesson ')) return <div className={cls + 'lesson-num'}>{it.text}</div>
  return (
    <div className={cls}>
      <Inline text={it.text} />
    </div>
  )
}
