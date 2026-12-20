#!/bin/bash
# Build the static export and publish ./out to the gh-pages branch.
# Usage: bash scripts/gh-pages-publish.sh   (from the repo root)
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
GHP=/tmp/ghp-src

cd "$REPO"
SRC=$(git rev-parse --short HEAD)
# the pages build moves src/app/api aside (no server routes under export)
API_DIR=src/app/api
API_STASH=/tmp/api-aside-$$
if [ -d "$API_DIR" ]; then
  mv "$API_DIR" "$API_STASH"
fi
restore_api() {
  if [ -d "$API_STASH" ] && [ ! -d "$REPO/$API_DIR" ]; then
    mv "$API_STASH" "$REPO/$API_DIR"
  fi
}
trap restore_api EXIT

bun run build:pages >/tmp/pages-build.log 2>&1 || { tail -30 /tmp/pages-build.log; exit 1; }
# SYSTEMIC GUARD: verify EVERY referenced asset (dynamic chunks, CSS,
# sitemap files) exists in out/ and write the publish manifest BEFORE
# touching gh-pages. Incomplete out/ can never be published.
node scripts/verify-publish.mjs --out out --write-manifest || { echo "PUBLISH ABORT: out/ incomplete"; exit 1; }
node scripts/publish-guard.mjs --out out || { echo "PUBLISH ABORT: publish guard"; exit 1; }
restore_api
trap - EXIT
SIZE=$(du -sh out | cut -f1)
[ -f out/index.html ] || { echo "out/index.html missing"; exit 1; }
echo "build ok ($SRC): $SIZE"

git fetch origin gh-pages >/dev/null 2>&1 || true
git worktree remove --force "$GHP" >/dev/null 2>&1 || rm -rf "$GHP"
git worktree prune >/dev/null 2>&1
git worktree add --detach "$GHP" origin/gh-pages >/dev/null 2>&1
# RETAIN previous generation's hashed chunks: tabs opened before this
# publish lazy-load song/view chunks by their old hashed names; deleting
# them made every open tab stick on the loading skeleton after each
# publish. Keep exactly one previous generation (listed in
# .gk-chunks.json on gh-pages), prune anything older.
PREV_LIST="$GHP/.gk-chunks.json"
PREV_TMP=$(mktemp -d)
if [ -f "$PREV_LIST" ]; then
  python3 - "$GHP" "$PREV_TMP" <<'PYEOF'
import json, shutil, sys
from pathlib import Path
ghp, tmp = Path(sys.argv[1]), Path(sys.argv[2])
try: names = json.loads((ghp / ".gk-chunks.json").read_text())
except Exception: names = []
for n in names:
    for sub in ("chunks", "css", "media"):
        src = ghp / "_next/static" / sub / n
        if src.is_file() and "/" not in n:
            (tmp / sub).mkdir(exist_ok=True)
            shutil.copy2(src, tmp / sub / n)
PYEOF
fi
find "$GHP" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r out/. "$GHP"/
mkdir -p "$GHP/_next/static/chunks" "$GHP/_next/static/css" "$GHP/_next/static/media"
for sub in chunks css media; do
  for f in "$PREV_TMP/$sub"/*; do [ -e "$f" ] && cp -n "$f" "$GHP/_next/static/$sub/" || true; done
done
rm -rf "$PREV_TMP"
# record THIS build's chunk names so the next publish retains them
python3 - "$REPO/out" "$GHP" <<'PYEOF'
import json, sys
from pathlib import Path
out, ghp = Path(sys.argv[1]), Path(sys.argv[2])
names = sorted({p.name for sub in ("chunks", "css", "media") for p in (out / "_next/static" / sub).glob("*") if p.is_file()})
(ghp / ".gk-chunks.json").write_text(json.dumps(names))
# fail the publish if index.html references a chunk missing from out/
import re
html = (out / "index.html").read_text(errors="ignore")
missing = [u for u in set(re.findall(r"/_next/static/[^\"\' ]+", html)) if not (out / u.lstrip("/")).is_file()]
if missing:
    print("PUBLISH ABORT: index.html references missing chunks:", missing); sys.exit(1)
print(f"chunk retention: {len(names)} current chunks recorded, index refs ok")
PYEOF
# without .nojekyll, GitHub Pages runs Jekyll and drops every _next/* path
touch "$GHP/.nojekyll"
# SYSTEMIC GUARD: staged tree must contain every out/ file byte-identical.
# This makes partial snapshot/chunked pushes impossible to commit.
node "$REPO/scripts/verify-publish.mjs" --out "$REPO/out" --staged "$GHP" || { echo "PUBLISH ABORT: staged tree incomplete, nothing committed"; exit 1; }
cd "$GHP"
git add -A
git commit -q -m "pages build from $SRC" || echo "no changes to publish"
# push with the token as a basic-auth password (x-oauth-basic) so git
# never tries to prompt; never print the URL
TOK=$(git config --get remote.origin.url | sed -E 's#https://([^@]+)@github.com.*#\1#')
PUSH_URL="https://$TOK:x-oauth-basic@github.com/pvwvuow/guitarking.git"
GIT_TERMINAL_PROMPT=0 git push -q "$PUSH_URL" HEAD:gh-pages || {
  [ "${GH_PUSH:-1}" = "1" ] && exit 1
  echo "push skipped (GH_PUSH=0)"
}
cd "$REPO"
git worktree remove --force "$GHP"
echo "gh-pages pushed (source commit $SRC); verifying live…"
node scripts/verify-publish.mjs --live https://gitarking.ir || { echo "PUBLISH NOT VERIFIED LIVE — do not report success"; exit 1; }
echo "gh-pages published AND live-verified (source commit $SRC)"
