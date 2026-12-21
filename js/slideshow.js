import { SHOWS, SLIDE_SECONDS } from './content.js';
import { activeSlides, localDate, wrapIndex } from './logic.js';
import { byId } from './store.js';

const HOLD_MS = 2000;
const FADE_MS = 900;
const BACK_ZONE = 0.2; // tapping the left fifth goes back
let show = null;
let index = 0;
let timer = null;
let preloaded = null; // keeps the next picture in memory

const slides = () => activeSlides(show.slides, localDate(new Date()));

function make(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function slideNode(slide) {
  const node = make('article', 'slide');
  const frame = make('div', 'photo');
  const img = make('img', '');
  img.src = 'img/' + slide.img;
  img.alt = slide.alt;
  frame.appendChild(img);
  const words = make('div', 'words');
  words.appendChild(make('h2', '', slide.title));
  words.appendChild(make('p', '', slide.text));
  if (slide.price) words.appendChild(make('p', 'price', slide.price));
  node.appendChild(frame);
  node.appendChild(words);
  return node;
}

function updateQr(slide) {
  const text = slide.qrText || show.qrText;
  byId('show-qr').src = 'img/' + (slide.qr || show.qr) + '.png';
  byId('show-qr').alt = 'QR code. ' + text;
  byId('show-qrtext').textContent = text;
  byId('show-url').textContent = show.url;
}

function go(to) {
  const list = slides(); // re-read each time so dated slides change on their own overnight
  index = wrapIndex(to, list.length);
  const stage = byId('stage');
  const old = Array.from(stage.children);
  const node = slideNode(list[index]);
  stage.appendChild(node);
  void node.offsetWidth; // lets the fade start from invisible
  node.classList.add('on');
  setTimeout(() => old.forEach((n) => n.remove()), FADE_MS);
  updateQr(list[index]);
  preloaded = new Image();
  preloaded.src = 'img/' + list[wrapIndex(index + 1, list.length)].img;
  clearTimeout(timer);
  timer = setTimeout(() => go(index + 1), SLIDE_SECONDS * 1000);
}

export function startShow(name) {
  show = SHOWS[name];
  byId('show').dataset.brand = name;
  const logo = byId('show-logo').querySelector('img');
  logo.src = 'img/' + show.logo;
  logo.alt = show.logoAlt;
  byId('stage').textContent = '';
  go(0);
}

export function stopShow() {
  clearTimeout(timer);
  show = null;
}

export function initShow(exit) {
  const logo = byId('show-logo');
  let hold = null;
  const press = () => {
    clearTimeout(hold);
    hold = setTimeout(exit, HOLD_MS);
  };
  const release = () => clearTimeout(hold);
  logo.addEventListener('touchstart', press, { passive: true });
  logo.addEventListener('mousedown', press);
  ['touchend', 'touchcancel', 'mouseup', 'mouseleave'].forEach((e) => logo.addEventListener(e, release));
  logo.addEventListener('contextmenu', (e) => e.preventDefault());
  byId('stage').addEventListener('click', (e) => {
    go(index + (e.clientX < window.innerWidth * BACK_ZONE ? -1 : 1));
  });
  document.addEventListener('keydown', (e) => {
    if (!show) return;
    if (e.key === 'Escape' || (e.key === 'Enter' && document.activeElement === logo)) exit();
    else if (e.key === 'ArrowRight') go(index + 1);
    else if (e.key === 'ArrowLeft') go(index - 1);
  });
}
