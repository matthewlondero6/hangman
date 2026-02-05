class Game {
    constructor(canvas) {
        this.words = [
            'JAVASCRIPT',
            'HANGMAN',
            'DEVELOPER',
            'PROGRAMMING',
            'COMPUTER',
            'ALGORITHM',
            'FUNCTION',
            'VARIABLE',
            'CANVAS',
            'BROWSER',
            'KEYBOARD',
            'INTERFACE',
            'DATABASE',
            'NETWORK',
            'SECURITY',
            'WEBSITE',
            'ACCOUNT'
        ];
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.maxWrongs = 6;
        this.newGame();
    }

    newGame() {
        this.currentWord = this.words[Math.floor(Math.random() * this.words.length)];
        this.guessedLetters = new Set();
        this.wrongGuesses = 0;
        this.gameOver = false;
        this.won = false;
        this.drawHangman();
    }

    guessLetter(letter) {
        letter = letter.toUpperCase();

        if (this.guessedLetters.has(letter)) {
            return;
        }

        this.guessedLetters.add(letter);

        if (!this.isCorrectGuess(letter)) {
            this.wrongGuesses++;
            this.drawHangman();
        }

        if (this.checkWin()) {
            this.gameOver = true;
            this.won = true;
        } else if (this.checkLose()) {
            this.gameOver = true;
            this.won = false;
        }
    }

    isCorrectGuess(letter) {
        return this.currentWord.includes(letter);
    }

    checkWin() {
        return [...this.currentWord].every(letter => this.guessedLetters.has(letter));
    }

    checkLose() {
        return this.wrongGuesses >= this.maxWrongs;
    }

    getWordDisplay() {
        return [...this.currentWord]
            .map(letter => this.guessedLetters.has(letter) ? letter : '_')
            .join(' ');
    }

    drawHangman() {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Set drawing style
        ctx.strokeStyle = '#ebe8e8';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';

        // Draw based on wrong guesses
        if (this.wrongGuesses >= 1) {
            // Ground
            ctx.beginPath();
            ctx.moveTo(20, 280);
            ctx.lineTo(180, 280);
            ctx.stroke();
        }

        if (this.wrongGuesses >= 2) {
            // Vertical pole
            ctx.beginPath();
            ctx.moveTo(50, 280);
            ctx.lineTo(50, 20);
            ctx.stroke();
        }

        if (this.wrongGuesses >= 3) {
            // Top beam
            ctx.beginPath();
            ctx.moveTo(50, 20);
            ctx.lineTo(150, 20);
            ctx.stroke();
        }

        if (this.wrongGuesses >= 4) {
            // Rope
            ctx.beginPath();
            ctx.moveTo(150, 20);
            ctx.lineTo(150, 50);
            ctx.stroke();
        }

        if (this.wrongGuesses >= 5) {
            // Head
            ctx.beginPath();
            ctx.arc(150, 70, 20, 0, Math.PI * 2);
            ctx.stroke();
        }

        if (this.wrongGuesses >= 6) {
            // Body
            ctx.beginPath();
            ctx.moveTo(150, 90);
            ctx.lineTo(150, 160);
            ctx.stroke();

            // Left arm
            ctx.beginPath();
            ctx.moveTo(150, 110);
            ctx.lineTo(120, 140);
            ctx.stroke();

            // Right arm
            ctx.beginPath();
            ctx.moveTo(150, 110);
            ctx.lineTo(180, 140);
            ctx.stroke();

            // Left leg
            ctx.beginPath();
            ctx.moveTo(150, 160);
            ctx.lineTo(120, 200);
            ctx.stroke();

            // Right leg
            ctx.beginPath();
            ctx.moveTo(150, 160);
            ctx.lineTo(180, 200);
            ctx.stroke();
        }
    }
}

// DOM elements
const canvas = document.getElementById('hangman-canvas');
const wordDisplay = document.getElementById('word-display');
const keyboard = document.getElementById('keyboard');
const messageDisplay = document.getElementById('message');
const wrongCountDisplay = document.getElementById('wrong-count');
const resetBtn = document.getElementById('reset-btn');

// Initialize game
let game = new Game(canvas);

// Generate keyboard buttons
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
for (let letter of letters) {
    const button = document.createElement('button');
    button.textContent = letter;
    button.dataset.letter = letter;
    button.addEventListener('click', () => handleGuess(letter));
    keyboard.appendChild(button);
}

// Handle guess
function handleGuess(letter) {
    if (game.gameOver) return;

    letter = letter.toUpperCase();

    if (game.guessedLetters.has(letter)) return;

    const isCorrect = game.isCorrectGuess(letter);
    game.guessLetter(letter);
    updateDisplay(letter, isCorrect);
}

// Update display
function updateDisplay(lastGuessedLetter = null, wasCorrect = null) {
    // Update word display
    wordDisplay.textContent = game.getWordDisplay();

    // Update wrong count
    wrongCountDisplay.textContent = game.wrongGuesses;

    // Update button state
    if (lastGuessedLetter) {
        const button = keyboard.querySelector(`[data-letter="${lastGuessedLetter}"]`);
        if (button) {
            button.disabled = true;
            button.classList.add(wasCorrect ? 'correct' : 'wrong');
        }
    }

    // Update message
    if (game.gameOver) {
        if (game.won) {
            messageDisplay.textContent = `You won! The word was ${game.currentWord}`;
            messageDisplay.className = 'message win';
        } else {
            messageDisplay.textContent = `Game Over! The word was ${game.currentWord}`;
            messageDisplay.className = 'message lose';
        }
    }
}

// Keyboard input
document.addEventListener('keydown', (e) => {
    if (game.gameOver) return;

    const letter = e.key.toUpperCase();

    // Check if it's a letter A-Z
    if (letter.length === 1 && letter >= 'A' && letter <= 'Z') {
        handleGuess(letter);
    }
});

// Reset button
resetBtn.addEventListener('click', () => {
    game.newGame();
    messageDisplay.textContent = '';
    messageDisplay.className = 'message';

    // Re-enable all buttons
    const buttons = keyboard.querySelectorAll('button');
    buttons.forEach(button => {
        button.disabled = false;
        button.classList.remove('correct', 'wrong');
    });

    updateDisplay();
});

// Initial display
updateDisplay();
