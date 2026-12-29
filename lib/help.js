'use strict';

function help() {
  return `generate_passphrase: secure passphrase generator\n\n` +
    `Usage:\n  generate_passphrase [-LENGTH] [options]\n\n` +
    `Examples:\n  generate_passphrase -12                Generate 12 characters and copy them\n` +
    `  generate_passphrase --length 32        Generate a stronger 32-character value\n` +
    `  generate_passphrase -16 --symbols      Include at least one symbol\n` +
    `  generate_passphrase -20 --print        Print to stdout instead of copying\n\n` +
    `Options:\n` +
    `  -N                         Output length (8 to 256; default 20)\n` +
    `  -l, --length N             Output length\n` +
    `  --symbols                  Include at least one symbol\n` +
    `  --no-digits                Use letters only\n` +
    `  --print                    Print instead of using the clipboard\n` +
    `  --version                  Show the installed version\n` +
    `  -h, --help                 Show this help\n\n` +
    `Uses Node.js crypto randomness. Characters that look alike (I, l, O, 0, 1) are omitted.\n` +
    `Clipboard: macOS pbcopy, Windows clip, Linux wl-copy or xclip.\n`;
}

module.exports = { help };
