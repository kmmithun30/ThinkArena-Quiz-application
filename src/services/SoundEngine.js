// SoundEngine.js — Web Audio API-based sound effects. No external files needed.

let audioCtx = null;

const getCtx = () => {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
};

const playTone = (frequency, duration, type = 'sine', gainVal = 0.3) => {
  try {
    const ctx = getCtx();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    gainNode.gain.setValueAtTime(gainVal, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    // Silently fail if AudioContext is blocked
  }
};

export const playCorrect = () => {
  // A happy ascending two-note chime
  playTone(523.25, 0.12, 'sine', 0.25); // C5
  setTimeout(() => playTone(783.99, 0.2, 'sine', 0.25), 100); // G5
};

export const playWrong = () => {
  // A short low buzz
  playTone(180, 0.08, 'sawtooth', 0.15);
  setTimeout(() => playTone(150, 0.25, 'sawtooth', 0.15), 80);
};

export const playClick = () => {
  playTone(880, 0.05, 'sine', 0.08);
};

export const playVictory = () => {
  // Short celebratory fanfare
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.2, 'sine', 0.2), i * 120);
  });
};
