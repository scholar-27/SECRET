const welcome = document.getElementById('welcome');
const letter = document.getElementById('letter');

document.getElementById('surpriseBtn').addEventListener('click', () => {
  welcome.classList.add('hidden');
  letter.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('backBtn').addEventListener('click', () => {
  letter.classList.add('hidden');
  welcome.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const snow = document.getElementById('snow');
for (let i = 0; i < 24; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = '✧';
  flake.style.left = Math.random() * 100 + '%';
  flake.style.animationDuration = (12 + Math.random() * 12) + 's';
  flake.style.animationDelay = (Math.random() * 12) + 's';
  snow.appendChild(flake);
}
