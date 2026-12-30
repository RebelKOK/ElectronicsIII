import { Bookmark, BookmarkCheck, Play, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MathBlock, MathText } from './MathText';
import { ArabicQuestionButton } from './ArabicPopover';
import SchematicDiagram from './SchematicDiagram';

function getBadgeStyle(source) {
  const s = String(source || '').toLowerCase();
  if (s.includes('lecture')) {
    return { bg: 'var(--accent-soft)', color: 'var(--accent-text)', border: 'var(--accent)' };
  }
  if (s.includes('floyd')) {
    return { bg: 'var(--success-bg)', color: 'var(--success)', border: 'var(--success-border)' };
  }
  return { bg: 'var(--priority-bg)', color: 'var(--priority-text)', border: 'var(--priority-border)' };
}

export default function WorkedProblemCard({
  problem,
  bookmarked,
  onToggleBookmark,
  onSimulate,
  ch2FocusMode,
  isPriorityChapter,
}) {
  const badge = getBadgeStyle(problem.source);

  return (
    <article
      className={`paper-card p-5 sm:p-6 space-y-5 transition-shadow ${
        ch2FocusMode && isPriorityChapter && problem.examTrap ? 'focus-highlight-ring' : ''
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border"
              style={{ background: badge.bg, color: badge.color, borderColor: badge.border }}
            >
              {problem.source}
            </span>
            {problem.refNumber && (
              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                {problem.refNumber}
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
            <MathText text={problem.title} />
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {problem.simulatorId && onSimulate && (
            <button
              type="button"
              onClick={() => onSimulate(problem.simulatorId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
              style={{
                background: 'var(--accent)',
                color: 'var(--bg-app)',
              }}
            >
              <Play size={13} />
              <span>Simulate</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleBookmark(problem.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors"
            style={{
              background: bookmarked ? 'var(--priority-bg)' : 'var(--bg-subtle)',
              color: bookmarked ? 'var(--priority-text)' : 'var(--text-secondary)',
              borderColor: bookmarked ? 'var(--priority-border)' : 'var(--border-hairline)',
            }}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark problem'}
          >
            {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Statement */}
      <div className="text-[15px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
        <MathText text={problem.statement} />
      </div>

      {/* Schematic */}
      {problem.schematic && (
        <SchematicDiagram
          type={problem.schematic}
          values={problem.schematicValues}
          caption={problem.schematicCaption}
        />
      )}

      {/* Given & Required */}
      <div
        className="grid sm:grid-cols-2 gap-4 rounded-xl p-4"
        style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
      >
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
            Given Data
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(problem.given || []).map((g, i) => (
              <span
                key={i}
                className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono border"
                style={{
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <MathText text={g} />
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
            Required
          </div>
          <ul className="space-y-1 text-sm" style={{ color: 'var(--text-primary)' }}>
            {(problem.required || []).map((req, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
                <MathText text={req} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Step-by-Step Solution */}
      <div className="space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          Step-by-Step Solution — Tap <span className="inline-block px-1.5 py-0.2 rounded-full border mx-0.5" style={{ borderColor: 'var(--accent)', color: 'var(--accent-text)' }}>?</span> for Arabic Explanation
        </div>

        {(problem.steps || []).map((step, idx) => (
          <div
            key={idx}
            className="rounded-xl p-4 space-y-3"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex items-center gap-2">
              <span
                className="h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold font-mono shrink-0"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              >
                {idx + 1}
              </span>
              <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                <MathText text={step.label} />
              </h4>
            </div>

            {/* Applied Formula Row */}
            <div
              className="flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5"
              style={{ background: 'var(--bg-subtle)' }}
            >
              <div className="min-w-0 flex-1">
                <div className="text-[10.5px] font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-muted)' }}>
                  Applied Formula
                </div>
                <MathBlock latex={step.formulaLatex} />
              </div>
              <ArabicQuestionButton
                id={`${problem.id}-s${idx}-f`}
                title={`${problem.title} · Step ${idx + 1} Formula`}
                explain={step.formulaArabic}
                label={`Explain formula for step ${idx + 1} in Arabic`}
              />
            </div>

            {/* Numerical Substitution Row */}
            <div
              className="flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5"
              style={{
                background: 'color-mix(in srgb, var(--accent-soft) 32%, var(--bg-surface))',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <div className="min-w-0 flex-1">
                <div className="text-[10.5px] font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--accent-text)' }}>
                  Substitution &amp; Calculation
                </div>
                <MathBlock latex={step.calcLatex} />
              </div>
              <ArabicQuestionButton
                id={`${problem.id}-s${idx}-c`}
                title={`${problem.title} · Step ${idx + 1} Calculation`}
                explain={step.calcArabic}
                label={`Explain calculation for step ${idx + 1} in Arabic`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Final Answer */}
      <div
        className="rounded-xl p-4 flex items-start gap-3"
        style={{
          background: 'var(--success-bg)',
          border: '1.5px solid var(--success-border)',
        }}
      >
        <CheckCircle2 size={20} className="shrink-0 mt-0.5" style={{ color: 'var(--success)' }} />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--success)' }}>
            Final Answer
          </div>
          <div className="text-base font-semibold mt-0.5 katex-scroll" style={{ color: 'var(--text-primary)' }}>
            <MathText text={problem.finalAnswer} />
          </div>
        </div>
      </div>

      {/* Exam Trap Warning */}
      {problem.examTrap && (
        <div className="exam-trap-box rounded-xl p-3.5 flex items-start gap-2.5">
          <AlertTriangle size={18} className="shrink-0 mt-0.5" style={{ color: 'var(--warn)' }} />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--warn)' }}>
              Exam Trap Warning
            </div>
            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
              <MathText text={problem.examTrap} />
            </p>
            {problem.examTrapArabic && (
              <p className="arabic-text text-[13px] pt-1 border-t" style={{ color: 'var(--text-secondary)', borderColor: 'var(--warn-border)' }}>
                {problem.examTrapArabic}
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
