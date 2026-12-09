import type { GamePhase } from './mineRushTypes';

export type MineRushSfx =
  'jump' | 'coin' | 'block' | 'break' | 'stomp' | 'hurt' | 'powerup' | 'goal' | 'victory';

interface MusicNote {
  freq: number; // 0 = pausa
  beats: number;
}

const MINE_MELODY: MusicNote[] = [
  { freq: 220.0, beats: 1 }, // A3
  { freq: 0, beats: 0.5 },
  { freq: 261.63, beats: 0.5 }, // C4
  { freq: 329.63, beats: 1 }, // E4
  { freq: 293.66, beats: 1 }, // D4
  { freq: 261.63, beats: 0.5 }, // C4
  { freq: 246.94, beats: 0.5 }, // B3
  { freq: 220.0, beats: 1.5 }, // A3
  { freq: 0, beats: 0.5 },

  { freq: 196.0, beats: 1 }, // G3
  { freq: 0, beats: 0.5 },
  { freq: 246.94, beats: 0.5 }, // B3
  { freq: 293.66, beats: 1 }, // D4
  { freq: 261.63, beats: 1 }, // C4
  { freq: 220.0, beats: 0.5 }, // A3
  { freq: 196.0, beats: 0.5 }, // G3
  { freq: 164.81, beats: 2 }, // E3
];

const MINE_BASS: MusicNote[] = [
  { freq: 110.0, beats: 2 }, // A2
  { freq: 110.0, beats: 2 },
  { freq: 130.81, beats: 2 }, // C3
  { freq: 146.83, beats: 2 }, // D3
  { freq: 98.0, beats: 2 }, // G2
  { freq: 98.0, beats: 2 },
  { freq: 82.41, beats: 2 }, // E2
  { freq: 82.41, beats: 2 },
];

export class MineRushAudio {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private muted = false;
  private phase: GamePhase = 'menu';

  private schedulerTimer: number | null = null;
  private melodyIndex = 0;
  private bassIndex = 0;
  private nextMelodyTime = 0;
  private nextBassTime = 0;

  private readonly tempoBpm = 122;

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyMasterVolumes();
    if (!this.muted) {
      this.startMusicLoop();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setPhase(phase: GamePhase): void {
    const previousPhase = this.phase;
    this.phase = phase;
    this.applyMasterVolumes();

    if (!this.muted && previousPhase !== phase) {
      if (phase === 'victory') {
        this.playVictoryFanfare();
      } else if (phase === 'level_complete') {
        this.playLevelCompleteChime();
      }
    }
  }

  public startMusic(): void {
    if (this.muted) return;
    const audioCtx = this.ensureContext();
    if (!audioCtx) return;
    this.startMusicLoop();
  }

  public dispose(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.musicGain = null;
      this.sfxGain = null;
    }
  }

  public play(sfx: MineRushSfx): void {
    if (this.muted) return;

    const audioCtx = this.ensureContext();
    if (!audioCtx || !this.sfxGain) return;

    this.startMusicLoop();

    const now = audioCtx.currentTime;

    switch (sfx) {
      case 'jump':
        this.tone(audioCtx, 'square', 240, 520, 0.11, 0.08, now, this.sfxGain);
        break;
      case 'coin':
        this.tone(audioCtx, 'triangle', 987.77, 1318.51, 0.09, 0.09, now, this.sfxGain);
        break;
      case 'block':
        this.tone(audioCtx, 'square', 190, 290, 0.08, 0.07, now, this.sfxGain);
        break;
      case 'break':
        this.tone(audioCtx, 'sawtooth', 160, 75, 0.14, 0.09, now, this.sfxGain);
        break;
      case 'stomp':
        this.tone(audioCtx, 'square', 360, 140, 0.1, 0.09, now, this.sfxGain);
        break;
      case 'hurt':
        this.tone(audioCtx, 'sawtooth', 260, 95, 0.22, 0.11, now, this.sfxGain);
        break;
      case 'powerup':
        this.tone(audioCtx, 'triangle', 440, 880, 0.18, 0.1, now, this.sfxGain);
        break;
      case 'goal':
        this.tone(audioCtx, 'triangle', 523.25, 783.99, 0.16, 0.1, now, this.sfxGain);
        this.tone(audioCtx, 'triangle', 783.99, 1046.5, 0.22, 0.1, now + 0.14, this.sfxGain);
        break;
      case 'victory':
        this.playVictoryFanfare();
        break;
    }
  }

  public playLevelCompleteChime(): void {
    if (this.muted) return;
    const audioCtx = this.ensureContext();
    if (!audioCtx || !this.sfxGain) return;

    const now = audioCtx.currentTime;
    const notes = [
      { freq: 523.25, time: 0.0, dur: 0.14, gain: 0.13 }, // C5
      { freq: 659.25, time: 0.11, dur: 0.14, gain: 0.13 }, // E5
      { freq: 783.99, time: 0.22, dur: 0.16, gain: 0.14 }, // G5
      { freq: 1046.5, time: 0.34, dur: 0.34, gain: 0.16 }, // C6
    ];

    for (const n of notes) {
      this.tone(
        audioCtx,
        'triangle',
        n.freq,
        n.freq * 1.01,
        n.dur,
        n.gain,
        now + n.time,
        this.sfxGain,
      );
    }
  }

  public playVictoryFanfare(): void {
    if (this.muted) return;
    const audioCtx = this.ensureContext();
    if (!audioCtx || !this.sfxGain) return;

    const now = audioCtx.currentTime;
    const fanfare = [
      // Subida triunfal
      { type: 'triangle' as OscillatorType, freq: 523.25, time: 0.0, dur: 0.14, gain: 0.16 },
      { type: 'triangle' as OscillatorType, freq: 659.25, time: 0.12, dur: 0.14, gain: 0.16 },
      { type: 'triangle' as OscillatorType, freq: 783.99, time: 0.24, dur: 0.14, gain: 0.17 },
      { type: 'triangle' as OscillatorType, freq: 1046.5, time: 0.36, dur: 0.22, gain: 0.2 },
      { type: 'triangle' as OscillatorType, freq: 987.77, time: 0.56, dur: 0.14, gain: 0.16 },
      { type: 'triangle' as OscillatorType, freq: 1046.5, time: 0.68, dur: 0.16, gain: 0.18 },
      { type: 'triangle' as OscillatorType, freq: 1318.51, time: 0.84, dur: 0.22, gain: 0.2 },
      { type: 'triangle' as OscillatorType, freq: 1567.98, time: 1.06, dur: 0.68, gain: 0.22 },
      { type: 'triangle' as OscillatorType, freq: 1046.5, time: 1.06, dur: 0.68, gain: 0.15 },
      { type: 'sine' as OscillatorType, freq: 523.25, time: 1.06, dur: 0.68, gain: 0.14 },
      { type: 'sine' as OscillatorType, freq: 2093.0, time: 1.28, dur: 0.48, gain: 0.09 },
    ];

    for (const n of fanfare) {
      this.tone(
        audioCtx,
        n.type,
        n.freq,
        n.freq * 1.005,
        n.dur,
        n.gain,
        now + n.time,
        this.sfxGain,
      );
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.musicGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();

        this.musicGain.connect(this.ctx.destination);
        this.sfxGain.connect(this.ctx.destination);
        this.applyMasterVolumes();
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private applyMasterVolumes(): void {
    if (!this.ctx || !this.musicGain || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    if (this.muted) {
      this.musicGain.gain.setTargetAtTime(0.0001, now, 0.03);
      this.sfxGain.gain.setTargetAtTime(0.0001, now, 0.03);
      return;
    }

    this.sfxGain.gain.setTargetAtTime(1, now, 0.03);

    let musicLevel = 0.07;
    if (this.phase === 'playing') {
      musicLevel = 0.13;
    } else if (this.phase === 'paused') {
      musicLevel = 0.025;
    } else if (this.phase === 'game_over') {
      musicLevel = 0.015;
    } else if (this.phase === 'victory') {
      musicLevel = 0.04;
    }

    this.musicGain.gain.setTargetAtTime(musicLevel, now, 0.08);
  }

  private startMusicLoop(): void {
    if (typeof window === 'undefined' || !this.ctx || this.schedulerTimer !== null) return;

    const now = this.ctx.currentTime;
    this.nextMelodyTime = now + 0.05;
    this.nextBassTime = now + 0.05;

    this.schedulerTimer = window.setInterval(() => {
      this.scheduleMusicSteps();
    }, 80);
  }

  private scheduleMusicSteps(): void {
    if (!this.ctx || !this.musicGain || this.muted) return;
    if (this.ctx.state !== 'running') return;
    if (this.phase === 'paused' || this.phase === 'game_over') return;

    const secondsPerBeat = 60 / this.tempoBpm;
    const lookAheadSeconds = 0.18;

    while (this.nextMelodyTime < this.ctx.currentTime + lookAheadSeconds) {
      const note = MINE_MELODY[this.melodyIndex % MINE_MELODY.length]!;
      const stepDuration = note.beats * secondsPerBeat;

      if (note.freq > 0) {
        this.tone(
          this.ctx,
          'triangle',
          note.freq,
          note.freq,
          stepDuration * 0.85,
          0.16,
          this.nextMelodyTime,
          this.musicGain,
        );
      }

      this.nextMelodyTime += stepDuration;
      this.melodyIndex += 1;
    }

    while (this.nextBassTime < this.ctx.currentTime + lookAheadSeconds) {
      const note = MINE_BASS[this.bassIndex % MINE_BASS.length]!;
      const stepDuration = note.beats * secondsPerBeat;

      if (note.freq > 0) {
        this.tone(
          this.ctx,
          'sine',
          note.freq,
          note.freq,
          stepDuration * 0.9,
          0.22,
          this.nextBassTime,
          this.musicGain,
        );
      }

      this.nextBassTime += stepDuration;
      this.bassIndex += 1;
    }
  }

  private tone(
    ctx: AudioContext,
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    duration: number,
    gainPeak: number,
    startTime: number,
    destination: AudioNode = ctx.destination,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}
