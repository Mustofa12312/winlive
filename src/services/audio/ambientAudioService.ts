import type { AmbientTrackId } from '@/types';

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private currentTrack: AmbientTrackId = 'off';
  private volume = 0.25;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private clearActiveNodes(): void {
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped audio nodes
      }
    }
    this.activeNodes = [];
  }

  private createNoiseBuffer(ctx: AudioContext, brownian = false): AudioBuffer {
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      if (brownian) {
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 3.5;
      } else {
        data[i] = white * 0.6;
      }
    }
    return buffer;
  }

  public setTrack(track: AmbientTrackId): void {
    this.clearActiveNodes();
    this.currentTrack = track;

    if (track === 'off') return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (track === 'rain') {
      const source = ctx.createBufferSource();
      source.buffer = this.createNoiseBuffer(ctx, false);
      source.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 1100;
      bandpass.Q.value = 0.7;

      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.45;

      source.connect(bandpass);
      bandpass.connect(rainGain);
      rainGain.connect(this.masterGain);
      source.start();
      this.activeNodes.push(source, bandpass, rainGain);
      return;
    }

    if (track === 'brown-noise') {
      const source = ctx.createBufferSource();
      source.buffer = this.createNoiseBuffer(ctx, true);
      source.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 420;

      const gain = ctx.createGain();
      gain.gain.value = 0.65;

      source.connect(lowpass);
      lowpass.connect(gain);
      gain.connect(this.masterGain);
      source.start();
      this.activeNodes.push(source, lowpass, gain);
      return;
    }

    if (track === 'cockpit-hum') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const humGain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.value = 65.4; // C2
      osc2.type = 'triangle';
      osc2.frequency.value = 98.0; // G2

      filter.type = 'lowpass';
      filter.frequency.value = 190;
      humGain.gain.value = 0.35;

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(humGain);
      humGain.connect(this.masterGain);
      osc1.start();
      osc2.start();
      this.activeNodes.push(osc1, osc2, filter, humGain);
    }
  }

  public setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public playChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    try {
      const now = ctx.currentTime;
      for (const [offset, freq] of [
        [0, 587.33],
        [0.14, 880],
      ] as const) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.25, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.3);
      }
    } catch {
      // Ignore WebAudio restriction errors
    }
  }

  public getState(): { track: AmbientTrackId; volume: number } {
    return { track: this.currentTrack, volume: this.volume };
  }
}

export const ambientAudioEngine = new AmbientAudioEngine();
