# Passphrase generator

A dependency-free Node.js command that creates cryptographically random passphrases and copies them directly to your clipboard.

## Requirements

- Node.js 16 or newer
- macOS: `pbcopy` (built in)
- Windows: `clip` (built in)
- Linux: `wl-copy` for Wayland or `xclip` for X11

## Install

From this directory, run:

```sh
make install
```

This creates `~/.local/bin/generate_passphrase` and keeps `generate` as a shorter alias. Ensure `~/.local/bin` is on your `PATH`, then run `generate_passphrase -12` from any directory. To remove both commands, run `make uninstall` from this project directory.

You can also run it without installing:

```sh
./generate_passphrase -12
```

## Usage

```text
generate_passphrase -12             # 12 characters, copied to clipboard
generate_passphrase --length 32     # 32 characters
generate_passphrase -16 --symbols   # include at least one symbol
generate_passphrase -20 --no-digits # letters only
generate_passphrase -20 --print     # write the value to stdout instead
generate_passphrase --help
generate_passphrase --version
```

The default length is 20. Lengths from 8 through 256 are accepted. Similar-looking characters (`I`, `l`, `O`, `0`, and `1`) are excluded. Digits are included by default; `--symbols` also includes symbols. Generation uses Node's cryptographic random number generator. Each invocation intentionally creates a fresh value.

The generated secret is never printed in clipboard mode; only a status message is written to stderr. Use `--print` when piping into another program. Avoid shell history or logs when handling secrets.

## Reusable modules

- `lib/arguments.js` parses and validates command-line options.
- `lib/generator.js` creates the random value.
- `lib/clipboard.js` selects and invokes the platform clipboard utility.
- `lib/terminal.js` formats status and error messages.
- `lib/help.js` provides usage documentation.
- `Formula/generate-passphrase.rb` packages the CLI for Homebrew and exposes `generate_passphrase` plus the `generate` alias.

## Test

```sh
make test
```

The tests use a stand-in clipboard, so yours stays as it is.

## Homebrew

Install it from the tap:

```sh
brew install raymonepping/tap/generate-passphrase
```
