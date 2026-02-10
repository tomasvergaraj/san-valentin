import { writeFileSync } from 'fs'

// Helper to create WAV file buffer
function createWav(sampleRate, samples) {
  const buffer = Buffer.alloc(44 + samples.length * 2)
  // RIFF header
  buffer.write('RIFF', 0)
  buffer.writeUInt32LE(36 + samples.length * 2, 4)
  buffer.write('WAVE', 8)
  buffer.write('fmt ', 12)
  buffer.writeUInt32LE(16, 16) // chunk size
  buffer.writeUInt16LE(1, 20) // PCM
  buffer.writeUInt16LE(1, 22) // mono
  buffer.writeUInt32LE(sampleRate, 24)
  buffer.writeUInt32LE(sampleRate * 2, 28) // byte rate
  buffer.writeUInt16LE(2, 32) // block align
  buffer.writeUInt16LE(16, 34) // bits per sample
  buffer.write('data', 36)
  buffer.writeUInt32LE(samples.length * 2, 40)
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]))
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2)
  }
  return buffer
}

const SR = 44100

// 1. Message pop - short pleasant pop sound
function generatePop() {
  const duration = 0.15
  const samples = new Float64Array(Math.floor(SR * duration))
  for (let i = 0; i < samples.length; i++) {
    const t = i / SR
    const env = Math.exp(-t * 30)
    const freq = 800 + 400 * Math.exp(-t * 20)
    samples[i] = env * 0.6 * Math.sin(2 * Math.PI * freq * t)
    // Add a subtle harmonic
    samples[i] += env * 0.2 * Math.sin(2 * Math.PI * freq * 1.5 * t)
  }
  return samples
}

// 2. Typing sound - soft keyboard tapping
function generateTyping() {
  const duration = 0.8
  const samples = new Float64Array(Math.floor(SR * duration))
  const clicks = [0.0, 0.12, 0.22, 0.35, 0.48, 0.58, 0.68]
  for (let i = 0; i < samples.length; i++) {
    const t = i / SR
    for (const clickTime of clicks) {
      const dt = t - clickTime
      if (dt >= 0 && dt < 0.04) {
        const env = Math.exp(-dt * 100) * 0.3
        samples[i] += env * (Math.random() * 2 - 1) * 0.3
        samples[i] += env * Math.sin(2 * Math.PI * 1200 * dt) * 0.4
      }
    }
  }
  return samples
}

// 3. Boing - funny bouncy sound
function generateBoing() {
  const duration = 0.4
  const samples = new Float64Array(Math.floor(SR * duration))
  for (let i = 0; i < samples.length; i++) {
    const t = i / SR
    const env = Math.exp(-t * 8)
    const freq = 300 + 500 * Math.exp(-t * 5) * Math.sin(2 * Math.PI * 8 * t)
    samples[i] = env * 0.5 * Math.sin(2 * Math.PI * (400 + freq) * t)
    samples[i] += env * 0.2 * Math.sin(2 * Math.PI * 200 * t)
  }
  return samples
}

// 4. Success chime - happy sparkly sound
function generateChime() {
  const duration = 1.2
  const samples = new Float64Array(Math.floor(SR * duration))
  const notes = [
    { freq: 523, start: 0, dur: 0.3 },     // C5
    { freq: 659, start: 0.15, dur: 0.3 },   // E5
    { freq: 784, start: 0.3, dur: 0.3 },    // G5
    { freq: 1047, start: 0.45, dur: 0.6 },  // C6
  ]
  for (let i = 0; i < samples.length; i++) {
    const t = i / SR
    for (const note of notes) {
      const dt = t - note.start
      if (dt >= 0 && dt < note.dur) {
        const env = Math.sin((Math.PI * dt) / note.dur) * Math.exp(-dt * 3)
        samples[i] += env * 0.3 * Math.sin(2 * Math.PI * note.freq * dt)
        samples[i] += env * 0.1 * Math.sin(2 * Math.PI * note.freq * 2 * dt)
        // Shimmer
        samples[i] += env * 0.05 * Math.sin(2 * Math.PI * note.freq * 3 * dt)
      }
    }
  }
  return samples
}

const dir = 'public/sounds'

writeFileSync(`${dir}/message-pop.mp3`, createWav(SR, generatePop()))
writeFileSync(`${dir}/typing.mp3`, createWav(SR, generateTyping()))
writeFileSync(`${dir}/boing.mp3`, createWav(SR, generateBoing()))
writeFileSync(`${dir}/success-chime.mp3`, createWav(SR, generateChime()))

console.log('Sound files generated!')
