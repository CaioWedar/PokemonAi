export const RING_SIZE = 280;
export const CENTER = RING_SIZE / 2;
export const OUTER_RADIUS = 132;
export const MIDDLE_RADIUS = 100;
export const BUTTON_RADIUS = 24;

// Degrees, clockwise from 12 o'clock.
export function arcPath(radius: number, from: number, to: number): string {
  const point = (degrees: number) => {
    const t = (degrees * Math.PI) / 180;
    return `${(CENTER + radius * Math.sin(t)).toFixed(1)} ${(CENTER - radius * Math.cos(t)).toFixed(1)}`;
  };
  const sweep = (((to - from) % 360) + 360) % 360;
  return `M${point(from)}A${radius} ${radius} 0 ${sweep > 180 ? 1 : 0} 1 ${point(to)}`;
}

export function starPoints(size: number): string {
  const c = size / 2;
  const outer = c - 2;
  const inner = outer * 0.48;
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const t = (i * 36 * Math.PI) / 180;
    return `${(c + r * Math.sin(t)).toFixed(1)},${(c - r * Math.cos(t)).toFixed(1)}`;
  }).join(" ");
}

// Stars sit on an arc above the ball; the center one is larger and higher.
export const STARS = [
  { angle: -38, distance: 182, size: 34, tilt: -18, delay: 150 },
  { angle: 0, distance: 196, size: 48, tilt: 0, delay: 0 },
  { angle: 38, distance: 182, size: 34, tilt: 18, delay: 300 },
].map((star) => {
  const t = (star.angle * Math.PI) / 180;
  return {
    ...star,
    left: CENTER + star.distance * Math.sin(t) - star.size / 2,
    top: CENTER - star.distance * Math.cos(t) - star.size / 2,
  };
});
