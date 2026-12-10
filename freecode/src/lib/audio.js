/**
 * Synthesised supercharged inline-four.
 * Everything is generated with the Web Audio API — no samples.
 */
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.comp = null;
    this.nodes = null;
    this.running = false;
    this.muted = true;
    this.rpm = 0;
    this.supported = Boolean(window.AudioContext || window.webkitAudioContext);
  }

  async ensureContext() {
    if (!this.supported) return false;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;
      this.comp = this.ctx.createDynamicsCompressor();
      this.comp.threshold.value = -18;
      this.comp.knee.value = 18;
      this.comp.ratio.value = 6;
      this.comp.attack.value = 0.003;
      this.comp.release.value = 0.25;
      this.master.connect(this.comp);
      this.comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") await this.ctx.resume();
    return true;
  }

  distortionCurve(amount = 18) {
    const n = 1024;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * amount) / Math.tanh(amount);
    }
    return curve;
  }

  buildNoise() {
    const length = this.ctx.sampleRate * 1.5;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  async start() {
    const ok = await this.ensureContext();
    if (!ok || this.running) return false;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const out = this.master;

    const engineGain = ctx.createGain();
    engineGain.gain.value = 0.0001;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    filter.Q.value = 0.9;

    const shaper = ctx.createWaveShaper();
    shaper.curve = this.distortionCurve(12);
    shaper.oversample = "2x";

    engineGain.connect(shaper);
    shaper.connect(filter);
    filter.connect(out);

    const oscillators = [];

    const makeOsc = (type, gain, detune = 0) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = 42;
      osc.detune.value = detune;
      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g);
      g.connect(engineGain);
      osc.start(now);
      oscillators.push(osc);
      return { osc, g };
    };

    const low = makeOsc("sawtooth", 0.42);
    const mid = makeOsc("sawtooth", 0.3, 11);
    const sub = makeOsc("square", 0.18, -7);
    const high = makeOsc("sawtooth", 0.16, 4);

    /* supercharger whine */
    const whine = ctx.createOscillator();
    whine.type = "sine";
    whine.frequency.value = 700;
    const whineGain = ctx.createGain();
    whineGain.gain.value = 0.0001;
    const whineVibrato = ctx.createOscillator();
    whineVibrato.frequency.value = 6.5;
    const whineVibratoGain = ctx.createGain();
    whineVibratoGain.gain.value = 12;
    whineVibrato.connect(whineVibratoGain);
    whineVibratoGain.connect(whine.frequency);
    whine.connect(whineGain);
    whineGain.connect(out);

    /* intake noise */
    const noise = ctx.createBufferSource();
    noise.buffer = this.buildNoise();
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = 1600;
    noiseFilter.Q.value = 0.8;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.0001;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(out);

    whine.start(now);
    whineVibrato.start(now);
    noise.start(now);

    this.nodes = {
      engineGain,
      filter,
      low,
      mid,
      sub,
      high,
      whine,
      whineGain,
      whineVibrato,
      whineVibratoGain,
      noise,
      noiseFilter,
      noiseGain,
      oscillators,
    };
    this.running = true;

    /* idle + fade in */
    this.muted = false;
    this.setRpm(this.rpm || 1200, true);
    engineGain.gain.setTargetAtTime(0.3, now, 0.08);
    whineGain.gain.setTargetAtTime(0.012, now, 0.12);
    noiseGain.gain.setTargetAtTime(0.05, now, 0.12);
    out.gain.cancelScheduledValues(now);
    out.gain.setValueAtTime(0.0001, now);
    out.gain.exponentialRampToValueAtTime(0.26, now + 0.18);
    return true;
  }

  setRpm(rpm, immediate = false) {
    this.rpm = rpm;
    if (!this.running || !this.nodes) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const p = Math.max(0, Math.min(1, rpm / 14000));
    const glide = immediate ? 0.01 : 0.055;

    const base = 34 + p * 132;
    const { low, mid, sub, high, filter, whine, whineGain, noiseFilter, noiseGain, whineVibrato } = this.nodes;

    low.osc.frequency.setTargetAtTime(base, now, glide);
    mid.osc.frequency.setTargetAtTime(base * 1.006, now, glide);
    sub.osc.frequency.setTargetAtTime(base * 0.5, now, glide);
    high.osc.frequency.setTargetAtTime(base * 2.01, now, glide);

    filter.frequency.setTargetAtTime(700 + p * 4200, now, 0.09);

    whine.frequency.setTargetAtTime(560 + p * 2450, now, 0.06);
    whineGain.gain.setTargetAtTime(0.008 + p * 0.05, now, 0.07);
    whineVibrato.frequency.setTargetAtTime(5 + p * 9, now, 0.1);

    noiseFilter.frequency.setTargetAtTime(1400 + p * 2600, now, 0.08);
    noiseGain.gain.setTargetAtTime(0.035 + p * 0.05, now, 0.08);
  }

  mute(on) {
    this.muted = on;
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(on ? 0.0001 : this.running ? 0.26 : 0.0001, now, 0.08);
  }

  stop() {
    if (!this.running || !this.ctx || !this.nodes) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const n = this.nodes;

    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0.0001, now, 0.08);
    n.engineGain.gain.setTargetAtTime(0.0001, now, 0.1);
    n.whineGain.gain.setTargetAtTime(0.0001, now, 0.1);
    n.noiseGain.gain.setTargetAtTime(0.0001, now, 0.1);

    const stopped = this.nodes;
    this.nodes = null;
    this.running = false;

    setTimeout(() => {
      try {
        stopped.oscillators.forEach((osc) => {
          osc.stop();
          osc.disconnect();
        });
        stopped.whine.stop();
        stopped.whine.disconnect();
        stopped.whineVibrato.stop();
        stopped.whineVibrato.disconnect();
        stopped.noise.stop();
        stopped.noise.disconnect();
        stopped.engineGain.disconnect();
        stopped.filter.disconnect();
        stopped.whineGain.disconnect();
        stopped.noiseFilter.disconnect();
        stopped.noiseGain.disconnect();
      } catch {
        /* already stopped */
      }
    }, 600);
  }

  destroy() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
