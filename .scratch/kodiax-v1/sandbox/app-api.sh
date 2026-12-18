# Sandbox GitHub App helper (bash). Holds no secrets; reads the key from ~/.config/kodiax/.
# Usage: . app-api.sh; T=$(repo_token); call "$T" GET /repos/$REPO/stacks | jq .
INSTALL_ID=194533215
APP_ID=6285445; REPO=denvermullets/kodiax; KEY=$HOME/.config/kodiax/private-key.pem; API=https://api.github.com
b64() { openssl base64 -A | tr '+/' '-_' | tr -d '='; }
jwt() { local n=$(date +%s) h p; h=$(printf '{"alg":"RS256","typ":"JWT"}' | b64); p=$(printf '{"iat":%d,"exp":%d,"iss":"%s"}' $((n-60)) $((n+540)) $APP_ID | b64); printf '%s.%s.%s' "$h" "$p" "$(printf '%s.%s' "$h" "$p" | openssl dgst -sha256 -sign "$KEY" -binary | b64)"; }
# token is passed to curl through stdin config, never argv
call() { local tok=$1 m=$2 path=$3; shift 3; printf 'header = "Authorization: Bearer %s"\n' "$tok" | curl -sS -K - -X "$m" -H 'Accept: application/vnd.github+json' -H 'X-GitHub-Api-Version: 2026-03-10' "$API$path" "$@"; }
# Installation token limited to the sandbox repo, whatever the App is installed on.
repo_token() { call "$(jwt)" POST /app/installations/$INSTALL_ID/access_tokens -d '{"repositories":["kodiax"]}' | jq -er .token; }
