import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Sliders, Sparkles, Radio } from 'lucide-react';
import { SimSlider, SimMetric, BodeCanvas, SPlaneCanvas } from './SimPrimitives';
import {
  evalAllPole,
  butterworthPoles,
  chebyshevPoles,
  besselPoles,
  butterworthOrder,
  chebyshevOrder,
  evalSallenKeyLPF,
  evalSallenKeyHPF,
  evalBPF,
  evalBSF,
  fmtEng,
} from '../utils/filterMath';

function getPalette(theme) {
  const dark = theme === 'dark';
  return {
    butter: dark ? '#38bdf8' : '#2563eb',
    cheb: dark ? '#fbbf24' : '#d97706',
    bessel: dark ? '#4ade80' : '#059669',
    err: dark ? '#f87171' : '#dc2626',
    ref: dark ? '#94a3b8' : '#64748b',
    purple: dark ? '#a78bfa' : '#7c3aed',
  };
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

function PresetButton({ onClick, children, highlight = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold border cursor-pointer transition-colors"
      style={{
        background: highlight ? 'var(--priority-bg)' : 'var(--bg-surface)',
        color: highlight ? 'var(--priority-text)' : 'var(--accent-text)',
        borderColor: highlight ? 'var(--priority-border)' : 'var(--border-strong)',
      }}
    >
      {children}
    </button>
  );
}

function ToggleChip({ checked, color, label, onChange }) {
  return (
    <label
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer select-none transition-opacity"
      style={{
        background: 'var(--bg-subtle)',
        borderColor: checked ? color : 'var(--border-hairline)',
        color: 'var(--text-primary)',
        opacity: checked ? 1 : 0.55,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="accent-current cursor-pointer"
        style={{ accentColor: color }}
      />
      <span className="h-2 w-2 rounded-full shrink-0" style={{ background: color }} />
      <span>{label}</span>
    </label>
  );
}

/**
 * 5. Butterworth vs. Chebyshev vs. Bessel Bode & s-Plane Pole-Zero Lab
 */
export function ApproxSPlaneLab({ theme = 'light' }) {
  const [order, setOrder] = useState(4);
  const [fpK, setFpK] = useState(10); // kHz
  const [aMax, setAMax] = useState(1.0); // dB
  const [fsRatio, setFsRatio] = useState(1.5); // fs / fp
  const [aMin, setAMin] = useState(25); // dB
  const [showButter, setShowButter] = useState(true);
  const [showCheb, setShowCheb] = useState(true);
  const [showBessel, setShowBessel] = useState(true);

  const pal = useMemo(() => getPalette(theme), [theme]);

  const fp = fpK * 1e3;
  const fs = fp * fsRatio;

  const model = useMemo(() => {
    const butt = butterworthPoles(order, 1, aMax);
    const cheb = chebyshevPoles(order, 1, aMax);
    const bess = besselPoles(order, 1);
    const buttOrd = butterworthOrder(fp, fs, aMax, aMin);
    const chebOrd = chebyshevOrder(fp, fs, aMax, aMin);

    const buttAtFs = evalAllPole(butt.poles, fsRatio, 1).magDb;
    const chebAtFs = evalAllPole(cheb.poles, fsRatio, cheb.dcGain).magDb;
    const bessAtFs = evalAllPole(bess.poles, fsRatio, 1).magDb;

    const maxPoleMag = Math.max(
      1.3,
      butt.w0 * 1.12,
      cheb.b * 1.12,
      ...bess.poles.map((p) => Math.hypot(p.re, p.im) * 1.12)
    );

    return { butt, cheb, bess, buttOrd, chebOrd, buttAtFs, chebAtFs, bessAtFs, maxPoleMag };
  }, [order, fp, fs, fsRatio, aMax, aMin]);

  const curves = useMemo(() => {
    const list = [];
    if (showButter) {
      list.push({
        label: 'Butter.',
        color: pal.butter,
        width: 2.4,
        fn: (f) => evalAllPole(model.butt.poles, f / fp, 1).magDb,
      });
    }
    if (showCheb) {
      list.push({
        label: 'Cheb. I',
        color: pal.cheb,
        width: 2.3,
        fn: (f) => evalAllPole(model.cheb.poles, f / fp, model.cheb.dcGain).magDb,
      });
    }
    if (showBessel) {
      list.push({
        label: 'Bessel',
        color: pal.bessel,
        width: 2.1,
        dashed: true,
        fn: (f) => evalAllPole(model.bess.poles, f / fp, 1).magDb,
      });
    }
    return list;
  }, [showButter, showCheb, showBessel, pal, model, fp]);

  const poleSets = useMemo(() => {
    const list = [];
    if (showButter) list.push({ label: 'Butter.', color: pal.butter, poles: model.butt.poles });
    if (showCheb) list.push({ label: 'Cheb.', color: pal.cheb, poles: model.cheb.poles });
    if (showBessel) list.push({ label: 'Bessel', color: pal.bessel, poles: model.bess.poles });
    return list;
  }, [showButter, showCheb, showBessel, pal, model]);

  const fMin = Math.max(100, Math.pow(10, Math.floor(Math.log10(fp * 0.12))));
  const fMax = Math.pow(10, Math.ceil(Math.log10(fs * 3.5)));

  const markers = useMemo(
    () => [
      { f: fp, label: `fp ${fpK}k`, color: pal.butter },
      { f: fs, label: `fs ${(fs / 1000).toFixed(1)}k`, color: pal.err },
    ],
    [fp, fs, fpK, pal]
  );

  const loadLecturePreset = () => {
    setFpK(10);
    setFsRatio(1.5);
    setAMax(1.0);
    setAMin(25);
    setOrder(5);
    setShowButter(true);
    setShowCheb(true);
    setShowBessel(true);
  };

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Sparkles size={16} style={{ color: 'var(--priority-text)' }} />
            <span>Butterworth vs. Chebyshev vs. Bessel — Bode &amp; s-Plane Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Watch LHP poles migrate along the Butterworth circle (ω₀) and Chebyshev ellipse (a, b) as ripple and order change.
          </p>
        </div>
        <PresetButton highlight onClick={loadLecturePreset}>
          Load Lecture Ex.1 &amp; 2 (10k/15k, 1dB/25dB)
        </PresetButton>
      </div>

      {/* Curve Visibility Checkboxes */}
      <div className="flex flex-wrap items-center gap-2">
        <ToggleChip checked={showButter} color={pal.butter} label="Butterworth" onChange={setShowButter} />
        <ToggleChip checked={showCheb} color={pal.cheb} label="Chebyshev Type I" onChange={setShowCheb} />
        <ToggleChip checked={showBessel} color={pal.bessel} label="Bessel" onChange={setShowBessel} />
      </div>

      {/* Dual Synchronized Plots */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] font-mono px-0.5" style={{ color: 'var(--text-muted)' }}>
            <span>Bode Magnitude |H(jω)| (dB)</span>
            <span style={{ color: pal.err }}>Spec: ≤ −{aMin} dB at {(fs / 1000).toFixed(1)} kHz</span>
          </div>
          <BodeCanvas
            curves={curves}
            fMin={fMin}
            fMax={fMax}
            dbMin={-65}
            dbMax={5}
            markers={markers}
            height={240}
            theme={theme}
          />
        </div>

        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] font-mono px-0.5" style={{ color: 'var(--text-muted)' }}>
            <span>Normalized s-Plane (ω_p = 1)</span>
            <span>a={model.cheb.a.toFixed(2)}, b={model.cheb.b.toFixed(2)}</span>
          </div>
          <SPlaneCanvas
            poleSets={poleSets}
            radiusRef={showButter ? model.butt.w0 : null}
            ellipseRef={showCheb ? { a: model.cheb.a, b: model.cheb.b } : null}
            maxCoord={model.maxPoleMag}
            height={240}
            theme={theme}
          />
        </div>
      </div>

      {/* Stopband Spec Pass/Fail Summary */}
      <div
        className="rounded-lg px-3 py-2 text-xs border flex flex-wrap items-center gap-x-4 gap-y-1"
        style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
      >
        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
          At N = {order}, f_s = {(fs / 1000).toFixed(1)} kHz (target ≤ −{aMin} dB):
        </span>
        {showButter && (
          <span className="inline-flex items-center gap-1 font-mono" style={{ color: model.buttAtFs <= -aMin ? 'var(--success)' : 'var(--error)' }}>
            {model.buttAtFs <= -aMin ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
            Butt {model.buttAtFs.toFixed(1)} dB
          </span>
        )}
        {showCheb && (
          <span className="inline-flex items-center gap-1 font-mono" style={{ color: model.chebAtFs <= -aMin ? 'var(--success)' : 'var(--error)' }}>
            {model.chebAtFs <= -aMin ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
            Cheb {model.chebAtFs.toFixed(1)} dB
          </span>
        )}
        {showBessel && (
          <span className="inline-flex items-center gap-1 font-mono" style={{ color: model.bessAtFs <= -aMin ? 'var(--success)' : 'var(--text-muted)' }}>
            Bessel {model.bessAtFs.toFixed(1)} dB
          </span>
        )}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        <SimMetric
          label="Butt. N_min"
          value={`${model.buttOrd.N} (${model.buttOrd.exact.toFixed(2)})`}
          status={order >= model.buttOrd.N ? 'ok' : 'warn'}
        />
        <SimMetric
          label="Cheb. N_min"
          value={`${model.chebOrd.N} (${model.chebOrd.exact.toFixed(2)})`}
          status={order >= model.chebOrd.N ? 'ok' : 'warn'}
        />
        <SimMetric label="ε (Ripple)" value={model.butt.eps.toFixed(4)} />
        <SimMetric
          label="ω₀ (Butter.)"
          value={`${fmtEng(2 * Math.PI * fp * model.butt.w0, 'rad/s', 1)}`}
        />
        <SimMetric label="Roll-off" value={`−${20 * order} dB/dec`} />
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <SimSlider label="Filter Order N (plotted)" value={order} min={1} max={6} step={1} unit="" onChange={setOrder} />
        <SimSlider
          label="Passband Edge f_p"
          value={fpK}
          min={1}
          max={20}
          step={0.5}
          displayValue={`${fpK.toFixed(1)} kHz`}
          onChange={setFpK}
        />
        <SimSlider
          label="Passband Ripple A_max"
          value={aMax}
          min={0.5}
          max={3.0}
          step={0.1}
          displayValue={`${aMax.toFixed(1)} dB`}
          onChange={setAMax}
        />
        <SimSlider
          label="Stopband Edge f_s"
          value={fsRatio}
          min={1.2}
          max={4.0}
          step={0.05}
          displayValue={`${(fs / 1000).toFixed(1)} kHz (${fsRatio.toFixed(2)}×)`}
          onChange={setFsRatio}
        />
        <div className="sm:col-span-2">
          <SimSlider
            label="Stopband Attenuation A_min"
            value={aMin}
            min={15}
            max={60}
            step={1}
            unit=" dB"
            onChange={setAMin}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * 6. Sallen-Key LPF & HPF Interactive Lab
 */
export function SallenKeyLab({ theme = 'light' }) {
  const [mode, setMode] = useState('lpf');
  const [rK, setRK] = useState(10); // kΩ
  const [cNf, setCNf] = useState(10); // nF
  const [r1, setR1] = useState(5.86); // kΩ
  const [r2, setR2] = useState(10); // kΩ

  const pal = useMemo(() => getPalette(theme), [theme]);

  const metrics = useMemo(() => {
    const fc = 1 / (2 * Math.PI * (rK * 1e3) * (cNf * 1e-9));
    const ratio = r1 / r2;
    const df = 2 - ratio;
    const av = 1 + ratio;
    const unstable = df <= 0.0005;
    const q = unstable ? Infinity : 1 / df;
    const peaking = !unstable && df < 1.414;
    return { fc, ratio, df, av, q, unstable, peaking };
  }, [rK, cNf, r1, r2]);

  const evalFn = mode === 'lpf' ? evalSallenKeyLPF : evalSallenKeyHPF;

  const curves = useMemo(() => {
    const plotDf = Math.max(metrics.df, 0.04); // Keep curve finite at oscillation limit while showing sharp spike
    return [
      {
        label: `Current (DF=${metrics.df.toFixed(2)})`,
        color: metrics.unstable ? pal.err : pal.butter,
        width: 2.5,
        fn: (f) => evalFn(f, metrics.fc, plotDf).magDb,
      },
      {
        label: 'Butterworth Ref',
        color: pal.ref,
        width: 1.8,
        dashed: true,
        fn: (f) => evalFn(f, metrics.fc, 1.414).magDb,
      },
    ];
  }, [metrics, evalFn, pal]);

  const fMin = Math.max(10, Math.pow(10, Math.floor(Math.log10(metrics.fc / 25))));
  const fMax = Math.min(1e7, Math.pow(10, Math.ceil(Math.log10(metrics.fc * 25))));

  const markers = useMemo(
    () => [{ f: metrics.fc, label: `fc ${fmtEng(metrics.fc, 'Hz', 1)}`, color: pal.cheb }],
    [metrics.fc, pal]
  );

  const applyPreset = (targetRatio) => {
    setR2(10);
    setR1(Number((10 * targetRatio).toFixed(2)));
  };

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Sliders size={16} style={{ color: 'var(--accent)' }} />
            <span>Sallen-Key 2nd-Order {mode === 'lpf' ? 'LPF' : 'HPF'} Interactive Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Explore damping factor DF = 2 − R1/R2, passband gain A<sub>v</sub> = 1 + R1/R2, and the oscillation boundary at R1/R2 = 2.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <ModePill theme={theme} active={mode === 'lpf'} onClick={() => setMode('lpf')}>
            Low-Pass (LPF)
          </ModePill>
          <ModePill theme={theme} active={mode === 'hpf'} onClick={() => setMode('hpf')}>
            High-Pass (HPF)
          </ModePill>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        <PresetButton onClick={() => applyPreset(0.586)}>Butterworth (DF=1.414)</PresetButton>
        <PresetButton onClick={() => applyPreset(0.268)}>Bessel (DF=1.732)</PresetButton>
        <PresetButton onClick={() => applyPreset(1.235)}>Chebyshev Peak (DF=0.765)</PresetButton>
        <PresetButton highlight onClick={() => applyPreset(2.0)}>Oscillation Limit (DF→0)</PresetButton>
      </div>

      <BodeCanvas
        curves={curves}
        fMin={fMin}
        fMax={fMax}
        dbMin={-45}
        dbMax={metrics.unstable || metrics.df < 0.25 ? 40 : 25}
        markers={markers}
        height={240}
        theme={theme}
      />

      {/* Oscillation Warning Banner */}
      {metrics.unstable ? (
        <div
          className="rounded-lg px-3 py-2.5 border flex items-start gap-2 text-xs"
          style={{ background: 'var(--error-bg)', borderColor: 'var(--error-border)', color: 'var(--error)' }}
        >
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>
            <strong>CRITICAL — Oscillation Instability!</strong> With R1/R2 = {metrics.ratio.toFixed(2)} ≥ 2, damping factor{' '}
            <strong>DF = {metrics.df.toFixed(3)} ≤ 0</strong>. Poles cross into the Right-Half Plane (RHP) and the filter oscillates at{' '}
            <strong>{fmtEng(metrics.fc, 'Hz', 2)}</strong>!
          </span>
        </div>
      ) : metrics.peaking ? (
        <div
          className="rounded-lg px-3 py-2 border text-xs"
          style={{ background: 'var(--warn-bg)', borderColor: 'var(--warn-border)', color: 'var(--warn)' }}
        >
          <strong>Underdamped (Chebyshev-like peaking):</strong> DF = {metrics.df.toFixed(3)} &lt; 1.414 yields a sharper roll-off transition at the cost of a resonant hump near f<sub>c</sub>.
        </div>
      ) : null}

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SimMetric label="Cutoff f_c" value={fmtEng(metrics.fc, 'Hz', 2)} />
        <SimMetric
          label="Damping DF"
          value={metrics.df.toFixed(3)}
          status={metrics.unstable ? 'err' : metrics.peaking ? 'warn' : 'ok'}
        />
        <SimMetric label="Gain A_v" value={`${metrics.av.toFixed(2)} V/V`} />
        <SimMetric
          label="Quality Factor Q"
          value={metrics.unstable ? '∞ (Osc.)' : metrics.q.toFixed(3)}
          status={metrics.unstable ? 'err' : 'default'}
        />
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <SimSlider label="Equal Resistor R" value={rK} min={1} max={100} step={1} unit=" kΩ" onChange={setRK} />
        <SimSlider label="Equal Capacitor C" value={cNf} min={1} max={100} step={1} unit=" nF" onChange={setCNf} />
        <SimSlider
          label="Feedback Resistor R1"
          value={r1}
          min={0}
          max={30}
          step={0.05}
          displayValue={`${r1.toFixed(2)} kΩ`}
          onChange={setR1}
        />
        <SimSlider
          label="Ground Resistor R2"
          value={r2}
          min={1}
          max={20}
          step={0.5}
          displayValue={`${r2.toFixed(1)} kΩ`}
          onChange={setR2}
        />
      </div>
    </div>
  );
}

/**
 * 7. Multiple-Feedback (MFB) & State-Variable BPF / BSF (Notch) Lab
 */
export function MfbStateVarLab({ theme = 'light' }) {
  const [mode, setMode] = useState('mfb');

  // MFB BPF parameters
  const [mfbF0, setMfbF0] = useState(1000); // Hz
  const [mfbQ, setMfbQ] = useState(10);
  const [mfbA0, setMfbA0] = useState(10);
  const [mfbC, setMfbC] = useState(10); // nF

  // State-Variable BPF & Notch BSF parameters
  const [svR4, setSvR4] = useState(26.5); // kΩ (R4 = R7)
  const [svC, setSvC] = useState(100); // nF (C1 = C2)
  const [svR5, setSvR5] = useState(59); // kΩ
  const [svR6, setSvR6] = useState(1); // kΩ

  const pal = useMemo(() => getPalette(theme), [theme]);

  const mfb = useMemo(() => {
    const C = mfbC * 1e-9;
    const w0 = 2 * Math.PI * mfbF0;
    const r2 = mfbQ / (Math.PI * mfbF0 * C);
    const r1 = r2 / (2 * mfbA0);
    const limitA0 = 2 * mfbQ * mfbQ;
    const unrealizable = mfbA0 >= limitA0;
    const r3 = unrealizable ? NaN : mfbQ / (w0 * C * (limitA0 - mfbA0));
    const bw = mfbF0 / mfbQ;
    const fc1 = mfbF0 * (Math.sqrt(1 + 1 / (4 * mfbQ * mfbQ)) - 1 / (2 * mfbQ));
    const fc2 = mfbF0 * (Math.sqrt(1 + 1 / (4 * mfbQ * mfbQ)) + 1 / (2 * mfbQ));
    return { r1, r2, r3, limitA0, unrealizable, bw, fc1, fc2 };
  }, [mfbF0, mfbQ, mfbA0, mfbC]);

  const sv = useMemo(() => {
    const f0 = 1 / (2 * Math.PI * (svR4 * 1e3) * (svC * 1e-9));
    const q = (1 / 3) * (svR5 / svR6 + 1);
    const bw = f0 / q;
    const fc1 = f0 * (Math.sqrt(1 + 1 / (4 * q * q)) - 1 / (2 * q));
    const fc2 = f0 * (Math.sqrt(1 + 1 / (4 * q * q)) + 1 / (2 * q));
    return { f0, q, bw, fc1, fc2 };
  }, [svR4, svC, svR5, svR6]);

  const activeF0 = mode === 'mfb' ? mfbF0 : sv.f0;
  const activeFc1 = mode === 'mfb' ? mfb.fc1 : sv.fc1;
  const activeFc2 = mode === 'mfb' ? mfb.fc2 : sv.fc2;
  const activeQ = mode === 'mfb' ? mfbQ : sv.q;

  const curves = useMemo(() => {
    if (mode === 'mfb') {
      return [
        {
          label: `MFB BPF (A0=${mfbA0})`,
          color: mfb.unrealizable ? pal.err : pal.butter,
          width: 2.4,
          fn: (f) => evalBPF(f, mfbF0, mfbQ, mfbA0).magDb,
        },
      ];
    }
    if (mode === 'sv-bpf') {
      return [
        {
          label: `SV BPF (Q=${sv.q.toFixed(1)})`,
          color: pal.bessel,
          width: 2.4,
          fn: (f) => evalBPF(f, sv.f0, sv.q, sv.q).magDb,
        },
      ];
    }
    return [
      {
        label: `Notch BSF (f0=${sv.f0.toFixed(1)}Hz)`,
        color: pal.cheb,
        width: 2.5,
        fn: (f) => evalBSF(f, sv.f0, sv.q, 1).magDb,
      },
    ];
  }, [mode, mfbF0, mfbQ, mfbA0, mfb.unrealizable, sv, pal]);

  const dbMax = useMemo(() => {
    if (mode === 'sv-bsf') return 10;
    const peakGain = mode === 'mfb' ? mfbA0 : sv.q;
    return Math.max(20, Math.ceil((20 * Math.log10(Math.max(peakGain, 1)) + 6) / 10) * 10);
  }, [mode, mfbA0, sv.q]);

  const fMin = Math.max(5, Math.pow(10, Math.floor(Math.log10(activeF0 / 8))));
  const fMax = Math.min(2e6, Math.pow(10, Math.ceil(Math.log10(activeF0 * 8))));

  const markers = useMemo(() => {
    const narrow = activeFc2 / activeFc1 < 1.38;
    if (narrow) {
      return [{ f: activeF0, label: `f0 ${fmtEng(activeF0, 'Hz', 1)}`, color: pal.err }];
    }
    return [
      { f: activeFc1, label: 'fc1', color: pal.ref },
      { f: activeF0, label: 'f0', color: pal.err },
      { f: activeFc2, label: 'fc2', color: pal.ref },
    ];
  }, [activeFc1, activeF0, activeFc2, pal]);

  const loadNotch60 = () => {
    setMode('sv-bsf');
    setSvR4(26.5);
    setSvC(100);
    setSvR5(59);
    setSvR6(1);
  };

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Radio size={16} style={{ color: 'var(--accent)' }} />
            <span>MFB &amp; State-Variable BPF / Notch BSF Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Design exact component values, inspect f<sub>c1</sub>/f<sub>0</sub>/f<sub>c2</sub>, and test realizability limits.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <ModePill theme={theme} active={mode === 'mfb'} onClick={() => setMode('mfb')}>
            MFB Band-Pass
          </ModePill>
          <ModePill theme={theme} active={mode === 'sv-bpf'} onClick={() => setMode('sv-bpf')}>
            State-Var BPF
          </ModePill>
          <ModePill theme={theme} active={mode === 'sv-bsf'} onClick={() => setMode('sv-bsf')}>
            60 Hz Notch BSF
          </ModePill>
        </div>
      </div>

      {/* Mode Quick Presets */}
      <div className="flex flex-wrap gap-1.5">
        {mode === 'mfb' ? (
          <>
            <PresetButton onClick={() => { setMfbF0(1000); setMfbQ(10); setMfbA0(10); setMfbC(10); }}>
              Standard (1 kHz, Q=10, A0=10)
            </PresetButton>
            <PresetButton highlight onClick={() => { setMfbF0(1000); setMfbQ(2); setMfbA0(12); }}>
              Trigger Unrealizable (A0 ≥ 2Q²)
            </PresetButton>
          </>
        ) : (
          <>
            <PresetButton highlight onClick={loadNotch60}>
              60 Hz Hum-Rejection Notch
            </PresetButton>
            <PresetButton onClick={() => { setSvR4(15.9); setSvC(10); setSvR5(29); setSvR6(1); }}>
              1 kHz High-Q (Q=10)
            </PresetButton>
          </>
        )}
      </div>

      <BodeCanvas
        curves={curves}
        fMin={fMin}
        fMax={fMax}
        dbMin={-50}
        dbMax={dbMax}
        markers={markers}
        height={240}
        theme={theme}
      />

      {/* CRITICAL Red Banner for MFB Unrealizable */}
      {mode === 'mfb' && mfb.unrealizable && (
        <div
          className="rounded-lg px-3 py-2.5 border flex items-start gap-2 text-xs"
          style={{ background: 'var(--error-bg)', borderColor: 'var(--error-border)', color: 'var(--error)' }}
        >
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>
            <strong>CRITICAL — Physically Unrealizable MFB Design (R3 ≤ 0)!</strong> Center gain{' '}
            <strong>A₀ = {mfbA0} ≥ 2Q² = {mfb.limitA0.toFixed(1)}</strong> makes denominator{' '}
            <code>2Q² − A₀ ≤ 0</code>. Either increase Q or lower A₀ below {mfb.limitA0.toFixed(1)}!
          </span>
        </div>
      )}

      {/* KPI Tiles */}
      {mode === 'mfb' ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <SimMetric label="R1 = R2 / 2A₀" value={fmtEng(mfb.r1, 'Ω', 2)} />
            <SimMetric label="R2 = Q / πf₀C" value={fmtEng(mfb.r2, 'Ω', 2)} />
            <SimMetric
              label="R3 (Shunt)"
              value={mfb.unrealizable ? '≤ 0 Ω (Invalid)' : fmtEng(mfb.r3, 'Ω', 2)}
              status={mfb.unrealizable ? 'err' : 'ok'}
            />
            <SimMetric label="Max Gain 2Q²" value={`${mfb.limitA0.toFixed(1)}`} status={mfb.unrealizable ? 'err' : 'default'} />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <SimMetric label="Bandwidth BW" value={fmtEng(mfb.bw, 'Hz', 1)} />
            <SimMetric label="Lower f_c1" value={fmtEng(mfb.fc1, 'Hz', 1)} />
            <SimMetric label="Upper f_c2" value={fmtEng(mfb.fc2, 'Hz', 1)} />
          </div>
        </>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <SimMetric label="Center f₀" value={fmtEng(sv.f0, 'Hz', 2)} status="ok" />
          <SimMetric label="Q = (R5/R6+1)/3" value={activeQ.toFixed(2)} />
          <SimMetric label="Bandwidth BW" value={fmtEng(sv.bw, 'Hz', 2)} />
          <SimMetric
            label="f_c1 / f_c2"
            value={`${sv.fc1 < 100 ? sv.fc1.toFixed(1) : Math.round(sv.fc1)} / ${sv.fc2 < 100 ? sv.fc2.toFixed(1) : Math.round(sv.fc2)} Hz`}
          />
        </div>
      )}

      {/* Sliders */}
      {mode === 'mfb' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <SimSlider
            label="Center Frequency f₀"
            value={mfbF0}
            min={100}
            max={10000}
            step={50}
            displayValue={fmtEng(mfbF0, 'Hz', 2)}
            onChange={setMfbF0}
          />
          <SimSlider label="Quality Factor Q" value={mfbQ} min={1} max={25} step={0.5} onChange={setMfbQ} />
          <SimSlider label="Midband Gain A₀" value={mfbA0} min={0.5} max={50} step={0.5} onChange={setMfbA0} />
          <SimSlider label="Equal Capacitors C1=C2" value={mfbC} min={1} max={100} step={1} unit=" nF" onChange={setMfbC} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <SimSlider
            label="Integrator Resistor R4 = R7"
            value={svR4}
            min={1}
            max={50}
            step={0.1}
            displayValue={`${svR4.toFixed(1)} kΩ`}
            onChange={setSvR4}
          />
          <SimSlider label="Integrator Capacitor C1 = C2" value={svC} min={1} max={200} step={1} unit=" nF" onChange={setSvC} />
          <SimSlider label="Damping Resistor R5" value={svR5} min={1} max={200} step={1} unit=" kΩ" onChange={setSvR5} />
          <SimSlider
            label="Damping Resistor R6"
            value={svR6}
            min={1}
            max={20}
            step={0.5}
            displayValue={`${svR6.toFixed(1)} kΩ`}
            onChange={setSvR6}
          />
        </div>
      )}
    </div>
  );
}
