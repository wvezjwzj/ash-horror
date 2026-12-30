import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Procedural dark ambient horror soundscape using Web Audio API.
 * Strictly OFF by default and requires explicit user click to start.
 * Zero external audio files required — never breaks or 404s.
 */
export function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false)
  const ctxRef = useRef(null)
  const masterGainRef = useRef(null)

  const stopAudio = useCallback(() => {
    const ctx = ctxRef.current
    const gain = masterGainRef.current
    if (ctx && gain) {
      const now = ctx.currentTime
      gain.gain.cancelScheduledValues(now)
      gain.gain.setTargetAtTime(0.0001, now, 0.25)
      setTimeout(() => {
        try {
          ctx.suspend()
        } catch {
          // ignore
        }
      }, 650)
    }
    setIsPlaying(false)
  }, [])

  const startAudio = useCallback(async () => {
    try {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        if (!AudioCtx) return
        const ctx = new AudioCtx()
        const master = ctx.createGain()
        master.gain.value = 0.0001
        master.connect(ctx.destination)

        // Sub-bass abyss drone
        const osc1 = ctx.createOscillator()
        osc1.type = 'sine'
        osc1.frequency.value = 46

        // Slight detuned harmonic drone for unsettling tension
        const osc2 = ctx.createOscillator()
        osc2.type = 'triangle'
        osc2.frequency.value = 69.3

        const droneFilter = ctx.createBiquadFilter()
        droneFilter.type = 'lowpass'
        droneFilter.frequency.value = 140
        droneFilter.Q.value = 3.5

        const droneGain = ctx.createGain()
        droneGain.gain.value = 0.14

        // Slow eerie LFO modulating filter cutoff
        const lfo = ctx.createOscillator()
        lfo.type = 'sine'
        lfo.frequency.value = 0.09
        const lfoDepth = ctx.createGain()
        lfoDepth.gain.value = 48
        lfo.connect(lfoDepth)
        lfoDepth.connect(droneFilter.frequency)

        // Distant wind noise texture
        const bufferSize = ctx.sampleRate * 3
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
        const data = noiseBuffer.getChannelData(0)
        for (let i = 0; i < bufferSize; i += 1) {
          data[i] = Math.random() * 2 - 1
        }
        const noise = ctx.createBufferSource()
        noise.buffer = noiseBuffer
        noise.loop = true

        const windFilter = ctx.createBiquadFilter()
        windFilter.type = 'bandpass'
        windFilter.frequency.value = 260
        windFilter.Q.value = 1.6

        const windLfo = ctx.createOscillator()
        windLfo.type = 'sine'
        windLfo.frequency.value = 0.055
        const windLfoDepth = ctx.createGain()
        windLfoDepth.gain.value = 110
        windLfo.connect(windLfoDepth)
        windLfoDepth.connect(windFilter.frequency)

        const windGain = ctx.createGain()
        windGain.gain.value = 0.045

        osc1.connect(droneFilter)
        osc2.connect(droneFilter)
        droneFilter.connect(droneGain)
        droneGain.connect(master)

        noise.connect(windFilter)
        windFilter.connect(windGain)
        windGain.connect(master)

        osc1.start()
        osc2.start()
        lfo.start()
        noise.start()
        windLfo.start()

        ctxRef.current = ctx
        masterGainRef.current = master
      }

      const ctx = ctxRef.current
      const gain = masterGainRef.current
      if (ctx.state === 'suspended') {
        await ctx.resume()
      }
      const now = ctx.currentTime
      gain.gain.cancelScheduledValues(now)
      gain.gain.setTargetAtTime(0.45, now, 0.55)
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }, [])

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAudio()
    } else {
      startAudio()
    }
  }, [isPlaying, startAudio, stopAudio])

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {})
      }
    }
  }, [])

  return { isPlaying, toggleAudio }
}
