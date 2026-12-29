'use strict';

const { randomInt } = require('node:crypto');

const LETTERS = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
const DIGITS = '23456789';
const SYMBOLS = '!@#$%^&*_-+=?';

function pick(chars) {
  return chars[randomInt(chars.length)];
}

function createPassphrase(length, options = {}) {
  let alphabet = LETTERS;
  const chars = [];
  if (options.digits !== false) {
    alphabet += DIGITS;
    chars.push(pick(DIGITS));
  }
  if (options.symbols) {
    alphabet += SYMBOLS;
    chars.push(pick(SYMBOLS));
  }
  while (chars.length < length) chars.push(pick(alphabet));
  // Fisher-Yates with a cryptographically secure random index.
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

module.exports = { createPassphrase };
