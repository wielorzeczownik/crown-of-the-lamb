#![no_std]
#![no_main]
#![recursion_limit = "512"]

extern crate alloc;

mod dhcp;
mod dns;
mod lcd;
mod reactor;
mod web;

use core::sync::atomic::Ordering::Relaxed;

use cotl::{
  constants::{GATEWAY_IP, SUSPICIOUS_GAZE_OFFSET, TICK_MS},
  control,
  display::Frame,
  eye::{Expression, EyeState},
  ota, storage,
};
use embassy_executor::Spawner;
use embassy_net::{Config as NetConfig, Ipv4Cidr, Runner, Stack, StackResources, StaticConfigV4};
use embassy_time::{Duration, Instant, Timer};
use embedded_hal_bus::spi::ExclusiveDevice;
use esp_hal::{
  analog::adc::{Adc, AdcConfig, Attenuation},
  clock::CpuClock,
  delay::Delay,
  flash::{Config as FlashConfig, Flash},
  gpio::{Level, Output, OutputConfig},
  rng::Rng,
  spi::master::{Config as SpiConfig, Spi},
  time::Rate,
  timer::timg::TimerGroup,
};
use esp_println as _;
use esp_radio::wifi::{
  Config as WifiConfig, ControllerConfig, Interface, Ssid, WifiController, ap::AccessPointConfig,
};
use lcd::Lcd;
use mipidsi::{
  Builder,
  interface::SpiInterface,
  models::GC9A01,
  options::{ColorInversion, ColorOrder},
};
use static_cell::StaticCell;

// Display SPI clock the GC9A01 runs comfortably at 80 MHz
const DISPLAY_SPI_MHZ: u32 = 80;
// SPI scratch buffer for the display interface
const SPI_BUF_SIZE: usize = 512;
// Per-socket buffers for each web server task
const WEB_BUF_SIZE: usize = 2048;
// TCP receive buffer per web task
const WEB_RX_BUF_SIZE: usize = 8192;
// embassy-net socket slots, shared by the 2 web tasks + DHCP + DNS
const MAX_SOCKETS: usize = 4;
// 8 kHz, so a 64-sample window is 8 ms
const MIC_SAMPLE_PERIOD: Duration = Duration::from_micros(125);
// Animation ticks between sound samples
const SOUND_SAMPLE_INTERVAL: u32 = 20;
// AP static-IP subnet prefix length
const AP_SUBNET_PREFIX: u8 = 24;
// Heap for esp-alloc
const HEAP_SIZE: usize = 72_768;
// Delay before software reset, so the HTTP response reaches the browser
const RESTART_DELAY_MS: u64 = 400;
// Main animation loop timing
const MICROS_PER_MS: f32 = 1000.0;
const MAX_FRAME_DT_MS: f32 = 50.0; // skip huge jumps after stalls
const FRAME_DELAY_MS: u64 = 1; // lets network tasks run between frames

static NET_RESOURCES: StaticCell<StackResources<MAX_SOCKETS>> = StaticCell::new();

static WEB_HTTP_BUF_0: StaticCell<[u8; WEB_BUF_SIZE]> = StaticCell::new();
static WEB_HTTP_BUF_1: StaticCell<[u8; WEB_BUF_SIZE]> = StaticCell::new();
static WEB_RX_BUF_0: StaticCell<[u8; WEB_RX_BUF_SIZE]> = StaticCell::new();
static WEB_RX_BUF_1: StaticCell<[u8; WEB_RX_BUF_SIZE]> = StaticCell::new();
static WEB_TX_BUF_0: StaticCell<[u8; WEB_BUF_SIZE]> = StaticCell::new();
static WEB_TX_BUF_1: StaticCell<[u8; WEB_BUF_SIZE]> = StaticCell::new();

#[panic_handler]
fn panic(info: &core::panic::PanicInfo) -> ! {
  esp_println::println!("PANIC: {}", info);
  loop {}
}

esp_bootloader_esp_idf::esp_app_desc!();

#[embassy_executor::task]
async fn net_task(mut runner: Runner<'static, Interface>) -> ! {
  runner.run().await
}

#[embassy_executor::task]
async fn flash_save_task() -> ! {
  loop {
    storage::SAVE_SIGNAL.wait().await;
    // Wait 2 s and drain any follow-up signals
    Timer::after(Duration::from_secs(2)).await;
    storage::SAVE_SIGNAL.try_take();

    let mut config = storage::StoredConfig::load().await;
    cotl::config::capture_into(&mut config);
    config.save().await;
    defmt::debug!("config: saved to flash");
  }
}

fn spawn_tasks(spawner: Spawner, stack: Stack<'static>, net_runner: Runner<'static, Interface>) {
  spawner.spawn(net_task(net_runner).unwrap());
  spawner.spawn(dhcp::dhcp_task(stack).unwrap());
  spawner.spawn(dns::dns_task(stack).unwrap());
  spawner.spawn(
    web::web_task(
      stack,
      WEB_HTTP_BUF_0.init([0u8; WEB_BUF_SIZE]),
      WEB_RX_BUF_0.init([0u8; WEB_RX_BUF_SIZE]),
      WEB_TX_BUF_0.init([0u8; WEB_BUF_SIZE]),
    )
    .unwrap(),
  );
  spawner.spawn(
    web::web_task(
      stack,
      WEB_HTTP_BUF_1.init([0u8; WEB_BUF_SIZE]),
      WEB_RX_BUF_1.init([0u8; WEB_RX_BUF_SIZE]),
      WEB_TX_BUF_1.init([0u8; WEB_BUF_SIZE]),
    )
    .unwrap(),
  );
  spawner.spawn(flash_save_task().unwrap());
}

/// Inits the GC9A01 with mipidsi, then hands the bus to the DMA streamer
fn setup_display(
  spi: esp_hal::peripherals::SPI2<'static>,
  dma: esp_hal::peripherals::DMA_SPI2<'static>,
  sck: esp_hal::peripherals::GPIO18<'static>,
  mosi: esp_hal::peripherals::GPIO23<'static>,
  cs: esp_hal::peripherals::GPIO5<'static>,
  dc: esp_hal::peripherals::GPIO2<'static>,
  rst: esp_hal::peripherals::GPIO4<'static>,
) -> Lcd {
  let mut spi_bus = Spi::new(
    spi,
    SpiConfig::default().with_frequency(Rate::from_mhz(DISPLAY_SPI_MHZ)),
  )
  .expect("SPI init failed")
  .with_sck(sck)
  .with_mosi(mosi);

  let pin_cfg = OutputConfig::default();
  let mut chip_select = Output::new(cs, Level::High, pin_cfg);
  let mut data_cmd = Output::new(dc, Level::Low, pin_cfg);
  let mut display_rst = Output::new(rst, Level::High, pin_cfg);

  {
    let spi_device = ExclusiveDevice::new_no_delay(&mut spi_bus, &mut chip_select).unwrap();
    let mut iface_buf = [0u8; SPI_BUF_SIZE];
    let display_iface = SpiInterface::new(spi_device, &mut data_cmd, &mut iface_buf);
    let mut delay = Delay::new();
    Builder::new(GC9A01, display_iface)
      .color_order(ColorOrder::Bgr)
      .invert_colors(ColorInversion::Inverted)
      .reset_pin(&mut display_rst)
      .init(&mut delay)
      .expect("display init failed");
  }

  // Panel is alone on the bus, keep CS low
  chip_select.set_low();
  let bufs = [
    esp_hal::dma_tx_buffer!(lcd::CHUNK_BYTES).expect("lcd: DMA buffer"),
    esp_hal::dma_tx_buffer!(lcd::CHUNK_BYTES).expect("lcd: DMA buffer"),
    esp_hal::dma_tx_buffer!(lcd::CMD_BYTES).expect("lcd: DMA buffer"),
  ];
  Lcd::new(spi_bus, data_cmd, dma, bufs, [chip_select, display_rst])
}

/// Builds a 64-bit seed from the hardware RNG
fn random_seed(rng: Rng) -> u64 {
  (u64::from(rng.random()) << 32) | u64::from(rng.random())
}

/// Starts the WiFi access point and the embassy-net stack
fn setup_network(
  wifi: esp_hal::peripherals::WIFI<'static>,
  ssid: &str,
) -> (
  WifiController<'static>,
  Stack<'static>,
  Runner<'static, Interface>,
) {
  let wifi_config = ControllerConfig::default().with_initial_config(WifiConfig::AccessPoint(
    AccessPointConfig::default().with_ssid(Ssid::try_from(ssid).unwrap()),
  ));
  let wifi_ctrl = WifiController::new(wifi, wifi_config).unwrap();

  let net_resources = NET_RESOURCES.init(StackResources::new());
  let net_seed = random_seed(Rng::new());
  let (stack, net_runner) = embassy_net::new(
    Interface::access_point(),
    NetConfig::ipv4_static(StaticConfigV4 {
      address: Ipv4Cidr::new(GATEWAY_IP, AP_SUBNET_PREFIX),
      gateway: Some(GATEWAY_IP),
      dns_servers: heapless::Vec::new(),
    }),
    net_resources,
    net_seed,
  );
  (wifi_ctrl, stack, net_runner)
}

#[allow(
  clippy::large_stack_frames,
  reason = "init buffers are fine on the stack in main"
)]
#[esp_rtos::main]
async fn main(spawner: Spawner) -> ! {
  let hal_config = esp_hal::Config::default().with_cpu_clock(CpuClock::max());
  let peripherals = esp_hal::init(hal_config);

  // Never pull BL low, some panels lose their init with it.
  // DISPOFF hides the confetti instead
  let _backlight = Output::new(peripherals.GPIO15, Level::High, OutputConfig::default());

  // Bootloader leftovers, so the heap does not eat the stack
  esp_alloc::heap_allocator!(#[esp_hal::ram(reclaimed)] size: HEAP_SIZE);

  defmt::info!("boot: firmware v{}", env!("CARGO_PKG_VERSION"));

  // Must come before any StoredConfig::load/save
  let flash = Flash::new(peripherals.FLASH, FlashConfig::default()).expect("unknown flash chip");
  storage::init(flash).await;

  let stored = storage::StoredConfig::load().await;
  cotl::config::apply_stored(&stored);
  defmt::info!("config: loaded ssid={}", stored.ssid.as_str());

  let timg0 = TimerGroup::new(peripherals.TIMG0);
  esp_rtos::start(timg0.timer0);

  // Display
  let mut display = setup_display(
    peripherals.SPI2,
    peripherals.DMA_SPI2,
    peripherals.GPIO18,
    peripherals.GPIO23,
    peripherals.GPIO5,
    peripherals.GPIO2,
    peripherals.GPIO4,
  );

  // ADC
  let mut adc1_config = AdcConfig::new();
  let mut mic_left = adc1_config.enable_pin(peripherals.GPIO34, Attenuation::_11dB);
  let mut mic_right = adc1_config.enable_pin(peripherals.GPIO35, Attenuation::_11dB);
  let mut adc1 = Adc::new(peripherals.ADC1, adc1_config).expect("ADC1 init");

  // WiFi access point + network stack
  let (_wifi_ctrl, stack, net_runner) = setup_network(peripherals.WIFI, stored.ssid.as_str());
  defmt::info!("wifi: AP up ssid={}", stored.ssid.as_str());

  spawn_tasks(spawner, stack, net_runner);
  // AP and portal are up, so this image can receive the next OTA
  ota::confirm_boot().await;
  defmt::info!("boot: ready, entering main loop");

  // Animation state. Each PRNG is seeded from the hardware RNG
  let rng = Rng::new();
  let mut eye = EyeState::new(random_seed(rng));
  let mut reactor = reactor::SoundReactor::new(random_seed(rng));

  let mut tick: u32 = 0;
  let mut last_frame_instant = Instant::now();
  let mut pending_ms: f32 = 0.0;
  loop {
    // Web UI expression request
    if let Some(expr) = Expression::from_web_code(control::EXPRESSION.swap(0, Relaxed)) {
      defmt::info!("expr: web request {}", expr);
      let param = if expr == Expression::Suspicious {
        // No sound to look at, so the Lamb picks a side to be suspicious of
        if rng.random().is_multiple_of(2) {
          -SUSPICIOUS_GAZE_OFFSET
        } else {
          SUSPICIOUS_GAZE_OFFSET
        }
      } else {
        0.0
      };
      // Swapping the pupil for the Sin is hidden behind a blink
      if matches!(expr, Expression::Sin | Expression::Normal) {
        eye.queue_expr(expr, param);
      } else {
        eye.trigger_expr(expr, param);
      }
    }

    if control::RESTART_REQUESTED.load(Relaxed) {
      defmt::warn!("system: restart requested");
      Timer::after(Duration::from_millis(RESTART_DELAY_MS)).await;
      storage::software_reset();
    }

    let now = Instant::now();
    pending_ms += (now.duration_since(last_frame_instant).as_micros() as f32 / MICROS_PER_MS)
      .min(MAX_FRAME_DT_MS);
    last_frame_instant = now;

    // Fixed ticks, so animation speed doesn't depend on draw time
    let ticked = pending_ms >= TICK_MS;
    while pending_ms >= TICK_MS {
      pending_ms -= TICK_MS;

      // Advance sound timers and react to any fresh direction change
      reactor.update(&mut eye, now);

      let gesture_active = reactor.is_gesture_active(now);

      if tick.is_multiple_of(SOUND_SAMPLE_INTERVAL) {
        let mut next_sample = Instant::now();
        reactor.sample(|| {
          // FFT needs evenly spaced samples
          while Instant::now() < next_sample {}
          next_sample += MIC_SAMPLE_PERIOD;
          let left = nb::block!(adc1.read_oneshot(&mut mic_left))
            .inspect_err(|_| defmt::warn!("adc: left read failed"))
            .ok()
            .map(f32::from);
          let right = nb::block!(adc1.read_oneshot(&mut mic_right))
            .inspect_err(|_| defmt::warn!("adc: right read failed"))
            .ok()
            .map(f32::from);
          (left, right)
        });
      }

      eye.sound_x = reactor.track_eye_x(gesture_active);
      eye.extra_close = reactor.track_squint(gesture_active);

      eye.update(TICK_MS);
      tick = tick.wrapping_add(1);
    }

    // Nothing changed since the last draw
    if ticked {
      display.draw(&Frame::new(&eye)).await;
    }

    Timer::after(Duration::from_millis(FRAME_DELAY_MS)).await;
  }
}
