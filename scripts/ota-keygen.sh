#!/usr/bin/env bash
# Makes the OTA signing key pair. The private key stays outside the repo (put
# it in the OTA_SIGNING_KEY secret), the public half is baked into the firmware
set -euo pipefail

private_key=${1:-"$HOME/.config/crown-of-the-lamb/ota-signing.pem"}
public_key="$(dirname "$0")/../keys/ota-signing.pub"

if [[ -e "$private_key" ]]; then
  echo "$private_key already exists, refusing to overwrite it"
  exit 1
fi

mkdir -p "$(dirname "$private_key")" "$(dirname "$public_key")"
(umask 077 && openssl genpkey -algorithm ed25519 -out "$private_key")
# The last 32 bytes of the DER public key are the raw Ed25519 key
openssl pkey -in "$private_key" -pubout -outform DER | tail -c 32 >"$public_key"

echo "private key: $private_key"
echo "public key:  $public_key"
