import { byId, load, save } from './store.js';
import { initShow, startShow, stopShow } from './slideshow.js';
import { initTimer, openTimer } from './timer.js';
import { initTracker, openTracker } from './tracker.js';

const SECTION = { menu: 'menu', foundry: 'show', levelup: 'show', timer: 'timer', tracker: 'tracker' };

function open(name) {
  stopShow();
  document.querySelectorAll('.screen').forEach((s) => {
    s.hidden = s.id !== SECTION[name];
  });
  save('screen', name);
  if (SECTION[name] === 'show') startShow(name);
  if (name === 'timer') openTimer();
  if (name === 'tracker') openTracker();
}

function offlineStatus() {
  const note = byId('offline');
  if (!('serviceWorker' in navigator)) {
    note.textContent = 'Offline use is not available at this address. Keep Wi-Fi on.';
    return;
  }
  note.textContent = 'Saving for offline use…';
  navigator.serviceWorker.register('sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      note.textContent = 'Saved on this tablet. Works without Wi-Fi.';
    })
    .catch((err) => {
      // Offline with an already saved copy lands here only if registration itself fails.
      console.error('Offline setup failed', err);
      note.textContent = navigator.serviceWorker.controller
        ? 'Saved on this tablet. Works without Wi-Fi.'
        : 'Could not save for offline use. Reopen with Wi-Fi on to try again.';
    });
}

initShow(() => open('menu'));
initTimer();
initTracker();
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => open(b.dataset.go)));
document.addEventListener('touchstart', () => {}, { passive: true }); // turns on pressed styles in Safari
open(load('screen', (s) => Object.prototype.hasOwnProperty.call(SECTION, s), 'menu'));
offlineStatus();
