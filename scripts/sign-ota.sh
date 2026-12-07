#!/usr/bin/env bash
# Appends the 64-byte Ed25519 signature of the image's SHA-256 to an OTA image,
# the trailer the firmware checks before it switches to the new slot
# Usage: sign-ota.sh <app.bin> <private-key.pem> <signed-out.bin>
set -euo pipefail

image=$1
private_key=$2
out=$3

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

openssl dgst -sha256 -binary "$image" >"$work/digest"
openssl pkeyutl -sign -rawin -inkey "$private_key" -in "$work/digest" -out "$work/signature"

if [[ $(wc -c <"$work/signature") -ne 64 ]]; then
  echo "signing produced no Ed25519 signature, is $private_key an Ed25519 key?"
  exit 1
fi

cat "$image" "$work/signature" >"$out"
