"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

function createCalculator() {
  const display = { textContent: "0" };
  const caption = { textContent: "Ready" };
  const listeners = {};
  const buttons = { addEventListener: (name, callback) => { listeners[name] = callback; } };
  const document = {
    querySelector(selector) {
      return selector === "#display" ? display : selector === "#display-caption" ? caption : buttons;
    },
    addEventListener(name, callback) { listeners[name] = callback; },
  };
  vm.runInNewContext(readFileSync("script.js", "utf8"), { document });

  return {
    display,
    caption,
    press(key) {
      const event = { key, preventDefault() {} };
      listeners.keydown(event);
    },
  };
}

test("calculates chained operations and shows the pending operation", () => {
  const calculator = createCalculator();
  calculator.press("8");
  calculator.press("+");
  assert.equal(calculator.caption.textContent, "8 +");
  calculator.press("3");
  calculator.press("Enter");
  assert.equal(calculator.display.textContent, "11");
});

test("Backspace deletes one digit and Escape clears", () => {
  const calculator = createCalculator();
  calculator.press("4");
  calculator.press("2");
  calculator.press("Backspace");
  assert.equal(calculator.display.textContent, "4");
  calculator.press("Escape");
  assert.equal(calculator.display.textContent, "0");
});

test("division by zero displays an error", () => {
  const calculator = createCalculator();
  calculator.press("7");
  calculator.press("/");
  calculator.press("0");
  calculator.press("Enter");
  assert.equal(calculator.display.textContent, "Error");
});
