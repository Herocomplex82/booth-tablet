import {
  MAX_PLAYERS, MIN_PLAYERS, changeScore, isGame, newGame, nextTurn, pickFirst, renamePlayer, resetGame, setPlayerCount,
} from './logic.js';
import { byId, load, save } from './store.js';

const UNDO_LIMIT = 50;
const STEPS = [-5, -1, 1, 5];
let game = load('game', isGame, newGame(4, 0));
let past = [];

export const getGame = () => game;

function commit(next) {
  past = past.concat([game]).slice(-UNDO_LIMIT);
  game = next;
  save('game', game);
}

export function setGame(next) {
  commit(next);
  render();
}

function undo() {
  if (!past.length) return;
  game = past[past.length - 1];
  past = past.slice(0, -1);
  save('game', game);
  render();
}

function nameField(player, i) {
  const input = document.createElement('input');
  input.value = player.name;
  input.maxLength = 14;
  input.autocomplete = 'off';
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('aria-label', 'Name of player ' + (i + 1));
  input.addEventListener('focus', () => input.setSelectionRange(0, input.value.length));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') input.blur();
  });
  input.addEventListener('change', () => {
    // Leave the cards in place: rebuilding them here would swallow the tap that closed the keyboard.
    commit(renamePlayer(game, i, input.value));
    input.value = game.players[i].name;
    renderBar();
  });
  return input;
}

function stepRow(player, i) {
  const row = document.createElement('div');
  row.className = 'steps';
  STEPS.forEach((by) => {
    const b = document.createElement('button');
    const label = (by < 0 ? '−' : '+') + Math.abs(by);
    b.type = 'button';
    b.textContent = label;
    b.setAttribute('aria-label', label + ' for ' + player.name);
    b.addEventListener('click', () => setGame(changeScore(game, i, by)));
    row.appendChild(b);
  });
  return row;
}

function playerCard(player, i) {
  const card = document.createElement('section');
  card.className = 'player p' + (i + 1) + (i === game.turn ? ' current' : '');
  const score = document.createElement('div');
  score.className = 'score';
  score.textContent = player.score;
  card.appendChild(nameField(player, i));
  card.appendChild(score);
  card.appendChild(stepRow(player, i));
  return card;
}

function renderBar() {
  const count = game.players.length;
  byId('round').textContent = 'Round ' + game.round + ': ' + game.players[game.turn].name + '’s turn';
  byId('count').textContent = count;
  byId('undo').disabled = !past.length;
  byId('fewer').disabled = count <= MIN_PLAYERS;
  byId('more').disabled = count >= MAX_PLAYERS;
}

function render() {
  const box = byId('players');
  box.textContent = '';
  box.className = 'players n' + game.players.length;
  game.players.forEach((p, i) => box.appendChild(playerCard(p, i)));
  renderBar();
}

export const openTracker = render;

export function initTracker() {
  const on = (id, fn) => byId(id).addEventListener('click', fn);
  on('undo', undo);
  on('next', () => setGame(nextTurn(game)));
  on('fewer', () => setGame(setPlayerCount(game, game.players.length - 1)));
  on('more', () => setGame(setPlayerCount(game, game.players.length + 1)));
  on('pick', () => setGame(pickFirst(game, Math.random())));
  on('setup-toggle', () => {
    const open = byId('setup').hidden;
    byId('setup').hidden = !open;
    byId('setup-toggle').setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-from]').forEach((b) => {
    b.addEventListener('click', () => setGame(resetGame(game, Number(b.dataset.from))));
  });
}
