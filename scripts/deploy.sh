#!/usr/bin/env bash
# Rebuild and publish the site to GitHub Pages (gh-pages branch).
# Usage: npm run deploy
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
REMOTE="$(git remote get-url origin)"
NAME="$(git config user.name || echo 'deploy')"
EMAIL="$(git config user.email || echo 'deploy@local')"

echo "› Building…"
npm run build

echo "› Publishing dist/ to gh-pages…"
cd dist
git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push -f "$REMOTE" gh-pages:gh-pages
rm -rf .git

echo "✓ Deployed → https://owenlencki.github.io/gouda-life-website/"
