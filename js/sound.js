// A soft three-note chime. iPads only allow sound after a tap, so unlock() runs from Start.
const NOTES = [523.25, 659.25, 783.99];
const GAP = 0.28;
let ctx = null;

export function unlock() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  if (!ctx) ctx = new Audio();
  if (ctx.state !== 'running') ctx.resume();
}

export function chime(count = NOTES.length) {
  if (!ctx) return;
  NOTES.slice(0, count).forEach((freq, i) => {
    const at = ctx.currentTime + i * GAP;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.35, at + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(at);
    osc.stop(at + 1.3);
  });
}
