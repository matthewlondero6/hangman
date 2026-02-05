# Hangman Game Design

**Date:** 2026-02-05
**Purpose:** Learning project for vanilla JavaScript fundamentals
**Goal:** Simple, extendable hangman game with web front-end

## Overview

A classic hangman game built with vanilla HTML/CSS/JavaScript. Players guess letters to reveal a hidden word before running out of attempts. Features both keyboard and on-screen input, Canvas-based hangman drawing, and clean separation of concerns using a class-based architecture.

## Core Features

- Word guessing from hardcoded word list
- Letter input via physical keyboard AND on-screen buttons
- Canvas-rendered hangman drawing (progressive with wrong guesses)
- Wrong guess counter
- Win/lose states with messages
- Reset/new game functionality

## Architecture

### File Structure

**Three separate files for clean organization:**

1. **index.html** - Semantic HTML structure
2. **style.css** - Visual styling
3. **game.js** - Game logic

### Game Class Structure

**Class-based approach** for state management and organization.

**Properties:**
- `words: string[]` - Array of possible words
- `currentWord: string` - Current word to guess
- `guessedLetters: Set<string>` - Letters already guessed
- `wrongGuesses: number` - Count of incorrect guesses
- `maxWrongs: number` - Limit before game over (6)
- `gameOver: boolean` - Game ended flag
- `won: boolean` - Victory flag
- `canvas: HTMLCanvasElement` - Canvas reference
- `ctx: CanvasRenderingContext2D` - Canvas context

**Methods:**
- `constructor(canvas)` - Initialize canvas, start first game
- `newGame()` - Pick random word, reset all state
- `guessLetter(letter)` - Main logic: validate, update state, trigger checks
- `isCorrectGuess(letter)` - Check if letter exists in word
- `checkWin()` - Verify all letters guessed
- `checkLose()` - Check if max wrong guesses reached
- `drawHangman()` - Render hangman state on canvas
- `getWordDisplay()` - Return display string (revealed letters + underscores)

## HTML Structure

```
<div class="game-container">
  <header>
    <h1>Hangman</h1>
    <p class="wrong-count">Wrong guesses: <span id="wrong-count">0</span> / 6</p>
  </header>

  <canvas id="hangman-canvas" width="300" height="300"></canvas>

  <div class="word-display" id="word-display">
    <!-- Populated by JS with letter/underscore spans -->
  </div>

  <div class="keyboard" id="keyboard">
    <!-- JS generates 26 buttons (A-Z) -->
  </div>

  <div class="message" id="message">
    <!-- Win/lose messages -->
  </div>

  <button class="reset-btn" id="reset-btn">New Game</button>
</div>
```

**Key elements:**
- Canvas: Fixed 300x300 dimensions
- Word display: Individual spans for each letter/underscore
- Keyboard: Dynamically generated buttons with `data-letter` attributes
- Message area: Initially empty, shows game outcome
- Reset button: Triggers new game

## Canvas Drawing Logic

**Progressive hangman drawing** based on `wrongGuesses` count (0-6):

| Wrong Count | Drawing Addition |
|-------------|------------------|
| 0 | Empty canvas |
| 1 | Ground line (base) |
| 2 | Vertical pole |
| 3 | Top horizontal beam |
| 4 | Rope/noose |
| 5 | Head (circle) |
| 6 | Body, arms, legs (game over) |

**Implementation approach:**
- Clear canvas completely each redraw (`clearRect`)
- Redraw all parts up to current wrong count
- Use `beginPath()`, `moveTo()`, `lineTo()`, `stroke()` for lines
- Use `arc()` for head circle
- Fixed coordinates based on 300x300 canvas with margins

**Example coordinates:**
- Ground: y=280
- Pole: (50,280) to (50,50)
- Beam: (50,50) to (150,50)

## Event Handling

### Two Input Methods

**On-screen buttons:**
- 26 buttons (A-Z) generated dynamically
- Each has `data-letter` attribute
- Click listener calls `handleGuess(letter)`
- Disable button and add `used` class after guess

**Physical keyboard:**
- `keydown` listener on document
- Filter for A-Z keys only
- Normalize to uppercase
- Call same `handleGuess(letter)`

### Unified Handler

```javascript
function handleGuess(letter) {
  if (game.gameOver) return;
  if (game.guessedLetters.has(letter)) return;

  game.guessLetter(letter);
  updateDisplay();
}
```

### Display Update

`updateDisplay()` reads game state and updates:
- Word display (reveal newly guessed letters)
- Wrong count text
- Canvas (redraw hangman)
- Disable used letter button
- Show win/lose message if game ended

**Reset button:** Calls `game.newGame()`, `updateDisplay()`, re-enables all buttons

## Game Flow

### Initialization
1. Page loads, JS executes
2. Create `game = new Game(canvas)` instance
3. Constructor calls `newGame()` - picks random word
4. Generate keyboard buttons, attach event listeners
5. Initial `updateDisplay()` shows starting state

### Guess Processing
1. User inputs letter (keyboard or button)
2. `handleGuess(letter)` validates and calls `game.guessLetter(letter)`
3. Inside `guessLetter()`:
   - Add letter to `guessedLetters` Set
   - Check if correct: `currentWord.includes(letter)`
   - If wrong: increment `wrongGuesses`
   - Check win/lose conditions
   - Set flags if game ended
4. `updateDisplay()` reflects changes in DOM

### Win/Lose Conditions

**Win:** All unique letters in `currentWord` exist in `guessedLetters`

**Lose:** `wrongGuesses === maxWrongs` (6 wrong guesses)

**End Game:**
- Disable further input
- Show message: "You won! The word was X" or "Game Over! The word was X"
- Reset button becomes primary action

## Styling Approach

### Layout
- Centered container with `max-width`
- Flexbox for vertical stacking
- Clean spacing between sections

### Keyboard
- CSS Grid: `grid-template-columns: repeat(auto-fit, minmax(40px, 1fr))`
- Square buttons with hover effects
- Disabled state: gray, reduced opacity, no pointer events
- Optional: green border for correct, red for wrong

### Typography
- Large monospace font for word display
- Individual letter spans for styling
- Color-coded messages (green=win, red=lose)

### Color Scheme
- Minimal and clean
- Neutral background, dark text
- Primary accent color
- Canvas with light border
- Subtle shadows for depth

### Accessibility
- Good color contrast
- Focus states on buttons
- Semantic HTML structure

## Extension Points

This simple foundation allows for future enhancements:
- Difficulty levels (word length)
- Categories (animals, countries, etc.)
- Hint system
- Score tracking
- Multiplayer mode
- Custom word input
- Animations
- Sound effects
- Local storage for stats

## Technical Decisions

**Why vanilla JavaScript?** Learning fundamentals without framework abstractions

**Why class-based?** Organized state management, easy to extend, teaches modern JS

**Why Canvas?** Good learning opportunity for Canvas API, smooth drawing

**Why separate files?** Better practice, easier to maintain and extend

**Why both input methods?** Better UX, teaches multiple event handling patterns

**Why hardcoded words?** Keeps it simple, no dependencies, focuses on game logic
