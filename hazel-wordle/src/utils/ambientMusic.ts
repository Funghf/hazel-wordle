// Web Audio API Procedural Peaceful Background Music & Ambient Soundscapes

export type AmbientSoundscape = 'grove' | 'library' | 'zen';

export interface SoundscapeInfo {
  id: AmbientSoundscape;
  name: string;
  description: string;
  icon: string;
}

export const SOUNDSCAPES: SoundscapeInfo[] = [
  {
    id: 'grove',
    name: 'Peaceful Grove',
    description: 'Warm evolving synth pads, soft kalimba chimes, and gentle hazel leaf breeze.',
    icon: '🌳'
  },
  {
    id: 'library',
    name: 'Academic Study',
    description: 'Warm lo-fi electric piano chords and soft focus rain shimmer.',
    icon: '📚'
  },
  {
    id: 'zen',
    name: 'Zen Sanctuary',
    description: 'Harmonic singing bowls and tranquil wind chimes.',
    icon: '✨'
  }
];

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private volume: number = 0.28; // Default gentle peaceful volume (0 to 1)
  private currentTrack: AmbientSoundscape = 'grove';
  
  private chordTimer: number | null = null;
  private chimeTimer: number | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private noiseGain: GainNode | null = null;
  private activeVoices: { osc: OscillatorNode; gain: GainNode }[] = [];
  private currentChordIndex: number = 0;
  private listeners: (() => void)[] = [];

  constructor() {
    // Read persisted preferences
    if (typeof window !== 'undefined') {
      try {
        const savedEnabled = localStorage.getItem('hazel_wordle_bgm_enabled');
        // Default to enabled since user specifically requested background music
        this.isPlaying = savedEnabled !== null ? savedEnabled === 'true' : true;
        
        const savedVol = localStorage.getItem('hazel_wordle_bgm_volume');
        if (savedVol) {
          const parsed = parseFloat(savedVol);
          if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) {
            this.volume = parsed;
          }
        }

        const savedTrack = localStorage.getItem('hazel_wordle_bgm_track') as AmbientSoundscape;
        if (savedTrack && ['grove', 'library', 'zen'].includes(savedTrack)) {
          this.currentTrack = savedTrack;
        }

        const savedMuted = localStorage.getItem('hazel_wordle_muted') === 'true';
        this.isMuted = savedMuted;
      } catch {
        this.isPlaying = true;
        this.volume = 0.28;
      }

      // Auto-unlock on first user interaction
      const autoStart = () => {
        if (this.isPlaying && !this.isMuted) {
          this.startAudio();
        }
        window.removeEventListener('click', autoStart);
        window.removeEventListener('touchstart', autoStart);
        window.removeEventListener('keydown', autoStart);
      };

      window.addEventListener('click', autoStart, { once: true, passive: true });
      window.addEventListener('touchstart', autoStart, { once: true, passive: true });
      window.addEventListener('keydown', autoStart, { once: true, passive: true });
    }
  }

  private getContext(): AudioContext | null {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private initMasterGain(ctx: AudioContext): GainNode {
    if (!this.masterGain) {
      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, ctx.currentTime);
      this.masterGain.connect(ctx.destination);
    }
    return this.masterGain;
  }

  // Subscribe to state changes (for UI re-renders)
  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => {
      try { l(); } catch {}
    });
  }

  // Public Getters
  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getTrack(): AmbientSoundscape {
    return this.currentTrack;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Toggle Play / Pause
  public togglePlay(): boolean {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  // Play Background Music
  public play(): void {
    this.isPlaying = true;
    try {
      localStorage.setItem('hazel_wordle_bgm_enabled', 'true');
    } catch {}

    this.startAudio();
    this.notify();
  }

  // Stop / Pause Background Music
  public stop(): void {
    this.isPlaying = false;
    try {
      localStorage.setItem('hazel_wordle_bgm_enabled', 'false');
    } catch {}

    this.stopAudio();
    this.notify();
  }

  // Set Volume
  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    try {
      localStorage.setItem('hazel_wordle_bgm_volume', String(this.volume));
    } catch {}

    if (this.masterGain && this.ctx && !this.isMuted) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.1);
    }
    this.notify();
  }

  // Set Track Soundscape
  public setTrack(track: AmbientSoundscape): void {
    if (this.currentTrack === track) return;
    this.currentTrack = track;
    try {
      localStorage.setItem('hazel_wordle_bgm_track', track);
    } catch {}

    if (this.isPlaying) {
      // Smooth cross-fade to new track
      this.stopAudio();
      setTimeout(() => {
        if (this.isPlaying) {
          this.startAudio();
        }
      }, 200);
    }
    this.notify();
  }

  // Sync with Master Sound Mute
  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(muted ? 0 : this.volume, now + 0.2);
    }
    if (muted) {
      this.stopAudio();
    } else if (this.isPlaying) {
      this.startAudio();
    }
    this.notify();
  }

  // Start internal audio loops
  private startAudio(): void {
    const ctx = this.getContext();
    if (!ctx || this.isMuted) return;

    this.initMasterGain(ctx);

    // Fade in master gain smoothly
    if (this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.001, now);
      this.masterGain.gain.exponentialRampToValueAtTime(this.volume, now + 1.5);
    }

    this.stopAudioLoops();
    this.startAmbientNoise(ctx);
    this.scheduleChordLoop();
    this.scheduleChimeLoop();
  }

  // Stop internal audio loops
  private stopAudio(): void {
    const ctx = this.ctx;
    if (ctx && this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      setTimeout(() => {
        this.stopAudioLoops();
      }, 850);
    } else {
      this.stopAudioLoops();
    }
  }

  private stopAudioLoops(): void {
    if (this.chordTimer !== null) {
      window.clearTimeout(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    // Stop active chord voices
    this.activeVoices.forEach(({ osc, gain }) => {
      try {
        if (this.ctx) {
          gain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);
          setTimeout(() => {
            try { osc.stop(); osc.disconnect(); } catch {}
          }, 450);
        } else {
          osc.stop();
          osc.disconnect();
        }
      } catch {}
    });
    this.activeVoices = [];

    // Stop ambient noise
    if (this.noiseNode) {
      try {
        this.noiseNode.stop();
        this.noiseNode.disconnect();
      } catch {}
      this.noiseNode = null;
    }
  }

  // Soft Organic Pink Noise Breeze
  private startAmbientNoise(ctx: AudioContext): void {
    try {
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Pink noise algorithm
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      this.noiseNode = ctx.createBufferSource();
      this.noiseNode.buffer = buffer;
      this.noiseNode.loop = true;

      // Gentle lowpass filter for soft warm wind/rain
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.currentTrack === 'library' ? 550 : 320, ctx.currentTime);
      filter.Q.setValueAtTime(1.2, ctx.currentTime);

      this.noiseGain = ctx.createGain();
      this.noiseGain.gain.setValueAtTime(0.04, ctx.currentTime);

      this.noiseNode.connect(filter);
      filter.connect(this.noiseGain);
      if (this.masterGain) {
        this.noiseGain.connect(this.masterGain);
      }

      this.noiseNode.start();
    } catch {}
  }

  // Harmonic Chord Progressions by Soundscape
  private getTrackChords(): number[][] {
    if (this.currentTrack === 'grove') {
      // Warm peaceful Hazel Grove: Fmaj9 -> Cmaj7 -> Am9 -> Gsus4
      return [
        [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
        [130.81, 196.00, 246.94, 329.63, 392.00], // Cmaj7
        [110.00, 164.81, 196.00, 261.63, 329.63], // Am9
        [98.00,  146.83, 196.00, 261.63, 293.66], // Gsus4
        [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
        [130.81, 164.81, 196.00, 261.63, 329.63]  // Cadd9
      ];
    } else if (this.currentTrack === 'library') {
      // Lo-fi Academic Focus: Dm9 -> G13 -> Cmaj9 -> Fmaj7
      return [
        [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
        [98.00,  174.61, 246.94, 329.63, 440.00], // G13
        [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9
        [87.31,  130.81, 220.00, 246.94, 329.63]  // Fmaj7#11
      ];
    } else {
      // Zen Sanctuary: 432Hz harmonic singing bowl intervals
      return [
        [72.0, 108.0, 144.0, 172.8, 216.0],       // D Zen
        [96.0, 144.0, 192.0, 240.0, 288.0],       // G Meditative
        [64.0, 96.0,  128.0, 160.0, 192.0],       // C Pure
        [81.0, 121.5, 162.0, 202.5, 243.0]        // E Harmonious
      ];
    }
  }

  // Play peaceful evolving chord pad
  private scheduleChordLoop(): void {
    if (!this.isPlaying || this.isMuted) return;

    const ctx = this.getContext();
    const masterGain = this.masterGain;
    if (!ctx || !masterGain) return;

    const chords = this.getTrackChords();
    const chord = chords[this.currentChordIndex % chords.length];
    this.currentChordIndex++;

    const now = ctx.currentTime;
    const chordDuration = this.currentTrack === 'zen' ? 7.5 : 5.8;
    const attackTime = 2.2;
    const releaseTime = 2.8;

    chord.forEach((freq, i) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        // Warm sine/triangle mix with subtle detune for rich analog bloom
        osc.type = i === 0 ? 'sine' : (this.currentTrack === 'zen' ? 'sine' : (i % 2 === 0 ? 'triangle' : 'sine'));
        const detuneCents = (i - 2) * (this.currentTrack === 'zen' ? 1.5 : 3.5);
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(detuneCents, now);

        // Lowpass warm filter
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(this.currentTrack === 'zen' ? 380 : 580, now);
        filter.frequency.exponentialRampToValueAtTime(this.currentTrack === 'zen' ? 520 : 720, now + attackTime);
        filter.frequency.exponentialRampToValueAtTime(this.currentTrack === 'zen' ? 320 : 450, now + chordDuration);

        // Gentle envelope
        const targetVol = (i === 0 ? 0.08 : 0.045) / chord.length;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(targetVol, now + attackTime);
        gain.gain.setValueAtTime(targetVol, now + chordDuration - releaseTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + chordDuration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + chordDuration + 0.1);

        const voiceRef = { osc, gain };
        this.activeVoices.push(voiceRef);

        setTimeout(() => {
          this.activeVoices = this.activeVoices.filter(v => v !== voiceRef);
        }, (chordDuration + 0.2) * 1000);
      } catch {}
    });

    // Schedule next chord with slight overlap for seamless cross-fade
    const nextInterval = (chordDuration - 1.2) * 1000;
    this.chordTimer = window.setTimeout(() => {
      this.scheduleChordLoop();
    }, nextInterval);
  }

  // Melodic Chime & Bell Droplets
  private scheduleChimeLoop(): void {
    if (!this.isPlaying || this.isMuted) return;

    const ctx = this.getContext();
    if (!ctx || !this.masterGain) return;

    // Harmonious pentatonic scale notes
    const groveScale = [329.63, 392.00, 440.00, 523.25, 659.25, 783.99, 880.00, 1046.50];
    const libraryScale = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25, 739.99];
    const zenScale = [216.0, 288.0, 324.0, 432.0, 576.0, 648.0, 864.0];

    const scale = this.currentTrack === 'grove' ? groveScale : (this.currentTrack === 'library' ? libraryScale : zenScale);
    const randomFreq = scale[Math.floor(Math.random() * scale.length)];

    const now = ctx.currentTime;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = this.currentTrack === 'zen' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(randomFreq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + 1.8);

      const chimeVol = this.currentTrack === 'zen' ? 0.035 : 0.028;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(chimeVol, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 2.3);
    } catch {}

    // Random interval between 2.2 and 4.8 seconds for natural organic flow
    const nextChime = 2200 + Math.random() * 2600;
    this.chimeTimer = window.setTimeout(() => {
      this.scheduleChimeLoop();
    }, nextChime);
  }
}

export const ambientMusic = new AmbientMusicEngine();
