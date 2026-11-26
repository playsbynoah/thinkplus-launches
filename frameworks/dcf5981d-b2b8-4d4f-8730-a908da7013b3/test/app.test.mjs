import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeTimer, decrement, formatTime, timerReducer, ACTIONS } from '../logic.mjs';

// Existing unit tests
test('initializeTimer converts minutes to seconds', () => {
  assert.equal(initializeTimer(5), 300);
  assert.equal(initializeTimer('10'), 600);
});

test('decrement does not go below zero', () => {
  assert.equal(decrement(10), 9);
  assert.equal(decrement(0), 0);
});

test('formatTime pads minutes and seconds', () => {
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(65), '01:05');
  assert.equal(formatTime(600), '10:00');
});

// Reducer flow tests
test('timerReducer tick reduces seconds and stops at zero', () => {
  const start = { focusMinutes: 1, secondsRemaining: 2, isRunning: true };
  const after1 = timerReducer(start, { type: ACTIONS.TICK });
  assert.equal(after1.secondsRemaining, 1);
  assert.equal(after1.isRunning, true);
  const after2 = timerReducer(after1, { type: ACTIONS.TICK });
  assert.equal(after2.secondsRemaining, 0);
  assert.equal(after2.isRunning, false);
});

test('pause and resume preserve remaining time', () => {
  const start = { focusMinutes: 25, secondsRemaining: 100, isRunning: true };
  const paused = timerReducer(start, { type: ACTIONS.PAUSE });
  assert.equal(paused.isRunning, false);
  assert.equal(paused.secondsRemaining, 100);
  const resumed = timerReducer(paused, { type: ACTIONS.RESUME });
  assert.equal(resumed.isRunning, true);
  assert.equal(resumed.secondsRemaining, 100);
});

test('reset returns to initial focus minutes', () => {
  const start = { focusMinutes: 15, secondsRemaining: 50, isRunning: true };
  const reset = timerReducer(start, { type: ACTIONS.RESET });
  assert.equal(reset.isRunning, false);
  assert.equal(reset.secondsRemaining, initializeTimer(15));
});

test('setting focus minutes clamps to 1‑180 and resets timer', () => {
  const start = { focusMinutes: 25, secondsRemaining: 200, isRunning: true };
  const setLow = timerReducer(start, { type: ACTIONS.SET_FOCUS, payload: -5 });
  assert.equal(setLow.focusMinutes, 1);
  assert.equal(setLow.secondsRemaining, initializeTimer(1));
  assert.equal(setLow.isRunning, false);

  const setHigh = timerReducer(start, { type: ACTIONS.SET_FOCUS, payload: 300 });
  assert.equal(setHigh.focusMinutes, 180);
  assert.equal(setHigh.secondsRemaining, initializeTimer(180));
});
