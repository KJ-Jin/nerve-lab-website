#!/usr/bin/env bash
# This script is run only after using UW's approved actas command.
set -euo pipefail
if [[ "$(id -un)" != uwnerve ]]; then
  echo "STOP: not logged in as the authorized uwnerve publishing account." >&2
  exit 1
fi
upload=$(cd "$(dirname "$0")" && pwd -P)
expected=${1:-}
if [[ ! "$upload" =~ ^/tmp/uwnerve-deploy\.[A-Za-z0-9]+$ || ! "$expected" =~ ^[a-f0-9]{64}$ ]]; then
  echo "STOP: unexpected upload directory or checksum." >&2
  exit 1
fi
if command -v sha256sum >/dev/null 2>&1; then
  actual=$(sha256sum "$upload/site.tar" | awk '{print $1}')
else
  actual=$(shasum -a 256 "$upload/site.tar" | awk '{print $1}')
fi
[[ "$actual" == "$expected" ]] || { echo "STOP: upload checksum mismatch." >&2; exit 1; }
target="$HOME/public_html"
[[ -d "$target" && -w "$target" ]] || { echo "STOP: publishing directory is unavailable." >&2; exit 1; }

umask 077
stage=$(mktemp -d "$HOME/uwnerve-stage.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
tar -xf "$upload/site.tar" -C "$stage"
[[ -s "$stage/index.html" && -s "$stage/sitemap.xml" && -d "$stage/assets" ]]
grep -q 'google-site-verification' "$stage/index.html"
grep -q 'https://depts.washington.edu/uwnerve/' "$stage/sitemap.xml"

# Preserve any replaced originals outside the web root. Never delete unmanaged
# files, other directories or old assets (they may be used by cached HTML).
backup=$(mktemp -d "$HOME/uwnerve-backup.XXXXXXXX")
echo "Backup of replaced files: $backup"
# Site files must remain readable by the web server, while the backup is private.
umask 022
options=(-rci --chmod=D755,F644 --delay-updates --backup --exclude='._*' --exclude='.DS_Store')
mkdir -p "$target/assets" "$backup/assets"
rsync "${options[@]}" --backup-dir="$backup/assets" "$stage/assets/" "$target/assets/"
rsync "${options[@]}" --backup-dir="$backup" --exclude='/assets/' --exclude='/index.html' --exclude='/sitemap.xml' "$stage/" "$target/"
rsync "${options[@]}" --backup-dir="$backup" "$stage/index.html" "$target/"
rsync "${options[@]}" --backup-dir="$backup" "$stage/sitemap.xml" "$target/"
# Verify every staged file, including images, using checksums. No --delete.
differences=$(rsync -rcni --exclude='._*' --exclude='.DS_Store' "$stage/" "$target/")
if [[ -n "$differences" ]]; then
  printf 'STOP: deployment verification found differences:\n%s\n' "$differences" >&2
  exit 1
fi
echo "UW_NERVE_PUBLISH_OK"
