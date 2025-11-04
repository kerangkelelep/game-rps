document.addEventListener('DOMContentLoaded', () => {
  const gameCards = document.querySelectorAll('.game-card');
  const gameContainer = document.getElementById('game-container');
  const gameFrame = document.getElementById('game-frame');
  const backBtn = document.getElementById('back-btn');
  const gameList = document.getElementById('game-list');

  // Saat game dipilih
  gameCards.forEach(card => {
    card.addEventListener('click', () => {
      const gameSrc = 'games/' + card.dataset.game;
      gameFrame.src = gameSrc;
      gameList.style.display = 'none';
      gameContainer.classList.remove('hidden');
    });
  });

  // Tombol kembali
  backBtn.addEventListener('click', () => {
    gameFrame.src = '';
    gameContainer.classList.add('hidden');
    gameList.style.display = 'grid';
  });
});
