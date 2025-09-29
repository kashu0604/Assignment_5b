const dragonContainer = document.getElementById('dragon-container');
const flameGif = document.getElementById('flame-gif');
const dragonSound = document.getElementById('dragon-sound');

dragonContainer.addEventListener('click', () => {
  dragonSound.currentTime = 0; // rewind if already playing
  dragonSound.play();

  flameGif.style.display = 'block';

  // Hide the flame after 1 second 
  setTimeout(() => {
    flameGif.style.display = 'none';
  }, 1000);
});