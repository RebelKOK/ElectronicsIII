import katex from 'katex';
import { useMemo } from 'react';

export function renderKatexHtml(latex, displayMode = false) {
  try {
    return katex.renderToString(String(latex || ''), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return String(latex || '');
  }
}

export function MathInline({ latex, className = '' }) {
  const html = useMemo(() => renderKatexHtml(latex, false), [latex]);
  return <span className={`inline-math ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathBlock({ latex, center = false, className = '' }) {
  const html = useMemo(() => renderKatexHtml(latex, true), [latex]);
  return (
    <div
      className={`katex-scroll ${center ? 'katex-display-center' : ''} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Splits prose containing $$...$$ (block) and $...$ (inline) math into crisp KaTeX + HTML spans.
 */
export function MathText({ text, className = '' }) {
  const parts = useMemo(() => {
    const s = String(text || '');
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
    const out = [];
    let last = 0;
    let m;
    while ((m = regex.exec(s)) !== null) {
      if (m.index > last) out.push({ type: 'text', value: s.slice(last, m.index) });
      const token = m[0];
      if (token.startsWith('$$')) {
        out.push({ type: 'block', value: token.slice(2, -2).trim() });
      } else {
        out.push({ type: 'inline', value: token.slice(1, -1).trim() });
      }
      last = regex.lastIndex;
    }
    if (last < s.length) out.push({ type: 'text', value: s.slice(last) });
    return out;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((p, i) => {
        if (p.type === 'text') return <span key={i}>{p.value}</span>;
        if (p.type === 'block') return <MathBlock key={i} latex={p.value} center className="my-2" />;
        return <MathInline key={i} latex={p.value} />;
      })}
    </span>
  );
}
