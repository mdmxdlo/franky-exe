import { useState, useEffect, useRef } from 'react'

/**
 * Simple single-string typewriter.
 */
export function useSingleTypewriter(text, { speed = 45, delay = 0, onComplete } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  useEffect(() => {
    const delayTimeout = setTimeout(() => {
      if (mountedRef.current) setStarted(true)
    }, delay)
    return () => clearTimeout(delayTimeout)
  }, [delay])

  useEffect(() => {
    if (!started || done) return
    if (displayed.length >= text.length) {
      setDone(true)
      onComplete?.()
      return
    }
    const timeout = setTimeout(() => {
      if (!mountedRef.current) return
      setDisplayed(text.slice(0, displayed.length + 1))
    }, speed)
    return () => clearTimeout(timeout)
  }, [started, displayed, text, speed, done, onComplete])

  return { displayed, done }
}
