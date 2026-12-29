.DEFAULT_GOAL := help

BIN_DIR ?= $(HOME)/.local/bin
COMMANDS := generate generate_passphrase

.PHONY: help install test uninstall

help: ## Show available commands
	@grep -E '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "}; {printf "%-12s %s\n", $$1, $$2}'

install: ## Install generate_passphrase and its generate alias in ~/.local/bin
	@mkdir -p "$(BIN_DIR)"
	@chmod +x generate
	@chmod +x generate_passphrase
	@set -e; for command in $(COMMANDS); do \
		link="$(BIN_DIR)/$$command"; target="$(CURDIR)/$$command"; \
		if [ -L "$$link" ] && [ "$$(readlink "$$link")" = "$$target" ]; then \
			echo "Already installed: $$link"; \
		elif [ -e "$$link" ] || [ -L "$$link" ]; then \
			echo "Refusing to overwrite existing path: $$link" >&2; exit 1; \
		else \
			ln -s "$$target" "$$link"; echo "Installed $$link"; \
		fi; \
	done

test: ## Run the tests
	@node --test

uninstall: ## Remove the project's command symlinks from ~/.local/bin
	@for command in $(COMMANDS); do \
		link="$(BIN_DIR)/$$command"; target="$(CURDIR)/$$command"; \
		if [ -L "$$link" ] && [ "$$(readlink "$$link")" = "$$target" ]; then \
			rm "$$link"; echo "Removed $$link"; \
		else \
			echo "No project symlink to remove at $$link"; \
		fi; \
	done
