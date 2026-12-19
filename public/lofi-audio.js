/**
 * CafeAudio — Ambience Mixer (Rain, Coffee Shop, Fireplace, Piano) + Cute SFX
 * ---------------------------------------------------------------------------
 * Uses the Web Audio API with zero external MP3 dependencies so every student
 * can layer cozy late-night ambience while playing BTS tracks on Spotify, plus
 * hear subtle interaction sounds (paper turn, writing, yay, splash, help ping).
 */

window.CafeAudio = (function () {
  let ctx = null;
  let masterGain = null;

  // Independent ambience toggles
  const active = {
    rain: false,
    coffee: false,
    fireplace: false,
    piano: false
  };

  const nodes = {
    rain: null,
    coffee: null,
    fireplace: null,
    pianoTimer: null
  };

  let pianoStep = 0;
  const PIANO_CHORDS = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0]   // G6
  ];

  function ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.35;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function makeNoiseBuffer(seconds = 2) {
    const len = ctx.sampleRate * seconds;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function startRain() {
    if (nodes.rain) return;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(3);
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 0.55;

    const gain = ctx.createGain();
    gain.gain.value = 0.14;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.start();
    nodes.rain = { src, gain };
  }

  function startCoffeeAmbience() {
    if (nodes.coffee) return;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(4);
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;

    const gain = ctx.createGain();
    gain.gain.value = 0.13;

    src.connect(lp);
    lp.connect(gain);
    gain.connect(masterGain);
    src.start();

    // Soft ceramic cup clink every few seconds
    const clinkTimer = setInterval(() => {
      if (!active.coffee || !ctx) return;
      if (Math.random() > 0.45) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1950 + Math.random() * 600, now);
      g.gain.setValueAtTime(0.018, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.18);
    }, 2800);

    nodes.coffee = { src, gain, clinkTimer };
  }

  function startFireplace() {
    if (nodes.fireplace) return;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(3);
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 220;

    const gain = ctx.createGain();
    gain.gain.value = 0.18;

    src.connect(lp);
    lp.connect(gain);
    gain.connect(masterGain);
    src.start();

    // Gentle wood crackle pops
    const crackleTimer = setInterval(() => {
      if (!active.fireplace || !ctx) return;
      const pops = Math.random() > 0.5 ? 2 : 1;
      for (let i = 0; i < pops; i++) {
        const now = ctx.currentTime + i * (0.04 + Math.random() * 0.14);
        const pop = ctx.createBufferSource();
        pop.buffer = makeNoiseBuffer(0.04);
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 1800 + Math.random() * 1400;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
        pop.connect(hp);
        hp.connect(g);
        g.connect(masterGain);
        pop.start(now);
      }
    }, 650);

    nodes.fireplace = { src, gain, crackleTimer };
  }

  function playPianoChord() {
    if (!active.piano || !ctx) return;
    const chord = PIANO_CHORDS[pianoStep % PIANO_CHORDS.length];
    pianoStep += 1;
    const now = ctx.currentTime;

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.14);
      lp.type = 'lowpass';
      lp.frequency.value = 1100;
      g.gain.setValueAtTime(0.0001, now + i * 0.14);
      g.gain.linearRampToValueAtTime(0.09, now + i * 0.14 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 2.6);
      osc.connect(lp);
      lp.connect(g);
      g.connect(masterGain);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 2.7);
    });
  }

  function startPiano() {
    if (nodes.pianoTimer) return;
    playPianoChord();
    nodes.pianoTimer = setInterval(playPianoChord, 3000);
  }

  function stopNode(key) {
    if (key === 'piano') {
      if (nodes.pianoTimer) {
        clearInterval(nodes.pianoTimer);
        nodes.pianoTimer = null;
      }
      return;
    }
    const n = nodes[key];
    if (!n) return;
    try { n.src.stop(); } catch (_e) {}
    if (n.clinkTimer) clearInterval(n.clinkTimer);
    if (n.crackleTimer) clearInterval(n.crackleTimer);
    nodes[key] = null;
  }

  function toggleAmbience(key) {
    if (!(key in active)) return false;
    if (!ensureContext()) return false;
    active[key] = !active[key];
    if (active[key]) {
      if (key === 'rain') startRain();
      if (key === 'coffee') startCoffeeAmbience();
      if (key === 'fireplace') startFireplace();
      if (key === 'piano') startPiano();
    } else {
      stopNode(key);
    }
    return active[key];
  }

  // ---------------------------------------------------------------------------
  // Cute Little Interaction Sound Effects
  // ---------------------------------------------------------------------------
  function playPaperTurn() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(0.18);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1600, now);
    bp.frequency.exponentialRampToValueAtTime(3200, now + 0.14);
    bp.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    src.start(now);
  }

  function playWriting() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(0.09);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400 + Math.random() * 600, now);
    bp.Q.value = 2.0;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    src.start(now);
  }

  function playYay() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      g.gain.setValueAtTime(0.14, now + i * 0.065);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.22);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.24);
    });
  }

  function playSplash() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(0.45);
    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(900, now);
    lp.frequency.exponentialRampToValueAtTime(260, now + 0.42);
    lp.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);
    src.connect(lp);
    lp.connect(g);
    g.connect(masterGain);
    src.start(now);
  }

  function playHelpPing() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    [880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      g.gain.setValueAtTime(0.14, now + i * 0.11);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.22);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.24);
    });
  }

  function stopAll() {
    Object.keys(active).forEach((k) => {
      active[k] = false;
      stopNode(k);
    });
  }

  return {
    toggleAmbience,
    isActive: (key) => Boolean(active[key]),
    stopAll,
    playPaperTurn,
    playWriting,
    playYay,
    playSplash,
    playHelpPing
  };
})();

// Backward compatibility alias
window.LofiAudio = {
  stop: () => window.CafeAudio.stopAll(),
  playTrack: () => {}
};
