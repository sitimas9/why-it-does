/**
 * One dimensionless pressure signal, no calibrated service settings.
 * Times are absolute story seconds. The three passages are the tap test,
 * the earlier fill and the present-day explanation, not three different tanks.
 */
export const CUT_IN = 0.29;
export const pressureKeys: readonly (readonly [number, number])[] = [
  [28, 0.76], [33.18, 0.76], [34.54, 0.553], [35.91, 0.365],
  [38.62, 0.365], [39.70, 0.179], [41.22, 0.078], [42.84, 0.028],
  [52.22, 0.028], [55.8, 0.26], [58.1, 0.445], [61.7, 0.766], [63.96, 0.95],
  [64.55, 0.95], [66.9, 0.82], [70.3, 0.597], [74, 0.347], [75.18, CUT_IN],
  [77.85, 0.178], [80.3, 0.083], [82.5, 0.041], [84.76, 0], [88.5, 0],
];
export const shotKeys = [
  [28, 'pipe-to-tank'], [30.6, 'look-at-needle'],
  [33, 'open'], [36, 'close'], [38.5, 'reopen'],
  [43, 'cutaway'], [45, 'gauge'], [47.3, 'diaphragm'], [49.8, 'water-and-air'],
  [52, 'pump-on'], [55.8, 'diaphragm-rises'], [58.1, 'spring'], [61.7, 'needle-rises'],
  [64, 'power-out'], [66.9, 'air-expands'], [70.3, 'pressure-falls'],
  [74, 'cut-in-mark'], [76.8, 'silent-pump'], [80, 'residual-water'],
  [82.5, 'drips'], [85, 'valve'],
] as const;

export const unit = (x: number) => Math.max(0, Math.min(1, x));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export function ease(t: number, a: number, b: number) {
  const u = unit((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}

// Harmonic means of adjacent slopes preserve monotonicity with no overshoot.
// Equal pressure keys produce a mathematically exact hold (no needle drift).
const slopes = pressureKeys.map(([x, y], i, keys) =>
  i < 1 ? 0 : (y - keys[i - 1][1]) / (x - keys[i - 1][0]));
const tangent = (i: number) => {
  const a = slopes[i], b = slopes[i + 1] ?? 0;
  return a * b > 0 ? 2 * a * b / (a + b) : 0;
};
export function pressureAt(time: number) {
  if (time <= pressureKeys[0][0]) return pressureKeys[0][1];
  for (let i = 1; i < pressureKeys.length; i++) {
    const [x1, y1] = pressureKeys[i];
    if (time > x1) continue;
    const [x0, y0] = pressureKeys[i - 1];
    if (y0 === y1 || time === x1) return y1;
    const dx = x1 - x0, u = (time - x0) / dx;
    return y0 + (y1 - y0) * u * u * (3 - 2 * u)
      + dx * u * (1 - u) * ((1 - u) * tangent(i - 1) - u * tangent(i));
  }
  return pressureKeys[pressureKeys.length - 1][1];
}

export const faucetWindows = [[33.12, 36], [38.56, 43], [64.49, 88.5]] as const;
export const pumpWindow = [52.12, 64] as const;
export const gaugeAngle = (pressure: number) => mix(-127, 127, unit(pressure));

// Tank drawing coordinates. The visible centre of the diaphragm has a fixed
// amplitude. Both fills share the same path and stationary side seals.
export const innerTop = 423, innerBottom = 1028, sealY = 711;
export const membraneAt = (p: number) => mix(955, 497, unit(p));
export const availableFlowAt = (p: number) => Math.sqrt(unit(p));
export function tankState(time: number, pressure = pressureAt(time)) {
  const p = unit(pressure);
  const pumpOn = time >= pumpWindow[0] && time < pumpWindow[1];
  const window = faucetWindows.find(([a, b]) => time >= a && time < b);
  const tapOpen = Boolean(window);
  const turn = faucetWindows.reduce((sum, [a, b]) =>
    sum + ease(time, a - 0.1, a + 0.13) - ease(time, b - 0.11, b + 0.1), 0);
  const membraneY = membraneAt(p);
  const waterDepth = innerBottom - membraneY, airHeight = membraneY - innerTop;
  const needleDegrees = gaugeAngle(p);
  const availableFlow = availableFlowAt(p), flow = tapOpen ? availableFlow : 0;
  const sinceOpen = window ? time - window[0] : 0;
  return {pressure: p, tapOpen, pumpOn, turn, membraneY, waterDepth, airHeight,
    needleDegrees, availableFlow, flow, sinceOpen};
}
export type TankState = ReturnType<typeof tankState>;

