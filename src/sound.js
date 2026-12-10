let audioContext = null;
let masterGain = null;
let isPlaying = false;
let osc, lfo, filter, gainNode;

export function initSound() {
  const soundBtn = document.getElementById('sound-btn');
  if (!soundBtn) return;

  soundBtn.addEventListener('click', toggleSound);
}

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.3;
    masterGain.connect(audioContext.destination);
  }
  return audioContext;
}

function createSuperchargerSound() {
  const ctx = getAudioContext();

  // Main oscillator - supercharger whine
  osc = ctx.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.value = 80;

  // LFO for frequency modulation (whine character)
  lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 15;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 40;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);

  // Filter for tonal shaping
  filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 800;
  filter.Q.value = 10;

  // Gain envelope
  gainNode = ctx.createGain();
  gainNode.gain.value = 0;

  // Connect chain
  osc.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(masterGain);

  // Secondary harmonic layer
  const osc2 = ctx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.value = 160;
  const osc2Gain = ctx.createGain();
  osc2Gain.gain.value = 0.3;
  osc2.connect(osc2Gain);
  osc2Gain.connect(filter);

  // Noise layer for mechanical texture
  const noiseBuffer = createNoiseBuffer(ctx);
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'highpass';
  noiseFilter.frequency.value = 2000;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.05;
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(masterGain);

  // Start oscillators
  osc.start();
  lfo.start();
  osc2.start();
  noise.start();

  return { gainNode, filter, osc, osc2, noise, noiseGain };
}

function createNoiseBuffer(ctx, duration = 2) {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * duration;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  return buffer;
}

function toggleSound() {
  const soundBtn = document.getElementById('sound-btn');
  if (!soundBtn) return;

  if (isPlaying) {
    stopSound();
    soundBtn.classList.remove('playing');
    soundBtn.setAttribute('aria-label', 'Hear the supercharger whine');
    soundBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M11 5L6 9H2v6h4l5 4V5z"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
      </svg>
      <span>Hear It</span>
    `;
  } else {
    playSound();
    soundBtn.classList.add('playing');
    soundBtn.setAttribute('aria-label', 'Stop supercharger sound');
    soundBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <line x1="15" y1="9" x2="15" y2="15"/>
        <line x1="19" y1="9" x2="19" y2="15"/>
      </svg>
      <span>Stop</span>
    `;
  }
}

function playSound() {
  if (isPlaying) return;

  try {
    const ctx = getAudioContext();

    // Resume context if suspended (browser autoplay policy)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const nodes = createSuperchargerSound();
    gainNode = nodes.gainNode;
    filter = nodes.filter;
    osc = nodes.osc;

    // Frequency sweep - supercharger spool up
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(60, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 2);
    osc.frequency.exponentialRampToValueAtTime(400, now + 4);
    osc.frequency.exponentialRampToValueAtTime(800, now + 6);

    // Filter sweep
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(1200, now + 3);
    filter.frequency.exponentialRampToValueAtTime(2500, now + 6);

    // Gain envelope
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.4, now + 1);
    gainNode.gain.linearRampToValueAtTime(0.5, now + 3);

    // Loop the high RPM whine
    setTimeout(() => {
      if (isPlaying && osc) {
        osc.frequency.cancelScheduledValues(ctx.currentTime);
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        // Add slight variation
        const vary = () => {
          if (!isPlaying) return;
          osc.frequency.setTargetAtTime(750 + Math.random() * 100, ctx.currentTime, 0.1);
          setTimeout(vary, 200 + Math.random() * 300);
        };
        vary();
      }
    }, 6000);

    isPlaying = true;
  } catch (e) {
    console.warn('Audio playback failed:', e);
    isPlaying = false;
  }
}

function stopSound() {
  if (!isPlaying) return;

  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (gainNode) {
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(gainNode.gain.value, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    }

    // Stop oscillators after fade
    setTimeout(() => {
      if (osc) { osc.stop(); osc.disconnect(); }
      if (nodes?.osc2) { nodes.osc2.stop(); nodes.osc2.disconnect(); }
      if (nodes?.noise) { nodes.noise.stop(); nodes.noise.disconnect(); }
      if (lfo) { lfo.stop(); lfo.disconnect(); }
      if (filter) filter.disconnect();
      if (gainNode) gainNode.disconnect();
    }, 500);

    isPlaying = false;
  } catch (e) {
    console.warn('Audio stop failed:', e);
    isPlaying = false;
  }
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (audioContext) {
    audioContext.close();
  }
});

// Handle visibility change
document.addEventListener('visibilitychange', () => {
  if (document.hidden && isPlaying) {
    stopSound();
    const soundBtn = document.getElementById('sound-btn');
    if (soundBtn) {
      soundBtn.classList.remove('playing');
      soundBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M11 5L6 9H2v6h4l5 4V5z"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
        </svg>
        <span>Hear It</span>
      `;
    }
  }
});