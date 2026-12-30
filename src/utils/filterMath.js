/**
 * Engineering Filter & Circuit Math Engine
 * Exact calculations for Butterworth, Chebyshev Type I, Bessel,
 * Sallen-Key, MFB BPF, State-Variable BPF/BSF, AD622, OTA, Log/Antilog.
 */

// Complex number helpers: [re, im]
export const cAdd = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const cSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const cAbs = (a) => Math.hypot(a[0], a[1]);
export const cArgDeg = (a) => (Math.atan2(a[1], a[0]) * 180) / Math.PI;

export function cDiv(a, b) {
  const d = b[0] * b[0] + b[1] * b[1] || 1e-30;
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
}

// Evaluate normalized LPF transfer function H(j*w) from poles (all-pole, DC gain = 1)
export function evalAllPole(poles, w, dcGain = 1) {
  let num = [dcGain, 0];
  let den = [1, 0];
  for (const p of poles) {
    // Multiply num by (-p) so H(0) = dcGain
    num = cMul(num, [-p.re, -p.im]);
    // Multiply den by (j*w - p)
    den = cMul(den, [-p.re, w - p.im]);
  }
  const h = cDiv(num, den);
  const mag = cAbs(h);
  const magDb = 20 * Math.log10(Math.max(mag, 1e-8));
  const phaseDeg = cArgDeg(h);
  return { mag, magDb, phaseDeg };
}

// Butterworth poles scaled to passband edge w_p with max passband attenuation Amax (dB)
export function butterworthPoles(N, wp = 1, Amax = 3.0103) {
  const eps = Math.sqrt(Math.pow(10, Amax / 10) - 1);
  const w0 = wp * Math.pow(1 / eps, 1 / N);
  const poles = [];
  for (let k = 1; k <= N; k++) {
    const theta = (Math.PI * (2 * k + N - 1)) / (2 * N);
    poles.push({ re: w0 * Math.cos(theta), im: w0 * Math.sin(theta) });
  }
  return { poles, eps, w0 };
}

// Chebyshev Type I poles scaled to passband edge w_p with equiripple Amax (dB)
export function chebyshevPoles(N, wp = 1, Amax = 1) {
  const eps = Math.sqrt(Math.max(Math.pow(10, Amax / 10) - 1, 1e-9));
  const alpha = Math.asinh(1 / eps) / N;
  const poles = [];
  for (let k = 1; k <= N; k++) {
    const theta = (Math.PI * (2 * k - 1)) / (2 * N);
    poles.push({
      re: -wp * Math.sin(theta) * Math.sinh(alpha),
      im: wp * Math.cos(theta) * Math.cosh(alpha),
    });
  }
  // For even N, DC gain is 1 / sqrt(1 + eps^2) so ripple starts at -Amax
  const dcGain = N % 2 === 0 ? 1 / Math.sqrt(1 + eps * eps) : 1;
  return { poles, eps, dcGain, a: wp * Math.sinh(alpha), b: wp * Math.cosh(alpha) };
}

// Precomputed normalized Bessel poles (wc = 1 rad/s approx delay-normalized -> -3 dB aligned)
const BESSEL_POLES_RAW = {
  1: [[-1.0, 0]],
  2: [[-1.1016, 0.6360], [-1.1016, -0.6360]],
  3: [[-1.3227, 0], [-1.0474, 0.9993], [-1.0474, -0.9993]],
  4: [[-1.3701, 0.4102], [-1.3701, -0.4102], [-0.9952, 1.2571], [-0.9952, -1.2571]],
  5: [
    [-1.5023, 0],
    [-1.3809, 0.7179],
    [-1.3809, -0.7179],
    [-0.9577, 1.4711],
    [-0.9577, -1.4711],
  ],
  6: [
    [-1.5715, 0.3209],
    [-1.5715, -0.3209],
    [-1.3819, 0.9715],
    [-1.3819, -0.9715],
    [-0.9307, 1.6619],
    [-0.9307, -1.6619],
  ],
};

// Bessel poles scaled so |H(j*wp)| matches -3 dB at wp (when scaled by factor matching Amax=3dB)
export function besselPoles(N, wp = 1) {
  const raw = BESSEL_POLES_RAW[Math.min(Math.max(N, 1), 6)] || BESSEL_POLES_RAW[2];
  // Scale raw 1 rad/s (-3dB already normalized in table above)
  const poles = raw.map(([re, im]) => ({ re: re * wp, im: im * wp }));
  return { poles, dcGain: 1 };
}

// Compute Butterworth exact minimum order
export function butterworthOrder(wp, ws, Amax, Amin) {
  const eps = Math.sqrt(Math.pow(10, Amax / 10) - 1);
  const k = Math.sqrt(Math.pow(10, Amin / 10) - 1);
  const exact = Math.log10(k / eps) / Math.log10(ws / wp);
  return { exact, N: Math.max(1, Math.ceil(exact)), eps };
}

// Compute Chebyshev exact minimum order
export function chebyshevOrder(wp, ws, Amax, Amin) {
  const eps = Math.sqrt(Math.pow(10, Amax / 10) - 1);
  const k = Math.sqrt(Math.pow(10, Amin / 10) - 1);
  const exact = Math.acosh(k / eps) / Math.acosh(ws / wp);
  return { exact, N: Math.max(1, Math.ceil(exact)), eps };
}

// Sallen-Key 2nd-order LPF response H(j*w)
export function evalSallenKeyLPF(f, fc, df) {
  const u = f / fc;
  const gain0 = 3 - df; // 1 + R1/R2
  const num = [gain0, 0];
  const den = [1 - u * u, df * u];
  const h = cDiv(num, den);
  const mag = cAbs(h);
  return {
    mag,
    magDb: 20 * Math.log10(Math.max(mag, 1e-8)),
    phaseDeg: cArgDeg(h),
    gain0,
  };
}

// Sallen-Key 2nd-order HPF response H(j*w)
export function evalSallenKeyHPF(f, fc, df) {
  const u = f / fc;
  const gain0 = 3 - df;
  const num = [-gain0 * u * u, 0]; // magnitude same
  const den = [1 - u * u, df * u];
  const h = cDiv(num, den);
  const mag = cAbs(h);
  return {
    mag,
    magDb: 20 * Math.log10(Math.max(mag, 1e-8)),
    phaseDeg: cArgDeg(cDiv([gain0 * u * u, 0], den)),
    gain0,
  };
}

// Second-order Band-Pass Filter response
export function evalBPF(f, f0, Q, A0 = 1) {
  const u = f / f0;
  const num = [0, A0 * (u / Q)];
  const den = [1 - u * u, u / Q];
  const h = cDiv(num, den);
  const mag = cAbs(h);
  return {
    mag,
    magDb: 20 * Math.log10(Math.max(mag, 1e-8)),
    phaseDeg: cArgDeg(h),
  };
}

// Second-order Band-Stop (Notch) Filter response
export function evalBSF(f, f0, Q, A0 = 1) {
  const u = f / f0;
  const num = [A0 * (1 - u * u), 0];
  const den = [1 - u * u, u / Q];
  const h = cDiv(num, den);
  const mag = cAbs(h);
  return {
    mag,
    magDb: 20 * Math.log10(Math.max(mag, 1e-8)),
    phaseDeg: cArgDeg(h),
  };
}

// Format engineering numbers cleanly
export function fmtEng(val, unit = '', digits = 2) {
  if (!Number.isFinite(val)) return `—`;
  const abs = Math.abs(val);
  if (abs === 0) return `0 ${unit}`.trim();
  if (abs >= 1e9) return `${(val / 1e9).toFixed(digits)} G${unit}`.trim();
  if (abs >= 1e6) return `${(val / 1e6).toFixed(digits)} M${unit}`.trim();
  if (abs >= 1e3) return `${(val / 1e3).toFixed(digits)} k${unit}`.trim();
  if (abs >= 1) return `${val.toFixed(digits)} ${unit}`.trim();
  if (abs >= 1e-3) return `${(val * 1e3).toFixed(digits)} m${unit}`.trim();
  if (abs >= 1e-6) return `${(val * 1e6).toFixed(digits)} μ${unit}`.trim();
  if (abs >= 1e-9) return `${(val * 1e9).toFixed(digits)} n${unit}`.trim();
  return `${val.toExponential(digits)} ${unit}`.trim();
}

export const BUTTERWORTH_TABLE = [
  { order: 1, rollOff: -20, stages: [{ name: '1st Stage (1 pole)', df: null, ratio: 'Optional' }] },
  { order: 2, rollOff: -40, stages: [{ name: '1st Stage (2 poles)', df: 1.414, ratio: 'R1/R2 = 0.586' }] },
  {
    order: 3,
    rollOff: -60,
    stages: [
      { name: '1st Stage (2 poles)', df: 1.0, ratio: 'R1/R2 = 1.000' },
      { name: '2nd Stage (1 pole)', df: 1.0, ratio: 'R3/R4 = 1.000 (or Follower)' },
    ],
  },
  {
    order: 4,
    rollOff: -80,
    stages: [
      { name: '1st Stage (2 poles)', df: 1.848, ratio: 'R1/R2 = 0.152' },
      { name: '2nd Stage (2 poles)', df: 0.765, ratio: 'R3/R4 = 1.235' },
    ],
  },
  {
    order: 5,
    rollOff: -100,
    stages: [
      { name: '1st Stage (2 poles)', df: 1.0, ratio: 'R1/R2 = 1.000' },
      { name: '2nd Stage (2 poles)', df: 1.618, ratio: 'R3/R4 = 0.382' },
      { name: '3rd Stage (1 pole)', df: 0.618, ratio: 'R5/R6 = 1.382' },
    ],
  },
  {
    order: 6,
    rollOff: -120,
    stages: [
      { name: '1st Stage (2 poles)', df: 1.932, ratio: 'R1/R2 = 0.068' },
      { name: '2nd Stage (2 poles)', df: 1.414, ratio: 'R3/R4 = 0.586' },
      { name: '3rd Stage (2 poles)', df: 0.518, ratio: 'R5/R6 = 1.482' },
    ],
  },
];
