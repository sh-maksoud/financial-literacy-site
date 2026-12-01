import { createContext, useContext } from 'react'
import { Inline } from './components/Rich.jsx'

// Global "show Arabic" switch. English is always shown; Arabic appears under it when on.
export const LangCtx = createContext(false)
export const useAr = () => useContext(LangCtx)

// Bilingual text: English, plus Arabic under it when the toggle is on.
// inline = Arabic on the same line (for buttons / short labels)
export function B({ en, ar, inline, rich }) {
  const show = useAr()
  return (
    <>
      {rich ? <Inline text={en} /> : en}
      {show && ar && (
        <span className={'ar-sub' + (inline ? ' inline' : '')} lang="ar" dir="rtl">
          {rich ? <Inline text={ar} /> : ar}
        </span>
      )}
    </>
  )
}

// A block of Arabic shown only when the toggle is on
export function ArBlock({ children, className = '' }) {
  const show = useAr()
  if (!show || !children) return null
  return (
    <div className={'ar-block ' + className} lang="ar" dir="rtl">
      {children}
    </div>
  )
}
