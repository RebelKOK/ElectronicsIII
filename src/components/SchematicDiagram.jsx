/**
 * Clean textbook-style SVG Circuit Schematic Library for Electronics III.
 * Adapts automatically to Academic Paper (Light) and Lab Slate (Dark) via CSS variables.
 */

function OpAmpSymbol({ x = 180, y = 90, w = 68, h = 58, flipY = false, label = '' }) {
  const topY = flipY ? y + 14 : y - 14;
  const botY = flipY ? y - 14 : y + 14;
  return (
    <g>
      <polygon
        points={`${x},${y - h / 2} ${x},${y + h / 2} ${x + w},${y}`}
        fill="var(--bg-surface)"
        stroke="var(--schematic-stroke)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text x={x + 12} y={topY + 4} fill="var(--schematic-label)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">−</text>
      <text x={x + 11} y={botY + 4} fill="var(--schematic-label)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">+</text>
      {label && (
        <text x={x + 28} y={y + 3} fill="var(--schematic-muted)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
    </g>
  );
}

function ResistorH({ x, y, w = 44, label, value }) {
  const x0 = x;
  const x1 = x + w;
  const s = w / 7;
  const pts = `${x0},${y} ${x0 + s * 0.5},${y} ${x0 + s * 1},${y - 6} ${x0 + s * 2},${y + 6} ${x0 + s * 3},${y - 6} ${x0 + s * 4},${y + 6} ${x0 + s * 5},${y - 6} ${x0 + s * 6},${y + 6} ${x0 + s * 6.5},${y} ${x1},${y}`;
  return (
    <g>
      <polyline points={pts} fill="none" stroke="var(--schematic-stroke)" strokeWidth="1.8" strokeLinejoin="round" />
      {label && (
        <text x={x + w / 2} y={y - 11} textAnchor="middle" fill="var(--schematic-label)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
      {value && (
        <text x={x + w / 2} y={y + 18} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          {value}
        </text>
      )}
    </g>
  );
}

function ResistorV({ x, y, h = 44, label, value, side = 'right' }) {
  const s = h / 7;
  const pts = `${x},${y} ${x},${y + s * 0.5} ${x - 6},${y + s * 1} ${x + 6},${y + s * 2} ${x - 6},${y + s * 3} ${x + 6},${y + s * 4} ${x - 6},${y + s * 5} ${x + 6},${y + s * 6} ${x},${y + s * 6.5} ${x},${y + h}`;
  const tx = side === 'right' ? x + 12 : x - 12;
  const anchor = side === 'right' ? 'start' : 'end';
  return (
    <g>
      <polyline points={pts} fill="none" stroke="var(--schematic-stroke)" strokeWidth="1.8" strokeLinejoin="round" />
      {label && (
        <text x={tx} y={y + h / 2 - (value ? 3 : -3)} textAnchor={anchor} fill="var(--schematic-label)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
      {value && (
        <text x={tx} y={y + h / 2 + 10} textAnchor={anchor} fill="var(--schematic-accent)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          {value}
        </text>
      )}
    </g>
  );
}

function CapH({ x, y, label, value }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x + 14} y2={y} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      <line x1={x + 14} y1={y - 10} x2={x + 14} y2={y + 10} stroke="var(--schematic-stroke)" strokeWidth="2.2" />
      <line x1={x + 21} y1={y - 10} x2={x + 21} y2={y + 10} stroke="var(--schematic-stroke)" strokeWidth="2.2" />
      <line x1={x + 21} y1={y} x2={x + 35} y2={y} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      {label && (
        <text x={x + 17.5} y={y - 14} textAnchor="middle" fill="var(--schematic-label)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
      {value && (
        <text x={x + 17.5} y={y + 21} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">
          {value}
        </text>
      )}
    </g>
  );
}

function CapV({ x, y, label, value, side = 'right' }) {
  const tx = side === 'right' ? x + 14 : x - 14;
  const anchor = side === 'right' ? 'start' : 'end';
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 13} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      <line x1={x - 10} y1={y + 13} x2={x + 10} y2={y + 13} stroke="var(--schematic-stroke)" strokeWidth="2.2" />
      <line x1={x - 10} y1={y + 19} x2={x + 10} y2={y + 19} stroke="var(--schematic-stroke)" strokeWidth="2.2" />
      <line x1={x} y1={y + 19} x2={x} y2={y + 32} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      {label && (
        <text x={tx} y={y + 14} textAnchor={anchor} fill="var(--schematic-label)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
      {value && (
        <text x={tx} y={y + 26} textAnchor={anchor} fill="var(--schematic-accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">
          {value}
        </text>
      )}
    </g>
  );
}

function Ground({ x, y }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 9} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      <line x1={x - 10} y1={y + 9} x2={x + 10} y2={y + 9} stroke="var(--schematic-stroke)" strokeWidth="2" />
      <line x1={x - 6} y1={y + 14} x2={x + 6} y2={y + 14} stroke="var(--schematic-stroke)" strokeWidth="1.8" />
      <line x1={x - 2.5} y1={y + 19} x2={x + 2.5} y2={y + 19} stroke="var(--schematic-stroke)" strokeWidth="1.6" />
    </g>
  );
}

function Terminal({ x, y, label, align = 'left' }) {
  const dx = align === 'left' ? -8 : 8;
  const anchor = align === 'left' ? 'end' : 'start';
  return (
    <g>
      <circle cx={x} cy={y} r="3.5" fill="var(--bg-surface)" stroke="var(--schematic-accent)" strokeWidth="2" />
      {label && (
        <text x={x + dx} y={y + 4} textAnchor={anchor} fill="var(--schematic-accent)" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
    </g>
  );
}

function Dot({ x, y }) {
  return <circle cx={x} cy={y} r="2.8" fill="var(--schematic-stroke)" />;
}

function Wire({ d }) {
  return <path d={d} fill="none" stroke="var(--schematic-wire)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />;
}

function DiodeH({ x, y, w = 52, label, value, reverse = false }) {
  const cx = x + w / 2;
  const hw = 8;
  const hh = 8;
  const leadL = cx - hw;
  const leadR = cx + hw;
  const triPts = reverse
    ? `${leadR},${y - hh} ${leadR},${y + hh} ${leadL},${y}`
    : `${leadL},${y - hh} ${leadL},${y + hh} ${leadR},${y}`;
  const barX = reverse ? leadL : leadR;
  return (
    <g>
      <line x1={x} y1={y} x2={leadL} y2={y} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      <line x1={leadR} y1={y} x2={x + w} y2={y} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      <polygon
        points={triPts}
        fill="var(--bg-surface)"
        stroke="var(--schematic-stroke)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <line x1={barX} y1={y - hh} x2={barX} y2={y + hh} stroke="var(--schematic-stroke)" strokeWidth="2.1" strokeLinecap="round" />
      {label && (
        <text x={cx} y={y - 13} textAnchor="middle" fill="var(--schematic-label)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
      {value && (
        <text x={cx} y={y + 20} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">
          {value}
        </text>
      )}
    </g>
  );
}

function ZenerH({ x, y, w = 56, label, value }) {
  const cx = x + w / 2;
  const hw = 8;
  const hh = 8.5;
  const leadL = cx - hw;
  const leadR = cx + hw;
  return (
    <g>
      <line x1={x} y1={y} x2={leadL} y2={y} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      <line x1={leadR} y1={y} x2={x + w} y2={y} stroke="var(--schematic-wire)" strokeWidth="1.8" />
      <polygon
        points={`${leadL},${y - hh} ${leadL},${y + hh} ${leadR},${y}`}
        fill="var(--bg-surface)"
        stroke="var(--schematic-stroke)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Bent Zener cathode wings */}
      <polyline
        points={`${leadR - 4},${y - hh - 3} ${leadR},${y - hh} ${leadR},${y + hh} ${leadR + 4},${y + hh + 3}`}
        fill="none"
        stroke="var(--schematic-stroke)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {label && (
        <text x={cx} y={y - 14} textAnchor="middle" fill="var(--schematic-label)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
      {value && (
        <text x={cx} y={y + 21} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">
          {value}
        </text>
      )}
    </g>
  );
}

/**
 * Horizontal NPN BJT symbol spanning [x, x+w] along collector/emitter axis at y.
 * - mode="log-fb": Collector on left (x), Emitter on right (x+w) with outward arrow, Base grounded below.
 * - mode="antilog-in": Base driven on left (x), Collector exits right (x+w) to summing node, Emitter grounded below.
 */
function BjtH({ x, y, w = 58, label, value, mode = 'log-fb' }) {
  const cx = x + w / 2;
  if (mode === 'antilog-in') {
    const baseBarX = cx - 4;
    return (
      <g>
        {/* Base lead from left */}
        <line x1={x} y1={y} x2={baseBarX} y2={y} stroke="var(--schematic-wire)" strokeWidth="1.8" />
        {/* Vertical base bar */}
        <line x1={baseBarX} y1={y - 12} x2={baseBarX} y2={y + 12} stroke="var(--schematic-stroke)" strokeWidth="2.4" strokeLinecap="round" />
        {/* Collector up-right to output rail at (x+w, y) */}
        <polyline
          points={`${baseBarX},${y - 5} ${cx + 9},${y - 13} ${cx + 15},${y - 13} ${cx + 15},${y} ${x + w},${y}`}
          fill="none"
          stroke="var(--schematic-wire)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Emitter down-right to ground stub */}
        <line x1={baseBarX} y1={y + 5} x2={cx + 11} y2={y + 14} stroke="var(--schematic-stroke)" strokeWidth="1.8" />
        {/* Outward NPN emitter arrow */}
        <polygon
          points={`${cx + 11},${y + 14} ${cx + 4},${y + 13} ${cx + 8},${y + 8}`}
          fill="var(--schematic-stroke)"
        />
        <line x1={cx + 11} y1={y + 14} x2={cx + 11} y2={y + 24} stroke="var(--schematic-wire)" strokeWidth="1.8" />
        <Ground x={cx + 11} y={y + 24} />
        {label && (
          <text x={cx + 2} y={y - 20} textAnchor="middle" fill="var(--schematic-label)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            {label}
          </text>
        )}
        {value && (
          <text x={baseBarX - 4} y={y + 24} textAnchor="end" fill="var(--schematic-accent)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
            {value}
          </text>
        )}
      </g>
    );
  }

  // log-fb mode: common-base NPN in feedback loop (Collector left, Emitter right, Base bar down to GND)
  const baseY = y + 14;
  return (
    <g>
      {/* Horizontal base bar */}
      <line x1={cx - 12} y1={baseY} x2={cx + 12} y2={baseY} stroke="var(--schematic-stroke)" strokeWidth="2.4" strokeLinecap="round" />
      {/* Base grounded stub */}
      <line x1={cx} y1={baseY} x2={cx} y2={baseY + 8} stroke="var(--schematic-wire)" strokeWidth="1.7" />
      <line x1={cx - 6} y1={baseY + 8} x2={cx + 6} y2={baseY + 8} stroke="var(--schematic-stroke)" strokeWidth="1.8" />
      <line x1={cx - 3.5} y1={baseY + 12} x2={cx + 3.5} y2={baseY + 12} stroke="var(--schematic-stroke)" strokeWidth="1.5" />
      {/* Collector lead left */}
      <polyline
        points={`${x},${y} ${cx - 13},${y} ${cx - 6},${baseY}`}
        fill="none"
        stroke="var(--schematic-wire)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Emitter lead right with outward NPN arrow */}
      <polyline
        points={`${cx + 6},${baseY} ${cx + 13},${y} ${x + w},${y}`}
        fill="none"
        stroke="var(--schematic-wire)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <polygon
        points={`${cx + 13},${y} ${cx + 7.5},${y + 3.5} ${cx + 13.5},${y + 6.5}`}
        fill="var(--schematic-stroke)"
      />
      {label && (
        <text x={cx} y={y - 10} textAnchor="middle" fill="var(--schematic-label)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
      )}
      {value && (
        <text x={cx + 22} y={baseY + 4} textAnchor="start" fill="var(--schematic-accent)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
          {value}
        </text>
      )}
    </g>
  );
}

function BlockBox({ x, y, w, h, title, sub }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="var(--bg-surface)" stroke="var(--schematic-stroke)" strokeWidth="1.8" />
      <text x={x + w / 2} y={y + h / 2 - (sub ? 3 : -4)} textAnchor="middle" fill="var(--schematic-label)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 11} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">
          {sub}
        </text>
      )}
    </g>
  );
}

export default function SchematicDiagram({ type = 'inverting', values = {}, caption }) {
  const v = values || {};

  const renderSvg = () => {
    switch (type) {
      case 'opamp-equiv':
        return (
          <svg viewBox="0 0 435 175" className="w-full h-auto max-h-[205px]">
            <Terminal x={48} y={55} label="v₁ (−)" />
            <Terminal x={48} y={115} label="v₂ (+)" />
            <rect x={86} y={24} width={268} height={124} rx="8" fill="none" stroke="var(--schematic-muted)" strokeDasharray="5 4" strokeWidth="1.5" />
            <text x={220} y={16} textAnchor="middle" fill="var(--schematic-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Op-Amp Equivalent Model</text>
            <Wire d="M52 55 H132 V66 M52 115 H132 V108" />
            <ResistorV x={132} y={64} h={44} label="r_d" value={v.rd || '2 MΩ'} side="right" />
            <text x={111} y={89} textAnchor="middle" fill="var(--schematic-accent)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">v_id</text>
            {/* Dependent voltage source diamond */}
            <polygon
              points="234,62 257,85 234,108 211,85"
              fill="var(--bg-surface)"
              stroke="var(--schematic-accent)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text x={234} y={79} textAnchor="middle" fill="var(--schematic-label)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">+</text>
            <text x={234} y={99} textAnchor="middle" fill="var(--schematic-label)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">−</text>
            <text x={234} y={54} textAnchor="middle" fill="var(--schematic-label)" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">A_ol·v_id</text>
            <Wire d="M234 108 V128" />
            <Ground x={234} y={128} />
            <Wire d="M257 85 H276" />
            <ResistorH x={276} y={85} w={46} label="r_o" value={v.ro || '75 Ω'} />
            <Wire d="M322 85 H380" />
            <Terminal x={384} y={85} label="V_o" align="right" />
          </svg>
        );

      case 'inverting':
        return (
          <svg viewBox="0 0 400 170" className="w-full h-auto max-h-[195px]">
            <Terminal x={48} y={86} label={v.vinLabel || 'V_in'} />
            <Wire d="M52 86 H76" />
            <ResistorH x={76} y={86} w={48} label={v.r1Label || 'R₁'} value={v.R1} />
            <Wire d="M124 86 H180 M152 86 V36 H188" />
            <Dot x={152} y={86} />
            <ResistorH x={188} y={36} w={56} label={v.rfLabel || 'R_f'} value={v.Rf} />
            <Wire d="M244 36 H295 V100" />
            <Dot x={295} y={100} />
            <OpAmpSymbol x={180} y={100} w={68} h={58} />
            <Wire d="M180 114 H145 V130" />
            <Ground x={145} y={130} />
            <Wire d="M248 100 H340" />
            <Terminal x={344} y={100} label="V_out" align="right" />
            <text x={160} y={76} fill="var(--schematic-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">0 V</text>
          </svg>
        );

      case 'inverting-t':
        return (
          <svg viewBox="0 0 430 215" className="w-full h-auto max-h-[235px]">
            <Terminal x={40} y={128} label="V_i" />
            <Wire d="M44 128 H64" />
            <ResistorH x={64} y={128} w={42} label="R₁" value={v.R1} />
            <Wire d="M106 128 H175 M130 128 V42 H148" />
            <Dot x={130} y={128} />
            <ResistorH x={148} y={42} w={44} label="R₂" value={v.R2} />
            <Wire d="M192 42 H242" />
            <Dot x={218} y={42} />
            <text x={218} y={29} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">v_x</text>
            <ResistorV x={218} y={42} h={34} label="R₃" value={v.R3} side="right" />
            <Ground x={218} y={76} />
            <ResistorH x={242} y={42} w={44} label="R₄" value={v.R4} />
            <Wire d="M286 42 H316 V142" />
            <Dot x={316} y={142} />
            <OpAmpSymbol x={175} y={142} w={68} h={58} />
            <Wire d="M175 156 H148 V176" />
            <Ground x={148} y={176} />
            <Wire d="M243 142 H362" />
            <Terminal x={366} y={142} label="V_o" align="right" />
          </svg>
        );

      case 'non-inverting':
        return (
          <svg viewBox="0 0 415 180" className="w-full h-auto max-h-[205px]">
            <Terminal x={48} y={114} label={v.vinLabel || 'V_in'} />
            <Wire d="M52 114 H180" />
            <OpAmpSymbol x={180} y={100} w={68} h={58} flipY={false} />
            <Wire d="M180 86 H142 M156 86 V42 H188" />
            <Dot x={156} y={86} />
            <ResistorH x={96} y={86} w={46} label="R₁" value={v.R1} />
            <Wire d="M96 86 H76" />
            <Ground x={76} y={86} />
            <ResistorH x={188} y={42} w={56} label={v.rfLabel || 'R_f'} value={v.Rf} />
            <Wire d="M244 42 H295 V100" />
            <Dot x={295} y={100} />
            <Wire d="M248 100 H346" />
            <Terminal x={350} y={100} label="V_out" align="right" />
          </svg>
        );

      case 'voltage-follower':
        return (
          <svg viewBox="0 0 435 140" className="w-full h-auto max-h-[165px]">
            <Terminal x={55} y={88} label="V_in" />
            <Wire d="M59 88 H155" />
            <OpAmpSymbol x={155} y={74} w={70} h={58} flipY={false} />
            <Wire d="M155 60 H120 V26 H266 V74" />
            <Dot x={266} y={74} />
            <Wire d="M225 74 H316" />
            <Terminal x={320} y={74} label="V_out = V_in" align="right" />
          </svg>
        );

      case 'summing':
        return (
          <svg viewBox="0 0 420 190" className="w-full h-auto max-h-[215px]">
            <Terminal x={48} y={64} label="V₁" />
            <Terminal x={48} y={98} label="V₂" />
            <Terminal x={48} y={132} label="V₃" />
            <Wire d="M52 64 H78 M52 98 H78 M52 132 H78" />
            <ResistorH x={78} y={64} w={46} label="R₁" value={v.R1} />
            <ResistorH x={78} y={98} w={46} label="R₂" value={v.R2} />
            <ResistorH x={78} y={132} w={46} label="R₃" value={v.R3} />
            <Wire d="M124 64 H150 V132 H124 M124 98 H192" />
            <Dot x={150} y={98} />
            <Wire d="M150 98 V34 H196" />
            <ResistorH x={196} y={34} w={56} label="R_f" value={v.Rf} />
            <Wire d="M252 34 H302 V112" />
            <Dot x={302} y={112} />
            <OpAmpSymbol x={192} y={112} w={68} h={58} />
            <Wire d="M192 126 H166 V146" />
            <Ground x={166} y={146} />
            <Wire d="M260 112 H352" />
            <Terminal x={356} y={112} label="V_out" align="right" />
          </svg>
        );

      case 'difference':
        return (
          <svg viewBox="0 0 420 190" className="w-full h-auto max-h-[215px]">
            <Terminal x={48} y={78} label="V_I1" />
            <Terminal x={48} y={120} label="V_I2" />
            <Wire d="M52 78 H76 M52 120 H76" />
            <ResistorH x={76} y={78} w={46} label="R₁" value={v.R1} />
            <ResistorH x={76} y={120} w={46} label="R₃" value={v.R3} />
            <Wire d="M122 78 H192 M146 78 V32 H198" />
            <Dot x={146} y={78} />
            <ResistorH x={198} y={32} w={52} label="R₂" value={v.R2} />
            <Wire d="M250 32 H302 V92" />
            <Dot x={302} y={92} />
            <Wire d="M122 120 H156 V106 H192" />
            <Dot x={156} y={120} />
            <ResistorV x={156} y={120} h={42} label="R₄" value={v.R4} side="left" />
            <Ground x={156} y={162} />
            <OpAmpSymbol x={192} y={92} w={68} h={58} />
            <Wire d="M260 92 H350" />
            <Terminal x={354} y={92} label="V_o" align="right" />
          </svg>
        );

      case 'integrator':
        return (
          <svg viewBox="0 0 400 170" className="w-full h-auto max-h-[195px]">
            <Terminal x={48} y={86} label="V_in" />
            <Wire d="M52 86 H76" />
            <ResistorH x={76} y={86} w={48} label="R_i" value={v.R} />
            <Wire d="M124 86 H180 M152 86 V36 H200" />
            <Dot x={152} y={86} />
            <CapH x={200} y={36} label="C" value={v.C} />
            <Wire d="M235 36 H295 V100" />
            <Dot x={295} y={100} />
            <OpAmpSymbol x={180} y={100} w={68} h={58} />
            <Wire d="M180 114 H145 V132" />
            <Ground x={145} y={132} />
            <Wire d="M248 100 H340" />
            <Terminal x={344} y={100} label="V_out" align="right" />
          </svg>
        );

      case 'differentiator':
        return (
          <svg viewBox="0 0 400 170" className="w-full h-auto max-h-[195px]">
            <Terminal x={48} y={86} label="V_in" />
            <Wire d="M52 86 H82" />
            <CapH x={82} y={86} label="C" value={v.C} />
            <Wire d="M117 86 H180 M152 86 V36 H188" />
            <Dot x={152} y={86} />
            <ResistorH x={188} y={36} w={56} label="R_f" value={v.R} />
            <Wire d="M244 36 H295 V100" />
            <Dot x={295} y={100} />
            <OpAmpSymbol x={180} y={100} w={68} h={58} />
            <Wire d="M180 114 H145 V132" />
            <Ground x={145} y={132} />
            <Wire d="M248 100 H340" />
            <Terminal x={344} y={100} label="V_out" align="right" />
          </svg>
        );

      case 'comparator-zero':
      case 'comparator-ref':
        return (
          <svg viewBox="0 0 410 165" className="w-full h-auto max-h-[190px]">
            {type === 'comparator-zero' ? (
              <>
                <Terminal x={58} y={68} label="V_in" />
                <Wire d="M62 68 H175" />
                <OpAmpSymbol x={175} y={82} w={70} h={58} flipY={true} />
                <Wire d="M175 96 H135 V112" />
                <Ground x={135} y={112} />
              </>
            ) : (
              <>
                <Terminal x={58} y={96} label="V_in" />
                <Wire d="M62 96 H175" />
                <OpAmpSymbol x={175} y={82} w={70} h={58} flipY={false} />
                <Wire d="M175 68 H115" />
                <Terminal x={111} y={68} label={v.vref || 'V_REF'} />
              </>
            )}
            <Wire d="M245 82 H330" />
            <Terminal x={334} y={82} label="V_out" align="right" />
          </svg>
        );

      case 'schmitt-trigger':
        return (
          <svg viewBox="0 0 410 185" className="w-full h-auto max-h-[210px]">
            <Terminal x={48} y={76} label="V_in" />
            <Wire d="M52 76 H175" />
            <OpAmpSymbol x={175} y={90} w={68} h={58} />
            <Wire d="M175 104 H136 V144 H192" />
            <Dot x={136} y={104} />
            <ResistorV x={100} y={104} h={42} label="R₂" value={v.R2} side="left" />
            <Wire d="M100 104 H136" />
            <Ground x={100} y={146} />
            <ResistorH x={192} y={144} w={52} label="R₁" value={v.R1} />
            <Wire d="M244 144 H292 V90" />
            <Dot x={292} y={90} />
            <Wire d="M243 90 H340" />
            <Terminal x={344} y={90} label="V_out" align="right" />
            <text x={208} y={24} textAnchor="middle" fill="var(--schematic-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Positive Feedback → Hysteresis (UTP / LTP)</text>
          </svg>
        );

      case 'zener-bounding':
        return (
          <svg viewBox="0 0 465 175" className="w-full h-auto max-h-[200px]">
            <Terminal x={48} y={86} label="V_in" />
            <Wire d="M52 86 H76" />
            <ResistorH x={76} y={86} w={48} label="R_i" value={v.R} />
            <Wire d="M124 86 H180 M152 86 V36 H194" />
            <Dot x={152} y={86} />
            <ZenerH x={194} y={36} w={58} label="D_Z" value={v.Vz || 'V_Z'} />
            <Wire d="M252 36 H295 V100" />
            <Dot x={295} y={100} />
            <OpAmpSymbol x={180} y={100} w={68} h={58} />
            <Wire d="M180 114 H145 V132" />
            <Ground x={145} y={132} />
            <Wire d="M248 100 H340" />
            <Terminal x={344} y={100} label="±V_out(max)" align="right" />
          </svg>
        );

      case 'offset-bias':
        return (
          <svg viewBox="0 0 420 185" className="w-full h-auto max-h-[210px]">
            <Terminal x={46} y={78} label="V_in" />
            <Wire d="M50 78 H76" />
            <ResistorH x={76} y={78} w={46} label="R₁" value={v.R1} />
            <Wire d="M122 78 H182 M152 78 V34 H192" />
            <Dot x={152} y={78} />
            <ResistorH x={192} y={34} w={54} label="R_f" value={v.Rf} />
            <Wire d="M246 34 H296 V92" />
            <Dot x={296} y={92} />
            <OpAmpSymbol x={182} y={92} w={68} h={58} />
            <text x={158} y={68} fill="var(--schematic-accent)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">I_IB−</text>
            <Wire d="M182 106 H142 V120" />
            <ResistorV x={142} y={120} h={38} label="R_c" value={v.Rc || 'R₁‖R_f'} side="left" />
            <Ground x={142} y={158} />
            <text x={150} y={114} fill="var(--schematic-accent)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">I_IB+</text>
            <Wire d="M250 92 H346" />
            <Terminal x={350} y={92} label="V_out" align="right" />
          </svg>
        );

      case 'rc-lpf':
        return (
          <svg viewBox="0 0 380 150" className="w-full h-auto max-h-[175px]">
            <Terminal x={55} y={58} label="V_in" />
            <Wire d="M59 58 H115" />
            <ResistorH x={115} y={58} w={56} label="R" value={v.R} />
            <Wire d="M171 58 H296" />
            <Dot x={235} y={58} />
            <CapV x={235} y={58} label="C" value={v.C} side="right" />
            <Wire d="M235 90 V106" />
            <Ground x={235} y={106} />
            <Terminal x={300} y={58} label="V_out" align="right" />
          </svg>
        );

      case 'rc-hpf':
        return (
          <svg viewBox="0 0 380 150" className="w-full h-auto max-h-[175px]">
            <Terminal x={55} y={58} label="V_in" />
            <Wire d="M59 58 H120" />
            <CapH x={120} y={58} label="C" value={v.C} />
            <Wire d="M155 58 H296" />
            <Dot x={235} y={58} />
            <ResistorV x={235} y={58} h={46} label="R" value={v.R} side="right" />
            <Ground x={235} y={104} />
            <Terminal x={300} y={58} label="V_out" align="right" />
          </svg>
        );

      case 'sallen-key-lpf':
      case 'cascaded-lpf':
        return (
          <svg viewBox="0 0 480 215" className="w-full h-auto max-h-[235px]">
            <Terminal x={34} y={88} label="V_in" />
            <Wire d="M38 88 H56" />
            <ResistorH x={56} y={88} w={42} label="R_A" value={v.R} />
            <Wire d="M98 88 H124" />
            <Dot x={112} y={88} />
            <Wire d="M112 88 V30 H185" />
            <CapH x={185} y={30} label="C₁" value={v.C} />
            <Wire d="M220 30 H330 V102" />
            <ResistorH x={124} y={88} w={42} label="R_B" value={v.R} />
            <Wire d="M166 88 H225" />
            <Dot x={190} y={88} />
            <CapV x={190} y={88} label="C₂" value={v.C} side="left" />
            <Ground x={190} y={120} />
            <OpAmpSymbol x={225} y={102} w={66} h={56} flipY={true} />
            <Wire d="M225 116 H214 V152 H260" />
            <Dot x={236} y={152} />
            <ResistorV x={236} y={152} h={32} label="R₂" value={v.R2} side="left" />
            <Ground x={236} y={184} />
            <ResistorH x={260} y={152} w={44} label="R₁" value={v.R1} />
            <Wire d="M304 152 H330 V102" />
            <Dot x={330} y={102} />
            <text x={332} y={176} textAnchor="middle" fill="var(--schematic-muted)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">DF = 2 − R₁/R₂</text>
            <Wire d="M291 102 H374" />
            <Terminal x={378} y={102} label={type === 'cascaded-lpf' ? '→ Stage 2' : 'V_out'} align="right" />
          </svg>
        );

      case 'sallen-key-hpf':
      case 'cascaded-hpf':
        return (
          <svg viewBox="0 0 480 215" className="w-full h-auto max-h-[235px]">
            <Terminal x={34} y={88} label="V_in" />
            <Wire d="M38 88 H62" />
            <CapH x={62} y={88} label="C₁" value={v.C} />
            <Wire d="M97 88 H128" />
            <Dot x={114} y={88} />
            <Wire d="M114 88 V30 H178" />
            <ResistorH x={178} y={30} w={46} label="R_A" value={v.R} />
            <Wire d="M224 30 H330 V102" />
            <CapH x={128} y={88} label="C₂" value={v.C} />
            <Wire d="M163 88 H225" />
            <Dot x={190} y={88} />
            <ResistorV x={190} y={88} h={36} label="R_B" value={v.R} side="left" />
            <Ground x={190} y={124} />
            <OpAmpSymbol x={225} y={102} w={66} h={56} flipY={true} />
            <Wire d="M225 116 H214 V152 H260" />
            <Dot x={236} y={152} />
            <ResistorV x={236} y={152} h={32} label="R₂" value={v.R2} side="left" />
            <Ground x={236} y={184} />
            <ResistorH x={260} y={152} w={44} label="R₁" value={v.R1} />
            <Wire d="M304 152 H330 V102" />
            <Dot x={330} y={102} />
            <text x={332} y={176} textAnchor="middle" fill="var(--schematic-muted)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">DF = 2 − R₁/R₂</text>
            <Wire d="M291 102 H374" />
            <Terminal x={378} y={102} label={type === 'cascaded-hpf' ? '→ Next Stage' : 'V_out'} align="right" />
          </svg>
        );

      case 'mfb-bpf':
        return (
          <svg viewBox="0 0 445 205" className="w-full h-auto max-h-[225px]">
            <Terminal x={34} y={114} label="V_in" />
            <Wire d="M38 114 H50" />
            <ResistorH x={50} y={114} w={42} label="R₁" value={v.R1} />
            <Wire d="M92 114 H140" />
            <Dot x={126} y={114} />
            <ResistorV x={126} y={114} h={42} label="R₃" value={v.R3} side="left" />
            <Ground x={126} y={156} />
            <CapH x={140} y={114} label="C₂" value={v.C} />
            <Wire d="M175 114 H218" />
            {/* Outer feedback path: C₁ (middle node to V_out) */}
            <Wire d="M126 114 V24 H210" />
            <CapH x={210} y={24} label="C₁" value={v.C} />
            <Wire d="M245 24 H322 V128" />
            {/* Inner feedback path: R₂ (inverting node to V_out for DC feedback) */}
            <Wire d="M192 114 V70 H206" />
            <Dot x={192} y={114} />
            <ResistorH x={206} y={70} w={46} label="R₂" value={v.R2} />
            <Wire d="M252 70 H322" />
            <Dot x={322} y={70} />
            <OpAmpSymbol x={218} y={128} w={66} h={56} />
            <Wire d="M218 142 H188 V158" />
            <Ground x={188} y={158} />
            <Wire d="M284 128 H376" />
            <Dot x={322} y={128} />
            <Terminal x={380} y={128} label="V_out" align="right" />
            <text x={225} y={194} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">Constraint: A₀ &lt; 2Q²</text>
          </svg>
        );

      case 'state-variable':
      case 'notch-60hz':
        return (
          <svg viewBox="0 0 465 185" className="w-full h-auto max-h-[210px]">
            <Terminal x={32} y={64} label="V_in" />
            <Wire d="M36 64 H66" />
            <BlockBox x={66} y={42} w={84} h={46} title="Summing" sub="R₅ / R₆ → Q" />
            <Wire d="M150 64 H192" />
            <Dot x={170} y={64} />
            <text x={170} y={32} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">HPF Out</text>
            <Wire d="M170 64 V38" />
            <BlockBox x={192} y={42} w={82} h={46} title="Int. 1" sub="R₄, C₁" />
            <Wire d="M274 64 H316" />
            <Dot x={295} y={64} />
            <text x={295} y={32} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9" fontFamily="JetBrains Mono, monospace">BPF Out</text>
            <Wire d="M295 64 V38" />
            <BlockBox x={316} y={42} w={82} h={46} title="Int. 2" sub="R₇, C₂" />
            <Wire d="M398 64 H424" />
            <Dot x={408} y={64} />
            <text x={428} y={68} fill="var(--schematic-accent)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">LPF</text>
            {/* Feedback paths */}
            <Wire d="M408 64 V126 H108 V88" />
            <Wire d="M295 64 V106 H125 V88" />
            {type === 'notch-60hz' ? (
              <BlockBox x={195} y={136} w={155} h={34} title="Sum HPF + LPF" sub="60 Hz Notch Out" />
            ) : (
              <text x={255} y={150} textAnchor="middle" fill="var(--schematic-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Feedback: LPF → (−) Summing | BPF → (+) Damping</text>
            )}
          </svg>
        );

      case 'mfb-bsf':
        return (
          <svg viewBox="0 0 440 155" className="w-full h-auto max-h-[180px]">
            <Terminal x={38} y={64} label="V_in" />
            <Wire d="M42 64 H78" />
            <Dot x={66} y={64} />
            <BlockBox x={78} y={40} w={106} h={48} title="MFB Band-Pass" sub="f₀, Q, BW" />
            <Wire d="M184 64 H255" />
            <Wire d="M66 64 V116 H276 V90" />
            <BlockBox x={255} y={42} w={106} h={48} title="Summing Amp" sub="V_in − V_BP" />
            <Wire d="M361 66 H392" />
            <Terminal x={396} y={66} label="V_out" align="right" />
          </svg>
        );

      case 'instrumentation-3op':
      case 'ad622':
        return (
          <svg viewBox="0 0 480 230" className="w-full h-auto max-h-[250px]">
            <Terminal x={48} y={44} label="V_in1" />
            <Terminal x={48} y={180} label="V_in2" />
            <Wire d="M52 44 H118" />
            <Wire d="M52 180 H118" />
            {/* A1: + on top (44), - on bottom (72) */}
            <OpAmpSymbol x={118} y={58} w={54} h={48} flipY={true} label="A1" />
            {/* A2: - on top (152), + on bottom (180) */}
            <OpAmpSymbol x={118} y={166} w={54} h={48} flipY={false} label="A2" />
            {/* Gain resistor R_G between A1(-) and A2(-) */}
            <Wire d="M118 72 H92 V88" />
            <Wire d="M118 152 H92 V136" />
            <ResistorV x={92} y={88} h={48} label="R_G" value={v.RG} side="left" />
            <Dot x={104} y={72} />
            <Dot x={104} y={152} />
            {/* Feedback resistor R for A1 */}
            <Wire d="M104 72 V98 H134" />
            <ResistorH x={134} y={98} w={42} label="R" />
            <Wire d="M176 98 H200 V58" />
            <Dot x={200} y={58} />
            {/* Feedback resistor R for A2 */}
            <Wire d="M104 152 V126 H134" />
            <ResistorH x={134} y={126} w={42} label="R" />
            <Wire d="M176 126 H200 V166" />
            <Dot x={200} y={166} />
            {/* Outputs into Difference Amplifier A3 */}
            <Wire d="M172 58 H228 V96 H262" />
            <Wire d="M172 166 H228 V128 H262" />
            <BlockBox x={262} y={80} w={116} h={64} title="Diff Amp A3" sub={type === 'ad622' ? 'AD622 IC' : 'A_cl = 1+2R/R_G'} />
            <Wire d="M378 112 H412" />
            <Terminal x={416} y={112} label="V_out" align="right" />
          </svg>
        );

      case 'iso124':
      case 'transformer-iso':
        return (
          <svg viewBox="0 0 440 155" className="w-full h-auto max-h-[180px]">
            <Terminal x={36} y={76} label="V_in" />
            <Wire d="M40 76 H66" />
            <BlockBox x={66} y={48} w={106} h={56} title="Input Stage" sub={type === 'iso124' ? 'Modulator (PWM)' : 'Gain A_v1'} />
            <rect x={198} y={24} width={44} height={106} rx="4" fill="var(--accent-soft)" stroke="var(--schematic-accent)" strokeDasharray="4 3" strokeWidth="1.5" />
            <text x={220} y={73} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {type === 'iso124' ? 'C_iso' : 'XFMR'}
            </text>
            <text x={220} y={87} textAnchor="middle" fill="var(--schematic-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Barrier</text>
            <Wire d="M172 76 H198 M242 76 H268" />
            <BlockBox x={268} y={48} w={106} h={56} title="Output Stage" sub={type === 'iso124' ? 'Demodulator' : 'Gain A_v2'} />
            <Wire d="M374 76 H398" />
            <Terminal x={402} y={76} label="V_out" align="right" />
          </svg>
        );

      case 'ota-basic':
      case 'ota-am':
        return (
          <svg viewBox="0 0 460 170" className="w-full h-auto max-h-[195px]">
            <Terminal x={78} y={70} label={type === 'ota-am' ? 'v_carrier' : 'V_in+'} />
            <Terminal x={78} y={98} label="V_in−" />
            <Wire d="M82 70 H185 M82 98 H185" />
            <OpAmpSymbol x={185} y={84} w={74} h={62} flipY={true} label="OTA" />
            <circle cx={261} cy={84} r="10" fill="var(--bg-surface)" stroke="var(--schematic-accent)" strokeWidth="1.8" />
            <Wire d="M222 100 V138" />
            <Terminal x={222} y={142} label={type === 'ota-am' ? 'I_BIAS (v_mod)' : 'I_BIAS'} align="right" />
            <Wire d="M271 84 H365" />
            <Dot x={322} y={84} />
            <ResistorV x={322} y={84} h={42} label="R_L" value={v.RL} side="right" />
            <Ground x={322} y={126} />
            <Terminal x={369} y={84} label="V_out" align="right" />
          </svg>
        );

      case 'log-diode':
      case 'log-bjt':
      case 'antilog-bjt':
        return (
          <svg viewBox="0 0 410 185" className="w-full h-auto max-h-[205px]">
            <Terminal x={44} y={92} label="V_in" />
            <Wire d="M48 92 H76" />
            {type === 'antilog-bjt' ? (
              <BjtH x={76} y={92} w={52} label="Q₁" value={v.IEBO} mode="antilog-in" />
            ) : (
              <ResistorH x={76} y={92} w={48} label="R₁" value={v.R1} />
            )}
            <Wire d={type === 'antilog-bjt' ? 'M128 92 H180 M154 92 V38 H194' : 'M124 92 H180 M154 92 V38 H194'} />
            <Dot x={154} y={92} />
            {type === 'antilog-bjt' ? (
              <ResistorH x={194} y={38} w={58} label="R_f" value={v.Rf} />
            ) : type === 'log-diode' ? (
              <DiodeH x={194} y={38} w={58} label="D₁" value={v.IR} />
            ) : (
              <BjtH x={194} y={38} w={58} label="Q₁" value={v.IEBO} mode="log-fb" />
            )}
            <Wire d="M252 38 H298 V106" />
            <Dot x={298} y={106} />
            <OpAmpSymbol x={180} y={106} w={68} h={58} />
            <Wire d="M180 120 H145 V138" />
            <Ground x={145} y={138} />
            <Wire d="M248 106 H340" />
            <Terminal x={344} y={106} label="V_out" align="right" />
          </svg>
        );

      case 'const-current':
      case 'i-to-v':
      case 'v-to-i':
        return (
          <svg viewBox="0 0 470 170" className="w-full h-auto max-h-[195px]">
            <Terminal x={48} y={type === 'v-to-i' ? 114 : 84} label={type === 'i-to-v' ? 'I_in' : 'V_in'} />
            {type === 'v-to-i' ? (
              <>
                <Wire d="M52 114 H180" />
                <OpAmpSymbol x={180} y={100} w={68} h={58} flipY={false} />
                <Wire d="M180 86 H142" />
                <Dot x={156} y={86} />
                <ResistorH x={96} y={86} w={46} label="R₁" value={v.R1} />
                <Wire d="M96 86 H76" />
                <Ground x={76} y={86} />
                <Wire d="M156 86 V38 H196" />
                <ResistorH x={196} y={38} w={48} label="R_L" value={v.RL} />
                <Wire d="M244 38 H286 V100" />
                <Dot x={286} y={100} />
                <Wire d="M248 100 H330" />
                <Terminal x={334} y={100} label="I_L = V_in/R₁" align="right" />
              </>
            ) : (
              <>
                <Wire d="M52 84 H80" />
                {type === 'const-current' ? <ResistorH x={80} y={84} w={48} label="R_i" value={v.Ri} /> : <Wire d="M80 84 H128" />}
                <Wire d="M128 84 H180 M152 84 V36 H190" />
                <Dot x={152} y={84} />
                <ResistorH x={190} y={36} w={54} label={type === 'const-current' ? 'R_L' : 'R_f'} value={v.Rf || v.RL} />
                <Wire d="M244 36 H296 V98" />
                <Dot x={296} y={98} />
                <OpAmpSymbol x={180} y={98} w={68} h={58} />
                <Wire d="M180 112 H145 V130" />
                <Ground x={145} y={130} />
                <Wire d="M248 98 H330" />
                <Terminal x={334} y={98} label={type === 'const-current' ? 'I_L const' : 'V_out = −I_i·R_f'} align="right" />
              </>
            )}
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 380 120" className="w-full h-auto">
            <BlockBox x={100} y={30} w={180} h={60} title="Circuit Schematic" sub={type} />
          </svg>
        );
    }
  };

  return (
    <figure
      className="rounded-xl p-3 my-3"
      style={{ background: 'var(--schematic-bg)', border: '1px solid var(--border-hairline)' }}
    >
      {renderSvg()}
      {caption && (
        <figcaption className="text-center text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
