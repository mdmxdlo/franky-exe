import { useState, useRef, useEffect } from 'react'

export default function AmbientAudio() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  const cleanupAudio = () => {
    const ctx = audioRef.current?.ctx
    if (!ctx) return
    try {
      ctx.close()
    } catch {
      // Ignore already-closed context
    }
    audioRef.current = null
  }

  useEffect(() => {
    return () => cleanupAudio()
  }, [])

  const startAudio = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    const ctx = new AudioCtx()
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime)
    masterGain.connect(ctx.destination)

    // Soft pink-ish noise buffer to evoke distant rain
    const bufferSize = ctx.sampleRate * 3
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const output = noiseBuffer.getChannelData(0)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      b0 = 0.99886 * b0 + white * 0.0555179
      b1 = 0.99332 * b1 + white * 0.0750759
      b2 = 0.96900 * b2 + white * 0.1538520
      b3 = 0.86650 * b3 + white * 0.3104856
      b4 = 0.55000 * b4 + white * 0.5329522
      b5 = -0.7616 * b5 - white * 0.0168980
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035
      b6 = white * 0.115926
    }

    const noiseSource = ctx.createBufferSource()
    noiseSource.buffer = noiseBuffer
    noiseSource.loop = true

    const rainFilter = ctx.createBiquadFilter()
    rainFilter.type = 'bandpass'
    rainFilter.frequency.setValueAtTime(950, ctx.currentTime)
    rainFilter.Q.setValueAtTime(0.6, ctx.currentTime)

    const rainGain = ctx.createGain()
    rainGain.gain.setValueAtTime(0.45, ctx.currentTime)

    noiseSource.connect(rainFilter)
    rainFilter.connect(rainGain)
    rainGain.connect(masterGain)
    noiseSource.start()

    // Subtle warm harmonic pad (A2 + E3)
    const padGain = ctx.createGain()
    padGain.gain.setValueAtTime(0.035, ctx.currentTime)
    padGain.connect(masterGain)

    const osc1 = ctx.createOscillator()
    osc1.type = 'sine'
    osc1.frequency.setValueAtTime(110, ctx.currentTime)

    const osc2 = ctx.createOscillator()
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(164.81, ctx.currentTime)

    osc1.connect(padGain)
    osc2.connect(padGain)
    osc1.start()
    osc2.start()

    masterGain.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 1.4)
    audioRef.current = { ctx, masterGain }
    setPlaying(true)
  }

  const toggle = () => {
    if (!playing) {
      startAudio()
      return
    }

    const current = audioRef.current
    if (current) {
      const { ctx, masterGain } = current
      masterGain.gain.cancelScheduledValues(ctx.currentTime)
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.001), ctx.currentTime)
      masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5)
      setTimeout(() => {
        cleanupAudio()
      }, 550)
    }
    setPlaying(false)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Couper le son ambiant' : 'Activer le son ambiant'}
      className="fixed top-5 right-5 z-40 flex items-center gap-2.5 px-3 py-1.5 rounded-full transition-all duration-300"
      style={{
        background: playing ? 'rgba(29,53,87,0.28)' : 'rgba(22,22,29,0.55)',
        border: playing
          ? '1px solid rgba(184,193,204,0.22)'
          : '1px solid rgba(184,193,204,0.09)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        cursor: 'pointer',
      }}
    >
      <span
        className="block rounded-full transition-all duration-300"
        style={{
          width: '6px',
          height: '6px',
          background: playing ? 'rgba(245,243,239,0.9)' : 'rgba(184,193,204,0.3)',
          boxShadow: playing ? '0 0 8px rgba(184,193,204,0.55)' : 'none',
        }}
      />
      <span
        className="text-mono"
        style={{
          fontSize: '0.58rem',
          letterSpacing: '0.2em',
          color: playing ? 'rgba(245,243,239,0.85)' : 'rgba(184,193,204,0.45)',
          textTransform: 'uppercase',
        }}
      >
        {playing ? 'SOUND // ON' : 'SOUND // OFF'}
      </span>
    </button>
  )
}
