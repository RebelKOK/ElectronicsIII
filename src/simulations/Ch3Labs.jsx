import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Cpu, RadioTower, TrendingUp } from 'lucide-react';
import { SimSlider, SimMetric, ScopeCanvas, BodeCanvas } from './SimPrimitives';
import { fmtEng } from '../utils/filterMath';

function getPalette(theme) {
  const dark = theme === 'dark';
  return {
    primary: dark ? '#38bdf8' : '#2563eb',
    secondary: dark ? '#4ade80' : '#059669',
    warn: dark ? '#fbbf24' : '#d97706',
    err: dark ? '#f87171' : '#dc2626',
    purple: dark ? '#a78bfa' : '#7c3aed',
    muted: dark ? '#94a3b8' : '#64748b',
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
 * 8. AD622 Instrumentation Amplifier Lab
 */
export function InstAmpLab({ theme = 'light' }) {
  const [arch, setArch] = useState('ad622'); // 'ad622' (50.5k) | 'discrete' (2R=20k)
  // Log slider 0..100 -> 100 Ω .. 50 kΩ
  const [rgPos, setRgPos] = useState(40.5); // ~1.25 kΩ -> high-ish gain fun default
  const [rgOpen, setRgOpen] = useState(false);
  const [vin1Mv, setVin1Mv] = useState(15); // mV
  const [vin2Mv, setVin2Mv] = useState(-10); // mV

  const pal = useMemo(() => getPalette(theme), [theme]);
  const GBW = 1e6; // 1 MHz typical op-amp GBW
  const VSAT = 13.5; // ±13.5 V rail saturation on ±15 V supply

  const rgOhms = useMemo(() => {
    if (rgOpen) return Infinity;
    return 100 * Math.pow(500, rgPos / 100); // 100 Ω to 50 kΩ
  }, [rgPos, rgOpen]);

  const setRgExact = (ohms) => {
    if (!Number.isFinite(ohms)) {
      setRgOpen(true);
      return;
    }
    setRgOpen(false);
    const pos = (Math.log(ohms / 100) / Math.log(500)) * 100;
    setRgPos(clamp(pos, 0, 100));
  };

  const metrics = useMemo(() => {
    const rInt = arch === 'ad622' ? 50500 : 20000;
    const acl = Number.isFinite(rgOhms) ? 1 + rInt / rgOhms : 1;
    const vDiffMv = vin1Mv - vin2Mv;
    const idealVout = acl * (vDiffMv / 1000);
    const saturated = Math.abs(idealVout) > VSAT;
    const actualVout = clamp(idealVout, -VSAT, VSAT);
    const bw = GBW / acl;
    const aclDb = 20 * Math.log10(acl);
    return { rInt, acl, aclDb, vDiffMv, idealVout, saturated, actualVout, bw };
  }, [arch, rgOhms, vin1Mv, vin2Mv]);

  const curves = useMemo(
    () => [
      {
        label: 'A_cl(f)',
        color: metrics.saturated ? pal.err : pal.primary,
        width: 2.5,
        fn: (f) => 20 * Math.log10(metrics.acl / Math.sqrt(1 + Math.pow(f / metrics.bw, 2))),
      },
      {
        label: 'GBW = 1 MHz',
        color: pal.muted,
        width: 1.6,
        dashed: true,
        fn: (f) => 20 * Math.log10(GBW / f),
      },
    ],
    [metrics.acl, metrics.bw, metrics.saturated, pal]
  );

  const markers = useMemo(
    () => [{ f: metrics.bw, label: `BW ${fmtEng(metrics.bw, 'Hz', 1)}`, color: pal.warn }],
    [metrics.bw, pal]
  );

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <Cpu size={16} style={{ color: 'var(--accent)' }} />
            <span>AD622 &amp; 3-Op-Amp Instrumentation Amplifier Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Single-resistor gain tuning R<sub>G</sub> and the exact Gain-Bandwidth (GBW = 1 MHz) trade-off.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <ModePill theme={theme} active={arch === 'ad622'} onClick={() => setArch('ad622')}>
            AD622 (50.5 kΩ)
          </ModePill>
          <ModePill theme={theme} active={arch === 'discrete'} onClick={() => setArch('discrete')}>
            Discrete 3-Op (20 kΩ)
          </ModePill>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        <PresetPill onClick={() => { setArch('ad622'); setRgExact(510); }}>AD622 G≈100 (510 Ω)</PresetPill>
        <PresetPill onClick={() => { setArch('ad622'); setRgExact(5611); }}>AD622 G=10 (5.61 kΩ)</PresetPill>
        <PresetPill onClick={() => setRgExact(Infinity)}>G=1 (R_G Open)</PresetPill>
        <PresetPill onClick={() => { setArch('discrete'); setRgExact(2000); }}>3-Op G=11 (2 kΩ)</PresetPill>
      </div>

      {/* Bode Gain-BW Tradeoff */}
      <BodeCanvas
        curves={curves}
        fMin={10}
        fMax={10000000}
        dbMin={-10}
        dbMax={62}
        markers={markers}
        height={230}
        theme={theme}
      />

      {metrics.saturated && (
        <div
          className="rounded-lg px-3 py-2 border flex items-start gap-2 text-xs"
          style={{ background: 'var(--error-bg)', borderColor: 'var(--error-border)', color: 'var(--error)' }}
        >
          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
          <span>
            <strong>Output Saturated!</strong> Ideal V<sub>out</sub> ={' '}
            <strong>{metrics.idealVout.toFixed(2)} V</strong> exceeds ±{VSAT} V supply swing. Increase R<sub>G</sub> or reduce V<sub>diff</sub>.
          </span>
        </div>
      )}

      {/* Formula Bar */}
      <div
        className="rounded-lg px-3 py-2 text-xs font-mono border flex flex-wrap items-center justify-between gap-2"
        style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
      >
        <span>
          A_cl = 1 + {arch === 'ad622' ? '50.5 kΩ' : '20 kΩ'} / R_G ={' '}
          <strong style={{ color: 'var(--text-primary)' }}>{metrics.acl.toFixed(2)}</strong> ({metrics.aclDb.toFixed(1)} dB)
        </span>
        <span>
          V_out = A_cl · (V_in1 − V_in2)
        </span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SimMetric label="Gain A_cl" value={`${metrics.acl.toFixed(2)} V/V`} />
        <SimMetric label="V_diff (1−2)" value={`${metrics.vDiffMv >= 0 ? '+' : ''}${metrics.vDiffMv.toFixed(0)} mV`} />
        <SimMetric
          label="Output V_out"
          value={`${metrics.actualVout >= 0 ? '+' : ''}${metrics.actualVout.toFixed(2)} V${metrics.saturated ? '!' : ''}`}
          status={metrics.saturated ? 'err' : 'ok'}
        />
        <SimMetric label="Closed-Loop BW" value={fmtEng(metrics.bw, 'Hz', 2)} />
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <div className="sm:col-span-2">
          <SimSlider
            label="Gain Resistor R_G (log scale: 100 Ω – 50 kΩ)"
            value={rgPos}
            min={0}
            max={100}
            step={0.5}
            displayValue={rgOpen ? '∞ Ω (Open)' : fmtEng(rgOhms, 'Ω', 2)}
            onChange={(val) => {
              setRgOpen(false);
              setRgPos(val);
            }}
          />
        </div>
        <SimSlider
          label="Input V_in1 (+)"
          value={vin1Mv}
          min={-50}
          max={50}
          step={1}
          displayValue={`${vin1Mv >= 0 ? '+' : ''}${vin1Mv} mV`}
          onChange={setVin1Mv}
        />
        <SimSlider
          label="Input V_in2 (−)"
          value={vin2Mv}
          min={-50}
          max={50}
          step={1}
          displayValue={`${vin2Mv >= 0 ? '+' : ''}${vin2Mv} mV`}
          onChange={setVin2Mv}
        />
      </div>
    </div>
  );
}

/**
 * 9. LM13700 OTA Amplitude Modulator Lab
 */
export function OtaAmLab({ speed = 1, theme = 'light' }) {
  const [kConst, setKConst] = useState(19.2); // V^-1 (LM13700 @ room temp)
  const [rlK, setRlK] = useState(10); // kΩ
  const [iBiasUa, setIBiasUa] = useState(200); // μA
  const [modDepth, setModDepth] = useState(60); // %
  const [carrierRatio, setCarrierRatio] = useState(12); // fc / fm

  const pal = useMemo(() => getPalette(theme), [theme]);
  const VC_PEAK = 0.05; // 50 mVpk carrier (linear OTA differential range)
  const VSAT = 13.5;

  const metrics = useMemo(() => {
    const gm = kConst * (iBiasUa * 1e-6); // Siemens
    const avCarrier = gm * (rlK * 1e3);
    const carrierOutPk = avCarrier * VC_PEAK;
    const m = modDepth / 100;
    const peakVout = carrierOutPk * (1 + m);
    const sat = peakVout > VSAT;
    return { gm, avCarrier, carrierOutPk, m, peakVout, sat };
  }, [kConst, rlK, iBiasUa, modDepth]);

  const yMaxOut = Math.max(2, Math.min(15, Math.ceil(metrics.peakVout * 1.2)));

  const amTraces = useMemo(
    () => [
      {
        label: 'AM v_out',
        color: metrics.sat ? pal.err : pal.primary,
        width: 1.9,
        fn: (u, ph) => {
          const tm = u * Math.PI * 2 + ph * 0.45;
          const env = metrics.carrierOutPk * (1 + metrics.m * Math.sin(tm));
          return clamp(env * Math.sin(carrierRatio * tm), -VSAT, VSAT);
        },
      },
      {
        label: 'Envelope',
        color: pal.warn,
        width: 1.4,
        dashed: true,
        fn: (u, ph) => {
          const tm = u * Math.PI * 2 + ph * 0.45;
          return clamp(metrics.carrierOutPk * (1 + metrics.m * Math.sin(tm)), -VSAT, VSAT);
        },
      },
      {
        label: '',
        color: pal.warn,
        width: 1.4,
        dashed: true,
        fn: (u, ph) => {
          const tm = u * Math.PI * 2 + ph * 0.45;
          return clamp(-metrics.carrierOutPk * (1 + metrics.m * Math.sin(tm)), -VSAT, VSAT);
        },
      },
    ],
    [pal, metrics, carrierRatio]
  );

  const inputTraces = useMemo(
    () => [
      {
        label: 'Modulating (I_BIAS)',
        color: pal.secondary,
        width: 2.1,
        fn: (u, ph) => {
          const tm = u * Math.PI * 2 + ph * 0.45;
          return 0.75 * metrics.m * Math.sin(tm);
        },
      },
      {
        label: 'Carrier (50mV)',
        color: pal.purple,
        width: 1.35,
        fn: (u, ph) => {
          const tm = u * Math.PI * 2 + ph * 0.45;
          return 0.65 * Math.sin(carrierRatio * tm);
        },
      },
    ],
    [pal, metrics.m, carrierRatio]
  );

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <RadioTower size={16} style={{ color: 'var(--accent)' }} />
            <span>LM13700 OTA Amplitude Modulator Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Transconductance g<sub>m</sub> = K·I<sub>BIAS</sub> directly modulates carrier gain A<sub>v</sub> = g<sub>m</sub>·R<sub>L</sub> (v<sub>c</sub> = 50 mV<sub>pk</sub>).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <PresetPill onClick={() => { setKConst(19.2); setRlK(10); setIBiasUa(200); setModDepth(60); }}>
            60% AM (Default)
          </PresetPill>
          <PresetPill onClick={() => setModDepth(100)}>100% AM</PresetPill>
          <PresetPill onClick={() => setModDepth(0)}>Unmodulated (0%)</PresetPill>
        </div>
      </div>

      {/* AM Output Scope */}
      <div className="space-y-2.5">
        <ScopeCanvas
          traces={amTraces}
          height={200}
          yMax={yMaxOut}
          xLabel="Output AM Envelope v_out(t) = K·I_BIAS(t)·R_L·v_c(t)"
          speed={speed}
          theme={theme}
        />
        <ScopeCanvas
          traces={inputTraces}
          height={120}
          yMax={1}
          xLabel={`Normalized Inputs (Carrier ratio fc/fm = ${carrierRatio}×)`}
          speed={speed}
          theme={theme}
        />
      </div>

      {metrics.sat && (
        <div
          className="rounded-lg px-3 py-2 border flex items-start gap-2 text-xs"
          style={{ background: 'var(--error-bg)', borderColor: 'var(--error-border)', color: 'var(--error)' }}
        >
          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
          <span>
            <strong>Envelope Clipped!</strong> Peak AM swing <strong>{metrics.peakVout.toFixed(2)} V</strong> exceeds ±{VSAT} V. Lower I<sub>BIAS</sub>, R<sub>L</sub>, or modulation depth m.
          </span>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SimMetric label="g_m = K·I_BIAS" value={fmtEng(metrics.gm, 'S', 2)} />
        <SimMetric label="Carrier Gain A_v" value={`${metrics.avCarrier.toFixed(1)} V/V`} />
        <SimMetric
          label="Peak V_out"
          value={`${Math.min(metrics.peakVout, VSAT).toFixed(2)} V${metrics.sat ? ' (Clip)' : ''}`}
          status={metrics.sat ? 'err' : 'ok'}
        />
        <SimMetric label="Modulation m" value={`${modDepth}%`} status={modDepth === 100 ? 'warn' : 'default'} />
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <SimSlider
          label="Constant K (LM13700 ≈ 19.2 V⁻¹)"
          value={kConst}
          min={15}
          max={22}
          step={0.1}
          displayValue={`${kConst.toFixed(1)} V⁻¹`}
          onChange={setKConst}
        />
        <SimSlider
          label="Load Resistor R_L"
          value={rlK}
          min={1}
          max={20}
          step={0.5}
          displayValue={`${rlK.toFixed(1)} kΩ`}
          onChange={setRlK}
        />
        <SimSlider label="DC Bias Current I_BIAS" value={iBiasUa} min={50} max={500} step={10} unit=" μA" onChange={setIBiasUa} />
        <SimSlider label="Modulation Depth m" value={modDepth} min={0} max={100} step={1} unit="%" onChange={setModDepth} />
        <div className="sm:col-span-2">
          <SimSlider
            label="Carrier Frequency Ratio (f_c / f_m)"
            value={carrierRatio}
            min={6}
            max={24}
            step={1}
            unit="×"
            onChange={setCarrierRatio}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * 10. Diode / BJT Log & Antilog Transfer Curve Lab
 */
export function LogAntilogLab({ theme = 'light' }) {
  const [mode, setMode] = useState('diode-log'); // 'diode-log' | 'bjt-log' | 'bjt-antilog'
  const [rK, setRK] = useState(100); // kΩ (R1 for log, Rf for antilog)
  const [iSatNa, setISatNa] = useState(50); // nA (IR or IEBO)
  const [vinLog, setVinLog] = useState(2.0); // V (0.1 .. 5)
  const [vinAnti, setVinAnti] = useState(0.2); // V (0.05 .. 0.35)

  const VT = 0.025; // 25 mV lecture constant
  const VSAT = 13.5;

  const isAntilog = mode === 'bjt-antilog';
  const vinTest = isAntilog ? vinAnti : vinLog;

  const evalVout = (vin) => {
    const R = rK * 1e3;
    const I0 = iSatNa * 1e-9;
    if (!isAntilog) {
      const ratio = Math.max(vin / (I0 * R), 1e-6);
      return -VT * Math.log(ratio);
    }
    return -R * I0 * Math.exp(vin / VT);
  };

  const op = useMemo(() => {
    const rawVout = evalVout(vinTest);
    const vout = isAntilog ? clamp(rawVout, -VSAT, 0) : rawVout;
    const sat = isAntilog && Math.abs(rawVout) > VSAT;
    const current = !isAntilog
      ? vinTest / (rK * 1e3)
      : (iSatNa * 1e-9) * Math.exp(vinTest / VT);
    const diodeLimitHit = mode === 'diode-log' && vout < -0.7;
    return { rawVout, vout, sat, current, diodeLimitHit };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, rK, iSatNa, vinTest, isAntilog]);

  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width, 280);
    const h = 240;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--plot-bg').trim() || '#ffffff';
    const grid = cs.getPropertyValue('--plot-grid').trim() || '#e2e8f0';
    const axis = cs.getPropertyValue('--plot-axis').trim() || '#334155';
    const text = cs.getPropertyValue('--text-secondary').trim() || '#475569';
    const accent = cs.getPropertyValue('--accent').trim() || '#1d4ed8';
    const err = cs.getPropertyValue('--error').trim() || '#b91c1c';
    const warn = cs.getPropertyValue('--warn').trim() || '#b45309';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 50;
    const padR = 16;
    const padT = 22;
    const padB = 30;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    const xMin = 0.05;
    const xMax = isAntilog ? 0.35 : 5.0;
    const yTop = 0.0;
    const yBot = isAntilog
      ? -14.0
      : mode === 'diode-log'
        ? -0.8
        : Math.min(-0.3, Math.floor(evalVout(xMax) * 1.15 * 20) / 20);

    const xOf = (vx) => padL + ((vx - xMin) / (xMax - xMin)) * pw;
    const yOf = (vy) => padT + ((yTop - clamp(vy, yBot, yTop)) / (yTop - yBot)) * ph;

    // Grid
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = text;

    for (let i = 0; i <= 5; i++) {
      const gx = padL + (pw * i) / 5;
      const vx = xMin + ((xMax - xMin) * i) / 5;
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, padT + ph);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillText(isAntilog ? `${vx.toFixed(2)}V` : `${vx.toFixed(1)}V`, gx, padT + ph + 14);
    }
    for (let j = 0; j <= 4; j++) {
      const gy = padT + (ph * j) / 4;
      const vy = yTop + ((yBot - yTop) * j) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(padL + pw, gy);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.fillText(`${vy.toFixed(isAntilog ? 1 : 2)}V`, padL - 6, gy + 3);
    }

    // Axes
    ctx.strokeStyle = axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL + pw, padT);
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.stroke();

    // Limit line (-0.7 V for diode log, -13.5 V for antilog)
    if (mode === 'diode-log' || isAntilog) {
      const limY = mode === 'diode-log' ? -0.7 : -VSAT;
      const py = yOf(limY);
      ctx.save();
      ctx.strokeStyle = err;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(padL + pw, py);
      ctx.stroke();
      ctx.fillStyle = err;
      ctx.textAlign = 'right';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.fillText(mode === 'diode-log' ? '−0.7 V Diode Limit' : '−13.5 V Rail Limit', padL + pw - 4, py - 4);
      ctx.restore();
    }

    // Transfer Curve
    const pts = 260;
    ctx.save();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= pts; i++) {
      const vx = xMin + (i / pts) * (xMax - xMin);
      const vy = evalVout(vx);
      const clampedVy = isAntilog ? Math.max(vy, -VSAT) : vy;
      const x = xOf(vx);
      const y = yOf(clampedVy);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Operating point crosshairs + dot
    const ox = xOf(vinTest);
    const oy = yOf(op.vout);
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = warn;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(ox, padT);
    ctx.lineTo(ox, padT + ph);
    ctx.moveTo(padL, oy);
    ctx.lineTo(padL + pw, oy);
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(ox, oy, 6, 0, Math.PI * 2);
    ctx.fillStyle = op.sat || op.diodeLimitHit ? err : warn;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = bg;
    ctx.stroke();

    // Floating label near dot
    const lbl = `(${vinTest.toFixed(isAntilog ? 3 : 2)}V, ${op.vout.toFixed(isAntilog ? 2 : 3)}V)`;
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    const alignRight = ox > padL + pw * 0.62;
    ctx.textAlign = alignRight ? 'right' : 'left';
    ctx.fillStyle = text;
    ctx.fillText(lbl, alignRight ? ox - 10 : ox + 10, Math.min(padT + ph - 8, Math.max(padT + 14, oy - 8)));

    // Header legend & x title
    ctx.textAlign = 'left';
    ctx.fillStyle = accent;
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillText(
      isAntilog
        ? 'Vout = −Rf·IEBO·exp(Vin / 25mV)'
        : mode === 'diode-log'
          ? 'Vout = −25mV·ln(Vin / (IR·R1))'
          : 'Vout = −25mV·ln(Vin / (IEBO·R1))',
      padL + 4,
      14
    );

    ctx.textAlign = 'center';
    ctx.fillStyle = text;
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText('Input Voltage V_in', padL + pw / 2, h - 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, rK, iSatNa, vinTest, isAntilog, op, theme]);

  const loadEx8 = () => {
    setMode('diode-log');
    setRK(100);
    setISatNa(50);
    setVinLog(2.0);
  };

  const loadEx9 = () => {
    setMode('bjt-antilog');
    setRK(10);
    setISatNa(40);
    setVinAnti(0.2);
  };

  return (
    <div className="paper-card p-4 sm:p-5 space-y-4 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            <TrendingUp size={16} style={{ color: 'var(--accent)' }} />
            <span>Diode / BJT Log &amp; Antilog Transfer Curve Lab</span>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Sweep V<sub>in</sub> along the exact logarithmic or exponential transfer characteristic (V<sub>T</sub> = 25 mV).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <ModePill theme={theme} active={mode === 'diode-log'} onClick={() => setMode('diode-log')}>
            Diode Log
          </ModePill>
          <ModePill theme={theme} active={mode === 'bjt-log'} onClick={() => setMode('bjt-log')}>
            BJT Log
          </ModePill>
          <ModePill theme={theme} active={mode === 'bjt-antilog'} onClick={() => setMode('bjt-antilog')}>
            BJT Antilog
          </ModePill>
        </div>
      </div>

      {/* Lecture Presets */}
      <div className="flex flex-wrap gap-1.5">
        <PresetPill onClick={loadEx8}>Ex. 8 Preset (Log: R1=100k, IR=50nA, 2V)</PresetPill>
        <PresetPill onClick={loadEx9}>Ex. 9 Preset (Antilog: Rf=10k, IEBO=40nA, 0.2V)</PresetPill>
      </div>

      {/* Transfer Curve Plot */}
      <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-hairline)' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '240px', display: 'block' }} />
      </div>

      {/* Dynamic Range / Saturation Note */}
      <div
        className="rounded-lg px-3 py-2 text-xs border"
        style={{
          background: op.sat || op.diodeLimitHit ? 'var(--error-bg)' : 'var(--bg-subtle)',
          borderColor: op.sat || op.diodeLimitHit ? 'var(--error-border)' : 'var(--border-hairline)',
          color: op.sat || op.diodeLimitHit ? 'var(--error)' : 'var(--text-secondary)',
        }}
      >
        {mode === 'diode-log' ? (
          <span>
            <strong>Diode Dynamic-Range Limit:</strong> A standard PN diode is restricted to roughly 1–2 decades of accuracy and clamps near{' '}
            <strong>−0.7 V</strong> (forward voltage drop). Use a BJT in the feedback loop for a 4–6 decade logarithmic range!
          </span>
        ) : mode === 'bjt-log' ? (
          <span>
            <strong>BJT Log Advantage:</strong> Grounding the base eliminates bulk-resistance drop errors across the emitter-base junction, giving accurate log conversion over a much wider dynamic range than a diode.
          </span>
        ) : op.sat ? (
          <span>
            <strong>Antilog Saturated!</strong> Ideal output <strong>{op.rawVout.toFixed(2)} V</strong> exceeds the −{VSAT} V op-amp rail because <code>exp(Vin/25mV)</code> grows explosively past 0.2 V.
          </span>
        ) : (
          <span>
            <strong>Exponential Sensitivity:</strong> Every <strong>+17.3 mV</strong> increase in V<sub>in</sub> doubles the collector current I<sub>C</sub> and output voltage |V<sub>out</sub>|!
          </span>
        )}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <SimMetric
          label="Output V_out"
          value={`${op.vout.toFixed(isAntilog ? 2 : 3)} V${op.sat ? ' (Sat)' : ''}`}
          status={op.sat || op.diodeLimitHit ? 'err' : 'ok'}
        />
        <SimMetric
          label={isAntilog ? 'Collector I_C' : 'Input I_in'}
          value={fmtEng(op.current, 'A', 2)}
        />
        <SimMetric label="Thermal V_T" value="25 mV" />
        <SimMetric
          label="Range Note"
          value={mode === 'diode-log' ? '−0.7 V Limit' : isAntilog ? 'Exp. Rail' : 'Wide (BJT)'}
          status={mode === 'diode-log' ? 'warn' : 'default'}
        />
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <SimSlider
          label={isAntilog ? 'Feedback Resistor R_f' : 'Input Resistor R_1'}
          value={rK}
          min={1}
          max={200}
          step={1}
          unit=" kΩ"
          onChange={setRK}
        />
        <SimSlider
          label={mode === 'diode-log' ? 'Reverse Leakage I_R' : 'Emitter Leakage I_EBO'}
          value={iSatNa}
          min={10}
          max={100}
          step={1}
          unit=" nA"
          onChange={setISatNa}
        />
        <div className="sm:col-span-2">
          {isAntilog ? (
            <SimSlider
              label="Test Input V_in (Antilog)"
              value={vinAnti}
              min={0.05}
              max={0.35}
              step={0.005}
              displayValue={`${vinAnti.toFixed(3)} V`}
              onChange={setVinAnti}
            />
          ) : (
            <SimSlider
              label="Test Input V_in (Log)"
              value={vinLog}
              min={0.1}
              max={5.0}
              step={0.05}
              displayValue={`${vinLog.toFixed(2)} V`}
              onChange={setVinLog}
            />
          )}
        </div>
      </div>
    </div>
  );
}
