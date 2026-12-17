#!/usr/bin/env bash
# Run on the publisher's Mac; all UW authentication stays in OpenSSH.
set -euo pipefail
cd "$(dirname "$0")/.."

netid=${1:-${UW_NETID:-}}
if [[ ! "$netid" =~ ^[a-z][a-z0-9_]{1,31}$ || "$netid" == uwnerve ]]; then
  echo "Usage: npm run deploy -- YOUR_PERSONAL_UW_NETID" >&2
  exit 2
fi
if [[ "$(git branch --show-current)" != main ]] || [[ -n "$(git status --porcelain)" ]]; then
  echo "Deployment stopped: use a clean main branch. No website files were uploaded." >&2
  exit 1
fi

echo "Building and testing the current website..."
npm ci
npm test
npm run build

# Keep the ControlPath short enough for macOS Unix sockets.
tmp=$(mktemp -d /tmp/uwnerve-local.XXXXXXXX)
socket="$tmp/ssh"
target="$netid@ovid.u.washington.edu"
remote=
cleanup() {
  status=$?
  trap - EXIT
  if [[ -S "$socket" ]]; then
    if [[ "$remote" =~ ^/tmp/uwnerve-deploy\.[A-Za-z0-9]+$ ]]; then
      ssh -S "$socket" -o BatchMode=yes "$target" "rm -f -- '$remote/site.tar' '$remote/publish.sh'; rmdir -- '$remote'" >/dev/null 2>&1 || true
    fi
    ssh -S "$socket" -O exit "$target" >/dev/null 2>&1 || true
  fi
  rm -rf -- "$tmp"
  exit "$status"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

echo "Preparing the public website files..."
COPYFILE_DISABLE=1 tar --exclude='._*' --exclude='.DS_Store' -cf "$tmp/site.tar" -C dist .
digest=$(shasum -a 256 "$tmp/site.tar" | awk '{print $1}')

echo "Sign in with your personal UW NetID and complete Duo if prompted."
# Reuse the same authorized Ovid connection, including its actual cluster node.
ssh -M -S "$socket" -o ControlPersist=no -fN "$target"
ssh -S "$socket" -O check "$target"
ssh_run() { ssh -S "$socket" -o ControlMaster=no -o BatchMode=yes "$target" "$@"; }
stage_output=$(ssh_run 'set -e; umask 077; d=$(mktemp -d /tmp/uwnerve-deploy.XXXXXXXX); chmod 711 "$d"; printf "STAGE_PATH:%s\n" "$d"')
remote=$(printf '%s\n' "$stage_output" | sed -n 's/^STAGE_PATH://p' | tail -1)
if [[ ! "$remote" =~ ^/tmp/uwnerve-deploy\.[A-Za-z0-9]+$ ]]; then
  echo "Could not safely determine the Ovid upload directory." >&2
  exit 1
fi
echo "Uploading the tested website..."
ssh_run "umask 022; cat > '$remote/site.tar' && chmod 644 '$remote/site.tar'" < "$tmp/site.tar"
ssh_run "umask 022; cat > '$remote/publish.sh' && chmod 644 '$remote/publish.sh'" < scripts/publish-on-ovid.sh

publish="bash $remote/publish.sh $digest"
# If the terminal changes or Python isn't available, both manual commands are
# still available without having to upload the site again.
if command -v pbcopy >/dev/null 2>&1; then printf '%s' "$publish" | pbcopy; fi
if command -v python3 >/dev/null 2>&1 && python3 -c 'import pty, termios, select' >/dev/null 2>&1; then
  echo "Switching to the authorized uwnerve publishing account..."
  python3 scripts/uw-login.py "$socket" "$target" "$publish"
else
  echo "In the UW terminal, run: actas - uwnerve"
  echo "Then paste this command and press Return:"
  echo "$publish"
  echo "When the publish finishes, type exit twice to return here."
  ssh -tt -S "$socket" -o ControlMaster=no -o BatchMode=yes "$target"
fi

# Check the real public site, not just the upload or SSH exit status.
echo "Checking the live UW website..."
base=https://depts.washington.edu/uwnerve/
stamp=$(date +%s)
verify() {
  local file="$1" path="${1#dist/}"
  if [[ "$path" == index.html ]]; then path=""; elif [[ "$path" == */index.html ]]; then path="${path%index.html}"; fi
  if ! curl --fail --silent --show-error --location --compressed --max-time 30 \
      "${base}${path}?deployment_check=${stamp}" -o "$tmp/live" || ! cmp -s "$file" "$tmp/live"; then
    echo "Could not confirm the deployed version at ${base}${path}" >&2
    return 1
  fi
}
while IFS= read -r -d '' file; do verify "$file"; done < <(find dist -type f -name index.html -print0)
verify dist/sitemap.xml
echo "SUCCESS: all public HTML pages and the sitemap match this build."
echo "$base"
