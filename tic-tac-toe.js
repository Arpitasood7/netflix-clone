class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scores = {
            X: 0,
            O: 0
        };
        
        this.winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.cells = document.querySelectorAll('.cell');
        this.currentPlayerElement = document.getElementById('current-player');
        this.gameStatusElement = document.getElementById('game-status');
        this.resetBtn = document.getElementById('reset-btn');
        this.clearScoresBtn = document.getElementById('clear-scores-btn');
        this.playerXElement = document.getElementById('player-x');
        this.playerOElement = document.getElementById('player-o');
        this.scoreXElement = document.getElementById('score-x');
        this.scoreOElement = document.getElementById('score-o');
        
        this.addEventListeners();
        this.updateDisplay();
    }
    
    addEventListeners() {
        this.cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.clearScoresBtn.addEventListener('click', () => this.clearScores());
    }
    
    handleCellClick(e) {
        const cell = e.target;
        const cellIndex = parseInt(cell.getAttribute('data-cell-index'));
        
        if (this.board[cellIndex] !== '' || !this.gameActive) {
            return;
        }
        
        this.makeMove(cellIndex);
    }
    
    makeMove(cellIndex) {
        this.board[cellIndex] = this.currentPlayer;
        this.cells[cellIndex].textContent = this.currentPlayer;
        this.cells[cellIndex].classList.add(this.currentPlayer.toLowerCase());
        
        if (this.checkWin()) {
            this.handleWin();
        } else if (this.checkDraw()) {
            this.handleDraw();
        } else {
            this.switchPlayer();
        }
    }
    
    checkWin() {
        return this.winningCombinations.some(combination => {
            const [a, b, c] = combination;
            return this.board[a] && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
    }
    
    checkDraw() {
        return this.board.every(cell => cell !== '');
    }
    
    handleWin() {
        this.gameActive = false;
        this.scores[this.currentPlayer]++;
        this.updateScores();
        
        // Highlight winning cells
        const winningCombination = this.winningCombinations.find(combination => {
            const [a, b, c] = combination;
            return this.board[a] && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
        
        if (winningCombination) {
            winningCombination.forEach(index => {
                this.cells[index].classList.add('winning');
            });
        }
        
        this.gameStatusElement.textContent = `Player ${this.currentPlayer} wins!`;
        this.gameStatusElement.classList.add('win');
    }
    
    handleDraw() {
        this.gameActive = false;
        this.gameStatusElement.textContent = "It's a draw!";
        this.gameStatusElement.classList.add('draw');
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateDisplay();
    }
    
    updateDisplay() {
        this.currentPlayerElement.textContent = this.currentPlayer;
        
        // Update active player indicator
        if (this.currentPlayer === 'X') {
            this.playerXElement.classList.add('active');
            this.playerOElement.classList.remove('active');
        } else {
            this.playerOElement.classList.add('active');
            this.playerXElement.classList.remove('active');
        }
    }
    
    updateScores() {
        this.scoreXElement.textContent = this.scores.X;
        this.scoreOElement.textContent = this.scores.O;
    }
    
    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning');
        });
        
        this.gameStatusElement.textContent = '';
        this.gameStatusElement.classList.remove('win', 'draw');
        
        this.updateDisplay();
    }
    
    clearScores() {
        this.scores = { X: 0, O: 0 };
        this.updateScores();
        this.resetGame();
    }
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
