// The geometry of the bee dance, shared by BienentanzModell.vue (the model to try out) and BienentanzAblesen.vue (the
// exercise, which imports it from here). Pure functions. Directions are azimuths in degrees, clockwise from north.
// On the comb, "up" stands for the sun: the angle of the waggle run to the vertical, clockwise (to the right) positive,
// is the angle between the sun and the food, as the compass shows it. A longer waggle run means a farther food.
// Distances are only three rings, never metres: the model says "longer means farther", not how far.

/** An azimuth in degrees brought into 0 to 360. */
export const norm = (angle: number): number => ((angle % 360) + 360) % 360;

/** The angle in -180 to 180, the way a bee reads it: right of "up" positive. */
export const signed = (angle: number): number => {
  const a = norm(angle);
  return a > 180 ? a - 360 : a;
};

/** The azimuth of the food: the azimuth of the sun plus the angle of the waggle run. */
export const foodAzimuth = (sun: number, angle: number): number => norm(sun + angle);

/** The place on a map of a given azimuth and distance, centre (cx, cy), `unit` per ring. North is up. */
export function place(azimuth: number, ring: number, cx: number, cy: number, unit: number): { x: number; y: number } {
  const radians = (azimuth * Math.PI) / 180;
  return { x: cx + ring * unit * Math.sin(radians), y: cy - ring * unit * Math.cos(radians) };
}

/** The distance between rings on the map and the gap between the hive and the first ring, in units of the drawing. */
export const UNIT = 24;
export const OFFSET = 0.8;

/** The place of a meadow or of the food on the map, centre (cx, cy): the ring counts from the hive with a gap. */
export const spot = (azimuth: number, ring: number, cx: number, cy: number): { x: number; y: number } =>
  place(azimuth, ring + OFFSET, cx, cy, UNIT);

/** The index (0 north, 1 north-east, … 7 north-west) of the compass direction nearest to an azimuth. */
export const compassIndex = (azimuth: number): number => Math.round(norm(azimuth) / 45) % 8;

/** The shortest angle between two azimuths, 0 to 180. */
export const gap = (a: number, b: number): number => Math.abs(signed(a - b));

/** The points of a waggle run on a comb, from (cx, cy) in the direction of `angle` to the vertical, `length` long. */
export function waggle(angle: number, length: number, cx: number, cy: number): string {
  const radians = (angle * Math.PI) / 180;
  const dx = Math.sin(radians);
  const dy = -Math.cos(radians);
  const steps = Math.max(4, Math.round(length / 6));
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * length;
    const side = i % 2 === 0 ? -3.5 : 3.5;
    // a zigzag across the direction of the run
    points.push(`${(cx + dx * t - dy * side).toFixed(1)},${(cy + dy * t + dx * side).toFixed(1)}`);
  }
  return points.join(" ");
}
