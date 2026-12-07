export type Rgb565 = { red: number; green: number; blue: number };

export function hexToRgb565(hex: string): Rgb565 {
  const red = Math.round((Number.parseInt(hex.slice(1, 3), 16) / 255) * 31);
  const green = Math.round((Number.parseInt(hex.slice(3, 5), 16) / 255) * 63);
  const blue = Math.round((Number.parseInt(hex.slice(5, 7), 16) / 255) * 31);
  return { red, green, blue };
}

function channelHex(value: number, max: number): string {
  return Math.round((value / max) * 255)
    .toString(16)
    .padStart(2, '0');
}

export function rgb565ToHex(
  red565: number,
  green565: number,
  blue565: number
): string {
  return `#${channelHex(red565, 31)}${channelHex(green565, 63)}${channelHex(blue565, 31)}`;
}
