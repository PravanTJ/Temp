/* ============================================================
   sound.js — a synthesised 998 cc inline-four.
   No samples, no network: three oscillators, a noise bed and a
   supercharger whine, all mapped to engine speed.
   ============================================================ */

export function createEngineSound() {
  let ctx = null;
  let master = null;
  let filter = null;
  let whine = null;
  let whineGain = null;
  let noiseGain = null;
  let oscs = [];
  let enabled = false;
  let lastRpm = 0;

  const now = () => (ctx ? ctx.currentTime : 0);

  function build() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 700;
    filter.Q.value = 4;
    filter.connect(master);

    const voices = [
      { type: "sawtooth", mult: 1, gain: 0.17 },
      { type: "sawtooth", mult: 0.5, gain: 0.12 },
      { type: "triangle", mult: 2.01, gain: 0.06 },
      { type: "square", mult: 1.5, gain: 0.025 },
    ];

    oscs = voices.map((v) => {
      const osc = ctx.createOscillator();
      osc.type = v.type;
      osc.frequency.value = 30 * v.mult;
      const g = ctx.createGain();
      g.gain.value = v.gain;
      osc.connect(g).connect(filter);
      osc.start();
      return { osc, mult: v.mult };
    });

    whine = ctx.createOscillator();
    whine.type = "sine";
    whine.frequency.value = 900;
    whineGain = ctx.createGain();
    whineGain.gain.value = 0;
    whine.connect(whineGain).connect(master);
    whine.start();

    const length = Math.floor(ctx.sampleRate * 2);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 1600;
    band.Q.value = 0.8;
    noiseGain = ctx.createGain();
    noiseGain.gain.value = 0;
    noise.connect(band).connect(noiseGain).connect(master);
    noise.start();

    return true;
  }

  function setRPM(rpm) {
    if (!ctx || !enabled) return;
    lastRpm = rpm;
    const t = now();
    const base = 26 + (rpm / 14000) * 180;

    oscs.forEach(({ osc, mult }) => {
      osc.frequency.setTargetAtTime(base * mult, t, 0.045);
    });
    filter.frequency.setTargetAtTime(360 + (rpm / 14000) * 1900, t, 0.08);
    whine.frequency.setTargetAtTime(700 + (rpm / 14000) * 2600, t, 0.06);
    whineGain.gain.setTargetAtTime(0.008 + (rpm / 14000) * 0.022, t, 0.1);
    noiseGain.gain.setTargetAtTime(0.006 + (rpm / 14000) * 0.03, t, 0.1);
  }

  function enable() {
    if (!ctx && !build()) return false;
    ctx.resume();
    const t = now();
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(0.22, t, 0.12);
    enabled = true;
    setRPM(lastRpm || 1400);
    return true;
  }

  function disable() {
    if (!ctx) return false;
    const t = now();
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(0.0001, t, 0.08);
    enabled = false;
    return false;
  }

  function toggle() {
    return enabled ? disable() : enable();
  }

  return {
    enable,
    disable,
    toggle,
    setRPM,
    get enabled() {
      return enabled;
    },
  };
}
