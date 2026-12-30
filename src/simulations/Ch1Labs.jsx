import { useMemo, useRef, useState } from 'react';
import { AlertTriangle, Activity, Waves, Zap } from 'lucide-react';
import { SimSlider, SimMetric, ScopeCanvas } from './SimPrimitives';
import { fmtEng } from '../utils/filterMath';

function getPalette(theme) {
  const dark = theme === 'dark';
  return {
    vin: dark ? '#38bdf8' : '#2563eb',
    vout: dark ? '#4ade80' : '#059669',
    warn: dark ? '#fbbf24' : '#d97706',
    err: dark ? '#f87171' : '#dc2626',
    muted: dark ? '#94a3b8' : '#64748b',
    purple: dark ? '#a78bfa' : '#7c3aed',
  };
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function ModePill({ active, theme, onClick, children }) {
  const activeText = theme === 'dark' ? '#0f172a' : '#ffffff';
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors whitespace-nowrap"
      style={{
        background: active ? 'var(--accent)' : 'var(--bg-subtle)',
        color: active ? activeText : 'var(--text-secondary)',
        borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
      }}
    >
      {children}
    </button>
  );
}

function PresetPill({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold border cursor-pointer transition-colors"
      style={{
        background: 'var(--bg-surface)',
        color: 'var(--accent-text)',
        borderColor: 'var(--border-strong)',
      }}
    >
      {children}
    </button>
  );
}

/**
 * 1. Inverting / Non-Inverting / Voltage Follower Op-Amp Lab
 */
export function InvNonInvLab({ speed = 1, showProbes = true, theme = 'light' }) {
  const [mode, setMode] = useState('inverting');
  const [r1, setR1] = useState(10); // kΩ
  const [rf, setRf] = useState(47); // kΩ
  const [vinPeak, setVinPeak] = useState(2.0); // V
  const [vsat, setVsat] = useState(12); // ±V

  const pal = useMemo(() => getPalette(theme), [theme]);

  const metrics = useMemo(() => {
    const av =
      mode === 'inverting' ? -rf / r1 : mode === 'non-inverting' ? 1 + rf / r1 : 1;
    const idealVout = Math.abs(av) * vinPeak;
    const clipped = idealVout > vsat + 1e-6;
    const actualVout = Math.min(idealVout, vsat);
    const iIn = mode === 'inverting' ? vinPeak / (r1 * 1e3) : 0;
    const iFeedback = mode === 'follower' ? 0 : vinPeak / (r1 * 1e3);
    return { av, idealVout, clipped, actualVout, iIn, iFeedback };
  }, [mode, r1, rf, vinPeak, vsat]);

  const yMax = Math.max(15, Math.ceil((vsat * 1.2) / 5) * 5);

  const traces = useMemo(
    () => [
      {
        label: 'Vin',
        color: pal.vin,
        width: 2.0,
        fn: (u, ph) => vinPeak * Math.sin(u * Math.PI * 4 + ph),
      },
      {
        label: 'Vout',
        color: metrics.clipped ? pal.err : pal.vout,
        width: 2.4,
        fn: (u, ph) => {
          const vin = vinPeak * Math.sin(u * Math.PI * 4 + ph);
          return clamp(metrics.av * vin, -vsat, vsat);
        },
      },
      {
        label: '±Vsat',
        color: pal.warn,
        width: 1.1,
        dashed: true,
        fn: () => vsat,
      },
      {
        label: '',
        color: pal.warn,
        width: 1.1,
        dashed: true,
        fn: () => -vsat,
      },
    ],
    [pal, vinPeak, metrics.av, metrics.clipped, vsat]
  );

  const flowStyle = {
    strokeDasharray: '5 5',
    animation: `labCurrentFlow ${Math.max(0.4, 1.4 / Math.max(speed, 0.25)).toFixed(2)}s linear infinite`,
  };

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <style>{`
        @keyframes labCurrentFlow {
          from { stroke-dashoffset: 20; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Activity size={16} style={{ color: 'var(--accent)' }} />
            <span>Op-Amp Linear Configurations &amp; Saturation Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Compare closed-loop gain, virtual ground/short, and output clipping at ±V<sub>sat</sub>.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <ModePill theme={theme} active={mode === 'inverting'} onClick={() => setMode('inverting')}>
            Inverting
          </ModePill>
          <ModePill theme={theme} active={mode === 'non-inverting'} onClick={() => setMode('non-inverting')}>
            Non-Inverting
          </ModePill>
          <ModePill theme={theme} active={mode === 'follower'} onClick={() => setMode('follower')}>
            Voltage Follower
          </ModePill>
        </div>
      </div>

      {/* Live Reactive Schematic */}
      <div
        className="rounded-xl border p-2 overflow-hidden"
        style={{ background: 'var(--schematic-bg)', borderColor: 'var(--border-hairline)' }}
      >
        <svg viewBox="0 0 460 170" className="w-full h-auto block max-w-full" role="img" aria-label="Interactive Op-Amp Schematic">
          {/* Op-Amp Triangle */}
          <polygon
            points="210,55 210,125 288,90"
            fill="var(--bg-surface)"
            stroke="var(--schematic-stroke)"
            strokeWidth="2.2"
          />
          {/* Supply rails */}
          <line x1="242" y1="69" x2="242" y2="38" stroke="var(--schematic-muted)" strokeWidth="1.3" />
          <text x="242" y="33" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill={pal.warn} fontWeight="700">
            +{vsat}V
          </text>
          <line x1="242" y1="111" x2="242" y2="142" stroke="var(--schematic-muted)" strokeWidth="1.3" />
          <text x="242" y="153" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill={pal.warn} fontWeight="700">
            −{vsat}V
          </text>

          {/* Polarity signs */}
          <text x="220" y="79" fontSize="13" fontWeight="700" fill="var(--schematic-label)" fontFamily="JetBrains Mono, monospace">−</text>
          <text x="220" y="110" fontSize="13" fontWeight="700" fill="var(--schematic-label)" fontFamily="JetBrains Mono, monospace">+</text>

          {/* Output wire */}
          <line
            x1="288"
            y1="90"
            x2="385"
            y2="90"
            stroke={metrics.clipped ? pal.err : 'var(--schematic-wire)'}
            strokeWidth="2.2"
          />
          <circle cx="388" cy="90" r="3.5" fill="var(--bg-surface)" stroke={metrics.clipped ? pal.err : pal.vout} strokeWidth="2" />
          <text x="396" y="86" fontSize="10.5" fontWeight="700" fill={metrics.clipped ? pal.err : pal.vout} fontFamily="JetBrains Mono, monospace">
            Vout
          </text>
          <text x="396" y="99" fontSize="9.5" fill="var(--schematic-muted)" fontFamily="JetBrains Mono, monospace">
            {metrics.av < 0 ? '−' : '+'}{metrics.actualVout.toFixed(2)}Vpk
          </text>

          {mode === 'inverting' && (
            <>
              {/* Vin -> R1 -> inverting node */}
              <circle cx="42" cy="74" r="3.5" fill="var(--bg-surface)" stroke={pal.vin} strokeWidth="2" />
              <text x="42" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={pal.vin} fontFamily="JetBrains Mono, monospace">
                Vin
              </text>
              <text x="42" y="90" textAnchor="middle" fontSize="9" fill="var(--schematic-muted)" fontFamily="JetBrains Mono, monospace">
                {vinPeak.toFixed(1)}Vpk
              </text>
              <line x1="46" y1="74" x2="96" y2="74" stroke="var(--schematic-wire)" strokeWidth="2" />
              <rect x="96" y="64" width="52" height="20" rx="3" fill="var(--bg-surface)" stroke="var(--schematic-stroke)" strokeWidth="1.8" />
              <text x="122" y="77.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--schematic-label)" fontFamily="JetBrains Mono, monospace">
                R1 {r1}k
              </text>
              <line x1="148" y1="74" x2="210" y2="74" stroke="var(--schematic-wire)" strokeWidth="2" />

              {/* Feedback Rf */}
              <circle cx="176" cy="74" r="3" fill="var(--schematic-accent)" />
              <polyline points="176,74 176,22 332,22 332,90" fill="none" stroke="var(--schematic-wire)" strokeWidth="2" />
              <circle cx="332" cy="90" r="3" fill="var(--schematic-accent)" />
              <rect x="226" y="12" width="58" height="20" rx="3" fill="var(--bg-surface)" stroke="var(--schematic-stroke)" strokeWidth="1.8" />
              <text x="255" y="25.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--schematic-label)" fontFamily="JetBrains Mono, monospace">
                Rf {rf}k
              </text>

              {/* Grounded non-inverting input */}
              <polyline points="210,106 176,106 176,132" fill="none" stroke="var(--schematic-wire)" strokeWidth="2" />
              <line x1="164" y1="132" x2="188" y2="132" stroke="var(--schematic-stroke)" strokeWidth="2" />
              <line x1="169" y1="137" x2="183" y2="137" stroke="var(--schematic-stroke)" strokeWidth="1.8" />
              <line x1="173" y1="142" x2="179" y2="142" stroke="var(--schematic-stroke)" strokeWidth="1.5" />

              {/* Animated current & probe */}
              {showProbes && (
                <>
                  <polyline points="50,74 172,74 172,22 326,22 326,86" fill="none" stroke={pal.vin} strokeWidth="2" opacity="0.8" style={flowStyle} />
                  <rect x="130" y="90" width="60" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
                  <text x="160" y="101" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent-text)" fontFamily="JetBrains Mono, monospace">
                    V− ≈ 0V
                  </text>
                  <text x="72" y="66" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={pal.vin} fontFamily="JetBrains Mono, monospace">
                    Iin →
                  </text>
                  <text x="298" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={pal.vin} fontFamily="JetBrains Mono, monospace">
                    If →
                  </text>
                </>
              )}
            </>
          )}

          {mode === 'non-inverting' && (
            <>
              {/* Vin directly to + */}
              <circle cx="42" cy="106" r="3.5" fill="var(--bg-surface)" stroke={pal.vin} strokeWidth="2" />
              <text x="42" y="93" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={pal.vin} fontFamily="JetBrains Mono, monospace">
                Vin
              </text>
              <text x="42" y="122" textAnchor="middle" fontSize="9" fill="var(--schematic-muted)" fontFamily="JetBrains Mono, monospace">
                {vinPeak.toFixed(1)}Vpk
              </text>
              <line x1="46" y1="106" x2="210" y2="106" stroke="var(--schematic-wire)" strokeWidth="2" />

              {/* R1 from inverting node to GND */}
              <line x1="210" y1="74" x2="138" y2="74" stroke="var(--schematic-wire)" strokeWidth="2" />
              <circle cx="162" cy="74" r="3" fill="var(--schematic-accent)" />
              <rect x="86" y="64" width="52" height="20" rx="3" fill="var(--bg-surface)" stroke="var(--schematic-stroke)" strokeWidth="1.8" />
              <text x="112" y="77.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--schematic-label)" fontFamily="JetBrains Mono, monospace">
                R1 {r1}k
              </text>
              <polyline points="86,74 70,74 70,132" fill="none" stroke="var(--schematic-wire)" strokeWidth="2" />
              <line x1="58" y1="132" x2="82" y2="132" stroke="var(--schematic-stroke)" strokeWidth="2" />
              <line x1="63" y1="137" x2="77" y2="137" stroke="var(--schematic-stroke)" strokeWidth="1.8" />
              <line x1="67" y1="142" x2="73" y2="142" stroke="var(--schematic-stroke)" strokeWidth="1.5" />

              {/* Feedback Rf */}
              <polyline points="162,74 162,22 332,22 332,90" fill="none" stroke="var(--schematic-wire)" strokeWidth="2" />
              <circle cx="332" cy="90" r="3" fill="var(--schematic-accent)" />
              <rect x="226" y="12" width="58" height="20" rx="3" fill="var(--bg-surface)" stroke="var(--schematic-stroke)" strokeWidth="1.8" />
              <text x="255" y="25.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--schematic-label)" fontFamily="JetBrains Mono, monospace">
                Rf {rf}k
              </text>

              {showProbes && (
                <>
                  <polyline points="326,86 326,22 162,22 162,74 70,74 70,126" fill="none" stroke={pal.vout} strokeWidth="2" opacity="0.75" style={flowStyle} />
                  <rect x="115" y="116" width="84" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
                  <text x="157" y="127" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent-text)" fontFamily="JetBrains Mono, monospace">
                    V− ≈ Vin · Iin ≈ 0
                  </text>
                  <text x="200" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={pal.vout} fontFamily="JetBrains Mono, monospace">
                    ← If = {fmtEng(metrics.iFeedback, 'A', 1)}
                  </text>
                </>
              )}
            </>
          )}

          {mode === 'follower' && (
            <>
              <circle cx="42" cy="106" r="3.5" fill="var(--bg-surface)" stroke={pal.vin} strokeWidth="2" />
              <text x="42" y="93" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={pal.vin} fontFamily="JetBrains Mono, monospace">
                Vin
              </text>
              <text x="42" y="122" textAnchor="middle" fontSize="9" fill="var(--schematic-muted)" fontFamily="JetBrains Mono, monospace">
                {vinPeak.toFixed(1)}Vpk
              </text>
              <line x1="46" y1="106" x2="210" y2="106" stroke="var(--schematic-wire)" strokeWidth="2" />
              {/* Direct short feedback */}
              <polyline points="210,74 166,74 166,22 332,22 332,90" fill="none" stroke="var(--schematic-wire)" strokeWidth="2.2" />
              <circle cx="332" cy="90" r="3" fill="var(--schematic-accent)" />
              <text x="250" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--schematic-label)" fontFamily="JetBrains Mono, monospace">
                Direct Feedback (Rf = 0)
              </text>
              {showProbes && (
                <>
                  <polyline points="326,86 326,22 170,22 170,74 206,74" fill="none" stroke={pal.vout} strokeWidth="1.8" opacity="0.7" style={flowStyle} />
                  <rect x="108" y="116" width="90" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
                  <text x="153" y="127" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent-text)" fontFamily="JetBrains Mono, monospace">
                    Vout = Vin · Av = +1
                  </text>
                </>
              )}
            </>
          )}
        </svg>
      </div>

      {/* Live Oscilloscope */}
      <ScopeCanvas
        traces={traces}
        height={215}
        yMax={yMax}
        xLabel="Time (2 cycles)"
        speed={speed}
        theme={theme}
      />

      {/* Saturation Alert */}
      {metrics.clipped && (
        <div
          className="rounded-lg px-3 py-2 border flex items-start gap-2 text-xs"
          style={{ background: 'var(--error-bg)', borderColor: 'var(--error-border)', color: 'var(--error)' }}
        >
          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
          <span>
            <strong>Output Clipped!</strong> Ideal peak <strong>{metrics.idealVout.toFixed(2)} V</strong> exceeds supply rail{' '}
            <strong>±{vsat} V</strong>. Reduce Vin or gain |A<sub>v</sub>| to restore linear operation.
          </span>
        </div>
      )}

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SimMetric
          label="Gain A_v"
          value={`${metrics.av >= 0 ? '+' : ''}${metrics.av.toFixed(2)} V/V`}
        />
        <SimMetric
          label="Peak Vout"
          value={`${metrics.actualVout.toFixed(2)} V${metrics.clipped ? ' (Clip)' : ''}`}
          status={metrics.clipped ? 'err' : 'ok'}
        />
        <SimMetric
          label="Input I_in"
          value={mode === 'inverting' ? fmtEng(metrics.iIn, 'A', 2) : '≈ 0 A'}
        />
        <SimMetric
          label="Status"
          value={metrics.clipped ? 'Clipped!' : 'Linear'}
          status={metrics.clipped ? 'err' : 'ok'}
        />
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        {mode !== 'follower' && (
          <>
            <SimSlider label="Input Resistor R1" value={r1} min={1} max={50} step={1} unit=" kΩ" onChange={setR1} />
            <SimSlider label="Feedback Resistor Rf" value={rf} min={1} max={100} step={1} unit=" kΩ" onChange={setRf} />
          </>
        )}
        <SimSlider
          label="Vin Peak Amplitude"
          value={vinPeak}
          min={0.2}
          max={12}
          step={0.1}
          displayValue={`${vinPeak.toFixed(1)} V`}
          onChange={setVinPeak}
        />
        <SimSlider
          label="Supply Rail ±Vsat"
          value={vsat}
          min={5}
          max={18}
          step={0.5}
          displayValue={`±${vsat.toFixed(1)} V`}
          onChange={setVsat}
        />
      </div>
    </div>
  );
}

/**
 * 2. Integrator & Differentiator Lab
 */
export function IntDiffLab({ speed = 1, theme = 'light' }) {
  const [mode, setMode] = useState('integrator');
  const [wave, setWave] = useState('square');
  const [rK, setRK] = useState(10); // kΩ
  const [cNf, setCNf] = useState(10); // nF
  const [freqK, setFreqK] = useState(1.5); // kHz
  const [vinPeak, setVinPeak] = useState(2.0); // V

  const pal = useMemo(() => getPalette(theme), [theme]);
  const V_RAIL = 13.0;

  const math = useMemo(() => {
    const R = rK * 1e3;
    const C = cNf * 1e-9;
    const tau = R * C;
    const fc = 1 / (2 * Math.PI * tau);
    const f = freqK * 1e3;
    const T = 1 / f;
    let idealPeak = 0;

    if (mode === 'integrator') {
      if (wave === 'square') idealPeak = (vinPeak * T) / (4 * tau);
      else if (wave === 'triangle') idealPeak = (vinPeak * T) / (8 * tau);
      else idealPeak = (vinPeak * fc) / f;
    } else {
      if (wave === 'triangle') idealPeak = 4 * vinPeak * f * tau;
      else if (wave === 'sine') idealPeak = (vinPeak * f) / fc;
      else idealPeak = Math.min(vinPeak * (tau / (T * 0.025)), 18); // spike height
    }
    const sat = idealPeak > V_RAIL;
    return { tau, fc, f, T, idealPeak, sat };
  }, [mode, wave, rK, cNf, freqK, vinPeak]);

  const evalVin = (theta) => {
    const p = ((theta / (2 * Math.PI)) % 1 + 1) % 1;
    if (wave === 'sine') return vinPeak * Math.sin(theta);
    if (wave === 'square') return p < 0.5 ? vinPeak : -vinPeak;
    // Triangle: 0 at 0 & 0.5, +Vp at 0.25, -Vp at 0.75
    if (p < 0.25) return 4 * vinPeak * p;
    if (p < 0.75) return vinPeak * (2 - 4 * p);
    return vinPeak * (4 * p - 4);
  };

  const evalVout = (theta) => {
    const p = ((theta / (2 * Math.PI)) % 1 + 1) % 1;
    const { tau, fc, f, T } = math;
    let v = 0;
    if (mode === 'integrator') {
      if (wave === 'square') {
        const pk = (vinPeak * T) / (4 * tau);
        v = p < 0.5 ? pk * (1 - 4 * p) : pk * (4 * p - 3);
      } else if (wave === 'triangle') {
        if (p < 0.25) {
          v = (T / tau) * (vinPeak / 8 - 2 * vinPeak * p * p);
        } else if (p < 0.75) {
          const x = p - 0.25;
          v = -(T / tau) * vinPeak * (x - 2 * x * x);
        } else {
          const x = p - 0.75;
          v = -(T / tau) * vinPeak * (2 * x * x - x);
        }
      } else {
        // -(1/RC) ∫ Vp sin(ωt) dt = +(Vp·fc/f) cos(ωt)
        v = ((vinPeak * fc) / f) * Math.cos(theta);
      }
    } else {
      if (wave === 'triangle') {
        const pk = 4 * vinPeak * f * tau;
        v = p < 0.25 || p >= 0.75 ? -pk : pk;
      } else if (wave === 'sine') {
        // -RC·d/dt(Vp sin ωt) = -(Vp·f/fc) cos(ωt)
        v = -((vinPeak * f) / fc) * Math.cos(theta);
      } else {
        // Practical differentiator spikes at rising (p=0) and falling (p=0.5) edges
        const d0 = Math.min(p, 1 - p);
        const dHalf = Math.abs(p - 0.5);
        const wEdge = 0.025;
        const amp = Math.min(18, vinPeak * (tau / (T * wEdge)));
        const spike0 = d0 < 0.15 ? -amp * Math.exp(-d0 / wEdge) : 0;
        const spikeH = dHalf < 0.15 ? amp * Math.exp(-dHalf / wEdge) : 0;
        v = spike0 + spikeH;
      }
    }
    return clamp(v, -V_RAIL, V_RAIL);
  };

  const yMax = useMemo(() => {
    const target = Math.max(vinPeak * 1.35, Math.min(math.idealPeak, V_RAIL) * 1.25);
    return Math.max(2, Math.min(16, Math.ceil(target)));
  }, [vinPeak, math.idealPeak]);

  const traces = useMemo(
    () => [
      {
        label: 'Vin',
        color: pal.vin,
        width: 1.9,
        fn: (u, ph) => evalVin(u * Math.PI * 4 + ph),
      },
      {
        label: 'Vout',
        color: math.sat ? pal.err : pal.vout,
        width: 2.4,
        fn: (u, ph) => evalVout(u * Math.PI * 4 + ph),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pal, mode, wave, rK, cNf, freqK, vinPeak, math]
  );

  const relationNote =
    mode === 'integrator'
      ? wave === 'square'
        ? 'Integrator converts Square → Triangle (ramps down on +Vin, up on −Vin).'
        : wave === 'triangle'
          ? 'Integrator converts Triangle → Parabolic wave (piecewise quadratic).'
          : 'Integrator shifts Sine → +cos (+90° phase lead) with gain f_c / f.'
      : wave === 'triangle'
        ? 'Differentiator converts Triangle → Square (constant slope → constant DC level).'
        : wave === 'sine'
          ? 'Differentiator shifts Sine → −cos (−90° phase lag) with gain f / f_c.'
          : 'Differentiator turns Square edges into sharp opposite-polarity spikes (±RC·ΔV/Δt).';

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Waves size={16} style={{ color: 'var(--accent)' }} />
            <span>Op-Amp Integrator &amp; Differentiator Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Inspect exact calculus-based waveform transforms and ±90° sinusoidal phase shift.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <ModePill theme={theme} active={mode === 'integrator'} onClick={() => setMode('integrator')}>
            Integrator
          </ModePill>
          <ModePill theme={theme} active={mode === 'differentiator'} onClick={() => setMode('differentiator')}>
            Differentiator
          </ModePill>
        </div>
      </div>

      {/* Input Waveform Selector */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          Input Wave:
        </span>
        {['square', 'triangle', 'sine'].map((w) => (
          <PresetPill key={w} onClick={() => setWave(w)}>
            <span style={{ opacity: wave === w ? 1 : 0.65, textDecoration: wave === w ? 'underline' : 'none' }}>
              {w[0].toUpperCase() + w.slice(1)}
            </span>
          </PresetPill>
        ))}
      </div>

      <ScopeCanvas
        traces={traces}
        height={225}
        yMax={yMax}
        xLabel={`Time (2 cycles · f = ${freqK.toFixed(1)} kHz)`}
        speed={speed}
        theme={theme}
      />

      <div
        className="rounded-lg px-3 py-2 text-xs border"
        style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
      >
        <strong style={{ color: 'var(--text-primary)' }}>Transform:</strong> {relationNote}{' '}
        {math.sat && (
          <span style={{ color: 'var(--error)', fontWeight: 700 }}>
            Output clamped at ±{V_RAIL} V rail!
          </span>
        )}
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SimMetric label="Time Constant τ" value={fmtEng(math.tau, 's', 2)} />
        <SimMetric label="Cutoff f_c" value={fmtEng(math.fc, 'Hz', 2)} />
        <SimMetric
          label="Peak Vout"
          value={`${Math.min(math.idealPeak, V_RAIL).toFixed(2)} V${math.sat ? ' (Sat)' : ''}`}
          status={math.sat ? 'warn' : 'ok'}
        />
        <SimMetric
          label={mode === 'integrator' ? 'Sine Gain f_c/f' : 'Sine Gain f/f_c'}
          value={(mode === 'integrator' ? math.fc / math.f : math.f / math.fc).toFixed(2)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <SimSlider label="Resistor R" value={rK} min={1} max={100} step={1} unit=" kΩ" onChange={setRK} />
        <SimSlider label="Capacitor C" value={cNf} min={1} max={100} step={1} unit=" nF" onChange={setCNf} />
        <SimSlider
          label="Input Frequency f"
          value={freqK}
          min={0.2}
          max={10}
          step={0.1}
          displayValue={`${freqK.toFixed(1)} kHz`}
          onChange={setFreqK}
        />
        <SimSlider
          label="Vin Peak Amplitude"
          value={vinPeak}
          min={0.5}
          max={10}
          step={0.5}
          displayValue={`${vinPeak.toFixed(1)} V`}
          onChange={setVinPeak}
        />
      </div>
    </div>
  );
}

/**
 * 3. Schmitt Trigger (Hysteresis) & Zener-Bounded Comparator Lab
 */
export function SchmittZenerLab({ speed = 1, theme = 'light' }) {
  const [mode, setMode] = useState('schmitt');
  const [r1, setR1] = useState(20); // kΩ feedback resistor
  const [r2, setR2] = useState(10); // kΩ to ground
  const [vsat, setVsat] = useState(12); // ±V
  const [vz, setVz] = useState(5.1); // Zener voltage
  const [vinPeak, setVinPeak] = useState(8); // V
  const [addNoise, setAddNoise] = useState(false);

  const pal = useMemo(() => getPalette(theme), [theme]);

  const params = useMemo(() => {
    const beta = r2 / (r1 + r2);
    const utp = beta * vsat;
    const ltp = -utp;
    const vh = utp - ltp;
    const zClamp = Math.min(vsat, vz + 0.7);
    return { beta, utp, ltp, vh, zClamp };
  }, [r1, r2, vsat, vz]);

  const evalVinAt = (u, ph) => {
    const th = u * Math.PI * 4 + ph;
    const base = vinPeak * Math.sin(th);
    if (!addNoise) return base;
    // Deterministic multi-tone ripple simulating EMI/pickup noise
    const noise =
      0.55 * Math.sin(th * 19 + 0.3) +
      0.38 * Math.sin(th * 37 + 1.1) +
      0.27 * Math.cos(th * 53);
    return base + noise;
  };

  // Cache one warm-started stateful hysteresis evaluation per animation frame
  const cacheRef = useRef({ key: '', out: [] });

  const getVoutSample = (u, ph) => {
    const key = `${ph.toFixed(4)}|${mode}|${r1}|${r2}|${vsat}|${vz}|${vinPeak}|${addNoise}`;
    if (cacheRef.current.key !== key) {
      const N = 300;
      const arr = new Array(N + 1);
      if (mode === 'schmitt') {
        let state = vsat; // +Vsat initially
        // Warm up 1 full cycle prior so left boundary is true steady state
        for (let i = -N; i <= N; i++) {
          const ui = i / N;
          const v = evalVinAt(ui, ph);
          if (v >= params.utp) state = -vsat;
          else if (v <= params.ltp) state = vsat;
          if (i >= 0) arr[i] = state;
        }
      } else {
        for (let i = 0; i <= N; i++) {
          const v = evalVinAt(i / N, ph);
          arr[i] = v >= 0 ? -params.zClamp : params.zClamp;
        }
      }
      cacheRef.current = { key, out: arr };
    }
    const idx = clamp(Math.round(u * 300), 0, 300);
    return cacheRef.current.out[idx] ?? 0;
  };

  const yMax = Math.max(10, Math.ceil((Math.max(vsat, vinPeak + (addNoise ? 1.5 : 0)) * 1.15) / 2) * 2);

  const traces = useMemo(() => {
    const thColor = pal.warn;
    return [
      {
        label: mode === 'schmitt' ? 'UTP/LTP' : '±(Vz+0.7)',
        color: thColor,
        width: 1.25,
        dashed: true,
        fn: () => (mode === 'schmitt' ? params.utp : params.zClamp),
      },
      {
        label: '',
        color: thColor,
        width: 1.25,
        dashed: true,
        fn: () => (mode === 'schmitt' ? params.ltp : -params.zClamp),
      },
      {
        label: 'Vin',
        color: pal.vin,
        width: 1.85,
        fn: (u, ph) => evalVinAt(u, ph),
      },
      {
        label: 'Vout',
        color: pal.vout,
        width: 2.4,
        fn: (u, ph) => getVoutSample(u, ph),
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pal, mode, params, vinPeak, addNoise, vsat, vz, r1, r2]);

  const neverTriggers = mode === 'schmitt' && vinPeak + (addNoise ? 1.2 : 0) < params.utp;

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Zap size={16} style={{ color: 'var(--accent)' }} />
            <span>Schmitt Trigger &amp; Zener-Bounded Comparator Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Toggle noise injection to see how hysteresis eliminates false zero-crossing chatter.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <ModePill theme={theme} active={mode === 'schmitt'} onClick={() => setMode('schmitt')}>
            Schmitt Trigger
          </ModePill>
          <ModePill theme={theme} active={mode === 'zener'} onClick={() => setMode('zener')}>
            Zener Comparator
          </ModePill>
        </div>
      </div>

      {/* Noise Toggle & Quick Zener Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setAddNoise((n) => !n)}
          className="px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors"
          style={{
            background: addNoise ? 'var(--warn-bg)' : 'var(--bg-subtle)',
            color: addNoise ? 'var(--warn)' : 'var(--text-secondary)',
            borderColor: addNoise ? 'var(--warn-border)' : 'var(--border-hairline)',
          }}
        >
          Noise Injection: {addNoise ? 'ON (~2.4 Vpp)' : 'OFF'}
        </button>

        {mode === 'zener' ? (
          <div className="flex flex-wrap gap-1.5">
            {[3.3, 5.1, 6.8].map((val) => (
              <PresetPill key={val} onClick={() => setVz(val)}>
                Vz={val}V
              </PresetPill>
            ))}
          </div>
        ) : (
          <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
            β = R2/(R1+R2) = {params.beta.toFixed(3)}
          </span>
        )}
      </div>

      <ScopeCanvas
        traces={traces}
        height={225}
        yMax={yMax}
        xLabel="Time (2 cycles · Inverting Topology)"
        speed={speed}
        theme={theme}
      />

      {addNoise && (
        <div
          className="rounded-lg px-3 py-2 text-xs border"
          style={{
            background: mode === 'schmitt' ? 'var(--success-bg)' : 'var(--error-bg)',
            borderColor: mode === 'schmitt' ? 'var(--success-border)' : 'var(--error-border)',
            color: mode === 'schmitt' ? 'var(--success)' : 'var(--error)',
          }}
        >
          {mode === 'schmitt' ? (
            <>
              <strong>Clean Switching!</strong> Hysteresis band{' '}
              <strong>V_H = {params.vh.toFixed(2)} V</strong> traps the pickup noise so V<sub>out</sub> switches cleanly once per crossing.
            </>
          ) : (
            <>
              <strong>False Chatter Detected!</strong> Without positive-feedback hysteresis, noise near 0 V triggers multiple rapid output glitches.
            </>
          )}
        </div>
      )}

      {neverTriggers && (
        <div
          className="rounded-lg px-3 py-2 text-xs border"
          style={{ background: 'var(--warn-bg)', borderColor: 'var(--warn-border)', color: 'var(--warn)' }}
        >
          <strong>Note:</strong> Vin peak ({vinPeak.toFixed(1)} V) is below UTP ({params.utp.toFixed(2)} V), so the Schmitt trigger stays latched. Increase Vin or R1.
        </div>
      )}

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {mode === 'schmitt' ? (
          <>
            <SimMetric label="UTP (+Vth)" value={`+${params.utp.toFixed(2)} V`} status="warn" />
            <SimMetric label="LTP (−Vth)" value={`${params.ltp.toFixed(2)} V`} status="warn" />
            <SimMetric label="Hysteresis V_H" value={`${params.vh.toFixed(2)} V`} status="ok" />
            <SimMetric label="Output Levels" value={`±${vsat.toFixed(1)} V`} />
          </>
        ) : (
          <>
            <SimMetric label="+Vout Clamp" value={`+${params.zClamp.toFixed(2)} V`} status="ok" />
            <SimMetric label="−Vout Clamp" value={`−${params.zClamp.toFixed(2)} V`} status="ok" />
            <SimMetric label="Forward Drop Vf" value="0.70 V" />
            <SimMetric
              label="Noise Immunity"
              value={addNoise ? 'Chatter!' : 'None (V_H=0)'}
              status={addNoise ? 'err' : 'warn'}
            />
          </>
        )}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        {mode === 'schmitt' ? (
          <>
            <SimSlider label="Feedback Resistor R1" value={r1} min={1} max={50} step={1} unit=" kΩ" onChange={setR1} />
            <SimSlider label="Ground Resistor R2" value={r2} min={1} max={50} step={1} unit=" kΩ" onChange={setR2} />
            <SimSlider label="Saturation Rail ±Vsat" value={vsat} min={5} max={18} step={0.5} displayValue={`±${vsat.toFixed(1)} V`} onChange={setVsat} />
          </>
        ) : (
          <>
            <SimSlider label="Zener Breakdown Vz" value={vz} min={2.4} max={12} step={0.1} displayValue={`${vz.toFixed(1)} V`} onChange={setVz} />
            <SimSlider label="Op-Amp Rail ±Vsat" value={vsat} min={10} max={18} step={0.5} displayValue={`±${vsat.toFixed(1)} V`} onChange={setVsat} />
          </>
        )}
        <SimSlider label="Vin Peak Amplitude" value={vinPeak} min={1} max={15} step={0.5} displayValue={`${vinPeak.toFixed(1)} V`} onChange={setVinPeak} />
      </div>
    </div>
  );
}

/**
 * 4. Op-Amp Slew Rate Distortion Lab
 */
export function SlewRateLab({ speed = 1, theme = 'light' }) {
  const [sr, setSr] = useState(0.5); // V/μs (741 default!)
  const [vp, setVp] = useState(5.0); // V
  const [freqK, setFreqK] = useState(40); // kHz

  const pal = useMemo(() => getPalette(theme), [theme]);

  const analysis = useMemo(() => {
    const f = freqK * 1e3;
    const reqSR = (2 * Math.PI * f * vp) / 1e6; // V/μs
    const fMaxK = (sr * 1e6) / (2 * Math.PI * vp) / 1e3; // kHz
    const distorted = reqSR > sr;

    // Precompute exact steady-state slew-rate limited periodic waveform (512 samples/cycle)
    const samples = 512;
    const T = 1 / f;
    const dt = T / samples;
    const maxStep = sr * 1e6 * dt;
    let y = 0;
    // Warm up 2 cycles to eliminate transient startup offset
    for (let i = 0; i < samples * 2; i++) {
      const target = vp * Math.sin((2 * Math.PI * i) / samples);
      y += clamp(target - y, -maxStep, maxStep);
    }
    const waveOut = new Float32Array(samples);
    let actualPeak = 0;
    for (let i = 0; i < samples; i++) {
      const target = vp * Math.sin((2 * Math.PI * i) / samples);
      y += clamp(target - y, -maxStep, maxStep);
      waveOut[i] = y;
      if (Math.abs(y) > actualPeak) actualPeak = Math.abs(y);
    }

    return { reqSR, fMaxK, distorted, waveOut, actualPeak, samples };
  }, [sr, vp, freqK]);

  const yMax = Math.max(2, Math.ceil(vp * 1.25));

  const traces = useMemo(
    () => [
      {
        label: 'Ideal Sine',
        color: pal.vin,
        width: 1.7,
        dashed: true,
        fn: (u, ph) => vp * Math.sin(u * Math.PI * 4 + ph),
      },
      {
        label: analysis.distorted ? 'Slew-Limited' : 'Vout',
        color: analysis.distorted ? pal.err : pal.vout,
        width: 2.5,
        fn: (u, ph) => {
          const theta = u * Math.PI * 4 + ph;
          const p = ((theta / (2 * Math.PI)) % 1 + 1) % 1;
          const idx = Math.floor(p * analysis.samples) % analysis.samples;
          return analysis.waveOut[idx];
        },
      },
    ],
    [pal, vp, analysis]
  );

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Activity size={16} style={{ color: 'var(--accent)' }} />
            <span>Op-Amp Slew Rate &amp; Triangle-Wave Distortion Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Push frequency f past f<sub>max</sub> = SR / (2πV<sub>p</sub>) to watch a sine wave morph into a triangle wave.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <PresetPill onClick={() => setSr(0.5)}>741 (0.5 V/μs)</PresetPill>
          <PresetPill onClick={() => setSr(13)}>LF351 (13 V/μs)</PresetPill>
          <PresetPill onClick={() => { setSr(0.5); setVp(5); setFreqK(40); }}>Reset</PresetPill>
        </div>
      </div>

      <ScopeCanvas
        traces={traces}
        height={225}
        yMax={yMax}
        xLabel={`Time (2 cycles · f = ${freqK} kHz, T = ${(1000 / freqK).toFixed(1)} μs)`}
        speed={speed}
        theme={theme}
      />

      {analysis.distorted && (
        <div
          className="rounded-lg px-3 py-2 border flex items-start gap-2 text-xs"
          style={{ background: 'var(--error-bg)', borderColor: 'var(--error-border)', color: 'var(--error)' }}
        >
          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
          <span>
            <strong>Slew-Rate Distortion!</strong> Slope 2πfV<sub>p</sub> = <strong>{analysis.reqSR.toFixed(2)} V/μs</strong> exceeds SR ={' '}
            <strong>{sr.toFixed(1)} V/μs</strong>. Output peak shrinks from {vp.toFixed(1)} V to{' '}
            <strong>{analysis.actualPeak.toFixed(2)} V</strong> with triangular slopes.
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SimMetric
          label="Max Freq f_max"
          value={analysis.fMaxK >= 1000 ? `${(analysis.fMaxK / 1000).toFixed(2)} MHz` : `${analysis.fMaxK.toFixed(1)} kHz`}
        />
        <SimMetric
          label="Required SR"
          value={`${analysis.reqSR.toFixed(2)} V/μs`}
          status={analysis.distorted ? 'err' : 'ok'}
        />
        <SimMetric label="Output Peak" value={`${analysis.actualPeak.toFixed(2)} V`} />
        <SimMetric
          label="Signal Status"
          value={analysis.distorted ? 'Slew-Distorted' : 'Clean'}
          status={analysis.distorted ? 'err' : 'ok'}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <SimSlider
          label="Op-Amp Slew Rate (SR)"
          value={sr}
          min={0.2}
          max={20}
          step={0.1}
          displayValue={`${sr.toFixed(1)} V/μs`}
          onChange={setSr}
        />
        <SimSlider
          label="Peak Amplitude Vp"
          value={vp}
          min={0.5}
          max={12}
          step={0.5}
          displayValue={`${vp.toFixed(1)} V`}
          onChange={setVp}
        />
        <div className="sm:col-span-2">
          <SimSlider
            label="Input Frequency f"
            value={freqK}
            min={1}
            max={200}
            step={1}
            unit=" kHz"
            onChange={setFreqK}
          />
        </div>
      </div>
    </div>
  );
}
