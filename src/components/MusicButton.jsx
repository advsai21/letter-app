import { useState, useRef } from 'react'

export default function MusicButton() {
  const [playing, setPlaying] = useState(false)
  const audioCtxRef = useRef(null)
  const gainRef = useRef(null)
  const oscsRef = useRef([])

  function toggle() {
    if (!playing) {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.032, ctx.currentTime + 3)
      gain.connect(ctx.destination)
      // Am7 chord
      [[220,'sine',0.5],[261.63,'sine',0.38],[329.63,'sine',0.32],
       [392,'sine',0.22],[440,'sine',0.18],[523.25,'sine',0.12]
      ].forEach(([freq, type, vol]) => {
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = type; osc.frequency.value = freq; g.gain.value = vol
        osc.connect(g); g.connect(gain); osc.start()
        oscsRef.current.push(osc)
      })
      audioCtxRef.current = ctx; gainRef.current = gain
      setPlaying(true)
    } else {
      gainRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 2)
      setTimeout(() => {
        oscsRef.current.forEach(o => o.stop())
        oscsRef.current = []; audioCtxRef.current.close()
      }, 2100)
      setPlaying(false)
    }
  }

  return (
    <button
      onClick={toggle}
      title="Toggle ambient music"
      style={{
        position:'fixed', bottom:'2rem', right:'1.5rem', zIndex:50,
        width:50, height:50,
        background: playing ? 'rgba(180,130,60,0.25)' : 'rgba(160,110,50,0.15)',
        border: `1px solid ${playing ? '#c9973a' : 'rgba(180,130,60,0.35)'}`,
        borderRadius:'50%',
        color: playing ? '#e8c06a' : '#c9973a',
        fontSize:'1.3rem',
        cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center',
        backdropFilter:'blur(8px)',
        transition:'all 0.3s ease',
      }}
    >
      {playing ? '♫' : '♪'}
    </button>
  )
}