import { useState, useMemo, useEffect } from 'react';
import { X, Search, Library } from 'lucide-react';
import { MathBlock, MathText } from './MathText';
import { ArabicQuestionButton } from './ArabicPopover';

export default function FormulaVaultModal({ open, onClose, chapters }) {
  const [query, setQuery] = useState('');
  const [chFilter, setChFilter] = useState('all');

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const items = useMemo(() => {
    const out = [];
    chapters.forEach((ch) => {
      if (chFilter !== 'all' && ch.id !== chFilter) return;
      ch.topics.forEach((t) => {
        (t.formulas || []).forEach((f, idx) => {
          out.push({
            id: `${t.id}-vf-${idx}`,
            chapterId: ch.id,
            chapterShort: ch.shortTitle || ch.title,
            topicCode: t.code,
            topicTitle: t.shortTitle || t.title,
            ...f,
          });
        });
      });
    });
    const q = query.trim().toLowerCase();
    if (!q) return out;
    return out.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        (f.note || '').toLowerCase().includes(q) ||
        f.topicTitle.toLowerCase().includes(q) ||
        f.topicCode.toLowerCase().includes(q)
    );
  }, [chapters, query, chFilter]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6 anim-backdrop"
      style={{ background: 'var(--backdrop)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global Formula Vault"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl overflow-hidden anim-popover"
        style={{
          background: 'var(--bg-app)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--popover-shadow)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 flex items-center justify-between gap-3 shrink-0"
          style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-hairline)' }}
        >
          <div className="flex items-center gap-2.5">
            <Library size={19} style={{ color: 'var(--accent-text)' }} />
            <div>
              <h2 className="text-base font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                Global Formula Vault
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {items.length} exam-night formulas · click ? for RTL Arabic derivation note
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg flex items-center justify-center cursor-pointer"
            style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
            aria-label="Close Formula Vault"
          >
            <X size={17} />
          </button>
        </div>

        <div
          className="px-5 py-3 flex flex-col sm:flex-row gap-2.5 shrink-0"
          style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-hairline)' }}
        >
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formula name, variable, or topic..."
              className="w-full pl-9 pr-3 py-2 rounded-lg text-sm outline-none border"
              style={{
                background: 'var(--bg-app)',
                color: 'var(--text-primary)',
                borderColor: 'var(--border-hairline)',
              }}
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto">
            {[
              { id: 'all', label: 'All' },
              ...chapters.map((c) => ({ id: c.id, label: c.shortTitle || c.id.toUpperCase() })),
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setChFilter(b.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer border"
                style={{
                  background: chFilter === b.id ? 'var(--accent)' : 'var(--bg-subtle)',
                  color: chFilter === b.id ? 'var(--bg-app)' : 'var(--text-secondary)',
                  borderColor: chFilter === b.id ? 'var(--accent)' : 'var(--border-hairline)',
                }}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
              No formulas match your filter.
            </div>
          ) : (
            items.map((f) => (
              <div key={f.id} className="paper-card p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                      <MathText text={f.name} />
                    </span>
                    <span
                      className="text-[10.5px] font-mono px-2 py-0.5 rounded"
                      style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                    >
                      {f.topicCode}
                    </span>
                  </div>
                  <MathBlock latex={f.latex} />
                  {f.note && (
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <MathText text={f.note} />
                    </div>
                  )}
                </div>
                <ArabicQuestionButton
                  id={`vault-${f.id}`}
                  title={f.name}
                  explain={f.arabic}
                  label={`Explain ${f.name} in Arabic`}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
