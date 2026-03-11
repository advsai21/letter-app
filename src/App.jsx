import { useState } from 'react'
import EnvelopeScene from './components/EnvelopeScene.jsx'
import LetterPage from './components/LetterPage.jsx'
import HeartsCanvas from './components/HeartsCanvas.jsx'
import CinematicOverlay from './components/CinematicOverlay.jsx'
import MusicButton from './components/MusicButton.jsx'

const delay = ms => new Promise(r => setTimeout(r, ms))

export default function App() {
  const [scene, setScene]             = useState('envelope')
  const [cinText, setCinText]         = useState('')
  const [cinActive, setCinActive]     = useState(false)
  const [letterReady, setLetterReady] = useState(false)

  function showCinematic(text, duration = 2400) {
    return new Promise(resolve => {
      setCinText(text)
      setCinActive(true)
      setTimeout(() => { setCinActive(false); setTimeout(resolve, 600) }, duration)
    })
  }

  async function handleEnvelopeOpen() {
    await delay(900)
    await showCinematic('For her eyes only…')
    setScene('letter')
    await delay(1200)
    await showCinematic('Written under candlelight…')
    setLetterReady(true)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=IM+Fell+English:ital@1&family=Pinyon+Script&display=swap');

        /* Kill tap highlight & delay everywhere */
        *, *::before, *::after {
          margin: 0; padding: 0;
          box-sizing: border-box;
          -webkit-tap-highlight-color: rgba(0,0,0,0) !important;
          -webkit-touch-callout: none;
          outline: none;
        }

        html, body {
          width: 100%;
          min-height: 100vh;
          overflow-x: hidden;
          background: #0e0804;
          /* Remove 300ms tap delay on mobile */
          touch-action: manipulation;
        }

        body {
          font-family: 'IM Fell English', serif;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        #root {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        @keyframes bgFlicker {
          0%  { opacity:.80 } 33%{ opacity:1 } 66%{ opacity:.85 } 100%{ opacity:.95 }
        }
        @keyframes roseSway {
          0%,100%{ transform:rotate(-8deg) }
          50%    { transform:rotate(8deg) scale(1.07) }
        }
      `}</style>

      <div style={{
        width:'100%', minHeight:'100vh',
        display:'flex', flexDirection:'column', alignItems:'center',
        position:'relative',
      }}>

        {/* Warm background glow */}
        <div style={{
          position:'fixed', inset:0, zIndex:0, pointerEvents:'none',
          background:'radial-gradient(ellipse at 50% 22%, rgba(155,88,18,0.17) 0%, rgba(55,18,4,0.11) 46%, #0e0804 74%)',
          animation:'bgFlicker 4s ease-in-out infinite alternate',
        }}/>

        {/* Corner roses */}
        {[
          {top:'6%',   left:'2%',  delay:'0s' },
          {top:'20%',  right:'2%', delay:'-3s'},
          {bottom:'25%',left:'2%', delay:'-6s'},
          {bottom:'6%',right:'2%', delay:'-1s'},
        ].map((s,i)=>(
          <div key={i} style={{
            position:'fixed', fontSize:'1.1rem', opacity:.07,
            pointerEvents:'none', zIndex:2,
            animation:`roseSway 10s ease-in-out infinite`,
            animationDelay:s.delay,
            top:s.top, left:s.left, bottom:s.bottom, right:s.right,
          }}>🌹</div>
        ))}

        <HeartsCanvas active={scene==='letter'} />
        <CinematicOverlay text={cinText} active={cinActive} />

        {scene==='envelope' && <EnvelopeScene onOpen={handleEnvelopeOpen} />}
        <LetterPage visible={scene==='letter'} ready={letterReady} />
        {scene==='letter' && <MusicButton />}

      </div>
    </>
  )
}