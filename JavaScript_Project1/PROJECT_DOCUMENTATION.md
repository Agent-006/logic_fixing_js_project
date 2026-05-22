# 🐍 Snake Game — Project Documentation

## ✨ Project Overview
This is a simple browser-based Snake game built with plain HTML, CSS and JavaScript. The project demonstrates DOM manipulation, a grid-based layout, a time-driven game loop, and basic state management in a small, educational codebase.

## 📁 Files
- [JavaScript_Project1/index.html](JavaScript_Project1/index.html)
- [JavaScript_Project1/style.css](JavaScript_Project1/style.css)
- [JavaScript_Project1/script.js](JavaScript_Project1/script.js)
- [readme.md](readme.md)

## 🎯 Purpose and Behavior
- Render a grid-based board using small tile elements.
- Move a snake across the board at a fixed interval; user controls direction with Arrow keys.
- Spawn food randomly; when the snake eats it, the snake grows and the score increases.
- End the game on wall collision; show a modal with Restart.

## 🏗️ HTML Structure (high level)
- `.main-section__board` — container that the script populates with `.main-section__block` tiles.
- `.main-section__infos` — UI info displaying High Score (`#high-score`), Time (`#time`) and Score (`#score`).
- `.modal` — overlay containing `.modal__start-game` (Start button) and `.modal__game-over` (Restart button).

## 🎨 CSS Highlights
- Uses CSS variables (`:root`) for colors, spacing and radii.
- Board uses CSS Grid with `repeat(auto-fill, minmax(20px, 1fr))` to adapt tiles to the container.
- Tile classes:
	- `.main-section__block` — base tile styling (20px tiles).
	- `.fill` — marks snake tiles.
	- `.food` — marks food tile.

## 🧠 JavaScript: Architecture and Key Concepts

### Initialization
- Query key DOM nodes and compute `rows` / `cols` from `board.clientWidth` / `board.clientHeight` divided by the tile size (20px).
- Create `rows * cols` tile elements (`.main-section__block`) and store them in a `blocks` lookup keyed by `"row-col"`.
- Initialize `snake` as an array of `{x,y}` segments and `food` as a random `{x,y}` coordinate.

### Game Loop (`render()`)
- Mark the `food` tile with `.food`.
- Compute the next `head` coordinate using `direction`.
- If the head is out of bounds, stop the game and show the game-over modal.
- If the head reaches the food: remove old food, pick a new food location, grow the snake (`unshift`), update score and UI.
- Otherwise: clear previous snake tiles (`.fill`), add the new head, pop the tail, then add `.fill` to current segments.

### Event handlers
- Start: hide modal and start the `render()` interval.
- Restart: clear visual classes and attempt to reset game state and start the loop.
- Keyboard: Arrow keys update `direction`.

## 📦 State Model
- `blocks` — map of grid coordinates to DOM tiles.
- `snake` — array of `{x,y}` segments, head at index 0.
- `food` — `{x,y}` coordinate.
- `direction` — current movement direction.
- `intervalId`, `timerIntervalId` — interval handles.
- `score`, `time`, `highScore` — UI state values.

## 🐞 Known Issues and Edge Cases
- `snake` may be declared as `const` in some snapshots and later reassigned in `restartGame()` — that causes an exception and leaves the board cleared.
- Selector mismatches: code sometimes uses `.main-section__score` while HTML exposes `#score`.
- Intervals are created without clearing previous ones — can produce duplicated loops.
- `food` can spawn on the snake because there's no check to avoid snake-occupied tiles.
- If `rows`/`cols` are too small, initial snake coordinates may fall out-of-bounds and `blocks[...]` access will fail.

## ✅ Recommended Non-invasive Fixes (no code changes applied here)
- Declare `snake` with `let` or reset its contents in-place on restart.
- Use consistent selectors and cache `score`, `time`, `high-score` elements.
- Always `clearInterval` existing `intervalId` / `timerIntervalId` before creating a new one.
- When placing `food`, ensure it does not intersect `snake`.
- Add defensive checks when accessing `blocks[key]`.
- Restrict `preventDefault()` in the keyboard handler to arrow keys only.

## ▶️ How to run locally
1. Open [JavaScript_Project1/index.html](JavaScript_Project1/index.html) in a browser.
2. Click "Start Game"; use Arrow keys to control the snake.

## 📚 Concepts and Topics Used
- DOM manipulation, event handling, CSS Grid layout, `setInterval` as a game loop, coordinate-based state modeling, random placement, basic collision detection, simple UI overlays.

---

Generated on: 2026-05-22
