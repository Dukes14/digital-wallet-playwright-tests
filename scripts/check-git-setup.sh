#!/usr/bin/env bash
# One-time pre-flight: verify the cloned workspace can push back to its git remote.
#
# Run this once after cloning, BEFORE invoking any phase command. Catches
# the common "5 phases burned, then the push fails" problem early.
#
#   bash scripts/check-git-setup.sh

set -euo pipefail

fail() { echo "  FAIL: $1" >&2; exit 1; }
ok()   { echo "  OK:   $1"; }

echo "Checking git setup for qta-ws-selenium-to-playwright…"

# 1. Inside a git repo?
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || fail "Not a git repo (run from the workspace root)."
ok "Inside a git repo"

# 2. Remote 'origin' exists?
REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
[ -n "$REMOTE_URL" ] || fail "No 'origin' remote configured. Run: git remote add origin <remote-url>"
ok "Remote: $REMOTE_URL"

# 3. Current branch is main?
BRANCH="$(git branch --show-current)"
[ "$BRANCH" = "main" ] || fail "Current branch is '$BRANCH' (expected 'main'). Switch: git checkout main"
ok "On branch: main"

# 4. Working tree clean?
git diff --quiet HEAD || fail "Working tree has uncommitted changes. Stash or commit first."
[ -z "$(git ls-files --others --exclude-standard)" ] || fail "Working tree has untracked files. Stash or commit first."
ok "Working tree clean"

# 5. Can we push (dry-run, no network mutation)?
if ! git push --dry-run origin main >/dev/null 2>&1; then
  fail "Dry-run push to origin/main failed. Check credentials (HTTPS token, SSH key, or VPN)."
fi
ok "Push to origin/main works"

echo ""
echo "Pre-flight passed. Each phase orchestrator will commit + push to main after the dashboard updates."
