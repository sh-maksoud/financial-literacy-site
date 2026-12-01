// عارض نص بسيط: فقرات، نقاط، جداول، **عريض**، {{English}}
import { Fragment } from 'react'

function inline(text, keyBase = '') {
  // تقسيم على **bold** و {{en}}
  const parts = []
  const re = /(\*\*[^*]+\*\*|\{\{[^}]+\}\})/g
  let last = 0
  let m
  let i = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith('**')) {
      parts.push(<strong key={keyBase + 'b' + i++}>{inline(tok.slice(2, -2), keyBase + 'n' + i)}</strong>)
    } else {
      parts.push(
        <span key={keyBase + 'e' + i++} className="en" dir="ltr">
          {tok.slice(2, -2)}
        </span>,
      )
    }
    last = m.index + tok.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export function Inline({ text }) {
  return <>{inline(text || '')}</>
}

export default function Rich({ text }) {
  if (!text) return null
  const lines = text.split('\n')
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }
    // جدول
    if (line.trim().startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().slice(1, -1).split('|').map((c) => c.trim())
        if (!cells.every((c) => /^-+$/.test(c))) rows.push(cells)
        i++
      }
      const [head, ...body] = rows
      blocks.push(
        <div className="table-wrap" key={'t' + i}>
          <table>
            <thead>
              <tr>{head.map((c, k) => <th key={k}><Inline text={c} /></th>)}</tr>
            </thead>
            <tbody>
              {body.map((r, k) => (
                <tr key={k}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }
    // قائمة نقطية (تدعم مستوى ثانٍ بمسافتين)
    if (/^\s*- /.test(line)) {
      const items = []
      while (i < lines.length && /^\s*- /.test(lines[i])) {
        const sub = /^\s{2,}- /.test(lines[i])
        items.push({ sub, text: lines[i].replace(/^\s*- /, '') })
        i++
      }
      blocks.push(
        <ul key={'u' + i}>
          {items.map((it, k) => (
            <li key={k} className={it.sub ? 'sub' : ''}><Inline text={it.text} /></li>
          ))}
        </ul>,
      )
      continue
    }
    // قائمة مرقمة
    if (/^\d+\. /.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, ''))
        i++
      }
      blocks.push(
        <ol key={'o' + i}>
          {items.map((t, k) => <li key={k}><Inline text={t} /></li>)}
        </ol>,
      )
      continue
    }
    blocks.push(<p key={'p' + i}><Inline text={line} /></p>)
    i++
  }
  return <Fragment>{blocks}</Fragment>
}
