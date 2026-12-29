'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { createPassphrase } = require('../lib/generator');

const CLI = join(__dirname, '..', 'generate_passphrase');
const run = (args, env = {}) =>
  spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', env: { ...process.env, ...env } });

test('a value has the asked length, the asked kinds and no look-alikes', () => {
  const firsts = new Set();
  for (let i = 0; i < 2000; i += 1) {
    const all = createPassphrase(8, { symbols: true });
    assert.match(all, /^[a-zA-Z2-9!@#$%^&*_\-+=?]{8}$/);
    assert.match(all, /[2-9]/);
    assert.match(all, /[^a-zA-Z0-9]/);
    assert.doesNotMatch(all, /[IlO]/);
    assert.match(createPassphrase(8), /^(?=.*[2-9])[a-zA-Z2-9]{8}$/);
    assert.match(createPassphrase(8, { digits: false }), /^[a-zA-Z]{8}$/);
    firsts.add(/[a-zA-Z]/.test(all[0]));
  }
  assert.equal(firsts.size, 2, 'the required digit must not stay in front');
});

test('lengths from 8 to 256 work, anything else is refused', () => {
  for (const [args, length] of [[[], 20], [['-8'], 8], [['--length', '256'], 256], [['-l', '12'], 12]]) {
    const { status, stdout } = run([...args, '--print']);
    assert.equal(status, 0);
    assert.equal(stdout.length, length + 1);
  }
  for (const args of [['-7'], ['-257'], ['--length'], ['--length', '1e2'], ['-12', '-l', '16'], ['--nope']]) {
    const { status, stdout, stderr } = run([...args, '--print']);
    assert.equal(status, 1, args.join(' '));
    assert.equal(stdout, '');
    assert.match(stderr, /^Error: .+\n$/);
  }
});

test('the value goes to the clipboard and never to the terminal', { skip: process.platform === 'win32' }, (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'passphrase-'));
  t.after(() => rmSync(dir, { recursive: true }));
  const env = { PATH: `${dir}:/usr/bin:/bin`, WAYLAND_DISPLAY: '', DISPLAY: ':0' };
  const tool = join(dir, process.platform === 'darwin' ? 'pbcopy' : 'xclip');

  writeFileSync(tool, `#!/bin/sh\ncat > '${dir}/copied'\n`, { mode: 0o755 });
  const done = run(['-12'], env);
  const copied = readFileSync(join(dir, 'copied'), 'utf8');
  assert.match(copied, /^[a-zA-Z2-9]{12}$/);
  assert.equal(done.status, 0);
  assert.equal(done.stdout, '');
  assert.ok(!done.stderr.includes(copied));

  writeFileSync(tool, '#!/bin/sh\nexit 1\n');
  const failed = run(['-12'], env);
  assert.equal(failed.status, 1);
  assert.match(failed.stderr, /^Error: .+ could not copy to the clipboard\.\n$/);
});

test('a reader that stops early gets one line, not a stack trace', { skip: process.platform === 'win32' }, () => {
  const { stderr } = spawnSync('/bin/sh', ['-c', '{ sleep 0.2; "$0" "$1" --print; echo "exit $?" >&2; } | true', process.execPath, CLI], { encoding: 'utf8' });
  assert.match(stderr, /^Error: Could not write the passphrase: .*EPIPE\nexit 1\n$/);
});
