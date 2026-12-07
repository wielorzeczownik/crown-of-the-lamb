use core::sync::atomic::Ordering::Relaxed;

use picoserve::{
  extract::Form,
  response::{IntoResponse, StatusCode},
};

#[derive(serde::Deserialize)]
pub struct WifiQuery {
  pub ssid: Option<alloc::string::String>,
}

pub async fn set(Form(query): Form<WifiQuery>) -> impl IntoResponse {
  let mut stored = cotl::storage::StoredConfig::load().await;
  if let Some(new_ssid) = query.ssid {
    // An empty or overlong name would bring the AP up unreachable
    match new_ssid.trim().try_into() {
      Ok(ssid) if !new_ssid.trim().is_empty() => stored.ssid = ssid,
      _ => return (StatusCode::BAD_REQUEST, "invalid ssid"),
    }
  }
  restart_with(stored).await
}

pub async fn reset() -> impl IntoResponse {
  let mut stored = cotl::storage::StoredConfig::load().await;
  stored.ssid = cotl::storage::StoredConfig::default().ssid;
  restart_with(stored).await
}

/// Saves along with any eye tweak still waiting on the debounced save
async fn restart_with(mut stored: cotl::storage::StoredConfig) -> (StatusCode, &'static str) {
  cotl::config::capture_into(&mut stored);
  stored.save().await;
  cotl::control::RESTART_REQUESTED.store(true, Relaxed);
  (StatusCode::OK, "restarting")
}
