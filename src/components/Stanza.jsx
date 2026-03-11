import { useState, useEffect } from 'react'

const delay = ms => new Promise(r => setTimeout(r, ms))

export default function Stanza({ lines, active, onDone }) {
  const [typed, setTyped]   = useState(lines.map(() => ''))
  const [visible, setVisible] = useState(false)
  const [cursorLine, setCursorLine] = useState(-1)

  useEffect(() => {
    if (!active) return
    // Slight delay so fade-in happens before typing starts
    setTimeout(() => setVisible(true), 60)

    async function run() {
      await delay(300)
      for (let i = 0; i < lines.length; i++) {
        const text = lines[i].text
        const speed = Math.max(14, 42 - text.length * 0.22)
        setCursorLine(i)
        for (let j = 0; j <= text.length; j++) {
          const slice = text.slice(0, j)
          setTyped(prev => { const c = [...prev]; c[i] = slice; return c })
          await delay(speed + Math.random() * 22)
        }
        await delay(90)
      }
      setCursorLine(-1)
      if (onDone) onDone()
    }
    run()
  }, [active])

  return (
    <>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .tw-cur {
          display: inline-block;
          width: 1.5px; height: 0.9em;
          background: #3a2818;
          margin-left: 1px;
          vertical-align: text-bottom;
          animation: blink 0.65s step-end infinite;
        }
      `}</style>

      <div style={{
        marginBottom: '1.6rem',
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0)' : 'translateY(14px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        {lines.map((line, i) => (
          <p key={i} style={{
            fontFamily: "'IM Fell English', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(0.9rem, 3.8vw, 1.02rem)',
            lineHeight: 1.95,
            color: '#3e2c1c',
            minHeight: '1.95em',
            textIndent: line.indent ? '1.6rem' : line.extraIndent ? '2.2rem' : '0',
            textAlign: 'left',
          }}>
            {typed[i]}
            {cursorLine === i && typed[i].length < line.text.length && (
              <span className="tw-cur" />
            )}
          </p>
        ))}
      </div>
    </>
  )
}