import { useEffect, useRef, useState } from 'react'

export function useTilt() {
  const tiltRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })
  const [transform, setTransform] = useState('')

  useEffect(() => {
    let rafId
    let enabled = false

    // Device orientation (phone gyroscope)
    function onOrientation(e) {
      targetRef.current.y = Math.max(-10, Math.min(10, (e.gamma || 0) * 0.28))
      targetRef.current.x = Math.max(-8, Math.min(8, ((e.beta || 0) - 40) * 0.18))
    }

    // Mouse fallback (desktop)
    function onMouse(e) {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      targetRef.current.x = (e.clientY - cy) / cy * -7
      targetRef.current.y = (e.clientX - cx) / cx * 7
    }

    // Request iOS 13+ permission
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission()
        .then(s => {
          if (s === 'granted') {
            window.addEventListener('deviceorientation', onOrientation, { passive: true })
            enabled = true
          }
        }).catch(() => {})
    } else {
      window.addEventListener('deviceorientation', onOrientation, { passive: true })
      enabled = true
    }

    window.addEventListener('mousemove', onMouse)

    // Smooth interpolation loop
    function loop() {
      tiltRef.current.x += (targetRef.current.x - tiltRef.current.x) * 0.07
      tiltRef.current.y += (targetRef.current.y - tiltRef.current.y) * 0.07
      setTransform(
        `rotateX(${tiltRef.current.x.toFixed(2)}deg) rotateY(${tiltRef.current.y.toFixed(2)}deg)`
      )
      rafId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('deviceorientation', onOrientation)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return transform
}
