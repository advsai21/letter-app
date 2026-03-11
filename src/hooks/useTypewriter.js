import { useState, useCallback } from 'react'

// Returns a function: typeLines(lines) => Promise
// Each line resolves after typing. Pass an array of strings.
export function useTypewriter() {
  const delay = ms => new Promise(r => setTimeout(r, ms))

  const typeLines = useCallback(async (lineSetters) => {
    // lineSetters: array of { text: string, set: fn }
    for (const { text, set } of lineSetters) {
      let current = ''
      const speed = Math.max(16, 46 - text.length * 0.25)
      for (let i = 0; i <= text.length; i++) {
        current = text.slice(0, i)
        set(current)
        await delay(speed + Math.random() * 28)
      }
      await delay(100)
    }
  }, [])

  return typeLines
}
