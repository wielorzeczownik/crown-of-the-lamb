//! OTA images end with an Ed25519 signature of their SHA-256, made by
//! scripts/sign-ota.sh. Only images signed with the release key get booted

use ed25519_compact::{PublicKey, Signature};
use sha2::{Digest, Sha256};

/// Bytes of the signature trailer after the image
pub const SIGNATURE_LEN: usize = 64;

/// Public half of the key from scripts/ota-keygen.sh
const RELEASE_KEY: [u8; 32] = *include_bytes!("../keys/ota-signing.pub");

/// Hashes the image as it streams in, a sector at a time
#[derive(Default)]
pub struct ImageHasher(Sha256);

impl ImageHasher {
  pub fn update(&mut self, chunk: &[u8]) {
    self.0.update(chunk);
  }

  /// True when `signature` was made by the release key over this image
  pub fn verify(self, signature: &[u8; SIGNATURE_LEN]) -> bool {
    self.verify_with(&RELEASE_KEY, signature)
  }

  fn verify_with(self, key: &[u8; 32], signature: &[u8; SIGNATURE_LEN]) -> bool {
    let digest = self.0.finalize();
    let (Ok(key), Ok(signature)) = (PublicKey::from_slice(key), Signature::from_slice(signature))
    else {
      return false;
    };
    key.verify(digest, &signature).is_ok()
  }
}

#[cfg(test)]
mod tests {
  use ed25519_compact::{KeyPair, Seed};
  use sha2::{Digest, Sha256};

  use super::{ImageHasher, SIGNATURE_LEN};

  const IMAGE: &[u8] = &[0xE9; 10_000];

  fn sign(keys: &KeyPair, image: &[u8]) -> [u8; SIGNATURE_LEN] {
    *keys.sk.sign(Sha256::digest(image), None)
  }

  /// Feeds the image in uneven chunks like the flash sectors arrive
  fn hashed(image: &[u8]) -> ImageHasher {
    let mut hasher = ImageHasher::default();
    for chunk in image.chunks(4096) {
      hasher.update(chunk);
    }
    hasher
  }

  #[test]
  fn an_image_signed_with_the_key_passes() {
    let keys = KeyPair::from_seed(Seed::new([7; 32]));
    let signature = sign(&keys, IMAGE);
    assert!(hashed(IMAGE).verify_with(&keys.pk, &signature));
  }

  #[test]
  fn a_changed_byte_breaks_the_signature() {
    let keys = KeyPair::from_seed(Seed::new([7; 32]));
    let signature = sign(&keys, IMAGE);
    let mut tampered = IMAGE.to_vec();
    tampered[5_000] ^= 1;
    assert!(!hashed(&tampered).verify_with(&keys.pk, &signature));
  }

  #[test]
  fn another_key_is_rejected() {
    let ours = KeyPair::from_seed(Seed::new([7; 32]));
    let theirs = KeyPair::from_seed(Seed::new([8; 32]));
    let signature = sign(&theirs, IMAGE);
    assert!(!hashed(IMAGE).verify_with(&ours.pk, &signature));
  }

  #[test]
  fn garbage_instead_of_a_signature_is_rejected() {
    assert!(!hashed(IMAGE).verify(&[0; SIGNATURE_LEN]));
  }
}
