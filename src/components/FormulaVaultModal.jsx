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

  const { groups, totalCount } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];
    let count = 0;

    chapters.forEach((ch) => {
      if (chFilter !== 'all' && ch.id !== chFilter) return;
      const topicGroups = [];

      ch.topics.forEach((t) => {
        const matched = (t.formulas || [])
          .map((f, idx) => ({
            id: `${t.id}-vf-${idx}`,
            orderNum: String(idx + 1).padStart(2, '0'),
            topicCode: t.code,
            topicTitle: t.shortTitle || t.title,
            ...f,
          }))
          .filter((f) => {
            if (!q) return true;
            return (
              f.name.toLowerCase().includes(q) ||
              (f.note || '').toLowerCase().includes(q) ||
              f.topicTitle.toLowerCase().includes(q) ||
              f.topicCode.toLowerCase().includes(q)
            );
          });

        if (matched.length > 0) {
          topicGroups.push({
            topicId: t.id,
            topicCode: t.code,
            topicTitle: t.shortTitle || t.title,
            formulas: matched,
          });
          count += matched.length;
        }
      });

      if (topicGroups.length > 0) {
        out.push({
          chapterId: ch.id,
          chapterTitle: ch.title,
          chapterShort: ch.shortTitle || ch.title,
          topics: topicGroups,
        });
      }
    });

    return { groups: out, totalCount: count };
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
                {totalCount} problem-used formula{totalCount === 1 ? '' : 's'} · click ? for RTL Arabic derivation note
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn h-8 w-8"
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
                className="subtle-btn whitespace-nowrap"
                style={
                  chFilter === b.id
                    ? {
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-text)',
                        borderColor: 'var(--accent)',
                      }
                    : undefined
                }
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {groups.length === 0 ? (
            <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
              No formulas match your filter.
            </div>
          ) : (
            groups.map((cg) => (
              <section key={cg.chapterId} className="space-y-3">
                <h3
                  className="text-xs font-bold uppercase tracking-wider pb-1.5 border-b"
                  style={{ color: 'var(--text-muted)', borderColor: 'var(--border-hairline)' }}
                >
                  {cg.chapterTitle}
                </h3>
                <div className="space-y-3">
                  {cg.topics.map((tg) => (
                    <div key={tg.topicId} className="space-y-1.5">
                      <div className="text-xs font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                        <span className="font-mono" style={{ color: 'var(--accent-text)' }}>
                          {tg.topicCode}
                        </span>
                        <span>{tg.topicTitle}</span>
                        <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {tg.formulas.length}
                        </span>
                      </div>
                      <div className="paper-card overflow-hidden divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                        {tg.formulas.map((f) => (
                          <div
                            key={f.id}
                            className="p-3.5 flex items-start justify-between gap-3"
                            style={{ borderColor: 'var(--border-hairline)' }}
                          >
                            <div className="flex items-start gap-2.5 min-w-0 flex-1">
                              <span
                                className="text-[11px] font-mono font-semibold pt-0.5 shrink-0 select-none"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {f.orderNum}
                              </span>
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                                  <MathText text={f.name} />
                                </div>
                                <MathBlock latex={f.latex} />
                                {f.note && (
                                  <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                                    <MathText text={f.note} />
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="shrink-0">
                              <ArabicQuestionButton
                                id={`vault-${f.id}`}
                                title={`${f.topicCode} · ${f.name}`}
                                explain={f.arabic}
                                label={`Explain ${f.name} in Arabic`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
