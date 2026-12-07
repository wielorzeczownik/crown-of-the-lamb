use core::sync::atomic::{AtomicBool, AtomicI32};

/// Expression trigger from the web UI
pub static EXPRESSION: AtomicI32 = AtomicI32::new(0);

/// Set after a WiFi change or an OTA, the main loop then resets the chip
pub static RESTART_REQUESTED: AtomicBool = AtomicBool::new(false);
