import { useMemo, useRef, useState } from 'react'
import { getLesson, lessons, units, activities, bookPages } from '../data/index.js'
import { makeSelfTest, selfTestBankSize } from '../data/selfTest.js'
import Rich, { Inline } from '../components/Rich.jsx'
import Quiz from '../components/Quiz.jsx'
import SpeakBtn from '../components/SpeakBtn.jsx'
import ReadAloud from '../components/ReadAloud.jsx'
import { B, ArBlock, useAr } from '../lang.jsx'
import BookReader from './BookReader.jsx'

// tabs in study order: read → understand → learn the words → see it solved → avoid mistakes → practise → test
const TABS = [
  { id: 'text', short: 'Text', label: 'Lesson Text', icon: '📗', ar: 'نص الدرس' },
  { id: 'explain', short: 'Explain', label: 'Explanation', icon: '📖', ar: 'الشرح' },
  { id: 'terms', short: 'Terms', label: 'Key Terms', icon: '🔤', ar: 'المصطلحات' },
  { id: 'examples', short: 'Examples', label: 'Worked Examples', icon: '🧮', ar: 'أمثلة محلولة' },
  { id: 'tricks', short: 'Tips', label: 'Tips & Mistakes', icon: '💡', ar: 'تريكات وأخطاء' },
  { id: 'try', short: 'Questions', label: 'Book Questions', icon: '✍️', ar: 'أسئلة الكتاب' },
  { id: 'project', short: 'Project', label: 'Model Project', icon: '🛠️', ar: 'المشروع النموذجي', only: (l) => !!activities[l.id] },
  { id: 'quiz', short: 'Self-Test', label: 'Self-Test', icon: '🎯', ar: 'اختبر نفسك' },
]

export default function LessonPage({ id, tab, go, progress, setProgress }) {
  const ar = useAr()
  const lesson = getLesson(id)
  if (!lesson) return <p>Lesson not found.</p>
  const tabs = TABS.filter((t) => !t.only || t.only(lesson))
  const active = tabs.find((t) => t.id === tab) ? tab : 'text'
  const i = lessons.findIndex((l) => l.id === lesson.id)
  const prev = lessons[i - 1]
  const next = lessons[i + 1]
  const done = !!progress.done[lesson.id]
  const x = lesson.x
  const firstPage = bookPages.find((p) => p.lesson === lesson.id)?.page

  const setTab = (t) => go(`/lesson/${lesson.id}/${t}`)
  const bodyRef = useRef(null)

  return (
    <article className="lesson">
      <header className="lesson-head">
        <div className="crumbs">{lesson.unitIcon} Unit {lesson.unitId}: {lesson.unitEn}</div>
        <h1>
          <span className="num">{lesson.id}</span> {lesson.en}
          <SpeakBtn text={lesson.en} />
        </h1>
        {ar && <h2 className="ar-title" lang="ar" dir="rtl">{lesson.ar}</h2>}
        <p className="meta">
          <span>📄 Page {lesson.page}</span>
          {firstPage && (
            <button className="chip link-chip" onClick={() => go(`/book/${firstPage}`)}>📗 In the book</button>
          )}
          <button className="chip link-chip" onClick={() => go(`/films/${lesson.unitId}/${lesson.id}`)}>🎬 Film</button>
          {lesson.activity && <span className="chip warn">Activity / project lesson</span>}
          {progress.quiz[lesson.id] != null && <span className="chip">Best score: {progress.quiz[lesson.id]}%</span>}
        </p>
        {/* the lesson summary and goals are folded away so they don't take the screen on every tab */}
        <details className="about-lesson">
          <summary><B en="ℹ️ About this lesson" ar="عن الدرس ده" inline /></summary>
          <div className="overview">
            <Inline text={x.overview || lesson.overview} />
            <ArBlock><Inline text={lesson.overview} /></ArBlock>
          </div>
          <h4><B en="🎯 What will you learn?" ar="هتتعلم إيه؟" inline /></h4>
          <ul>
            {lesson.objectives.map((o, k) => (
              <li key={k}><B en={x.objectives?.[k] || o} ar={o} /></li>
            ))}
          </ul>
        </details>
      </header>

      {/* fixed bar: choose another lesson + the lesson tabs */}
      <div className="lesson-sticky">
        <label className="lesson-jump">
          <span>📚</span>
          <select value={lesson.id} onChange={(e) => go(`/lesson/${e.target.value}/${active}`)} aria-label="Go to another lesson">
            {units.map((u) => (
              <optgroup key={u.id} label={`Unit ${u.id}: ${u.en}`}>
                {u.lessons.map((l) => (
                  <option key={l.id} value={l.id}>Lesson {l.id}: {l.en}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      <nav className={'tabs lesson-tabs n' + tabs.length} role="tablist">
        {tabs.map((t, k) => (
          <button key={t.id} role="tab" aria-selected={active === t.id} className={(active === t.id ? 'on ' : '') + (k < tabs.findIndex((x) => x.id === active) ? 'past' : '')} onClick={() => setTab(t.id)}>
            <span className="step-n">{k + 1}</span>
            <span className="step-ic">{t.icon}</span>
            <span className="step-short">{t.short}</span>
            <span className="step-txt">
              {t.label}
              {ar && <small lang="ar">{t.ar}</small>}
            </span>
          </button>
        ))}
      </nav>
      </div>

      <section className="tab-body" ref={bodyRef}>
        {active !== 'text' && active !== 'quiz' && (
          <div className="read-bar">
            <ReadAloud target={bodyRef} id={`${lesson.id}-${active}`} label="Read this part aloud" />
          </div>
        )}
        {active === 'text' && <BookReader lessonId={lesson.id} go={go} />}
        {active === 'explain' && <Explain lesson={lesson} />}
        {active === 'terms' && <Terms lesson={lesson} />}
        {active === 'tricks' && <Tricks lesson={lesson} />}
        {active === 'examples' && <Examples lesson={lesson} />}
        {active === 'try' && <TryQs lesson={lesson} progress={progress} setProgress={setProgress} />}
        {active === 'project' && <Project lesson={lesson} />}
        {active === 'quiz' && <SelfTest lesson={lesson} setProgress={setProgress} />}
        {(() => {
          const k = tabs.findIndex((t) => t.id === active)
          const nx = tabs[k + 1]
          return nx ? (
            <div className="next-step">
              <button className="btn primary" onClick={() => { setTab(nx.id); window.scrollTo({ top: document.querySelector('.tabs')?.offsetTop - 70 || 0, behavior: 'smooth' }) }}>
                Next step {k + 2}: {nx.icon} {nx.label} →
              </button>
            </div>
          ) : null
        })()}
      </section>

      <footer className="lesson-foot">
        <button
          className={'btn ' + (done ? 'ghost' : 'primary')}
          onClick={() => setProgress((p) => ({ ...p, done: { ...p.done, [lesson.id]: !done } }))}
        >
          {done ? '✔ Completed (undo)' : '☑ Mark lesson as completed'}
        </button>
        <div className="pager">
          {prev && <button className="btn ghost" onClick={() => go(`/lesson/${prev.id}`)}>← {prev.id}. {prev.en}</button>}
          {next && <button className="btn ghost" onClick={() => go(`/lesson/${next.id}`)}>{next.id}. {next.en} →</button>}
        </div>
      </footer>
    </article>
  )
}

function Explain({ lesson }) {
  const x = lesson.x
  return (
    <div>
      <p className="hint">
        <B
          en="✋ Read each part, listen to the textbook sentence with 🔊, and switch Arabic ON (top bar) whenever you need the translation. Highlighted words are exam terms."
          ar="اقرأ كل جزء، واسمع جملة الكتاب بـ 🔊، وشغّل العربي من الشريط العلوي لما تحتاج الترجمة. الكلمات الملوّنة مصطلحات الامتحان."
        />
      </p>
      {lesson.sections.map((s, k) => (
        <div className="card section" key={k}>
          <h3>
            {k + 1}. {s.en}
            <B en="" ar={s.ar} inline />
          </h3>
          {s.enText && (
            <blockquote className="book">
              <span className="tag">From the book</span> {s.enText}
              <SpeakBtn text={s.enText} />
            </blockquote>
          )}
          {x.sections?.[k] ? <Rich text={x.sections[k]} /> : null}
          <ArBlock><Rich text={s.body} /></ArBlock>
        </div>
      ))}
    </div>
  )
}

function Terms({ lesson }) {
  const [hide, setHide] = useState(null) // null | 'ar' | 'en'
  const x = lesson.x
  return (
    <div>
      <div className="row">
        <span className="muted">Test yourself:</span>
        <button className={'btn small ' + (hide === 'ar' ? 'primary' : 'ghost')} onClick={() => setHide(hide === 'ar' ? null : 'ar')}>
          Hide Arabic
        </button>
        <button className={'btn small ' + (hide === 'en' ? 'primary' : 'ghost')} onClick={() => setHide(hide === 'en' ? null : 'en')}>
          Hide English
        </button>
      </div>
      <div className="table-wrap">
        <table className="terms">
          <thead>
            <tr>
              <th>English term</th>
              <th>Meaning (English)</th>
              <th lang="ar">العربية</th>
            </tr>
          </thead>
          <tbody>
            {lesson.terms.map((t, k) => (
              <tr key={k}>
                <td className="en-cell">
                  <span className={hide === 'en' ? 'blur' : ''}>{t.en}</span>
                  <SpeakBtn text={t.en} />
                </td>
                <td className={hide === 'en' ? 'blur' : ''}>{x.defs?.[k] || ''}</td>
                <td className={hide === 'ar' ? 'blur' : ''} lang="ar" dir="rtl">
                  <b>{t.ar}</b>
                  <div className="small muted">{t.def}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted small">💡 Hover over (or tap) a hidden word to reveal it.</p>
    </div>
  )
}

function Tricks({ lesson }) {
  const x = lesson.x
  return (
    <div>
      <div className="card tricks">
        <h3><B en="💡 Memory tips & solving tricks" ar="تريكات الحفظ والحل" inline /></h3>
        <ul>
          {lesson.tricks.map((t, k) => (
            <li key={k}><B rich en={x.tricks?.[k] || t} ar={t} /></li>
          ))}
        </ul>
      </div>
      {lesson.mistakes?.length > 0 && (
        <div className="card mistakes">
          <h3><B en="⚠️ Common mistakes to avoid" ar="أخطاء شائعة متقعش فيها" inline /></h3>
          <ul>
            {lesson.mistakes.map((t, k) => (
              <li key={k}><B rich en={x.mistakes?.[k] || t} ar={t} /></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Examples({ lesson }) {
  return (
    <div>
      {lesson.examples.map((ex, k) => (
        <ExampleCard ex={ex} exEn={lesson.x.examples?.[k]} key={k} n={k + 1} />
      ))}
    </div>
  )
}

function ExampleCard({ ex, exEn, n }) {
  const [shown, setShown] = useState(0)
  const ar = useAr()
  const steps = exEn?.steps || ex.steps
  return (
    <div className="card example">
      <h3>
        Example {n}: {exEn?.title || ex.title}
        <B en="" ar={ex.title} inline />
      </h3>
      <p className="en-q">{ex.problem}</p>
      <p className="muted small">✋ Try it yourself first, then reveal the steps one by one.</p>
      <ol className="steps">
        {steps.slice(0, shown).map((s, k) => (
          <li key={k}>
            <Inline text={s} />
            {ar && ex.steps[k] && <span className="ar-sub" lang="ar" dir="rtl"><Inline text={ex.steps[k]} /></span>}
          </li>
        ))}
      </ol>
      {shown < steps.length ? (
        <button className="btn small" onClick={() => setShown(shown + 1)}>Reveal next step ({shown + 1}/{steps.length})</button>
      ) : (
        <div className="answer">✅ {ex.answer}</div>
      )}
    </div>
  )
}

function TryQs({ lesson, progress, setProgress }) {
  return (
    <div>
      <p className="hint">
        <B
          en="These are the exact Try questions from the textbook. Write your answer first, then reveal the model answer you can write in the exam, and rate yourself."
          ar="دي أسئلة Try اللي في الكتاب بالظبط. اكتب إجابتك الأول، وبعدين اكشف الإجابة النموذجية اللي تكتبها في الامتحان، وقيّم نفسك."
        />
      </p>
      {lesson.tryQs.map((q, k) => (
        <TryCard
          key={k}
          q={q}
          n={k + 1}
          rate={progress.tryq[`${lesson.id}-${k}`]}
          setRate={(r) => setProgress((p) => ({ ...p, tryq: { ...p.tryq, [`${lesson.id}-${k}`]: r } }))}
        />
      ))}
    </div>
  )
}

function TryCard({ q, n, rate, setRate }) {
  const [open, setOpen] = useState(false)
  const [mine, setMine] = useState('')
  return (
    <div className={'card tryq ' + (rate === 'ok' ? 'rated-ok' : rate === 'no' ? 'rated-no' : '')}>
      <div className="tryq-head">
        <span className="qnum">Q{n}</span>
        <div className="grow">
          <p className="en-q">{q.q} <SpeakBtn text={q.q} /></p>
          <ArBlock><p>{q.qAr}</p></ArBlock>
        </div>
      </div>
      <textarea dir="auto" placeholder="Write your answer here…" value={mine} onChange={(e) => setMine(e.target.value)} />
      {!open ? (
        <button className="btn small" onClick={() => setOpen(true)}>👀 Show the model answer</button>
      ) : (
        <div className="model">
          <h4>✅ Model answer</h4>
          <p className="en-a">
            {q.aEn}
            <SpeakBtn text={q.aEn} />
          </p>
          <ArBlock>
            <h4>📝 الشرح بالعربي</h4>
            <p>{q.a}</p>
          </ArBlock>
          <div className="row">
            <span className="muted">Rate yourself:</span>
            <button className={'btn small ' + (rate === 'ok' ? 'primary' : 'ghost')} onClick={() => setRate('ok')}>😎 I got it right</button>
            <button className={'btn small ' + (rate === 'no' ? 'danger' : 'ghost')} onClick={() => setRate('no')}>🤔 I need to review</button>
          </div>
        </div>
      )}
    </div>
  )
}

function Project({ lesson }) {
  const a = activities[lesson.id]
  return (
    <div>
      <p className="hint">
        <B en={'🛠️ ' + a.intro} ar={a.introAr} />
      </p>
      {a.parts.map((p, k) => (
        <div className="card section" key={k}>
          <h3>{p.title}<B en="" ar={p.titleAr} inline /></h3>
          <Rich text={p.en} />
          <ArBlock><Rich text={p.ar} /></ArBlock>
        </div>
      ))}
    </div>
  )
}

// Self-Test: 15 mixed questions (lesson quiz + assessments + key terms), a new set every time
function SelfTest({ lesson, setProgress }) {
  const [round, setRound] = useState(0)
  const questions = useMemo(() => makeSelfTest(lesson.id), [lesson.id, round])
  const bank = useMemo(() => selfTestBankSize(lesson.id), [lesson.id])
  return (
    <div>
      <div className="selftest-head">
        <p className="hint">
          <B
            en={`${questions.length} mixed questions from a bank of ${bank}: the lesson quiz, the weekly assessments and review questions, and the key terms. You get a new set every time.`}
            ar={`${questions.length} سؤال متنوع من بنك فيه ${bank} سؤال: اختبار الدرس والتقييمات والمراجعة والمصطلحات. كل مرة بتطلع أسئلة جديدة.`}
          />
        </p>
        <button className="btn small" onClick={() => setRound(round + 1)}>🔄 New questions</button>
      </div>
      <Quiz
        key={lesson.id + '-' + round}
        questions={questions}
        onFinish={(s, n) => {
          const pct = Math.round((s / n) * 100)
          setProgress((p) => ({
            ...p,
            quiz: { ...p.quiz, [lesson.id]: Math.max(pct, p.quiz[lesson.id] || 0) },
            done: pct >= 70 ? { ...p.done, [lesson.id]: true } : p.done,
          }))
        }}
      />
    </div>
  )
}
