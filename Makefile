# Invoking npm as `node <resolved path>` instead of bare `npm` sidesteps a
# real bug hit repeatedly on Termux/Android: a broken `#!/usr/bin/env node`
# shebang on the global npm launcher itself (fixed for good by `make fix`,
# but this keeps every target correct even before that fix has run, and is
# a harmless no-op wherever npm's shebang was never broken).
NPM := node $(shell command -v npm)

.DEFAULT_GOAL := help
.PHONY: help install dev build start typecheck audit qa-links qa-browser qa test clean fix

help: ## Show this help
	@echo "Awo Systems website — available targets:"
	@echo ""
	@awk 'BEGIN {FS = ":.*##"}; /^[a-zA-Z_-]+:.*##/ { printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

fix: ## Auto-correct the environment (Termux shebangs; no-op on a normal computer)
	@node scripts/fix-shebangs.mjs

install: ## Install dependencies (works even before npm's own launcher is fixed)
	$(NPM) install
	@$(MAKE) --no-print-directory fix

dev: fix ## Start the dev server (webpack on Termux, the default bundler elsewhere)
	$(NPM) run dev

build: fix ## Production build
	$(NPM) run build

start: fix ## Start the production server (run `make build` first)
	$(NPM) run start

typecheck: fix ## Type-check with tsc --noEmit
	$(NPM) run typecheck

audit: ## Check production dependencies for known vulnerabilities
	$(NPM) audit --omit=dev

qa-links: ## Crawl internal links against a running server (QA_BASE_URL overrides the URL)
	node qa/crawl-links.mjs $${QA_BASE_URL:-http://localhost:3000}

qa-browser: ## Run the full Playwright/axe suite (needs a browser; installs Chromium)
	npx playwright install --with-deps chromium
	npx playwright test

qa: qa-links qa-browser ## Run both QA suites

test: qa-links ## Alias for the QA check runnable without a browser

clean: ## Remove build output
	rm -rf .next
