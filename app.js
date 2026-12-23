const emojiSets = [
  ['🌟', '✨', '💫', '🪐', '🌙'],
  ['🔥', '⚡', '💥', '🌋', '☄️'],
  ['🐱', '🐶', '🦊', '🐼', '🐸'],
  ['🍕', '🍔', '🌮', '🍩', '🍓'],
  ['🎉', '🎊', '🎈', '🎁', '🥳'],
  ['💙', '💚', '💛', '💜', '❤️'],
];

const leftEl = document.getElementById('emojiLeft');
const rightEl = document.getElementById('emojiRight');
const textEl = document.getElementById('text');
const helloEl = document.getElementById('hello');

let leftIndex = 0;
let rightIndex = 0;

function setEmoji(el, index) {
  el.textContent = emojiSets[index][Math.floor(Math.random() * emojiSets[index].length)];
  el.classList.remove('pop');
  // force reflow so the animation restarts
  void el.offsetWidth;
  el.classList.add('pop');
}

function changeBoth() {
  leftIndex = (leftIndex + 1) % emojiSets.length;
  rightIndex = (rightIndex + 1) % emojiSets.length;
  setEmoji(leftEl, leftIndex);
  setEmoji(rightEl, rightIndex);
}

helloEl.addEventListener('click', changeBoth);

// Register the service worker for PWA support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
