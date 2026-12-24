const welcome = document.getElementById('welcome');
const letterWrap = document.getElementById('letterWrap');
const openButton = document.getElementById('openLetter');
const backButton = document.getElementById('backButton');

openButton.addEventListener('click', () => {
  welcome.classList.add('hidden');
  letterWrap.classList.remove('show');

  requestAnimationFrame(() => {
    letterWrap.classList.add('show');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
});

backButton.addEventListener('click', () => {
  letterWrap.classList.remove('show');
  welcome.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Create gentle falling snowflakes. The QR/poster image is not animated.
const snowContainer = document.getElementById('snow');
const snowSymbols = ['❄', '❅', '❆', '·'];

for (let i = 0; i < 42; i++) {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 14}px`;
  flake.style.animationDuration = `${8 + Math.random() * 12}s`;
  flake.style.animationDelay = `${Math.random() * 12}s`;
  snowContainer.appendChild(flake);
}
