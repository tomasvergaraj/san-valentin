const audioCache: Record<string, HTMLAudioElement> = {}

export function playSound(file: string, volume = 0.3) {
  try {
    if (audioCache[file]) {
      const audio = audioCache[file].cloneNode() as HTMLAudioElement
      audio.volume = volume
      audio.play().catch(() => {})
      return
    }
    const audio = new Audio(`/sounds/${file}`)
    audio.volume = volume
    audio.play().catch(() => {})
  } catch {
    // Silently fail if audio can't play
  }
}

export function preloadSounds() {
  const files = ['message-pop.mp3', 'typing.mp3', 'boing.mp3', 'success-chime.mp3']
  files.forEach((file) => {
    if (!audioCache[file]) {
      const audio = new Audio(`/sounds/${file}`)
      audio.preload = 'auto'
      audio.load()
      audioCache[file] = audio
    }
  })
}
