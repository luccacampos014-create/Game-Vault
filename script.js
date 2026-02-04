// Game Vault - Main Script

const games = [
    { name: 'Tic Tac Toe', file: 'games/tictactoe.html' },
    { name: 'Snake', file: 'games/snake.html' },
    { name: 'Memory Match', file: 'games/memory.html' }
];

document.addEventListener('DOMContentLoaded', () => {
    const gameMenu = document.getElementById('game-menu');
    
    games.forEach(game => {
        const button = document.createElement('button');
        button.className = 'game-btn';
        button.textContent = game.name;
        button.onclick = () => window.location.href = game.file;
        gameMenu.appendChild(button);
    });
});
