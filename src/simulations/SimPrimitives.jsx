import { useEffect, useRef } from 'react';

function getThemeColors() {
  const cs = getComputedStyle(document.documentElement);
  return {
    bg: cs.getPropertyValue('--plot-bg').trim() || '#ffffff',
    grid: cs.getPropertyValue('--plot-grid').trim() || '#e2e8f0',
    axis: cs.getPropertyValue('--plot-axis').trim() || '#334155',
    text: cs.getPropertyValue('--text-secondary').trim() || '#475569',
    accent: cs.getPropertyValue('--accent').trim() || '#1d4ed8',
    success: cs.getPropertyValue('--success').trim() || '#15803d',
    error: cs.getPropertyValue('--error').trim() || '#b91c1c',
    warn: cs.getPropertyValue('--warn').trim() || '#b45309',
  };
}

/**
 * Reusable Academic Slider Control
 */
export function SimSlider({ label, value, min, max, step = 1, unit = '', displayValue, onChange }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs gap-2">
        <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </span>
        <span className="font-mono font-bold" style={{ color: 'var(--accent-text)' }}>
          {displayValue !== undefined ? displayValue : `${value}${unit}`}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="lab-slider"
      />
    </div>
  );
}

/**
 * Reusable KPI Readout Tile
 */
export function SimMetric({ label, value, status = 'default' }) {
  const color =
    status === 'ok'
      ? 'var(--success)'
      : status === 'warn'
        ? 'var(--warn)'
        : status === 'err'
          ? 'var(--error)'
          : 'var(--text-primary)';
  return (
    <div
      className="rounded-lg px-3 py-2 border"
      style={{
        background: status === 'err' ? 'var(--error-bg)' : status === 'warn' ? 'var(--warn-bg)' : 'var(--bg-subtle)',
        borderColor: status === 'err' ? 'var(--error-border)' : status === 'warn' ? 'var(--warn-border)' : 'var(--border-hairline)',
      }}
    >
      <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
        {label}
      </div>
      <div className="text-sm font-mono font-bold mt-0.5 truncate" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

/**
 * Live HTML5 Canvas Oscilloscope (supports 60fps animation & multiple traces)
 */
export function ScopeCanvas({ traces = [], height = 220, yMax = 15, xLabel = 'Time', yLabel = 'Voltage (V)', speed = 1, animate = true, theme }) {
  const canvasRef = useRef(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let rafId;
    let last = performance.now();

    const draw = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (animate) phaseRef.current += dt * speed * 1.4;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(rect.width, 280);
      const h = height;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const c = getThemeColors();

      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      const padL = 44;
      const padR = 14;
      const padT = 18;
      const padB = 26;
      const pw = w - padL - padR;
      const ph = h - padT - padB;
      const midY = padT + ph / 2;

      // Grid
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 8; i++) {
        const gx = padL + (pw * i) / 8;
        ctx.beginPath();
        ctx.moveTo(gx, padT);
        ctx.lineTo(gx, padT + ph);
        ctx.stroke();
      }
      for (let j = 0; j <= 4; j++) {
        const gy = padT + (ph * j) / 4;
        ctx.beginPath();
        ctx.moveTo(padL, gy);
        ctx.lineTo(padL + pw, gy);
        ctx.stroke();
      }

      // Zero axis
      ctx.strokeStyle = c.axis;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(padL, midY);
      ctx.lineTo(padL + pw, midY);
      ctx.stroke();

      // Y ticks
      ctx.fillStyle = c.text;
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`+${yMax}`, padL - 6, padT + 8);
      ctx.fillText(`0`, padL - 6, midY + 3);
      ctx.fillText(`-${yMax}`, padL - 6, padT + ph);

      // Traces
      const samples = 300;
      traces.forEach((tr) => {
        ctx.save();
        ctx.strokeStyle = tr.color || c.accent;
        ctx.lineWidth = tr.width || 2.1;
        if (tr.dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const u = i / samples; // 0..1
          const val = tr.fn(u, phaseRef.current);
          const x = padL + u * pw;
          const clamped = Math.max(-yMax * 1.05, Math.min(yMax * 1.05, val));
          const y = midY - (clamped / yMax) * (ph / 2);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      // Legend
      let lx = padL + 6;
      ctx.textAlign = 'left';
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      traces.forEach((tr) => {
        if (!tr.label) return;
        ctx.fillStyle = tr.color || c.accent;
        ctx.fillRect(lx, 6, 12, 3);
        ctx.fillStyle = c.text;
        ctx.fillText(tr.label, lx + 16, 11);
        lx += ctx.measureText(tr.label).width + 32;
      });

      ctx.fillStyle = c.text;
      ctx.textAlign = 'center';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(xLabel, padL + pw / 2, h - 7);

      if (animate) rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [traces, height, yMax, xLabel, yLabel, speed, animate, theme]);

  return (
    <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-hairline)' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: `${height}px`, display: 'block' }} />
    </div>
  );
}

/**
 * Interactive Bode Magnitude Plot Canvas (log-frequency x-axis, dB y-axis)
 */
export function BodeCanvas({
  curves = [], // [{ label, color, dashed, fn: (f) => dB }]
  fMin = 10,
  fMax = 100000,
  dbMin = -60,
  dbMax = 20,
  markers = [], // [{ f, label, color }]
  height = 240,
  theme,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width, 280);
    const h = height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c = getThemeColors();

    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 46;
    const padR = 16;
    const padT = 22;
    const padB = 30;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    const logMin = Math.log10(fMin);
    const logMax = Math.log10(fMax);
    const xOfF = (f) => padL + ((Math.log10(Math.max(f, fMin * 0.1)) - logMin) / (logMax - logMin)) * pw;
    const yOfDb = (db) => padT + ((dbMax - Math.max(dbMin, Math.min(dbMax, db))) / (dbMax - dbMin)) * ph;

    // Decade vertical grid lines
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let dec = Math.floor(logMin); dec <= Math.ceil(logMax); dec++) {
      const f = Math.pow(10, dec);
      if (f >= fMin && f <= fMax) {
        const x = xOfF(f);
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, padT);
        ctx.lineTo(x, padT + ph);
        ctx.stroke();

        ctx.fillStyle = c.text;
        const lbl = f >= 1000 ? `${f / 1000}k` : `${f}`;
        ctx.fillText(lbl, x, padT + ph + 14);
      }
    }

    // Horizontal dB grid lines
    ctx.textAlign = 'right';
    const stepDb = dbMax - dbMin > 60 ? 20 : 10;
    for (let db = Math.ceil(dbMin / stepDb) * stepDb; db <= dbMax; db += stepDb) {
      const y = yOfDb(db);
      ctx.strokeStyle = db === 0 ? c.axis : c.grid;
      ctx.lineWidth = db === 0 ? 1.25 : 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + pw, y);
      ctx.stroke();

      ctx.fillStyle = c.text;
      ctx.fillText(`${db}dB`, padL - 6, y + 3);
    }

    // -3 dB reference line if inside range
    if (-3 > dbMin && -3 < dbMax) {
      const y3 = yOfDb(-3);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = c.warn;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y3);
      ctx.lineTo(padL + pw, y3);
      ctx.stroke();
      ctx.restore();
    }

    // Frequency markers with smart horizontal anti-overlap staggering
    const placedLabels = [];
    markers.forEach((m) => {
      if (m.f < fMin || m.f > fMax) return;
      const mx = xOfF(m.f);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = m.color || c.warn;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(mx, padT);
      ctx.lineTo(mx, padT + ph);
      ctx.stroke();

      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      const lw = ctx.measureText(m.label).width;
      // Check horizontal collision with previously placed labels and stagger vertically
      let row = 0;
      for (const pl of placedLabels) {
        if (pl.row === row && Math.abs(mx - pl.x) < (lw + pl.w) / 2 + 10) {
          row = 1;
        }
      }
      if (row === 1) {
        for (const pl of placedLabels) {
          if (pl.row === row && Math.abs(mx - pl.x) < (lw + pl.w) / 2 + 10) {
            row = 2;
          }
        }
      }
      const ly = padT + 11 + row * 12;
      placedLabels.push({ x: mx, w: lw, row });

      // Pill backdrop so label stays razor-legible over curves & dashed lines
      const clampedX = Math.max(padL + lw / 2 + 2, Math.min(padL + pw - lw / 2 - 2, mx));
      ctx.fillStyle = c.bg;
      ctx.globalAlpha = 0.88;
      ctx.fillRect(clampedX - lw / 2 - 3, ly - 9, lw + 6, 11);
      ctx.globalAlpha = 1;
      ctx.fillStyle = m.color || c.warn;
      ctx.textAlign = 'center';
      ctx.fillText(m.label, clampedX, ly);
      ctx.restore();
    });

    // Curves
    const pts = 320;
    curves.forEach((cv) => {
      ctx.save();
      ctx.strokeStyle = cv.color || c.accent;
      ctx.lineWidth = cv.width || 2.3;
      if (cv.dashed) ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = 0; i <= pts; i++) {
        const logF = logMin + (i / pts) * (logMax - logMin);
        const f = Math.pow(10, logF);
        const db = cv.fn(f);
        const x = padL + (i / pts) * pw;
        const y = yOfDb(db);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    });

    // Legend
    let lx = padL + 4;
    ctx.textAlign = 'left';
    ctx.font = '600 10.5px "JetBrains Mono", monospace';
    curves.forEach((cv) => {
      ctx.fillStyle = cv.color || c.accent;
      ctx.fillRect(lx, 7, 13, 3);
      ctx.fillStyle = c.text;
      ctx.fillText(cv.label, lx + 17, 12);
      lx += ctx.measureText(cv.label).width + 32;
    });

    // X axis title
    ctx.textAlign = 'center';
    ctx.fillStyle = c.text;
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText('Frequency (Hz, log scale)', padL + pw / 2, h - 4);
  }, [curves, fMin, fMax, dbMin, dbMax, markers, height, theme]);

  return (
    <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-hairline)' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: `${height}px`, display: 'block' }} />
    </div>
  );
}

/**
 * Interactive s-Plane Pole-Zero Plot Canvas
 * Shows LHP stability region, jω axis, Butterworth circle / Chebyshev ellipse, and × poles.
 */
export function SPlaneCanvas({ poleSets = [], radiusRef = null, ellipseRef = null, height = 240, maxCoord = 1.6, theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width, 260);
    const h = height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c = getThemeColors();

    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    const pad = 28;
    const size = Math.min(w - pad * 2, h - pad * 2);
    const cx = w * 0.62; // Place jω axis slightly right so LHP has generous room
    const cy = h / 2;
    const scale = (size / 2) / (maxCoord * 0.78);

    // Subtle shaded RHP (unstable region)
    ctx.fillStyle = 'rgba(185, 28, 28, 0.06)';
    ctx.fillRect(cx, 0, w - cx, h);
    ctx.fillStyle = c.error;
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('RHP (Unstable)', cx + 6, 15);
    ctx.fillStyle = c.success;
    ctx.textAlign = 'right';
    ctx.fillText('LHP (Stable)', cx - 6, 15);

    // Axes
    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(14, cy);
    ctx.lineTo(w - 14, cy);
    ctx.moveTo(cx, 12);
    ctx.lineTo(cx, h - 12);
    ctx.stroke();

    ctx.fillStyle = c.text;
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('jω', cx + 5, 26);
    ctx.textAlign = 'right';
    ctx.fillText('σ', w - 16, cy - 5);

    // Butterworth circle guide
    if (radiusRef) {
      ctx.save();
      ctx.strokeStyle = '#2563eb';
      ctx.globalAlpha = 0.28;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radiusRef * scale, Math.PI / 2, (3 * Math.PI) / 2);
      ctx.stroke();
      ctx.restore();
    }

    // Chebyshev ellipse guide
    if (ellipseRef) {
      ctx.save();
      ctx.strokeStyle = '#d97706';
      ctx.globalAlpha = 0.35;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(cx, cy, ellipseRef.a * scale, ellipseRef.b * scale, 0, Math.PI / 2, (3 * Math.PI) / 2);
      ctx.stroke();
      ctx.restore();
    }

    // Draw pole markers (×)
    poleSets.forEach((set) => {
      ctx.strokeStyle = set.color;
      ctx.lineWidth = 2.4;
      set.poles.forEach((p) => {
        const px = cx + p.re * scale;
        const py = cy - p.im * scale;
        const r = 5.5;
        ctx.beginPath();
        ctx.moveTo(px - r, py - r);
        ctx.lineTo(px + r, py + r);
        ctx.moveTo(px + r, py - r);
        ctx.lineTo(px - r, py + r);
        ctx.stroke();
      });
    });

    // Legend bottom-left
    let lx = 14;
    ctx.textAlign = 'left';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    poleSets.forEach((set) => {
      ctx.fillStyle = set.color;
      ctx.fillText(`× ${set.label}`, lx, h - 10);
      lx += ctx.measureText(`× ${set.label}`).width + 16;
    });
  }, [poleSets, radiusRef, ellipseRef, height, maxCoord, theme]);

  return (
    <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-hairline)' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: `${height}px`, display: 'block' }} />
    </div>
  );
}
