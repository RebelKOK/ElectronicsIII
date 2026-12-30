import { useState, useMemo } from 'react';
import { RotateCcw, Trophy, Award } from 'lucide-react';
import { MathText } from './MathText';

function AnimatedCheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <circle cx="12" cy="12" r="10" stroke="var(--success)" strokeWidth="2" opacity="0.35" />
      <path
        d="M7 12.5l3.2 3.2L17.5 8.5"
        stroke="var(--success)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="svg-draw-check"
      />
    </svg>
  );
}

function AnimatedXIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <circle cx="12" cy="12" r="10" stroke="var(--error)" strokeWidth="2" opacity="0.35" />
      <path
        d="M8.5 8.5l7 7M15.5 8.5l-7 7"
        stroke="var(--error)"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="svg-draw-x"
      />
    </svg>
  );
}

export default function QuizEngine({ topicId, questions = [], savedResults = {}, onAnswer, onResetTopic }) {
  const [filterMissed, setFilterMissed] = useState(false);
  const [shakeKey, setShakeKey] = useState({});

  const stats = useMemo(() => {
    const total = questions.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    questions.forEach((q) => {
      const r = savedResults[q.id];
      if (r) {
        answered++;
        if (r.correct) correct++;
        else wrong++;
      }
    });
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, answered, correct, wrong, pct };
  }, [questions, savedResults]);

  const displayed = useMemo(() => {
    if (!filterMissed) return questions;
    return questions.filter((q) => savedResults[q.id] && !savedResults[q.id].correct);
  }, [questions, savedResults, filterMissed]);

  const handleSelect = (q, optIdx) => {
    const prev = savedResults[q.id];
    if (prev && prev.correct) return; // Lock already correct answers
    const isCorrect = optIdx === q.answerIndex;
    if (!isCorrect) {
      setShakeKey((s) => ({ ...s, [`${q.id}-${optIdx}`]: (s[`${q.id}-${optIdx}`] || 0) + 1 }));
    }
    onAnswer(topicId, q.id, optIdx, isCorrect);
  };

  const handleRetryMissed = () => {
    setFilterMissed(true);
    // Clear wrong answers so student can re-attempt them immediately
    questions.forEach((q) => {
      const r = savedResults[q.id];
      if (r && !r.correct) {
        onAnswer(topicId, q.id, null, null, true); // clear flag
      }
    });
    setFilterMissed(false);
  };

  return (
    <div className="space-y-5">
      {/* Live Score Tracker */}
      <div
        className="paper-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ background: 'var(--bg-surface)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: stats.pct >= 80 && stats.answered === stats.total ? 'var(--success-bg)' : 'var(--accent-soft)', color: stats.pct >= 80 && stats.answered === stats.total ? 'var(--success)' : 'var(--accent-text)' }}
          >
            {stats.pct >= 80 && stats.answered === stats.total ? <Trophy size={22} /> : <Award size={22} />}
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Live Quiz Score
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-xl font-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                {stats.correct} / {stats.total}
              </span>
              <span
                className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: stats.pct >= 70 ? 'var(--success-bg)' : 'var(--bg-subtle)',
                  color: stats.pct >= 70 ? 'var(--success)' : 'var(--text-secondary)',
                }}
              >
                {stats.pct}% Accuracy
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {stats.wrong > 0 && (
            <button
              type="button"
              onClick={handleRetryMissed}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer border transition-colors"
              style={{
                background: 'var(--error-bg)',
                color: 'var(--error)',
                borderColor: 'var(--error-border)',
              }}
            >
              <RotateCcw size={13} />
              <span>Retry Missed ({stats.wrong})</span>
            </button>
          )}
          {stats.answered > 0 && (
            <button
              type="button"
              onClick={() => onResetTopic(topicId)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer border"
              style={{
                background: 'var(--bg-subtle)',
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <RotateCcw size={13} />
              <span>Reset Quiz</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-subtle)' }}>
        <div
          className="h-full transition-all duration-300 rounded-full"
          style={{
            width: `${stats.total ? (stats.answered / stats.total) * 100 : 0}%`,
            background: 'var(--accent)',
          }}
        />
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {displayed.map((q, qIdx) => {
          const res = savedResults[q.id];
          const isAnswered = !!res;
          return (
            <div key={q.id} className="paper-card p-4 sm:p-5 space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span
                    className="h-6 min-w-6 px-1.5 rounded-md flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5"
                    style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    Q{qIdx + 1}
                  </span>
                  <div className="text-[15px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                    <MathText text={q.question} />
                  </div>
                </div>
                {q.type && (
                  <span
                    className="text-[10.5px] font-semibold uppercase px-2 py-0.5 rounded-full shrink-0"
                    style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                  >
                    {q.type}
                  </span>
                )}
              </div>

              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = isAnswered && res.selected === optIdx;
                  const isCorrectOpt = optIdx === q.answerIndex;
                  const showCorrect = isAnswered && isCorrectOpt;
                  const showWrong = isSelected && !res.correct;

                  let cls =
                    'w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer text-sm';
                  if (showCorrect) cls += ' quiz-correct';
                  else if (showWrong) cls += ' quiz-wrong';

                  return (
                    <button
                      key={`${optIdx}-${shakeKey[`${q.id}-${optIdx}`] || 0}`}
                      type="button"
                      className={cls}
                      style={
                        !showCorrect && !showWrong
                          ? {
                              background: 'var(--bg-subtle)',
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--text-primary)',
                            }
                          : { color: 'var(--text-primary)' }
                      }
                      onClick={() => handleSelect(q, optIdx)}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className="h-6 w-6 rounded-full flex items-center justify-center text-xs font-mono font-semibold shrink-0 border"
                          style={{
                            borderColor: showCorrect
                              ? 'var(--success)'
                              : showWrong
                                ? 'var(--error)'
                                : 'var(--border-strong)',
                            background: 'var(--bg-surface)',
                          }}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-snug pt-0.5">
                          <MathText text={opt} />
                        </span>
                      </div>
                      {showCorrect && <AnimatedCheckIcon />}
                      {showWrong && <AnimatedXIcon />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && q.explanation && (
                <div
                  className="rounded-lg p-3 text-sm leading-relaxed"
                  style={{
                    background: res.correct ? 'var(--success-bg)' : 'var(--bg-subtle)',
                    borderLeft: `3.5px solid ${res.correct ? 'var(--success)' : 'var(--error)'}`,
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="font-bold mr-1.5" style={{ color: res.correct ? 'var(--success)' : 'var(--error)' }}>
                    {res.correct ? 'Correct:' : 'Explanation:'}
                  </span>
                  <MathText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
