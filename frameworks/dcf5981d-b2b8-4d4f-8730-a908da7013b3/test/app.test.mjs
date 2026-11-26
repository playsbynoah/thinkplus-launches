import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeTimer, decrement, formatTime } from '../logic.mjs';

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
