import { useState } from 'react'

export default function EnvelopeScene({ onOpen }) {
  const [opening, setOpening] = useState(false)

  // Use touchstart for INSTANT response — no 300ms delay
  function handleTouch(e) {
    e.preventDefault()
    if (opening) return
    setOpening(true)
    onOpen()
  }

  // Fallback for desktop
  function handleClick() {
    if (opening) return
    setOpening(true)
    onOpen()
  }

  return (
    <>
      <style>{`
        @keyframes envFadeUp {
          from { opacity:0; transform:translateY(18px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes labelFade {
          from { opacity:0; }
          to   { opacity:0.75; }
        }
        @keyframes sealPulse {
          0%,100% { box-shadow: 0 0 14px rgba(180,50,40,0.5); }
          50%     { box-shadow: 0 0 28px rgba(210,55,42,0.9); }
        }
      `}</style>

      <div style={{
        position:'fixed', inset:0, zIndex:200,
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center',
        background:'radial-gradient(ellipse at 50% 46%, #1d0f07 0%, #080402 100%)',
        /* Kill tap delay */
        touchAction:'manipulation',
        WebkitTapHighlightColor:'rgba(0,0,0,0)',
        padding:'2rem 1.5rem',
        gap:0,
      }}>

        {/* Hint text — above envelope, won't be covered */}
        <p style={{
          fontFamily:"'Pinyon Script',cursive",
          color:'#dba84a',
          fontSize:'clamp(1.2rem,5.5vw,1.75rem)',
          textAlign:'center',
          textShadow:'0 0 22px rgba(198,148,55,0.5)',
          marginBottom:'2.6rem',
          animation:'envFadeUp 1.1s 0.7s ease both',
          opacity:0,
          lineHeight:1.3,
          /* Make sure it stays above flap */
          position:'relative',
          zIndex:10,
        }}>
          A letter awaits you,<br/>my love…
        </p>

        {/* 
          Envelope wrapper — overflow:visible so flap animates 
          UPWARD (away from text) not downward 
        */}
        <div style={{
          position:'relative',
          width:'min(230px,65vw)',
          /* Fixed height so layout doesn't shift */
          height:'min(154px,43vw)',
          /* flap opens UP so no clipping needed above */
          overflow:'visible',
          touchAction:'manipulation',
          WebkitTapHighlightColor:'rgba(0,0,0,0)',
          filter:'drop-shadow(0 14px 38px rgba(145,82,12,0.55))',
          cursor:'pointer',
          /* Active press feedback */
          transition:'transform 0.15s ease',
        }}
          onTouchStart={handleTouch}
          onClick={handleClick}
        >
          {/* Body */}
          <div style={{
            position:'absolute', inset:0,
            background:'linear-gradient(158deg,#e2c07c 0%,#ccA25a 54%,#b78242 100%)',
            border:'1.5px solid rgba(208,168,78,0.52)',
            borderRadius:3,
          }}>
            {/* 
              FLAP — rotates BACKWARD (away from hint text)
              transformOrigin top so it opens upward
              z-index below hint text
            */}
            <div style={{
              position:'absolute',
              top:0, left:0, right:0,
              height:'52%',
              background:'linear-gradient(175deg,#d8a862 0%,#c09244 100%)',
              clipPath:'polygon(0 0, 100% 0, 50% 100%)',
              transformOrigin:'top center',
              transition:'transform 0.95s cubic-bezier(0.25,1.4,0.5,1)',
              transform: opening
                ? 'perspective(520px) rotateX(-178deg)'
                : 'perspective(520px) rotateX(0deg)',
              /* Keep flap BEHIND hint text */
              zIndex:1,
            }}/>

            {/* Left shadow crease */}
            <div style={{
              position:'absolute', bottom:0, left:0,
              width:0, height:0, borderStyle:'solid',
              borderWidth:'0 0 47% 50%',
              borderColor:'transparent transparent rgba(115,72,18,0.18) transparent',
              pointerEvents:'none',
            }}/>
            {/* Right shadow crease */}
            <div style={{
              position:'absolute', bottom:0, right:0,
              width:0, height:0, borderStyle:'solid',
              borderWidth:'0 50% 47% 0',
              borderColor:'transparent rgba(115,72,18,0.18) transparent transparent',
              pointerEvents:'none',
            }}/>
          </div>

          {/* Wax seal — sits on bottom edge of envelope */}
          <div style={{
            position:'absolute',
            bottom:'-15px',
            left:'50%',
            transform:'translateX(-50%)',
            width:44, height:44,
            background:'radial-gradient(circle at 36% 31%, #cc3848 0%, #8a1828 58%, #400a10 100%)',
            borderRadius:'50%',
            border:'2px solid rgba(228,158,138,0.26)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'0.95rem',
            color:'rgba(255,232,220,0.92)',
            animation:'sealPulse 3s ease-in-out infinite',
            zIndex:5,
            pointerEvents:'none',
          }}>❧</div>
        </div>

        {/* Label — below envelope, safe from flap */}
        <p style={{
          marginTop:'2.6rem',
          fontFamily:"'Cormorant Garamond',serif",
          fontStyle:'italic',
          color:'rgba(186,146,62,0.0)',
          fontSize:'clamp(0.62rem,2.6vw,0.78rem)',
          letterSpacing:'0.4em',
          textTransform:'uppercase',
          textAlign:'center',
          animation:'labelFade 1.2s 2.2s ease forwards',
        }}>
          — tap to unseal —
        </p>

      </div>
    </>
  )
}