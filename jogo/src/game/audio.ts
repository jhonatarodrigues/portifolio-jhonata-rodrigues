const melodies = [
  [0, 4, 7, 12, 7, 4, 2, 7, 0, 4, 9, 12, 9, 7, 4, 2],
  [0, 3, 7, 10, 7, 3, 0, -2, 0, 3, 8, 10, 8, 7, 3, -2],
  [0, 7, 12, 16, 14, 12, 9, 7, 4, 9, 12, 19, 16, 12, 9, 7],
];

export class ChipTune {
  private context: AudioContext | null = null;
  private timer: number | null = null;
  private step = 0;
  private level = 0;
  private enabled = false;

  setLevel(level: number) {
    this.level = Math.max(0, Math.min(2, level));
  }

  async setEnabled(enabled: boolean): Promise<void> {
    this.enabled = enabled;
    if (!enabled) {
      if (this.timer !== null) window.clearInterval(this.timer);
      this.timer = null;
      return;
    }
    this.context ??= new AudioContext();
    await this.context.resume();
    if (this.timer !== null) return;
    this.playStep();
    this.timer = window.setInterval(() => this.playStep(), 170);
  }

  private note(semitones: number, duration: number, volume: number, type: OscillatorType, delay = 0): void {
    if (!this.context || !this.enabled) return;
    const now = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = 220 * 2 ** (semitones / 12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  private playStep(): void {
    if (!this.enabled) return;
    const melody = melodies[this.level] ?? melodies[0] ?? [];
    const semitone = melody[this.step % melody.length] ?? 0;
    this.note(semitone + 12, 0.13, 0.035, "square");
    if (this.step % 2 === 0) this.note(semitone - 12, 0.25, 0.028, "triangle");
    if (this.step % 4 === 2) this.note(semitone + 24, 0.06, 0.012, "square", 0.05);
    this.step += 1;
  }

  blip(kind: "token" | "checkpoint" | "hurt" | "complete"): void {
    if (!this.enabled) return;
    const notes = { token: [12, 19], checkpoint: [7, 12, 19], hurt: [-5, -12], complete: [0, 7, 12, 19] }[kind];
    notes.forEach((note, index) => this.note(note, 0.11, 0.045, "square", index * 0.07));
  }

  destroy(): void {
    this.enabled = false;
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    void this.context?.close();
    this.context = null;
  }
}
