# Changelog

## 1.0.1

- `--print` reports a closed pipe in one line instead of a stack trace.
- The help shows the command as you type it after installing.
- `make install` explains that it won't replace a link whose target is gone.
- Add tests, run with `make test`.

## 1.0.0

- Add the `generate_passphrase` command and keep `generate` as a short alias.
- Generate cryptographically random strings with configurable length, digits, and symbols.
- Copy generated values to the system clipboard by default, with a `--print` option for pipelines.
- Add Homebrew packaging and version reporting.
