// Pure functions only: no page access, so these can be tested with `npm test`.
// Written for Safari 12 (iPad Air 1): no ?., ??, .at(), or replaceAll.

export function localDate(date) {
  const two = (n) => String(n).padStart(2, '0');
  return date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate());
}

// A slide may have `from` and `until` dates (YYYY-MM-DD, both inclusive).
export function activeSlides(slides, today) {
  return slides.filter((s) => (!s.from || s.from <= today) && (!s.until || s.until >= today));
}

export function wrapIndex(index, length) {
  return length ? ((index % length) + length) % length : 0;
}

export function formatTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, '0');
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + s : m + ':' + s;
}

// Timer: { duration, left, endsAt }. endsAt is a clock time while running, else null.
export const newTimer = (duration) => ({ duration, left: duration, endsAt: null });
export const remaining = (t, now) => (t.endsAt === null ? t.left : Math.max(0, t.endsAt - now));
export const startTimer = (t, now) =>
  t.endsAt !== null || t.left <= 0 ? t : { ...t, endsAt: now + t.left };
export const pauseTimer = (t, now) => ({ ...t, left: remaining(t, now), endsAt: null });

export function addTime(t, ms, now) {
  const left = Math.max(0, remaining(t, now) + ms);
  const duration = Math.max(t.duration, left);
  return { duration, left, endsAt: t.endsAt === null || left === 0 ? null : now + left };
}

// Game: { players: [{ name, score }], turn, round, startScore }
export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 8;
const newPlayer = (n, score) => ({ name: 'Player ' + n, score });

export function newGame(count, startScore) {
  const players = Array.from({ length: count }, (_, i) => newPlayer(i + 1, startScore));
  return { players, turn: 0, round: 1, startScore };
}

export function setPlayerCount(game, count) {
  const n = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, count));
  const players = Array.from({ length: n }, (_, i) => game.players[i] || newPlayer(i + 1, game.startScore));
  return { ...game, players, turn: Math.min(game.turn, n - 1) };
}

const editPlayer = (game, i, change) => ({
  ...game, players: game.players.map((p, j) => (j === i ? { ...p, ...change } : p)),
});
export const changeScore = (game, i, by) => editPlayer(game, i, { score: game.players[i].score + by });
export const renamePlayer = (game, i, name) =>
  editPlayer(game, i, { name: name.trim().slice(0, 14) || 'Player ' + (i + 1) });

export function resetGame(game, startScore) {
  return { players: game.players.map((p) => ({ ...p, score: startScore })), turn: 0, round: 1, startScore };
}

export function nextTurn(game) {
  const turn = (game.turn + 1) % game.players.length;
  return { ...game, turn, round: turn === 0 ? game.round + 1 : game.round };
}

export const pickFirst = (game, random) =>
  ({ ...game, turn: Math.floor(random * game.players.length), round: 1 });

export function isGame(g) {
  return !!g && Array.isArray(g.players) && g.players.length >= MIN_PLAYERS && g.players.length <= MAX_PLAYERS &&
    g.players.every((p) => p && typeof p.name === 'string' && Number.isFinite(p.score)) &&
    Number.isInteger(g.turn) && g.turn >= 0 && g.turn < g.players.length &&
    Number.isInteger(g.round) && Number.isFinite(g.startScore);
}

export function isTimer(t) {
  return !!t && Number.isFinite(t.duration) && t.duration > 0 && Number.isFinite(t.left) &&
    (t.endsAt === null || Number.isFinite(t.endsAt));
}
