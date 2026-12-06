# Calculator

A compact, responsive four-function calculator built with plain HTML, CSS, and JavaScript. It runs directly in a browser and needs no build step or dependencies.

## Run it

Open `index.html` in a modern web browser. You can also serve this directory with any static file server.

## Use it

- Click the on-screen buttons or type numbers with your keyboard.
- Use `+`, `-`, `*`, and `/` for addition, subtraction, multiplication, and division.
- Press `Enter` (or `=`) to calculate, `.` for a decimal point, and `Escape` to clear.
- Press `Backspace` to delete the last digit.
- Chained operations calculate from left to right. Press `AC` to start over.
- Division by zero and results outside the finite number range display `Error`; enter a digit or clear to continue.

The calculator keeps up to 15 entered digits and rounds displayed results to 11 significant digits to avoid common floating point artifacts.

## Behavior

- Chained operations are evaluated from left to right. For example, `2 + 3 × 4` gives `20`.
- The small line above the result shows the stored value and pending operator while an operation is in progress.
- After a result, entering a digit starts a new number; choosing an operator continues from that result.
- The display uses system fonts and does not need a network connection to load its typography.

## Development checks

There is no build step or dependency install. Run the behavior checks with `node --test test-calculator.js` and check syntax with `node --check script.js`.
