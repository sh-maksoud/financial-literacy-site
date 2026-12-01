import { useEffect, useState } from 'react'
import { units } from './data/index.js'
import { useStored, PROGRESS_KEY, emptyProgress } from './utils.js'
import { LangCtx } from './lang.jsx'
import { stopSpeech, onSpeaking, speakingOwner } from './tts.js'
import Home from './pages/Home.jsx'
import Search from './pages/Search.jsx'
import LessonPage from './pages/LessonPage.jsx'
import Glossary from './pages/Glossary.jsx'
import Flashcards from './pages/Flashcards.jsx'
import Calculators from './pages/Calculators.jsx'
import Exam from './pages/Exam.jsx'
import Formulas from './pages/Formulas.jsx'
import Guide from './pages/Guide.jsx'
import Progress from './pages/Progress.jsx'
import BookReader from './pages/BookReader.jsx'
import Assessments from './pages/Assessments.jsx'
import Films from './pages/Films.jsx'
import ModelExams from './pages/ModelExams.jsx'

// Simple hash router (works on any static hosting)
function useHashRoute() {
  const get = () => window.location.hash.replace(/^#/, '') || '/'
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const on = () => setRoute(get())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = (to) => {
    window.location.hash = to
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return [route, go]
}

const NAV_TOP = [
  ['/', '🏠', 'Home', 'الرئيسية'],
  ['/book', '📗', 'The Whole Textbook', 'الكتاب كامل'],
]
const NAV_EXAMS = [
  ['/assessments/official', '📒', 'Weekly Assessments', 'التقييمات الأسبوعية'],
  ['/assessments/review', '📘', 'Review & Extra Questions', 'مراجعة وأسئلة إضافية'],
  ['/models', '🧾', 'Mock Exams', 'امتحانات تجريبية'],
]
const NAV_REST = [
  ['/films', '🎬', 'Unit Films', 'فيلم شرح لكل وحدة'],
  ['/exam', '📝', 'Quick Practice', 'تدريب سريع'],
  ['/flashcards', '🃏', 'Flashcards', 'البطاقات'],
  ['/glossary', '📚', 'Glossary', 'القاموس'],
  ['/formulas', '📐', 'Formula Sheet', 'ورقة القوانين'],
  ['/calculators', '🧮', 'Calculators', 'الحاسبات'],
  ['/guide', '🧭', 'Study Guide', 'دليل المذاكرة'],
  ['/progress', '📊', 'My Progress', 'تقدمي'],
]
export const VERSION = 'Version 26 · 1 Dec 2026'

export default function App() {
  const [route, go] = useHashRoute()
  const [progress, setProgressRaw] = useStored(PROGRESS_KEY, emptyProgress)
  const setProgress = (fn) => setProgressRaw((p) => ({ ...emptyProgress, ...(typeof fn === 'function' ? fn({ ...emptyProgress, ...p }) : fn) }))
  const prog = { ...emptyProgress, ...progress }
  const [dark, setDark] = useStored('fl-dark', false)
  const [ar, setAr] = useStored('fl-ar', false)
  const [menu, setMenu] = useState(false)
  const [openUnit, setOpenUnit] = useState(null)
  const [unitsOpenState, setUnitsOpen] = useState(null)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  // stop any reading when the page changes
  useEffect(() => stopSpeech, [route])

  const parts = route.split('/').filter(Boolean)
  // ← Back: previous page in this site (or the home page if there is none)
  const goBack = () => {
    setMenu(false)
    if (window.history.length > 1) window.history.back()
    else go('/')
  }
  // ↑ Back to top: shown after scrolling down a little
  const [showTop, setShowTop] = useState(false)
  // whatever is being read aloud, a fixed ⏸ Stop button stays on screen
  const [speaking, setSpeaking] = useState(speakingOwner())
  useEffect(() => onSpeaking(setSpeaking), [])
  const ownPlayer = ['lesson-reader', 'book-reader', 'film'].includes(speaking) // these pages have their own fixed player
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 400)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const isOn = (to) => route === to || (to !== '/' && route.startsWith(to + '/'))
  const navTo = (to) => {
    setMenu(false)
    go(to)
  }

  let page
  if (parts[0] === 'lesson') page = <LessonPage id={parts[1]} tab={parts[2]} go={navTo} progress={prog} setProgress={setProgress} />
  else if (parts[0] === 'search') page = <Search q={decodeURIComponent(parts.slice(1).join('/'))} go={navTo} />
  else if (parts[0] === 'book') page = <BookReader page={parts[1]} go={navTo} />
  else if (parts[0] === 'models') page = <ModelExams id={parts[1]} go={navTo} progress={prog} setProgress={setProgress} />
  else if (parts[0] === 'films') page = <Films unit={parts[1]} lesson={parts[2]} go={navTo} />
  else if (parts[0] === 'assessments') page = <Assessments book={parts[1]} week={parts[2]} go={navTo} />
  else if (parts[0] === 'glossary') page = <Glossary go={navTo} />
  else if (parts[0] === 'flashcards') page = <Flashcards progress={prog} setProgress={setProgress} />
  else if (parts[0] === 'calculators') page = <Calculators />
  else if (parts[0] === 'exam') page = <Exam progress={prog} setProgress={setProgress} />
  else if (parts[0] === 'formulas') page = <Formulas go={navTo} />
  else if (parts[0] === 'guide') page = <Guide />
  else if (parts[0] === 'progress') page = <Progress progress={prog} setProgress={setProgress} go={navTo} />
  else page = <Home go={navTo} progress={prog} />

  const currentLesson = parts[0] === 'lesson' ? Number(parts[1]) : null
  const currentUnit = currentLesson ? units.find((u) => u.lessons.some((l) => l.id === currentLesson))?.id : null
  const selUnit = openUnit || currentUnit || 1
  const unitsOpen = unitsOpenState ?? !!currentLesson
  // opening another lesson shows its own unit
  useEffect(() => setOpenUnit(null), [currentLesson])

  return (
    <LangCtx.Provider value={ar}>
      <div className="app">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
          {route !== '/' && (
            <button className="icon-btn back-btn" onClick={goBack} title="Back" aria-label="Back">←</button>
          )}
          <button className="brand" onClick={() => navTo('/')}>
            <span className="logo">💰</span>
            <span>
              <b>Financial Literacy</b>
              <small>Second Year Baccalaureate · الثقافة المالية</small>
            </span>
          </button>
          <div className="spacer" />
          <button className={'icon-btn search-btn' + (parts[0] === 'search' ? ' on' : '')} onClick={() => navTo('/search')} title="Search the site" aria-label="Search">🔍</button>
          <button
            className={'lang-toggle ' + (ar ? 'on' : '')}
            onClick={() => setAr(!ar)}
            title="Show / hide the Arabic translation under every part"
          >
            <span lang="ar">ع</span> <span className="lt-txt">{ar ? 'Arabic: ON' : 'Arabic: OFF'}</span>
          </button>
          <button className="icon-btn" onClick={() => setDark(!dark)} title="Dark mode">{dark ? '☀️' : '🌙'}</button>
        </header>

        <aside className={'sidebar ' + (menu ? 'open' : '')}>
          <nav className="main-nav">
            {NAV_TOP.map(([to, ic, label, labelAr]) => (
              <button key={to} className={isOn(to) ? 'on' : ''} onClick={() => navTo(to)}>
                <span>{ic}</span>
                <span className="nav-txt">
                  {label}
                  {ar && <small lang="ar" dir="rtl">{labelAr}</small>}
                </span>
              </button>
            ))}
          </nav>
          {/* all units in one group: open it, choose a unit, then a lesson */}
          <button className={'side-group-head' + (unitsOpen ? ' open' : '')} onClick={() => setUnitsOpen(!unitsOpen)}>
            <span>📚 Units & lessons</span>
            <i>{unitsOpen ? '▾' : '▸'}</i>
          </button>
          {unitsOpen && (
            <div className="side-units">
              <div className="unit-chips">
                {units.map((u) => (
                  <button key={u.id} className={selUnit === u.id ? 'on' : ''} onClick={() => setOpenUnit(u.id)} title={u.en}>
                    <span>{u.icon}</span> {u.id}
                  </button>
                ))}
              </div>
              {(() => {
                const u = units.find((x) => x.id === selUnit) || units[0]
                return (
                  <div className="side-unit">
                    <div className="side-unit-name">
                      Unit {u.id}: {u.en}
                      {ar && <small lang="ar" dir="rtl">{u.ar}</small>}
                    </div>
                    <ul>
                      {u.lessons.map((l) => (
                        <li key={l.id}>
                          <button className={currentLesson === l.id ? 'on' : ''} onClick={() => navTo(`/lesson/${l.id}`)}>
                            <span className={'dot ' + (prog.done[l.id] ? 'on' : '')}>{prog.done[l.id] ? '✓' : l.id}</span>
                            <span className="nav-txt">
                              {l.en}
                              {ar && <small lang="ar" dir="rtl">{l.ar}</small>}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })()}
            </div>
          )}
          <div className="side-label">📝 Exams</div>
          <nav className="main-nav">
            {NAV_EXAMS.map(([to, ic, label, labelAr]) => (
              <button key={to} className={isOn(to) ? 'on' : ''} onClick={() => navTo(to)}>
                <span>{ic}</span>
                <span className="nav-txt">
                  {label}
                  {ar && <small lang="ar" dir="rtl">{labelAr}</small>}
                </span>
              </button>
            ))}
          </nav>
          <div className="side-label">🧰 More</div>
          <nav className="main-nav">
            {NAV_REST.map(([to, ic, label, labelAr]) => (
              <button key={to} className={isOn(to) ? 'on' : ''} onClick={() => navTo(to)}>
                <span>{ic}</span>
                <span className="nav-txt">
                  {label}
                  {ar && <small lang="ar" dir="rtl">{labelAr}</small>}
                </span>
              </button>
            ))}
          </nav>
          {/* version kept for reference only (not shown): {VERSION} */}
        </aside>
        {menu && <div className="backdrop" onClick={() => setMenu(false)} />}

        <main className="content" key={parts.slice(0, 2).join("/")}>{page}</main>
        {speaking && !ownPlayer && (
          <button className="speech-fab" onClick={() => stopSpeech()} title="Stop reading" aria-label="Stop reading">
            <span className="eq"><i /><i /><i /></span> ⏸ Stop
          </button>
        )}
        {showTop && (
          <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="Back to top" aria-label="Back to top">↑</button>
        )}
      </div>
    </LangCtx.Provider>
  )
}
