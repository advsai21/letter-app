import { useEffect, useRef } from 'react'

class Heart {
  constructor(canvas, x, y, burst) {
    this.canvas = canvas
    this.x = x != null ? x : Math.random() * canvas.width
    this.y = y != null ? y : canvas.height + 20
    this.size = burst ? 4 + Math.random() * 14 : 3 + Math.random() * 7
    this.vx = (Math.random() - 0.5) * (burst ? 5 : 1.2)
    this.vy = burst ? -(2 + Math.random() * 5) : -(0.4 + Math.random() * 0.7)
    this.alpha = burst ? 0.9 : 0.3 + Math.random() * 0.5
    this.decay = burst ? 0.02 : 0.004
    this.wobble = Math.random() * Math.PI * 2
    this.wobbleSpeed = 0.03 + Math.random() * 0.02
    this.color = ['#e8607a','#c83a5a','#ff9ab0','#ffb3c6','#ff6b8a','#d44070'][Math.floor(Math.random()*6)]
  }
  update() {
    this.wobble += this.wobbleSpeed
    this.x += this.vx + Math.sin(this.wobble) * 0.45
    this.y += this.vy
    this.alpha -= this.decay
  }
  draw(ctx) {
    ctx.save()
    ctx.globalAlpha = Math.max(0, this.alpha)
    ctx.fillStyle = this.color
    ctx.translate(this.x, this.y)
    const s = this.size
    ctx.beginPath()
    ctx.moveTo(0, s * 0.3)
    ctx.bezierCurveTo(-s, -s * 0.5, -s * 2, s * 0.5, 0, s * 1.6)
    ctx.bezierCurveTo(s * 2, s * 0.5, s, -s * 0.5, 0, s * 0.3)
    ctx.fill()
    ctx.restore()
  }
  isDead() { return this.alpha <= 0 }
}

export default function HeartsCanvas({ active }) {
  const canvasRef = useRef(null)
  const heartsRef = useRef([])
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    let rafId
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      heartsRef.current = heartsRef.current.filter(h => !h.isDead())
      heartsRef.current.forEach(h => { h.update(); h.draw(ctx) })
      rafId = requestAnimationFrame(loop)
    }
    loop()

    const spawnInterval = setInterval(() => {
      if (!activeRef.current) return
      heartsRef.current.push(new Heart(canvas, null, null, false))
      if (Math.random() < 0.35) heartsRef.current.push(new Heart(canvas, null, null, false))
    }, 700)

    function burst(x, y) {
      if (!activeRef.current) return
      for (let i = 0; i < 14; i++) heartsRef.current.push(new Heart(canvas, x, y, true))
    }
    function onClick(e) { burst(e.clientX, e.clientY) }
    function onTouch(e) { const t = e.touches[0]; burst(t.clientX, t.clientY) }

    window.addEventListener('click', onClick)
    window.addEventListener('touchstart', onTouch, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      clearInterval(spawnInterval)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', onClick)
      window.removeEventListener('touchstart', onTouch)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:1 }}
    />
  )
}