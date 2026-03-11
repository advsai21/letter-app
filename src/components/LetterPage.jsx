import { useState, useEffect, useRef } from 'react'
import Stanza from './Stanza.jsx'
import { STANZAS } from '../data/letterData.js'

const delay = ms => new Promise(r => setTimeout(r, ms))

/* Phone tilt parallax */
function useTilt(enabled) {
  const cur = useRef({ x:0, y:0 })
  const tgt = useRef({ x:0, y:0 })
  const [tf, setTf] = useState('')

  useEffect(() => {
    if (!enabled) return
    let raf
    const onOrient = e => {
      tgt.current.y = Math.max(-8, Math.min(8,  (e.gamma||0)*0.22))
      tgt.current.x = Math.max(-6, Math.min(6, ((e.beta ||0)-40)*0.14))
    }
    const onMouse = e => {
      const cx = window.innerWidth/2, cy = window.innerHeight/2
      tgt.current.x = ((e.clientY-cy)/cy)*-5
      tgt.current.y = ((e.clientX-cx)/cx)*5
    }
    if (typeof DeviceOrientationEvent?.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission()
        .then(s => s==='granted' && window.addEventListener('deviceorientation', onOrient, {passive:true}))
        .catch(()=>{})
    } else {
      window.addEventListener('deviceorientation', onOrient, {passive:true})
    }
    window.addEventListener('mousemove', onMouse)
    const loop = () => {
      cur.current.x += (tgt.current.x - cur.current.x)*0.07
      cur.current.y += (tgt.current.y - cur.current.y)*0.07
      setTf(`rotateX(${cur.current.x.toFixed(2)}deg) rotateY(${cur.current.y.toFixed(2)}deg)`)
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('deviceorientation', onOrient)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [enabled])

  return tf
}

/* Single candle */
function Candle() {
  return (
    <>
      <style>{`
        @keyframes flame {
          0%  { transform:scaleX(1)    scaleY(1)    rotate(-3deg); }
          42% { transform:scaleX(0.78) scaleY(1.22) rotate( 3deg); }
          100%{ transform:scaleX(1.10) scaleY(0.90) rotate(-1deg); }
        }
      `}</style>
      <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
        <span style={{
          fontSize:'1.5rem', lineHeight:1, display:'block',
          animation:'flame 2s ease-in-out infinite alternate',
          filter:'drop-shadow(0 0 8px rgba(255,165,45,0.95))',
        }}>🕯</span>
        <div style={{width:9,height:7,background:'rgba(238,192,105,0.42)',borderRadius:'0 0 50% 50%'}}/>
        <div style={{width:9,height:42,background:'linear-gradient(to right,#eece82,#d8a84c,#be8420)',borderRadius:2,boxShadow:'0 3px 9px rgba(185,125,25,0.28)'}}/>
      </div>
    </>
  )
}

export default function LetterPage({ visible, ready }) {
  const tilt = useTilt(visible)

  const [ui, setUi] = useState({header:false,candles:false,paper:false,sal:false,closing:false})
  const [activeS, setActiveS] = useState(-1)

  useEffect(()=>{
    if (!visible) return
    setTimeout(()=> setUi(u=>({...u,header:true,candles:true})), 350)
    setTimeout(()=> setUi(u=>({...u,paper:true})), 750)
  },[visible])

  useEffect(()=>{
    if (!ready) return
    setTimeout(()=>{
      setUi(u=>({...u,sal:true}))
      setTimeout(()=> setActiveS(0), 650)
    }, 200)
  },[ready])

  async function onDone(i) {
    await delay(260)
    if (i < STANZAS.length-1) setActiveS(i+1)
    else setTimeout(()=> setUi(u=>({...u,closing:true})), 500)
  }

  return (
    <>
      <style>{`
        @keyframes sealGlow {
          0%,100%{ box-shadow:0 5px 20px rgba(75,8,18,0.62), inset 0 1px 3px rgba(255,188,168,0.16) }
          50%    { box-shadow:0 5px 34px rgba(155,25,45,0.88), inset 0 1px 3px rgba(255,188,168,0.16) }
        }
      `}</style>

      {/* 
        Full-width column, everything centered.
        Using margin:auto on inner paper for guaranteed centering.
      */}
      <div style={{
        width:'100%',
        minHeight:'100vh',
        display:'flex',
        flexDirection:'column',
        alignItems:'center',        /* center children horizontally */
        padding:'3.2rem 0 7rem',
        position:'relative', zIndex:10,
        opacity: visible ? 1 : 0,
        transition:'opacity 1.8s ease',
        touchAction:'manipulation',
        WebkitTapHighlightColor:'rgba(0,0,0,0)',
      }}>

        {/* Header */}
        <div style={{
          textAlign:'center',
          width:'100%',
          marginBottom:'1.8rem',
          opacity: ui.header?1:0,
          transform: ui.header?'translateY(0)':'translateY(-12px)',
          transition:'opacity 1s ease, transform 1s ease',
        }}>
          <span style={{display:'block',color:'#c49030',fontSize:'1.05rem',letterSpacing:'0.55em',opacity:0.62,marginBottom:'0.3rem'}}>❧ ✦ ❧</span>
          <span style={{fontFamily:"'Cormorant Garamond',serif",color:'#c49030',fontSize:'0.68rem',letterSpacing:'0.38em',textTransform:'uppercase',opacity:0.48}}>
            Written with longing &amp; love
          </span>
        </div>

        {/* Candles */}
        <div style={{
          display:'flex',
          justifyContent:'center',
          gap:'clamp(2.8rem,15vw,5.5rem)',
          marginBottom:'1.6rem',
          width:'100%',
          opacity: ui.candles?1:0,
          transition:'opacity 1s 0.3s ease',
        }}>
          <Candle/><Candle/>
        </div>

        {/* Paper — centered via margin auto + max-width */}
        <div style={{
          width:'calc(100% - 2.4rem)',   /* side margins */
          maxWidth:'520px',
          margin:'0 auto',               /* guaranteed centering */
          perspective:900,
        }}>
          <div style={{
            width:'100%',
            background:`
              repeating-linear-gradient(0deg,transparent,transparent 27px,rgba(125,88,50,0.052) 27px,rgba(125,88,50,0.052) 28px),
              linear-gradient(172deg,#f9f2e7 0%,#f1e5d0 38%,#e9d9bc 72%,#e1ceaa 100%)
            `,
            border:'1px solid rgba(172,132,65,0.30)',
            borderRadius:2,
            boxShadow:'0 0 0 5px rgba(172,128,52,0.052), 0 0 0 6px rgba(172,128,52,0.086), 0 26px 72px rgba(7,3,1,0.84), inset 0 0 55px rgba(150,100,42,0.055)',
            position:'relative',
            padding:'clamp(1.6rem,5.5vw,3rem) clamp(1.2rem,4.5vw,2.6rem) clamp(2.6rem,7vw,4.2rem)',
            transformStyle:'preserve-3d',
            opacity: ui.paper?1:0,
            transform: ui.paper ? (tilt||'none') : 'translateY(34px)',
            transition: ui.paper
              ? 'opacity 1.1s 0.2s ease, transform 0.10s ease-out'
              : 'opacity 1.1s 0.2s ease, transform 1.1s 0.2s ease',
          }}>

            {/* Corner fold top-right */}
            <div style={{position:'absolute',top:0,right:0,width:40,height:40,background:'linear-gradient(225deg,rgba(165,118,46,0.19) 50%,transparent 50%)',borderRadius:'0 2px 0 0'}}/>
            {/* Corner fold bottom-left */}
            <div style={{position:'absolute',bottom:0,left:0,width:24,height:24,background:'linear-gradient(45deg,rgba(165,118,46,0.11) 50%,transparent 50%)'}}/>

            {/* Inner border */}
            <div style={{position:'absolute',inset:13,border:'1px solid rgba(172,132,65,0.15)',pointerEvents:'none',borderRadius:1}}>
              <div style={{position:'absolute',inset:4,border:'1px solid rgba(172,132,65,0.07)'}}/>
            </div>

            {/* Corner ornaments */}
            {[
              {top:16,  left:16,  transform:'none'},
              {top:16,  right:16, transform:'scaleX(-1)'},
              {bottom:16,left:16, transform:'scaleY(-1)'},
              {bottom:16,right:16,transform:'scale(-1)'},
            ].map((s,i)=>(
              <span key={i} style={{position:'absolute',color:'#b58825',opacity:0.26,fontSize:'0.95rem',lineHeight:1,...s}}>✦</span>
            ))}

            {/* Salutation */}
            <div style={{
              fontFamily:"'Pinyon Script',cursive",
              fontSize:'clamp(2.2rem,8.5vw,3.4rem)',
              color:'#2a1c10',
              lineHeight:1.1,
              marginBottom:'1.6rem',
              opacity: ui.sal?1:0,
              transform: ui.sal?'none':'translateY(8px)',
              transition:'opacity 0.85s ease, transform 0.85s ease',
            }}>My love,</div>

            {/* Letter body */}
            <div style={{width:'100%'}}>
              {STANZAS.map((lines,i)=>(
                <div key={i}>
                  <Stanza lines={lines} active={activeS===i} onDone={()=>onDone(i)}/>
                  {i < STANZAS.length-1 && (
                    <div style={{textAlign:'center',margin:'1.4rem 0',color:'#b58825',fontSize:'0.78rem',letterSpacing:'0.6em',opacity:0.38}}>— ✦ —</div>
                  )}
                </div>
              ))}
            </div>

            {/* Closing */}
            <div style={{
              textAlign:'right',
              marginTop:'1.8rem',
              paddingRight:'0.3rem',
              opacity: ui.closing?1:0,
              transform: ui.closing?'none':'translateX(14px)',
              transition:'opacity 1.2s ease, transform 1.2s ease',
            }}>
              <p style={{fontFamily:"'Pinyon Script',cursive",fontSize:'clamp(1.7rem,6vw,2.3rem)',color:'#2a1c10',lineHeight:1.5}}>With all my love,</p>
              <p style={{fontFamily:"'Pinyon Script',cursive",fontSize:'clamp(1.9rem,6.8vw,2.7rem)',color:'#2a1c10'}}>Your man</p>
            </div>

            {/* Wax seal */}
            <div style={{
              position:'absolute',
              bottom:-27, left:'50%',
              transform:'translateX(-50%)',
              width:56, height:56,
              background:'radial-gradient(circle at 35% 31%,#c63848 0%,#891828 54%,#480810 100%)',
              borderRadius:'50%',
              border:'2px solid rgba(222,142,122,0.26)',
              display:'flex',alignItems:'center',justifyContent:'center',
              fontSize:'1.35rem',color:'rgba(255,230,220,0.9)',
              animation:'sealGlow 4s ease-in-out infinite',
              zIndex:5,
            }}>❧</div>
          </div>
        </div>

      </div>
    </>
  )
}
