export function playSound(correct: boolean) {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    if (!AudioContextClass) return

    const ctx = new AudioContextClass()
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()

    oscillator.frequency.value = correct ? 800 : 200
    oscillator.type = correct ? "sine" : "square"
    oscillator.connect(gain)
    gain.connect(ctx.destination)

    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    oscillator.start()
    gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.4)
    oscillator.stop(ctx.currentTime + 0.4)
  } catch {
    // Audio not supported
  }
}
