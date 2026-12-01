import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { bookPages, lessons, glossary } from '../data/index.js'
import { lookup } from '../data/dict.js'
import { useVoices, getVoiceName, setVoiceName, getRate, setRate, hasTTS, play, stopAll, onSpeaking, speakingOwner } from '../tts.js'
import SpeakBtn from '../components/SpeakBtn.jsx'
import { useAr } from '../lang.jsx'
import { Inline } from '../components/Rich.jsx'
import { load, save } from '../utils.js'

// ───────── text → tokens (words / spaces) with what to say for each ─────────
const SAY = { '→': ' gives ', '−': ' minus ', '×': ' times ', '÷': ' divided by ', '≈': ' about ', '=': ' equals ', '+': ' plus ', '&': ' and ', '/': ' / ' }

function speakForm(tok) {
  if (/^_{2,}/.test(tok)) return 'blank'
  if (SAY[tok]) return SAY[tok]
  return tok.replace(/_{2,}/g, ' blank ').replace(/[→−×÷≈]/g, (c) => SAY[c])
}

// Split rich text (**bold**) into tokens: {t: text, b: bold, w: isWord}
function tokenize(text) {
  const out = []
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  for (const p of parts) {
    if (!p) continue
    const bold = p.startsWith('**') && p.endsWith('**')
    const s = bold ? p.slice(2, -2) : p
    for (const t of s.split(/(\s+)/)) if (t) out.push({ t, b: bold, w: !/^\s+$/.test(t) })
  }
  return out
}

// Turn a markdown table string into rows of cells
function tableRows(md) {
  return md
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|'))
    .map((l) => l.slice(1, -1).split('|').map((c) => c.trim()))
    .filter((r) => !r.every((c) => /^:?-+:?$/.test(c)))
}

// Build speech chunks for a block. Each chunk: {text, map:[[speechOffset, tokenIndex]]}
function buildChunks(tokens) {
  const chunks = []
  let cur = { text: '', map: [] }
  tokens.forEach((tk, i) => {
    const say = tk.w ? speakForm(tk.t) : ' '
    cur.map.push([cur.text.length, i])
    cur.text += say
    const long = cur.text.length
    if ((long > 170 && tk.w && /[.!?;:]["')]?$/.test(tk.t)) || (long > 260 && !tk.w)) {
      chunks.push(cur)
      cur = { text: '', map: [] }
    }
  })
  if (cur.text.trim()) chunks.push(cur)
  return chunks
}

function blockTokens(type, en) {
  if (type === 'tbl') {
    const rows = tableRows(en)
    // read each row: "cell, cell, cell." – every word of every cell is read
    const text = rows.map((r) => r.filter(Boolean).join(', ') + '.').join(' ')
    return tokenize(text)
  }
  return tokenize(en)
}

// PDF page → page number printed in the book
export const printed = (n) => (n > 3 ? `p. ${n - 2}` : 'intro')

const PREFIX = { li: '•', sub: '◦', q: '✍️', note: '→' }

// ───────── main component ─────────
// page mode: /book/:page   ·   lesson mode: all pages of one lesson (used inside the lesson page)
export default function BookReader({ page, lessonId, go }) {
  const showArAll = useAr()
  const lessonMode = !!lessonId
  const startPage = Number(page) || load('fl-book-page', bookPages[0].page)
  const pIndex = Math.max(0, bookPages.findIndex((p) => p.page === startPage))
  const pg = bookPages[pIndex]
  const shown = useMemo(() => (lessonMode ? bookPages.filter((p) => p.lesson === lessonId) : [pg]), [lessonMode, lessonId, pg])
  const voices = useVoices()
  const [voice, setVoice] = useState(getVoiceName())
  const [rate, setRateS] = useState(getRate())
  const [state, setState] = useState('idle') // idle | playing | paused
  const [cur, setCur] = useState({ b: -1, tok: -1 })
  const [autoNext, setAutoNext] = useState(() => load('fl-auto-next', true))
  const [showImg, setShowImg] = useState(false)
  const [arBlocks, setArBlocks] = useState({})
  const [pop, setPop] = useState(null)
  // the meaning box disappears as soon as you scroll / move the page
  useEffect(() => {
    if (!pop) return
    const y0 = window.scrollY
    const close = () => Math.abs(window.scrollY - y0) > 12 && setPop(null)
    const closeNow = () => setPop(null)
    window.addEventListener('scroll', close, { passive: true })
    window.addEventListener('resize', closeNow)
    window.addEventListener('touchmove', closeNow, { passive: true })
    return () => {
      window.removeEventListener('scroll', close)
      window.removeEventListener('resize', closeNow)
      window.removeEventListener('touchmove', closeNow)
    }
  }, [pop])
  const posRef = useRef(0) // index of the chunk being read
  const resumeOnLoad = useRef(false)
  const OWNER = lessonMode ? 'lesson-reader' : 'book-reader'

  // tokens + speech chunks for every block shown
  const blocks = useMemo(
    () =>
      shown.flatMap((p) =>
        p.blocks.map(([type, en, ar], k) => {
          const tokens = blockTokens(type, en)
          return { type, en, ar, tokens, chunks: buildChunks(tokens), page: p.page, first: k === 0 }
        }),
      ),
    [shown],
  )
  // flat list of all chunks: [blockIndex, chunk]
  const flat = useMemo(() => blocks.flatMap((blk, b) => blk.chunks.map((c) => [b, c])), [blocks])

  useEffect(() => {
    if (!lessonMode) save('fl-book-page', pg.page)
    setArBlocks({})
    setPop(null)
    setCur({ b: -1, tok: -1 })
    if (resumeOnLoad.current) {
      resumeOnLoad.current = false
      setTimeout(() => playFrom(0), 300)
    } else if (state !== 'idle') {
      stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown])

  // if something else starts speaking (a 🔊 button), this player stops
  useEffect(
    () =>
      onSpeaking((o) => {
        if (o && o !== OWNER) setState((s) => (s === 'playing' ? 'paused' : s))
      }),
    [OWNER],
  )
  useEffect(() => () => speakingOwner() === OWNER && stopAll(), [OWNER])
  useEffect(() => save('fl-auto-next', autoNext), [autoNext])

  function playFrom(i) {
    if (!flat.length) return
    setState('playing')
    play(
      flat.slice(i).map(([, c]) => c.text),
      {
        owner: OWNER,
        rate,
        onStart: (k) => {
          const [b, c] = flat[i + k]
          posRef.current = i + k
          setCur({ b, tok: c.map[0]?.[1] ?? -1 })
          document.getElementById(`blk-${OWNER}-${b}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
        },
        onBoundary: (k, ci) => {
          const [b, c] = flat[i + k]
          let tok = c.map[0][1]
          for (const [off, ti] of c.map) {
            if (off <= ci) tok = ti
            else break
          }
          setCur({ b, tok })
        },
        onDone: () => {
          setState('idle')
          setCur({ b: -1, tok: -1 })
          posRef.current = 0
          if (!lessonMode && autoNext && pIndex + 1 < bookPages.length) {
            resumeOnLoad.current = true
            go(`/book/${bookPages[pIndex + 1].page}`)
          }
        },
      },
    )
  }
  const firstChunkOf = (b) => Math.max(0, flat.findIndex(([x]) => x === b))
  const pause = () => {
    stopAll()
    setState('paused')
  }
  const resume = () => playFrom(posRef.current) // restarts the current sentence – nothing is skipped
  // one button: play ↔ stop (continues from the same place)
  const toggle = () => (state === 'playing' ? pause() : state === 'paused' ? resume() : playFrom(0))
  function stop() {
    stopAll()
    setState('idle')
    setCur({ b: -1, tok: -1 })
    posRef.current = 0
  }

  const changeVoice = (n) => {
    setVoice(n)
    setVoiceName(n)
  }
  const changeRate = (r) => {
    setRateS(r)
    setRate(r)
  }
  useEffect(() => {
    if (state === 'playing') resume()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, voice])

  const goPage = (i) => {
    if (i < 0 || i >= bookPages.length) return
    resumeOnLoad.current = state === 'playing'
    go(`/book/${bookPages[i].page}`)
  }

  // word / selection → meaning popup
  const openWord = (e, b, ti, w) => {
    e.stopPropagation()
    const sel = window.getSelection?.().toString().trim()
    if (sel && sel.includes(' ')) return // a phrase is selected – handled by onMouseUp
    const word = ti >= 0 ? blocks[b].tokens[ti].t : w
    setPop({ kind: 'word', word, b, ti, rect: e.currentTarget.getBoundingClientRect() })
  }
  const onMouseUp = (e) => {
    const sel = window.getSelection?.()
    const text = sel?.toString().trim()
    if (!text || !/\s/.test(text) || text.length > 300) return
    const r = sel.getRangeAt(0).getBoundingClientRect()
    const el = (sel.anchorNode?.parentElement || e.target).closest('[data-b]')
    setPop({ kind: 'phrase', word: text, b: el ? Number(el.dataset.b) : null, rect: r })
  }

  const lessonOpts = useMemo(() => {
    const seen = new Map()
    for (const p of bookPages) if (!seen.has(p.lesson)) seen.set(p.lesson, p.page)
    return [...seen.entries()]
  }, [])
  const lessonTitle = (id) => (id === 0 ? 'Front matter' : `${id}. ${lessons.find((l) => l.id === id)?.en || ''}`)

  return (
    <div className={'reader ' + (lessonMode ? 'embedded' : '')} onClick={() => setPop(null)}>
      {!lessonMode && (
        <div className="reader-head">
          <h1>📗 The Textbook</h1>
          <p className="muted small">
            <b>▶ Read aloud</b> reads the page; <b>🔈</b> starts from a paragraph. Tap any word for its meaning; select several words to translate a phrase.
            Switch <b>Arabic ON</b> (top bar) to see the translation of every paragraph.
          </p>
        </div>
      )}

      <div className="reader-bar" onClick={(e) => e.stopPropagation()}>
        {!lessonMode && (
          <>
            <div className="grp">
              <button className="icon-btn" disabled={pIndex === 0} onClick={() => goPage(pIndex - 1)} title="Previous page">◀</button>
              <select value={pg.page} onChange={(e) => goPage(bookPages.findIndex((p) => p.page === Number(e.target.value)))}>
                {bookPages.map((p) => (
                  <option key={p.page} value={p.page}>{printed(p.page)} – {p.title}</option>
                ))}
              </select>
              <button className="icon-btn" disabled={pIndex === bookPages.length - 1} onClick={() => goPage(pIndex + 1)} title="Next page">▶</button>
            </div>
            <div className="grp">
              <select value={pg.lesson} onChange={(e) => go(`/book/${lessonOpts.find(([l]) => l === Number(e.target.value))[1]}`)}>
                {lessonOpts.map(([l]) => (
                  <option key={l} value={l}>{l === 0 ? lessonTitle(0) : 'Lesson ' + lessonTitle(l)}</option>
                ))}
              </select>
            </div>
          </>
        )}
        {hasTTS ? (
          <>
            <div className="grp player">
              <button className={'btn small ' + (state === 'playing' ? 'danger' : 'primary')} onClick={toggle}>
                {state === 'playing' ? '⏸ Stop' : state === 'paused' ? '▶ Continue' : `▶ ${lessonMode ? 'Read the whole lesson' : 'Read aloud'}`}
              </button>
            </div>
            <div className="grp">
              <label className="mini">Voice</label>
              <select value={voice} onChange={(e) => changeVoice(e.target.value)} className="voice-sel">
                {!voices.length && <option value="">(loading voices…)</option>}
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name.replace(/Microsoft |Google |\(Natural\)| - English.*$/g, '').trim()} · {v.lang}
                  </option>
                ))}
              </select>
              <SpeakBtn text="Money is a tool that society uses based on trust." title="Test this voice" />
            </div>
            <div className="grp">
              <label className="mini">Speed {rate.toFixed(2)}×</label>
              <input type="range" min="0.5" max="1.5" step="0.05" value={rate} onChange={(e) => changeRate(Number(e.target.value))} />
            </div>
            {!lessonMode && (
              <label className="check mini">
                <input type="checkbox" checked={autoNext} onChange={(e) => setAutoNext(e.target.checked)} /> Continue to next page
              </label>
            )}
          </>
        ) : (
          <span className="chip warn">Your browser does not support reading aloud.</span>
        )}
        <button className={'btn small ' + (showImg ? 'primary' : 'ghost')} onClick={() => setShowImg(!showImg)}>🖼️ Original page{lessonMode ? 's' : ''}</button>
      </div>

      <div className={'reader-body ' + (showImg && wideScreen() ? 'with-img' : '')}>
        <article className="book-page" onMouseUp={onMouseUp}>
          {!lessonMode && (
            <div className="page-no">Book {printed(pg.page)} · {lessonTitle(pg.lesson)}</div>
          )}
          {blocks.map((blk, b) => {
            const isCur = cur.b === b
            const showAr = showArAll || arBlocks[b]
            return (
              <Fragment key={b}>
                {lessonMode && blk.first && <div className="page-no">Book {printed(blk.page)}</div>}
                <div id={`blk-${OWNER}-${b}`} data-b={b} className={`blk blk-${blk.type} ${isCur ? 'reading' : ''}`}>
                  <div className="blk-text">
                    {blk.type === 'tbl' ? (
                      <BookTable md={blk.en} b={b} onWord={openWord} />
                    ) : (
                      <Tag type={blk.type}>
                        {PREFIX[blk.type] && <span className="pfx">{PREFIX[blk.type]} </span>}
                        {blk.tokens.map((tk, ti) =>
                          tk.w ? (
                            <span key={ti} className={'w' + (tk.b ? ' kb' : '') + (isCur && cur.tok === ti ? ' now' : '')} onClick={(e) => openWord(e, b, ti)}>
                              {tk.t}
                            </span>
                          ) : (
                            <Fragment key={ti}>{tk.t}</Fragment>
                          ),
                        )}
                        {blk.type !== 'h' && blk.type !== 'h3' && (
                          <SpeakBtn text={blk.tokens.map((t) => speakForm(t.t)).join('')} title="Read this paragraph" className="para-speak" />
                        )}
                      </Tag>
                    )}
                    {showAr && (
                      <div className="blk-ar" lang="ar" dir="rtl">
                        {blk.type === 'tbl' ? <BookTable md={blk.ar} ar /> : <Inline text={blk.ar} />}
                      </div>
                    )}
                  </div>
                </div>
              </Fragment>
            )
          })}
          {!lessonMode && (
            <div className="row between page-nav">
              <button className="btn ghost" disabled={pIndex === 0} onClick={() => goPage(pIndex - 1)}>← Previous page</button>
              <button className="btn ghost" disabled={pIndex === bookPages.length - 1} onClick={() => goPage(pIndex + 1)}>Next page →</button>
            </div>
          )}
        </article>
        {showImg && wideScreen() && (
          <aside className="page-img">
            {shown.map((p) => (
              <img key={p.page} src={`./pages/p${p.page}.jpg`} alt={`Textbook page ${printed(p.page)}`} loading="lazy" />
            ))}
          </aside>
        )}
      </div>

      {showImg && !wideScreen() && (
        // phones / small screens: the original pages open in a full-screen viewer
        <div className="img-modal" onClick={() => setShowImg(false)}>
          <div className="img-modal-bar" onClick={(e) => e.stopPropagation()}>
            <b>🖼️ Original page{shown.length > 1 ? 's' : ''} · Book {shown.map((p) => printed(p.page)).join(', ')}</b>
            <button className="btn small" onClick={() => setShowImg(false)}>✕ Close</button>
          </div>
          <div className="img-modal-body" onClick={(e) => e.stopPropagation()}>
            {shown.map((p) => (
              <img key={p.page} src={`./pages/p${p.page}.jpg`} alt={`Textbook page ${printed(p.page)}`} loading="lazy" />
            ))}
          </div>
        </div>
      )}

      {hasTTS && state !== 'idle' && (
        <div className="fab-player" onClick={(e) => e.stopPropagation()}>
          <button className={'btn ' + (state === 'playing' ? 'danger' : 'primary')} onClick={toggle} title={state === 'playing' ? 'Stop' : 'Continue'}>
            {state === 'playing' ? '⏸' : '▶'}
          </button>
        </div>
      )}

      {pop && <WordPopup pop={pop} blocks={blocks} onClose={() => setPop(null)} />}
    </div>
  )
}

function Tag({ type, children }) {
  if (type === 'h') return <h2>{children}</h2>
  if (type === 'h3') return <h3>{children}</h3>
  return <p>{children}</p>
}

function BookTable({ md, b, onWord, ar }) {
  const rows = tableRows(md)
  if (!rows.length) return null
  const [head, ...body] = rows
  const cell = (c, key) =>
    ar || !onWord ? (
      <Inline text={c} />
    ) : (
      tokenize(c).map((tk, i) =>
        tk.w ? (
          <span key={key + i} className={'w' + (tk.b ? ' kb' : '')} onClick={(e) => onWord(e, b, -1, tk.t)} data-word={tk.t}>
            {tk.t}
          </span>
        ) : (
          <Fragment key={key + i}>{tk.t}</Fragment>
        ),
      )
    )
  return (
    <div className="table-wrap" dir={ar ? 'rtl' : 'ltr'}>
      <table>
        <thead>
          <tr>{head.map((c, k) => <th key={k}>{cell(c, 'h' + k)}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, k) => (
            <tr key={k}>{r.map((c, j) => <td key={j}>{cell(c, `${k}-${j}-`)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const wideScreen = () => window.innerWidth > 1100

// ───────── dictionary popup ─────────
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim()
const GLOSS = glossary.map((g) => {
  const names = [g.en, ...(g.en.match(/\(([^)]+)\)/g) || []).map((x) => x.slice(1, -1)), g.en.replace(/\s*\([^)]*\)/g, '')]
  return { ...g, keys: [...new Set(names.map(norm).filter(Boolean))] }
})

function findTerms(blockText, word) {
  const t = ' ' + norm(blockText) + ' '
  const w = norm(word)
  const hits = []
  for (const g of GLOSS) {
    const k = g.keys.find((k) => t.includes(' ' + k + ' ') && (' ' + k + ' ').includes(' ' + w + ' '))
    if (k) hits.push({ ...g, k })
  }
  return hits.sort((a, b) => b.k.length - a.k.length).slice(0, 2)
}

// ───────── word meaning popup (short: the meaning in this context) ─────────
async function onlineTranslate(q) {
  const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q.slice(0, 300))}&langpair=en|ar`)
  const j = await r.json()
  return j?.responseData?.translatedText || ''
}

function WordPopup({ pop, blocks, onClose }) {
  const blk = pop.b != null ? blocks[pop.b] : null
  const ctx = blk ? (blk.type === 'tbl' ? blk.tokens.map((t) => t.t).join('') : blk.en) : ''
  const clean = pop.word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9%]+$/g, '')
  const isWord = pop.kind === 'word'
  const meaning = isWord ? contextMeaning(clean, ctx) : null
  const term = isWord && blk && !STOP.has(clean.toLowerCase()) ? findTerms(ctx, clean)[0] : null
  const phraseWords = !isWord
    ? pop.word.split(/\s+/).map((w) => w.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '')).filter(Boolean)
    : []
  const [online, setOnline] = useState('')
  useEffect(() => {
    let alive = true
    if ((isWord && !meaning && !term && clean) || !isWord)
      onlineTranslate(isWord ? clean : pop.word)
        .then((t) => alive && setOnline(t))
        .catch(() => {})
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // small box right next to the tapped word (below it, or above it when the word is low on the screen)
  const W = Math.min(240, window.innerWidth - 24)
  const above = pop.rect.top > window.innerHeight * 0.6
  const style = {
    top: above ? pop.rect.top + window.scrollY - 6 : pop.rect.bottom + window.scrollY + 6,
    left: Math.max(12, Math.min(pop.rect.left + window.scrollX + pop.rect.width / 2 - W / 2, window.innerWidth - W - 12)),
  }
  const shown = isWord ? clean : pop.word

  return (
    <div className={'word-pop' + (above ? ' above' : '')} style={style} onClick={(e) => e.stopPropagation()} onMouseUp={(e) => e.stopPropagation()}>
      <button className="icon-btn close" onClick={onClose} title="Close">✕</button>
      <div className="wp-word">
        <b>{shown}</b>
        <SpeakBtn text={shown} />
      </div>
      {term ? (
        <div className="wp-ar" lang="ar" dir="rtl">
          {term.ar}
          {term.k !== clean.toLowerCase() && <small className="wp-term-en" dir="ltr"> ({term.en})</small>}
        </div>
      ) : meaning ? (
        <div className="wp-ar" lang="ar" dir="rtl">{meaning}</div>
      ) : !isWord ? (
        <div className="wp-ar" lang="ar" dir="rtl">
          {online || phraseWords.map((w) => (lookup(w)?.ar || '').split('؛')[0]).filter(Boolean).join(' ')}
        </div>
      ) : (
        <div className="wp-ar" lang="ar" dir="rtl">{online || '…'}</div>
      )}
    </div>
  )
}

// the English sentence around the tapped word + its Arabic translation
const splitEn = (t) => t.replace(/\*\*/g, '').split(/(?<=[.!?;:])\s+(?=[A-Z0-9"“(•])/).filter((x) => x.trim())
const splitAr = (t) => t.replace(/\*\*/g, '').split(/(?<=[.!؟?؛:])\s+/).filter((x) => x.trim())
function sentenceInContext(blk, ti, word) {
  if (!blk || blk.type === 'tbl' || !blk.en) return null
  const plain = blk.en.replace(/\*\*/g, '')
  // character position of the tapped word
  let pos = -1
  if (ti != null && ti >= 0 && blk.tokens) pos = blk.tokens.slice(0, ti).reduce((n, t) => n + t.t.length, 0)
  if (pos < 0) pos = plain.toLowerCase().indexOf(word.toLowerCase())
  if (pos < 0) return null
  const en = splitEn(plain)
  let start = 0, k = 0
  for (; k < en.length; k++) {
    const at = plain.indexOf(en[k], start)
    if (pos < at + en[k].length) { start = at; break }
    start = at + en[k].length
  }
  if (k >= en.length) k = en.length - 1
  const sent = en[k]
  const rel = Math.max(0, pos - plain.indexOf(sent))
  const wIdx = sent.toLowerCase().indexOf(word.toLowerCase(), Math.max(0, rel - 2))
  const i = wIdx >= 0 ? wIdx : sent.toLowerCase().indexOf(word.toLowerCase())
  const ar = blk.ar ? splitAr(blk.ar) : []
  return {
    before: i >= 0 ? sent.slice(0, i) : sent,
    word: i >= 0 ? sent.slice(i, i + word.length) : '',
    after: i >= 0 ? sent.slice(i + word.length) : '',
    // same number of sentences → show the matching Arabic sentence, otherwise the whole paragraph
    ar: ar.length === en.length ? ar[k] : blk.ar ? blk.ar.replace(/\*\*/g, '') : '',
  }
}

const STOP = new Set('a an the of to in on at by for and or but is are was were be been as with from that this these those it its their our your his her not no than then so such into over under per can may will would should could has have had do does did which who what when where how all any each more most less some other own same very just also only'.split(' '))

// choose the sense of a word that fits the paragraph
const SENSES = {
  share: [[/stock|company|shareholder|price|investor|dividend|market|buy|sell|ipo|issue/, 'سهم'], [/./, 'يشارك']],
  interest: [[/rate|loan|bank|deposit|riba|borrow|lend|bear|compound|simple|%/, 'فائدة (ربوية)'], [/stakeholder|public|self/, 'مصلحة'], [/./, 'اهتمام']],
  return: [[/invest|risk|stock|asset|profit|equity|high|low|expected/, 'عائد'], [/./, 'يعود؛ يُرجِع']],
  issue: [[/share|stock|bond|sukuk|currency|money|banknote|cbe|central|company/, 'يُصدِر'], [/./, 'قضية؛ مسألة']],
  security: [[/password|fraud|phishing|data|cyber|app|account|privacy/, 'الأمان (الحماية)'], [/./, 'الأمن؛ الضمان']],
  fund: [[/mutual|etf|investment|index/, 'صندوق (استثمار)'], [/./, 'أموال؛ يموّل']],
  capital: [[/./, 'رأس المال']],
  exchange: [[/stock exchange|egx|listed|listing/, 'بورصة'], [/rate|currency|dollar|usd|egp|pound|foreign/, 'صرف (العملات)'], [/./, 'تبادل؛ مبادلة']],
  rate: [[/exchange|interest|tax/, 'سعر'], [/./, 'معدل؛ نسبة']],
  balance: [[/income|expenditure|account|budget|surplus|deficit|statement|bank/, 'رصيد'], [/./, 'توازن']],
  current: [[/account/, 'جارٍ (حساب جاري)'], [/./, 'حالي']],
  term: [[/long|short|medium|loan|contract|condition/, 'مدة؛ شروط'], [/./, 'مصطلح']],
  statement: [[/income|financial|expenditure|bank|account/, 'كشف؛ قائمة (مالية)'], [/./, 'عبارة']],
  bear: [[/candle|market|bearish/, 'هابط'], [/./, 'يتحمل']],
  bond: [[/./, 'سند (أداة دين)']],
  good: [[/goods|service|product|price/, 'سلعة'], [/./, 'جيد']],
  firm: [[/./, 'شركة؛ منشأة']],
  order: [[/in order to/, 'من أجل'], [/buy|sell|online|place/, 'طلب (شراء)'], [/./, 'ترتيب']],
  charge: [[/fee|late|bank|card/, 'رسوم؛ يفرض رسوماً'], [/./, 'يتولى؛ يشحن']],
  offer: [[/acceptance|contract/, 'إيجاب (عرض في العقد)'], [/./, 'يقدّم؛ عرض']],
  face: [[/face value/, 'القيمة الاسمية'], [/./, 'يواجه']],
  net: [[/./, 'صافي']],
  present: [[/presentation|group|slides|class/, 'يعرض؛ يقدّم'], [/./, 'حالي؛ حاضر']],
  deposit: [[/./, 'وديعة؛ يودِع']],
  credit: [[/card|score|history|loan|bureau|worthiness/, 'ائتمان'], [/./, 'رصيد دائن؛ ائتمان']],
  principal: [[/./, 'أصل المبلغ']],
  saving: [[/./, 'ادخار']],
  spot: [[/on the spot/, 'فوراً'], [/./, 'مكان']],
  tender: [[/legal tender/, 'عملة قانونية'], [/./, 'عطاء']],
  cell: [[/./, 'خلية (في الجدول)']],
  sound: [[/financial|soundness|economy|bank/, 'سليم؛ متين'], [/./, 'صوت']],
  figure: [[/./, 'رقم؛ شكل']],
  state: [[/government|state-owned|nation/, 'الدولة'], [/./, 'يذكر؛ حالة']],
}

function contextMeaning(word, ctx) {
  const e = lookup(word)
  if (!e) return null
  const rules = SENSES[e.base]
  if (rules) {
    const c = ctx.toLowerCase()
    for (const [re, sense] of rules) if (re.test(c)) return sense
  }
  return e.ar.split('؛').slice(0, 2).join('؛ ')
}
