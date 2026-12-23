const emojiSets = [
  ['🌟', '✨', '💫', '🪐', '🌙'],
  ['🔥', '⚡', '💥', '🌋', '☄️'],
  ['🐱', '🐶', '🦊', '🐼', '🐸'],
  ['🍕', '🍔', '🌮', '🍩', '🍓'],
  ['🎉', '🎊', '🎈', '🎁', '🥳'],
  ['💙', '💚', '💛', '💜', '❤️'],
];

const leftEls = document.querySelectorAll('.emoji[data-side="left"]');
const rightEls = document.querySelectorAll('.emoji[data-side="right"]');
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
  leftEls.forEach((el) => setEmoji(el, leftIndex));
  rightEls.forEach((el) => setEmoji(el, rightIndex));
}

helloEl.addEventListener('click', changeBoth);

// Register the service worker for PWA support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
