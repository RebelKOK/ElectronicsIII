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
          <svg viewBox="0 0 430 175" className="w-full h-auto max-h-[205px]">
            <Terminal x={48} y={55} label="v₁ (−)" />
            <Terminal x={48} y={115} label="v₂ (+)" />
            <rect x={86} y={24} width={262} height={124} rx="8" fill="none" stroke="var(--schematic-muted)" strokeDasharray="5 4" strokeWidth="1.5" />
            <text x={217} y={16} textAnchor="middle" fill="var(--schematic-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Op-Amp Equivalent Model</text>
            <Wire d="M52 55 H132 V66 M52 115 H132 V108" />
            <ResistorV x={132} y={64} h={44} label="r_d" value={v.rd || '2 MΩ'} side="right" />
            <text x={111} y={89} textAnchor="middle" fill="var(--schematic-accent)" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">v_id</text>
            <circle cx={232} cy={85} r="24" fill="var(--bg-surface)" stroke="var(--schematic-accent)" strokeWidth="2" />
            <text x={232} y={81} textAnchor="middle" fill="var(--schematic-label)" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">A_ol·v_id</text>
            <text x={232} y={94} textAnchor="middle" fill="var(--schematic-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">+ / −</text>
            <Wire d="M232 109 V128" />
            <Ground x={232} y={128} />
            <Wire d="M256 85 H274" />
            <ResistorH x={274} y={85} w={46} label="r_o" value={v.ro || '75 Ω'} />
            <Wire d="M320 85 H376" />
            <Terminal x={380} y={85} label="V_o" align="right" />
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
          <svg viewBox="0 0 430 185" className="w-full h-auto max-h-[210px]">
            <Terminal x={40} y={100} label="V_i" />
            <Wire d="M44 100 H64" />
            <ResistorH x={64} y={100} w={42} label="R₁" value={v.R1} />
            <Wire d="M106 100 H175 M130 100 V42 H148" />
            <Dot x={130} y={100} />
            <ResistorH x={148} y={42} w={44} label="R₂" value={v.R2} />
            <Wire d="M192 42 H242" />
            <Dot x={218} y={42} />
            <text x={218} y={29} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">v_x</text>
            <ResistorV x={218} y={42} h={42} label="R₃" value={v.R3} side="right" />
            <Ground x={218} y={84} />
            <ResistorH x={242} y={42} w={44} label="R₄" value={v.R4} />
            <Wire d="M286 42 H316 V114" />
            <Dot x={316} y={114} />
            <OpAmpSymbol x={175} y={114} w={68} h={58} />
            <Wire d="M175 128 H148 V146" />
            <Ground x={148} y={146} />
            <Wire d="M243 114 H362" />
            <Terminal x={366} y={114} label="V_o" align="right" />
          </svg>
        );

      case 'non-inverting':
        return (
          <svg viewBox="0 0 400 180" className="w-full h-auto max-h-[205px]">
            <Terminal x={48} y={110} label={v.vinLabel || 'V_in'} />
            <Wire d="M52 110 H180" />
            <OpAmpSymbol x={180} y={96} w={68} h={58} flipY={true} />
            <Wire d="M180 82 H130 V42 H188" />
            <Dot x={130} y={82} />
            <ResistorV x={130} y={82} h={46} label="R₁" value={v.R1} side="left" />
            <Ground x={130} y={128} />
            <ResistorH x={188} y={42} w={56} label={v.rfLabel || 'R_f'} value={v.Rf} />
            <Wire d="M244 42 H295 V96" />
            <Dot x={295} y={96} />
            <Wire d="M248 96 H340" />
            <Terminal x={344} y={96} label="V_out" align="right" />
          </svg>
        );

      case 'voltage-follower':
        return (
          <svg viewBox="0 0 380 140" className="w-full h-auto max-h-[165px]">
            <Terminal x={55} y={88} label="V_in" />
            <Wire d="M59 88 H160" />
            <OpAmpSymbol x={160} y={74} w={70} h={58} flipY={true} />
            <Wire d="M160 60 H125 V26 H270 V74" />
            <Dot x={270} y={74} />
            <Wire d="M230 74 H316" />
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
          <svg viewBox="0 0 400 165" className="w-full h-auto max-h-[190px]">
            <Terminal x={58} y={96} label="V_in" />
            <Wire d="M62 96 H175" />
            <OpAmpSymbol x={175} y={82} w={70} h={58} flipY={true} />
            {type === 'comparator-zero' ? (
              <>
                <Wire d="M175 68 H135 V110" />
                <Ground x={135} y={110} />
              </>
            ) : (
              <>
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
          <svg viewBox="0 0 420 175" className="w-full h-auto max-h-[200px]">
            <Terminal x={48} y={86} label="V_in" />
            <Wire d="M52 86 H76" />
            <ResistorH x={76} y={86} w={48} label="R_i" value={v.R} />
            <Wire d="M124 86 H180 M152 86 V36 H195" />
            <Dot x={152} y={86} />
            {/* Zener diode symbol */}
            <rect x={195} y={25} width={58} height={22} rx="4" fill="var(--bg-subtle)" stroke="var(--schematic-accent)" strokeWidth="1.5" />
            <text x={224} y={40} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">Zener V_Z</text>
            <Wire d="M253 36 H295 V100" />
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
            <Terminal x={46} y={76} label="V_in" />
            <Wire d="M50 76 H76" />
            <ResistorH x={76} y={76} w={46} label="R₁" value={v.R1} />
            <Wire d="M122 76 H182 M152 76 V34 H192" />
            <Dot x={152} y={76} />
            <ResistorH x={192} y={34} w={54} label="R_f" value={v.Rf} />
            <Wire d="M246 34 H296 V92" />
            <Dot x={296} y={92} />
            <OpAmpSymbol x={182} y={92} w={68} h={58} />
            <text x={158} y={66} fill="var(--schematic-accent)" fontSize="8.8" fontFamily="JetBrains Mono, monospace">I_IB−</text>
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
          <svg viewBox="0 0 440 205" className="w-full h-auto max-h-[225px]">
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
            <Wire d="M291 102 H376" />
            <Terminal x={380} y={102} label={type === 'cascaded-lpf' ? '→ Stage 2' : 'V_out'} align="right" />
          </svg>
        );

      case 'sallen-key-hpf':
      case 'cascaded-hpf':
        return (
          <svg viewBox="0 0 440 205" className="w-full h-auto max-h-[225px]">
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
            <Wire d="M291 102 H376" />
            <Terminal x={380} y={102} label={type === 'cascaded-hpf' ? '→ Next Stage' : 'V_out'} align="right" />
          </svg>
        );

      case 'mfb-bpf':
        return (
          <svg viewBox="0 0 440 190" className="w-full h-auto max-h-[215px]">
            <Terminal x={36} y={96} label="V_in" />
            <Wire d="M40 96 H62" />
            <ResistorH x={62} y={96} w={42} label="R₁" value={v.R1} />
            <Wire d="M104 96 H134" />
            <Dot x={122} y={96} />
            <ResistorV x={122} y={96} h={42} label="R₃" value={v.R3} side="left" />
            <Ground x={122} y={138} />
            <CapH x={134} y={96} label="C₂" value={v.C} />
            <Wire d="M169 96 H215" />
            <Wire d="M122 96 V34 H206" />
            <ResistorH x={206} y={34} w={46} label="R₂" value={v.R2} />
            <Wire d="M252 34 H322 V110" />
            <Wire d="M188 96 V64 H210" />
            <Dot x={188} y={96} />
            <CapH x={210} y={64} label="C₁" value={v.C} />
            <Wire d="M245 64 H322" />
            <Dot x={322} y={64} />
            <OpAmpSymbol x={215} y={110} w={66} h={56} />
            <Wire d="M215 124 H185 V142" />
            <Ground x={185} y={142} />
            <Wire d="M281 110 H374" />
            <Dot x={322} y={110} />
            <Terminal x={378} y={110} label="V_out" align="right" />
            <text x={225} y={176} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.2" fontFamily="JetBrains Mono, monospace">Constraint: A₀ &lt; 2Q²</text>
          </svg>
        );

      case 'state-variable':
      case 'notch-60hz':
        return (
          <svg viewBox="0 0 460 185" className="w-full h-auto max-h-[210px]">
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
            <text x={428} y={68} fill="var(--schematic-accent)" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">LPF</text>
            {/* Feedback path */}
            <Wire d="M408 64 V126 H108 V88" />
            <Wire d="M295 88 V106 H125 V88" />
            {type === 'notch-60hz' ? (
              <BlockBox x={195} y={136} w={155} h={34} title="Sum HPF + LPF" sub="60 Hz Notch Out" />
            ) : (
              <text x={255} y={150} textAnchor="middle" fill="var(--schematic-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Feedback: LPF → (−) Summing | BPF → (+) Damping</text>
            )}
          </svg>
        );

      case 'mfb-bsf':
        return (
          <svg viewBox="0 0 430 155" className="w-full h-auto max-h-[180px]">
            <Terminal x={38} y={64} label="V_in" />
            <Wire d="M42 64 H78" />
            <Dot x={66} y={64} />
            <BlockBox x={78} y={40} w={106} h={48} title="MFB Band-Pass" sub="f₀, Q, BW" />
            <Wire d="M184 64 H255" />
            <Wire d="M66 64 V116 H276 V84" />
            <BlockBox x={255} y={42} w={106} h={48} title="Summing Amp" sub="V_in − V_BP" />
            <Wire d="M361 66 H392" />
            <Terminal x={396} y={66} label="V_out" align="right" />
          </svg>
        );

      case 'instrumentation-3op':
      case 'ad622':
        return (
          <svg viewBox="0 0 440 185" className="w-full h-auto max-h-[210px]">
            <Terminal x={42} y={50} label="V_in1" />
            <Terminal x={42} y={134} label="V_in2" />
            <Wire d="M46 50 H110 M46 134 H110" />
            <OpAmpSymbol x={110} y={50} w={54} h={44} flipY={true} label="A1" />
            <OpAmpSymbol x={110} y={134} w={54} h={44} flipY={true} label="A2" />
            <ResistorV x={88} y={68} h={48} label="R_G" value={v.RG} side="left" />
            <Wire d="M88 68 V64 H110 M88 116 V120 H110" />
            <Wire d="M164 50 H214 V74 H252 M164 134 H214 V110 H252" />
            <BlockBox x={252} y={60} w={110} h={64} title="Diff Amp A3" sub={type === 'ad622' ? 'AD622 IC' : 'A_cl = 1+2R/R_G'} />
            <Wire d="M362 92 H396" />
            <Terminal x={400} y={92} label="V_out" align="right" />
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
          <svg viewBox="0 0 420 165" className="w-full h-auto max-h-[190px]">
            <Terminal x={46} y={70} label={type === 'ota-am' ? 'v_carrier' : 'V_in+'} />
            <Terminal x={46} y={98} label="V_in−" />
            <Wire d="M50 70 H155 M50 98 H155" />
            <OpAmpSymbol x={155} y={84} w={74} h={62} flipY={true} label="OTA" />
            <circle cx={231} cy={84} r="10" fill="var(--bg-surface)" stroke="var(--schematic-accent)" strokeWidth="1.8" />
            <Wire d="M192 115 V138" />
            <Terminal x={192} y={142} label={type === 'ota-am' ? 'I_BIAS (v_mod)' : 'I_BIAS'} align="right" />
            <Wire d="M241 84 H335" />
            <Dot x={292} y={84} />
            <ResistorV x={292} y={84} h={42} label="R_L" value={v.RL} side="right" />
            <Ground x={292} y={126} />
            <Terminal x={339} y={84} label="V_out" align="right" />
          </svg>
        );

      case 'log-diode':
      case 'log-bjt':
      case 'antilog-bjt':
        return (
          <svg viewBox="0 0 410 170" className="w-full h-auto max-h-[195px]">
            <Terminal x={44} y={86} label="V_in" />
            <Wire d="M48 86 H76" />
            {type === 'antilog-bjt' ? (
              <rect x={76} y={72} width={56} height={28} rx="5" fill="var(--accent-soft)" stroke="var(--schematic-accent)" strokeWidth="1.8" />
            ) : (
              <ResistorH x={76} y={86} w={48} label="R₁" value={v.R1} />
            )}
            {type === 'antilog-bjt' && (
              <text x={104} y={90} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">BJT Q1</text>
            )}
            <Wire d="M124 86 H180 M152 86 V36 H194" />
            <Dot x={152} y={86} />
            {type === 'antilog-bjt' ? (
              <ResistorH x={194} y={36} w={56} label="R_f" value={v.Rf} />
            ) : (
              <>
                <rect x={194} y={24} width={60} height={24} rx="5" fill="var(--accent-soft)" stroke="var(--schematic-accent)" strokeWidth="1.8" />
                <text x={224} y={40} textAnchor="middle" fill="var(--schematic-accent)" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {type === 'log-diode' ? 'Diode D₁' : 'BJT Q₁'}
                </text>
              </>
            )}
            <Wire d="M254 36 H298 V100" />
            <Dot x={298} y={100} />
            <OpAmpSymbol x={180} y={100} w={68} h={58} />
            <Wire d="M180 114 H145 V132" />
            <Ground x={145} y={132} />
            <Wire d="M248 100 H340" />
            <Terminal x={344} y={100} label="V_out" align="right" />
          </svg>
        );

      case 'const-current':
      case 'i-to-v':
      case 'v-to-i':
        return (
          <svg viewBox="0 0 410 165" className="w-full h-auto max-h-[190px]">
            <Terminal x={48} y={type === 'v-to-i' ? 110 : 84} label={type === 'i-to-v' ? 'I_in' : 'V_in'} />
            {type === 'v-to-i' ? (
              <>
                <Wire d="M52 110 H180" />
                <OpAmpSymbol x={180} y={96} w={68} h={58} flipY={true} />
                <Wire d="M180 82 H140 V38 H286 V96" />
                <ResistorH x={196} y={38} w={48} label="R_L" value={v.RL} />
                <Dot x={140} y={82} />
                <ResistorV x={140} y={82} h={46} label="R₁" value={v.R1} side="left" />
                <Ground x={140} y={128} />
                <Wire d="M248 96 H330" />
                <Terminal x={334} y={96} label="I_L = V_in/R₁" align="right" />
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
                <Wire d="M248 98 H332" />
                <Terminal x={336} y={98} label={type === 'const-current' ? 'I_L const' : 'V_out = I_i·R_f'} align="right" />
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
