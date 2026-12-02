#!/usr/bin/env bash
# 发版：standard-version 在 Gitea main 上产生版本提交与 tag，
# 再把相对 github/main 的全部改动压成一个提交推到 GitHub。
#
# 用法：scripts/release.sh patch|minor|major|X.Y.Z
set -euo pipefail

BUMP="${1:-}"
case "$BUMP" in
  ""|-*)
    echo "用法: scripts/release.sh patch|minor|major|X.Y.Z" >&2
    exit 1
    ;;
esac

[ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] || {
  echo "请先切到 main 再发版" >&2
  exit 1
}
[ -z "$(git status --porcelain)" ] || {
  echo "工作区不干净，先提交或 stash" >&2
  exit 1
}

TEMP_TAG=""
cleanup() {
  [ -n "$TEMP_TAG" ] && git tag -d "$TEMP_TAG" >/dev/null 2>&1 || true
  git checkout -q main 2>/dev/null || true
  git branch -q -D release/squash 2>/dev/null || true
}
trap cleanup EXIT

git fetch origin --tags -q
bunx standard-version -r "$BUMP"

TAG=$(git describe --tags --abbrev=0)
VERSION="${TAG#v}"
echo "发版 $TAG"

git push origin main --follow-tags

git fetch github --no-tags -q
BASE=$(git rev-parse github/main)

git checkout -q -B release/squash "$TAG"
git reset --soft "$BASE"
if git diff --cached --quiet; then
  echo "与 github/main 无差异，跳过推送"
  exit 0
fi

git commit -q -m "release: v$VERSION"
TEMP_TAG="gh-$TAG"
git tag -a "$TEMP_TAG" -m "$TAG"
git push github "HEAD:main" "refs/tags/$TEMP_TAG:refs/tags/$TAG"
