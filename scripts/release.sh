#!/usr/bin/env bash
# 发版：standard-version 在 Gitea main 上产生版本提交与 tag，
# 再把相对 github/main 的全部改动压成一个提交推到 GitHub。
#
# 用法：scripts/release.sh patch|minor|major|X.Y.Z
# 环境变量：GITEA_TOKEN（查 CI 状态用，需 Gitea 读权限）；SKIP_CI=1 跳过 CI 等待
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

# 等这次发版提交的 Gitea CI 通过，红则不推 GitHub
wait_ci() {
  local sha=$1 host slug tries=${CI_WAIT_TRIES:-60} i status conclusion
  if [ "${SKIP_CI:-0}" = "1" ]; then
    echo "SKIP_CI=1，跳过 CI 等待"
    return 0
  fi
  [ -n "${GITEA_TOKEN:-}" ] || {
    echo "缺少 GITEA_TOKEN（需 Gitea 读权限的 token）" >&2
    exit 1
  }
  host=$(git remote get-url origin | sed -E 's#^[^@]*@([^:]+):.*#\1#')
  slug=$(git remote get-url origin | sed -E 's#^.*@[^:]+:([^ ]+)\.git$#\1#')
  for ((i = 1; i <= tries; i++)); do
    read -r status conclusion <<<"$(curl -s -m 15 \
      -H "Authorization: token ${GITEA_TOKEN}" \
      "https://${host}/api/v1/repos/${slug}/actions/runs?limit=20" |
      jq -r --arg sha "${sha}" \
        '.workflow_runs[] | select(.head_sha == $sha) |
         "\(.status) \(.conclusion // "-")"' | head -1)"
    if [ "$status" = "completed" ]; then
      if [ "$conclusion" = "success" ]; then
        echo "CI 通过（${sha:0:7}）"
        return 0
      fi
      echo "CI 未通过：${conclusion:-unknown}（${sha:0:7}），中止发版" >&2
      exit 1
    fi
    echo "CI ${status:-pending} [$i/$tries]，等待 10s..."
    sleep 10
  done
  echo "CI 未在等待窗口内完成；确认 runner 在线，或 SKIP_CI=1 跳过" >&2
  exit 1
}

git fetch origin --tags -q
bunx standard-version -r "$BUMP"

TAG=$(git describe --tags --abbrev=0)
VERSION="${TAG#v}"
echo "发版 $TAG"

git push origin main --follow-tags
wait_ci "$(git rev-parse HEAD)"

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
