import { addTime, formatTime, isTimer, newTimer, nextTurn, pauseTimer, remaining, startTimer } from './logic.js';
import { byId, load, save } from './store.js';
import { chime, unlock } from './sound.js';
import { getGame, setGame } from './tracker.js';

const MINUTE = 60000;
const TICK_MS = 200;
const PRESETS = {
  countdown: [5, 10, 15, 20, 30, 50].map((m) => ({ label: m + ' min', ms: m * MINUTE })),
  turns: [30, 60, 90, 120].map((s) => ({ label: s + ' sec', ms: s * 1000 })),
};
const STEP = {
  countdown: { ms: MINUTE, label: '1 min' },
  turns: { ms: 10000, label: '10 sec' },
};

let mode = load('timerMode', (m) => m === 'countdown' || m === 'turns', 'countdown');
let sound = load('sound', (s) => typeof s === 'boolean', true);
let timers = {
  countdown: load('timer.countdown', isTimer, newTimer(10 * MINUTE)),
  turns: load('timer.turns', isTimer, newTimer(MINUTE)),
};

function setTimer(name, t) {
  timers = { ...timers, [name]: t };
  save('timer.' + name, t);
}

function clockLabel(done, running) {
  if (done) return 'Time’s up';
  if (mode === 'turns') return getGame().players[getGame().turn].name;
  return running ? 'Time left' : 'Ready';
}

function startLabel(done, running) {
  if (mode === 'turns' && (running || done)) return 'Next player';
  return running ? 'Pause' : 'Start';
}

function render() {
  const t = timers[mode];
  const left = remaining(t, Date.now());
  const running = t.endsAt !== null;
  const done = left === 0;
  byId('time').textContent = formatTime(left);
  byId('track').style.transform = 'scaleX(' + left / t.duration + ')';
  byId('clock').className = 'clock' + (done ? ' done' : '') + (formatTime(t.duration).length > 5 ? ' long' : '');
  byId('clock-label').textContent = clockLabel(done, running);
  byId('start').textContent = startLabel(done, running);
  byId('treset').textContent = mode === 'turns' && running ? 'Pause' : 'Reset';
  byId('minus').textContent = '−' + STEP[mode].label;
  byId('plus').textContent = '+' + STEP[mode].label;
}

function tick() {
  const now = Date.now();
  Object.keys(timers).forEach((name) => {
    const t = timers[name];
    if (t.endsAt === null || remaining(t, now) > 0) return;
    setTimer(name, pauseTimer(t, now));
    if (sound) chime();
  });
  if (!byId('timer').hidden) render();
}

function renderPresets() {
  const row = byId('presets');
  row.textContent = '';
  PRESETS[mode].forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = p.label;
    b.addEventListener('click', () => {
      setTimer(mode, newTimer(p.ms));
      render();
    });
    row.appendChild(b);
  });
  document.querySelectorAll('[data-mode]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
  });
}

function onStart() {
  unlock();
  const now = Date.now();
  const t = timers[mode];
  const running = t.endsAt !== null;
  if (mode === 'turns' && (running || t.left === 0)) {
    setGame(nextTurn(getGame()));
    setTimer(mode, startTimer(newTimer(t.duration), now));
  } else if (running) {
    setTimer(mode, pauseTimer(t, now));
  } else {
    setTimer(mode, startTimer(t.left === 0 ? newTimer(t.duration) : t, now));
  }
  render();
}

function onReset() {
  const t = timers[mode];
  const pausing = mode === 'turns' && t.endsAt !== null;
  setTimer(mode, pausing ? pauseTimer(t, Date.now()) : newTimer(t.duration));
  render();
}

function renderSound() {
  byId('sound').textContent = sound ? 'Sound on' : 'Sound off';
  byId('sound').setAttribute('aria-pressed', String(sound));
}

export function openTimer() {
  renderPresets();
  renderSound();
  render();
}

export function initTimer() {
  const nudge = (sign) => () => {
    setTimer(mode, addTime(timers[mode], sign * STEP[mode].ms, Date.now()));
    render();
  };
  byId('start').addEventListener('click', onStart);
  byId('treset').addEventListener('click', onReset);
  byId('plus').addEventListener('click', nudge(1));
  byId('minus').addEventListener('click', nudge(-1));
  byId('sound').addEventListener('click', () => {
    sound = !sound;
    save('sound', sound);
    renderSound();
    if (!sound) return;
    unlock();
    chime(1);
  });
  document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    save('timerMode', mode);
    openTimer();
  }));
  setInterval(tick, TICK_MS);
}
