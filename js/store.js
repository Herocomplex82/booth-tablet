// Saved settings survive a restart or the iPad closing the app.
const PREFIX = 'booth.';

export function load(key, isValid, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(PREFIX + key));
    return isValid(value) ? value : fallback;
  } catch (err) {
    return fallback; // unreadable or blocked storage: start fresh
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (err) {
    console.warn('Could not save', key, err); // full or blocked: the app still works, it just forgets
  }
}

export const byId = (id) => document.getElementById(id);
