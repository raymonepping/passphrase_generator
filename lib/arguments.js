'use strict';

function parseArgs(args) {
  const options = { length: 20, symbols: false, digits: true, print: false, help: false, version: false };
  let lengthSet = false;
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg === '--version') options.version = true;
    else if (arg === '--symbols') options.symbols = true;
    else if (arg === '--no-digits') options.digits = false;
    else if (arg === '--print') options.print = true;
    else if (/^-[0-9]+$/.test(arg)) {
      if (lengthSet) throw new Error('Provide the length only once.');
      options.length = Number(arg.slice(1));
      lengthSet = true;
    } else if (arg === '--length' || arg === '-l') {
      if (lengthSet) throw new Error('Provide the length only once.');
      const value = args[++i];
      if (value === undefined || !/^\d+$/.test(value)) throw new Error(`${arg} requires a whole number.`);
      options.length = Number(value);
      lengthSet = true;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  if (!options.help && !options.version && (!Number.isSafeInteger(options.length) || options.length < 8 || options.length > 256)) {
    throw new Error('Length must be a whole number between 8 and 256 characters.');
  }
  return options;
}

module.exports = { parseArgs };
