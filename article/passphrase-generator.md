# A Tiny Passphrase Generator I Can Run From Anywhere

I wanted a simple command for one small job: make a random string, copy it, and let me paste it where I need it.

The command I wanted to type was:

```sh
generate_passphrase -12
```

So I built a small Node.js CLI around that idea. It runs locally without third-party packages. Run it from a terminal and the result lands on the clipboard.

## Install it once

The project includes a Make target that puts `generate_passphrase` and its shorter `generate` alias in `~/.local/bin`:

```sh
make install
```

Make sure `~/.local/bin` is on your `PATH`. Then the command works from any directory. If you want to try it before installing, run `./generate_passphrase -12` from the project folder.

You can repeat the install command. It recognizes its own symlinks and refuses to replace a different file already named `generate_passphrase` or `generate`. `make uninstall` removes only the links created by this project.

## Generate and paste

```sh
generate_passphrase -12
```

That creates a 12-character value and copies it to the clipboard. Clipboard mode writes only a short confirmation to stderr, keeping the secret out of terminal output.

You can change the length or character set:

```sh
generate_passphrase --length 32
generate_passphrase -16 --symbols
generate_passphrase -20 --no-digits
```

Lengths range from 8 to 256 characters. Digits are included by default. `--symbols` adds symbols and guarantees at least one appears. Similar-looking characters such as `I`, `l`, `O`, `0`, and `1` stay out of the alphabet.

If you need to pipe the value into another command, use `--print`:

```sh
generate_passphrase -20 --print | some-command
```

That writes the generated value to stdout, so use it with care around shell history, logs, and commands that echo their input.

## Keep the pieces small

The entry point handles the flow. Separate modules parse options, generate the random characters, select a clipboard command for the operating system, and print help or status messages.

Node's `crypto.randomInt` supplies the random choices. The generator also uses it to shuffle required characters, so a digit or symbol can land anywhere in the result.

The clipboard integration uses `pbcopy` on macOS, `clip` on Windows, `wl-copy` on Wayland, and `xclip` on X11. Linux users need the matching clipboard utility installed. If no clipboard is available, `--print` offers a terminal output path.

## Homebrew

I added a Homebrew formula for the same CLI. It can be installed from my tap after the `v1.0.0` release goes live:

```sh
brew install raymonepping/tap/generate-passphrase
```

The formula installs `generate_passphrase` and keeps `generate` as an alias.

## A small tool with a clear job

I wanted a command I could remember and reuse. Now I can type `generate_passphrase -12`, paste the result, and get back to what I was doing. When I want to inspect or change the behavior, each part has its own file and responsibility.

The source is in [the project repository](../README.md). Run `generate_passphrase --help` for the full option list.
