#!/bin/bash
# Build the static export and publish ./out to the gh-pages branch.
# Usage: bash scripts/gh-pages-publish.sh   (from the repo root)
#   GH_PUSH=0        build + stage + commit locally, do NOT push,
#                    do NOT live-verify (dry run).
#   GK_ALLOW_DIRTY=1 publish a dirty working tree, labelled honestly
#                    in the gh-pages commit (source+dirty-<hash>).
#                    Default: refuse a dirty tree.
# Audit 2026-12-22 hardening: concurrency lock, unique worktree/log
# paths, fetch failure aborts, push token never in argv.
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
GHP="/tmp/ghp-src-$$"
BUILD_LOG="/tmp/pages-build-$$.log"

cd "$REPO"

# Concurrency lock: parallel publishes racing one worktree broke the
# live site repeatedly. One publisher at a time, no queueing.
exec 9>"/tmp/gk-publish.lock"
if ! flock -n 9; then
  echo "PUBLISH ABORT: another publish is already running (lock /tmp/gk-publish.lock)"
  exit 1
fi

SRC=$(git rev-parse --short HEAD)
LABEL="$SRC"
if [ -n "$(git status --porcelain)" ]; then
  DIRTY_HASH=$( { git diff; git status --porcelain; } | sha256sum | cut -c1-12 )
  if [ "${GK_ALLOW_DIRTY:-0}" != "1" ]; then
    echo "PUBLISH ABORT: working tree is dirty (HEAD $SRC + uncommitted changes)."
    echo "Commit/push main first, or re-run with GK_ALLOW_DIRTY=1 to publish"
    echo "the dirty tree labelled honestly as $SRC+dirty-$DIRTY_HASH."
    git status --short | head -30
    exit 1
  fi
  LABEL="$SRC+dirty-$DIRTY_HASH"
  echo "WARNING: publishing DIRTY tree, labelled $LABEL"
fi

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
cleanup() {
  restore_api
  git -C "$REPO" worktree remove --force "$GHP" >/dev/null 2>&1 || rm -rf "$GHP"
  git -C "$REPO" worktree prune >/dev/null 2>&1 || true
}
trap cleanup EXIT

bun run build:pages >"$BUILD_LOG" 2>&1 || { tail -30 "$BUILD_LOG"; exit 1; }
# Artist backgrounds are SVG wrappers around a photo. Without slice,
# the SVG letterboxes (meet) inside the wallpaper <img> box and leaves
# black sides in fullscreen even with object-cover (Mohammad
# 2026-12-24, Yasin Torki). Force slice, top-anchored so faces stay.
for f in out/artists/*-bg.svg; do
  [ -f "$f" ] || continue
  grep -q 'preserveAspectRatio' "$f" || sed -i 's|<svg |<svg preserveAspectRatio="xMidYMin slice" |' "$f"
done
# SYSTEMIC GUARD: verify EVERY referenced asset (dynamic chunks, CSS,
# sitemap files) exists in out/ and write the publish manifest BEFORE
# touching gh-pages. Incomplete out/ can never be published.
node scripts/verify-publish.mjs --out out --write-manifest || { echo "PUBLISH ABORT: out/ incomplete"; exit 1; }
node scripts/publish-guard.mjs --out out || { echo "PUBLISH ABORT: publish guard"; exit 1; }
restore_api
SIZE=$(du -sh out | cut -f1)
[ -f out/index.html ] || { echo "out/index.html missing"; exit 1; }
echo "build ok ($LABEL): $SIZE"

# Fetch failure ABORTS: publishing onto a stale gh-pages ref can
# clobber a newer publish. No silent `|| true`.
git fetch origin gh-pages || { echo "PUBLISH ABORT: git fetch origin gh-pages failed"; exit 1; }
git worktree prune >/dev/null 2>&1 || true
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
  for f in "$PREV_TMP/$sub"/*; do
    dest="$GHP/_next/static/$sub/$(basename "$f")"
    [ -e "$f" ] && [ ! -e "$dest" ] && cp "$f" "$dest" || true
  done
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
missing = [u for u in set(re.findall(r"/_next/static/[^\"' \\]+", html)) if not (out / u.lstrip("/")).is_file()]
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
if git diff --cached --quiet; then
  echo "no changes to publish"
else
  git -c user.name="GuitarKing publish" -c user.email="publish@gitarking.ir" \
    commit -q -m "pages build from $LABEL" || { echo "PUBLISH ABORT: staged commit failed"; exit 1; }
fi
STAGED_SHA=$(git rev-parse --short HEAD)
cd "$REPO"

if [ "${GH_PUSH:-1}" = "0" ]; then
  echo "GH_PUSH=0: staged gh-pages commit $STAGED_SHA built and verified locally; NOT pushed, NOT live-verified."
  exit 0
fi

# Push without the token in argv (visible in ps / error output):
# extract it from the remote URL into the environment and hand it
# to git via GIT_ASKPASS. The URL carries only the username.
REMOTE_URL=$(git config --get remote.origin.url || true)
case "$REMOTE_URL" in
  https://*@github.com/*)
    GK_PUSH_TOKEN=$(printf '%s' "$REMOTE_URL" | sed -E 's#https://([^@]+)@github.com.*#\1#')
    export GK_PUSH_TOKEN
    ASKPASS=$(mktemp)
    printf '#!/bin/sh\nprintf "%%s" "$GK_PUSH_TOKEN"\n' > "$ASKPASS"
    chmod 700 "$ASKPASS"
    GIT_TERMINAL_PROMPT=0 GIT_ASKPASS="$ASKPASS" git -C "$GHP" push -q \
      "https://x-oauth-basic@github.com/pvwvuow/guitarking.git" HEAD:gh-pages
    rm -f "$ASKPASS"
    unset GK_PUSH_TOKEN
    ;;
  *)
    GIT_TERMINAL_PROMPT=0 git -C "$GHP" push -q origin HEAD:gh-pages
    ;;
esac
echo "gh-pages pushed (source $LABEL, staged $STAGED_SHA); verifying live…"
# Live proof must match THIS build's manifest, not a previous one.
node scripts/verify-publish.mjs --live https://gitarking.ir \
  --expect-manifest out/.gk-publish-manifest.json \
  || { echo "PUBLISH NOT VERIFIED LIVE — do not report success"; exit 1; }
echo "gh-pages published AND live-verified (source $LABEL)"
