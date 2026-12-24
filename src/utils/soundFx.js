/* Automatic Haptic-Style Web Audio Engine */
const SoundFX = (() => {
  let ctx = null;
  let master = null;

  function ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 12;
      comp.ratio.value = 6;
      comp.attack.value = 0.002;
      comp.release.value = 0.08;

      master = ctx.createGain();
      master.gain.value = 0.92;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx.state === 'running' ? ctx : null;
  }

  function unlock() {
    ensureContext();
  }

  if (typeof window !== 'undefined') {
    unlock();
    ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'click'].forEach((ev) => {
      window.addEventListener(ev, unlock, { passive: true });
    });
  }

  function buzz(ms) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(ms);
      } catch {
        // Ignore unsupported vibration errors
      }
    }
  }

  function playTone({ freq = 200, endFreq = null, duration = 0.032, type = 'sine', gain = 0.35, delay = 0 }) {
    const audio = ensureContext();
    if (!audio || !master) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(32, endFreq), now + duration);
    }
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(gain, now + Math.min(0.003, duration * 0.2));
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(amp);
    amp.connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function hapticPulse({
    thumpFreq = 185,
    thumpEnd = 52,
    thumpGain = 0.48,
    clickFreq = 1850,
    clickGain = 0.22,
    duration = 0.028,
    delay = 0,
  }) {
    playTone({ freq: thumpFreq, endFreq: thumpEnd, duration, type: 'sine', gain: thumpGain, delay });
    playTone({
      freq: clickFreq,
      endFreq: clickFreq * 0.45,
      duration: Math.min(0.012, duration * 0.5),
      type: 'triangle',
      gain: clickGain,
      delay,
    });
  }

  return {
    typeTick(step = 0) {
      const pitchShift = (step % 6) * 14;
      hapticPulse({
        thumpFreq: 195 + pitchShift,
        thumpEnd: 54,
        thumpGain: 0.52,
        clickFreq: 1900 + pitchShift * 12,
        clickGain: 0.24,
        duration: 0.028,
      });
    },
    revealChime() {
      hapticPulse({ thumpFreq: 170, thumpEnd: 55, thumpGain: 0.48, clickFreq: 1650, clickGain: 0.2, duration: 0.032, delay: 0 });
      hapticPulse({ thumpFreq: 240, thumpEnd: 78, thumpGain: 0.44, clickFreq: 2200, clickGain: 0.22, duration: 0.036, delay: 0.075 });
      playTone({ freq: 523.25, duration: 0.22, type: 'sine', gain: 0.16, delay: 0.08 });
      playTone({ freq: 783.99, duration: 0.28, type: 'sine', gain: 0.14, delay: 0.14 });
    },
    welcomeShatter() {
      hapticPulse({ thumpFreq: 160, thumpEnd: 38, thumpGain: 0.62, clickFreq: 1300, clickGain: 0.28, duration: 0.09, delay: 0 });
      hapticPulse({ thumpFreq: 210, thumpEnd: 65, thumpGain: 0.34, clickFreq: 2100, clickGain: 0.18, duration: 0.024, delay: 0.06 });
      hapticPulse({ thumpFreq: 245, thumpEnd: 78, thumpGain: 0.28, clickFreq: 2400, clickGain: 0.16, duration: 0.022, delay: 0.12 });
    },
    bookFlip() {
      buzz(10);
      hapticPulse({ thumpFreq: 210, thumpEnd: 58, thumpGain: 0.54, clickFreq: 1750, clickGain: 0.26, duration: 0.034 });
    },
    panelToggle(opening) {
      buzz(12);
      hapticPulse({
        thumpFreq: opening ? 165 : 230,
        thumpEnd: opening ? 245 : 62,
        thumpGain: 0.52,
        clickFreq: opening ? 2100 : 1450,
        clickGain: 0.24,
        duration: 0.042,
      });
    },
    clickTap() {
      buzz(8);
      hapticPulse({
        thumpFreq: 205,
        thumpEnd: 55,
        thumpGain: 0.5,
        clickFreq: 2000,
        clickGain: 0.24,
        duration: 0.026,
      });
    },
  };
})();

export default SoundFX;
