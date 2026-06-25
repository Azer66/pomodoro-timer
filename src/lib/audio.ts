class AudioManager {
  private audioContext: AudioContext | null = null;

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return this.audioContext;
  }

  playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }

  playFocusComplete() {
    this.playTone(440, 0.3);
    setTimeout(() => this.playTone(523, 0.3), 150);
    setTimeout(() => this.playTone(659, 0.3), 300);
  }

  playBreakComplete() {
    this.playTone(659, 0.3);
    setTimeout(() => this.playTone(523, 0.3), 150);
    setTimeout(() => this.playTone(440, 0.3), 300);
  }
}

export const audioManager = new AudioManager();
