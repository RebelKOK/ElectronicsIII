import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { X, AlertTriangle, HelpCircle, Lightbulb, Calculator } from 'lucide-react';
import { MathText } from './MathText';

/**
 * Isolates embedded Latin/numeric/operator math expressions inside RTL Arabic text
 * so equations like "10^(1/10) = 1.25893" or "10 log₁₀(1 + ε²) = A_max" never bidi-reverse.
 */
function ArabicBidiText({ text }) {
  const s = String(text || '—');
  // Match contiguous LTR runs containing Latin letters or digits (plus adjacent math/unit punctuation, no Arabic letters)
  const ltrRe = /([A-Za-z0-9ΔωεπϕφτμΩ√±≈≤≥×÷−→⇒≠∞°∑∫][\w\s.,:;+\-−*/=^()[\]{}|<>≤≥≈±×÷√πΔωεϕφτμΩ°%₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹·→⇒≠∞'"]*[A-Za-z0-9Ωμ%°₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹)\]}]|[A-Za-z0-9μΩ]+)/g;
  const parts = [];
  let last = 0;
  let m;
  while ((m = ltrRe.exec(s)) !== null) {
    if (m.index > last) parts.push({ type: 'ar', val: s.slice(last, m.index) });
    // Trim trailing spaces back to Arabic side so spacing stays natural
    const raw = m[0];
    let trimmed = raw.trimEnd();
    let trail = raw.slice(trimmed.length);
    // Keep unmatched closing ')' / ']' / '}' outside the LTR run (e.g. Arabic "(وليس 20 log)")
    while (trimmed.endsWith(')') && (trimmed.match(/\(/g) || []).length < (trimmed.match(/\)/g) || []).length) {
      trail = ')' + trail;
      trimmed = trimmed.slice(0, -1);
    }
    while (trimmed.endsWith(']') && (trimmed.match(/\[/g) || []).length < (trimmed.match(/\]/g) || []).length) {
      trail = ']' + trail;
      trimmed = trimmed.slice(0, -1);
    }
    parts.push({ type: 'ltr', val: trimmed });
    if (trail) parts.push({ type: 'ar', val: trail });
    last = ltrRe.lastIndex;
  }
  if (last < s.length) parts.push({ type: 'ar', val: s.slice(last) });

  return (
    <>
      {parts.map((p, i) =>
        p.type === 'ltr' ? (
          <bdi key={i} dir="ltr" style={{ unicodeBidi: 'isolate' }} className="font-medium">
            {p.val}
          </bdi>
        ) : (
          <span key={i}>{p.val}</span>
        )
      )}
    </>
  );
}

const PopoverCtx = createContext(null);

export function ArabicPopoverProvider({ style = 'popover', children }) {
  const [active, setActive] = useState(null); // { id, title, explain, anchorRect }
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const close = useCallback(() => setActive(null), []);

  const openOrToggle = useCallback((payload) => {
    setActive((prev) => (prev && prev.id === payload.id ? null : payload));
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, close]);

  // Close floating popover on viewport scroll/resize to prevent stale placement
  useEffect(() => {
    if (!active || isMobile || style === 'docked') return;
    const onResize = () => close();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, isMobile, style, close]);

  const useSheet = isMobile;
  const useDocked = !isMobile && style === 'docked';

  return (
    <PopoverCtx.Provider value={{ active, openOrToggle, close }}>
      {children}

      {/* Mobile Bottom Sheet */}
      {active && useSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center anim-backdrop"
          style={{ background: 'var(--backdrop)' }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Arabic step explanation"
        >
          <div
            className="w-full max-h-[82vh] overflow-y-auto rounded-t-2xl anim-sheet pb-6 pt-3 px-4"
            style={{
              background: 'var(--bg-surface)',
              borderTop: '1px solid var(--border-strong)',
              boxShadow: 'var(--popover-shadow)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full" style={{ background: 'var(--border-strong)' }} />
            <PopoverContent active={active} onClose={close} />
          </div>
        </div>
      )}

      {/* Desktop Floating Smart-Positioned Popover */}
      {active && !useSheet && !useDocked && (
        <DesktopFloatingPopover active={active} onClose={close} />
      )}

      {/* Desktop Docked Panel */}
      {active && !useSheet && useDocked && (
        <div
          className="fixed bottom-4 right-4 z-50 w-[410px] max-w-[92vw] max-h-[60vh] overflow-y-auto rounded-xl p-4 anim-popover"
          style={{
            background: 'var(--bg-surface)',
            border: '1.5px solid var(--accent)',
            boxShadow: 'var(--popover-shadow)',
          }}
          role="dialog"
          aria-label="Docked Arabic explanation panel"
        >
          <PopoverContent active={active} onClose={close} />
        </div>
      )}
    </PopoverCtx.Provider>
  );
}

function DesktopFloatingPopover({ active, onClose }) {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ top: 100, left: 100, ready: false });

  useEffect(() => {
    const compute = () => {
      const popW = Math.min(395, window.innerWidth - 28);
      const popH = ref.current ? ref.current.offsetHeight : 290;
      const r = active.anchorRect;
      const gap = 10;

      // Try placing below first; flip above if clipped
      let top = r.bottom + gap;
      if (top + popH > window.innerHeight - 16) {
        top = Math.max(16, r.top - popH - gap);
      }

      // Align right edge near trigger button, clamp within viewport
      let left = r.right - popW;
      if (left < 16) left = r.left;
      if (left + popW > window.innerWidth - 16) {
        left = window.innerWidth - popW - 16;
      }
      left = Math.max(16, left);
      setCoords({ top, left, width: popW, ready: true });
    };

    compute();
    const raf = requestAnimationFrame(compute);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  useEffect(() => {
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target) && !e.target.closest('.q-trigger')) {
        onClose();
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="fixed z-50 rounded-xl p-4 max-h-[75vh] overflow-y-auto anim-popover"
      style={{
        top: coords.top,
        left: coords.left,
        width: coords.width || 395,
        opacity: coords.ready ? 1 : 0,
        background: 'var(--bg-surface)',
        border: '1.5px solid var(--border-strong)',
        boxShadow: 'var(--popover-shadow)',
      }}
      role="dialog"
      aria-label="Arabic step explanation"
    >
      <PopoverContent active={active} onClose={onClose} />
    </div>
  );
}

function PopoverContent({ active, onClose }) {
  const explain = active.explain || {};
  return (
    <div className="space-y-3">
      <div
        className="flex items-start justify-between gap-3 pb-2.5"
        style={{ borderBottom: '1px solid var(--border-hairline)' }}
      >
        <div className="arabic-text flex-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-text)', direction: 'ltr', textAlign: 'left' }}>
            <MathText text={active.title || 'Step Explanation'} />
          </div>
          <div className="text-sm font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
            توضيح الخطوة بالتفصيل
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          style={{ color: 'var(--text-muted)', background: 'var(--bg-subtle)' }}
          aria-label="Close explanation"
        >
          <X size={16} />
        </button>
      </div>

      {/* Block 1: What */}
      <div className="arabic-text rounded-lg p-2.5" style={{ background: 'var(--bg-subtle)' }}>
        <div className="flex items-center gap-1.5 text-xs font-bold mb-1" style={{ color: 'var(--accent-text)' }}>
          <HelpCircle size={14} />
          <span>شنو سوينا هنا؟</span>
        </div>
        <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
          <ArabicBidiText text={explain.what} />
        </p>
      </div>

      {/* Block 2: Why */}
      <div className="arabic-text rounded-lg p-2.5" style={{ background: 'var(--bg-subtle)' }}>
        <div className="flex items-center gap-1.5 text-xs font-bold mb-1" style={{ color: 'var(--success)' }}>
          <Lightbulb size={14} />
          <span>ليش استخدمنا هذا القانون / الخطوة؟</span>
        </div>
        <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
          <ArabicBidiText text={explain.why} />
        </p>
      </div>

      {/* Block 3: Numbers & Conversions */}
      <div className="arabic-text rounded-lg p-2.5" style={{ background: 'var(--bg-subtle)' }}>
        <div className="flex items-center gap-1.5 text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
          <Calculator size={14} />
          <span>منين أجت الأرقام والتحويلات؟</span>
        </div>
        <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
          <ArabicBidiText text={explain.numbers} />
        </p>
      </div>

      {/* Optional Arabic Exam Trap */}
      {explain.examTrap && (
        <div
          className="arabic-text rounded-lg p-2.5 flex items-start gap-2"
          style={{
            background: 'var(--warn-bg)',
            border: '1px solid var(--warn-border)',
          }}
        >
          <AlertTriangle size={15} className="shrink-0 mt-1" style={{ color: 'var(--warn)' }} />
          <div>
            <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--warn)' }}>
              مصيدة امتحانية
            </div>
            <p className="text-[13px]" style={{ color: 'var(--text-primary)' }}>
              <ArabicBidiText text={explain.examTrap} />
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Circular '?' button placed directly beside every formula and calculation step.
 */
export function ArabicQuestionButton({ id, title, explain, label = 'Explain this step in Arabic' }) {
  const ctx = useContext(PopoverCtx);
  const btnRef = useRef(null);
  const isOpen = ctx?.active?.id === id;

  const handleClick = (e) => {
    e.stopPropagation();
    const rect = btnRef.current?.getBoundingClientRect() || {
      top: 100,
      bottom: 136,
      left: 100,
      right: 136,
    };
    ctx?.openOrToggle({ id, title, explain, anchorRect: rect });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      className="q-trigger shrink-0"
      aria-label={label}
      aria-expanded={isOpen}
      title="توضيح الخطوة بالعربية"
      onClick={handleClick}
    >
      ?
    </button>
  );
}
