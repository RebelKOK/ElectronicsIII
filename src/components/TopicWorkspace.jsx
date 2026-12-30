import { useState, useEffect } from 'react';
import {
  BookText,
  Sigma,
  FileCheck2,
  Activity,
  HelpCircle,
  CheckCircle2,
  Circle,
  Star,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { MathBlock, MathText } from './MathText';
import { ArabicQuestionButton } from './ArabicPopover';
import SchematicDiagram from './SchematicDiagram';
import WorkedProblemCard from './WorkedProblemCard';
import QuizEngine from './QuizEngine';
import { SIMULATOR_REGISTRY } from '../simulations';

const TABS = [
  { id: 'theory', label: 'Theory Summary', icon: BookText },
  { id: 'formulas', label: 'Formulas', icon: Sigma },
  { id: 'problems', label: 'Worked Problems', icon: FileCheck2 },
  { id: 'lab', label: 'Circuit Lab', icon: Activity },
  { id: 'quiz', label: 'Topic Quiz', icon: HelpCircle },
];

export default function TopicWorkspace({
  chapter,
  topic,
  prevTopic,
  nextTopic,
  onSelectTopic,
  isCompleted,
  onToggleComplete,
  bookmarks,
  onToggleBookmark,
  quizResults,
  onQuizAnswer,
  onResetTopicQuiz,
  settings,
}) {
  const [activeTab, setActiveTab] = useState('theory');
  const [activeSimId, setActiveSimId] = useState(topic.simulatorId || null);

  useEffect(() => {
    setActiveTab('theory');
    setActiveSimId(topic.simulatorId || null);
  }, [topic.id, topic.simulatorId]);

  const handleJumpSimulate = (simId) => {
    setActiveSimId(simId || topic.simulatorId);
    setActiveTab('lab');
  };

  const simEntry = SIMULATOR_REGISTRY[activeSimId || topic.simulatorId];
  const SimComponent = simEntry?.component;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Topic Header */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full" style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
              {chapter.shortTitle || chapter.title}
            </span>
            {chapter.priority && (
              <span
                className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full border"
                style={{
                  background: 'var(--priority-bg)',
                  color: 'var(--priority-text)',
                  borderColor: 'var(--priority-border)',
                }}
              >
                <Star size={11} fill="currentColor" />
                <span>Priority Exam Chapter</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(topic.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-colors"
            style={{
              background: isCompleted ? 'var(--success-bg)' : 'var(--bg-surface)',
              color: isCompleted ? 'var(--success)' : 'var(--text-secondary)',
              borderColor: isCompleted ? 'var(--success-border)' : 'var(--border-hairline)',
            }}
          >
            {isCompleted ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight" style={{ color: 'var(--text-primary)' }}>
          <span className="font-mono mr-2" style={{ color: 'var(--accent-text)' }}>
            {topic.code}
          </span>
          {topic.title}
        </h1>
        {topic.subtitle && (
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <MathText text={topic.subtitle} />
          </p>
        )}
      </header>

      {/* 5 Clean Tabs */}
      <div
        className="flex gap-1 overflow-x-auto pb-0.5"
        style={{ borderBottom: '1px solid var(--border-hairline)' }}
        role="tablist"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          const count =
            id === 'formulas'
              ? (topic.formulas || []).length
              : id === 'problems'
                ? (topic.problems || []).length
                : id === 'quiz'
                  ? (topic.quiz || []).length
                  : null;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer border-b-2 transition-colors shrink-0"
              style={{
                borderBottomColor: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
              }}
            >
              <Icon size={15} />
              <span>{label}</span>
              {count !== null && (
                <span
                  className="text-[10.5px] font-mono px-1.5 py-0.2 rounded-full"
                  style={{
                    background: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: active ? 'var(--accent-text)' : 'var(--text-muted)',
                  }}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: THEORY SUMMARY */}
      {activeTab === 'theory' && (
        <div className="space-y-5">
          {(topic.theory || []).map((sec, idx) => (
            <section key={idx} className="paper-card p-5 space-y-3">
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                <MathText text={sec.heading} />
              </h2>
              {sec.body && (
                <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  <MathText text={sec.body} />
                </p>
              )}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 text-[14.5px]" style={{ color: 'var(--text-primary)' }}>
                  {sec.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
                      <span className="leading-relaxed">
                        <MathText text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.schematic && (
                <SchematicDiagram type={sec.schematic} values={sec.schematicValues} caption={sec.caption} />
              )}
              {sec.table && (
                <div className="overflow-x-auto rounded-lg border" style={{ borderColor: 'var(--border-hairline)' }}>
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                      <tr>
                        {sec.table.headers.map((h, hi) => (
                          <th key={hi} className="px-3 py-2 font-semibold whitespace-nowrap border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                            <MathText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-hairline)' }}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-3 py-2" style={{ color: 'var(--text-primary)' }}>
                              <MathText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {sec.examTip && (
                <div className="exam-trap-box rounded-lg p-3 flex items-start gap-2">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" style={{ color: 'var(--warn)' }} />
                  <div className="text-sm" style={{ color: 'var(--text-primary)' }}>
                    <span className="font-bold mr-1" style={{ color: 'var(--warn)' }}>
                      Key Exam Tip:
                    </span>
                    <MathText text={sec.examTip} />
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: FORMULAS */}
      {activeTab === 'formulas' && (
        <div className="space-y-3">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Click the circular <strong style={{ color: 'var(--accent-text)' }}>?</strong> button beside any formula to read its structured Arabic derivation &amp; unit guide.
          </div>
          {(topic.formulas || []).map((f, idx) => (
            <div key={idx} className="paper-card p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  <MathText text={f.name} />
                </div>
                <div className="rounded-lg px-3 py-2" style={{ background: 'var(--bg-subtle)' }}>
                  <MathBlock latex={f.latex} />
                </div>
                {f.note && (
                  <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <MathText text={f.note} />
                  </p>
                )}
              </div>
              <ArabicQuestionButton
                id={`${topic.id}-formula-${idx}`}
                title={`${topic.code} · ${f.name}`}
                explain={f.arabic}
                label={`Explain ${f.name} in Arabic`}
              />
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: WORKED PROBLEMS */}
      {activeTab === 'problems' && (
        <div className="space-y-5">
          {(topic.problems || []).map((p) => (
            <WorkedProblemCard
              key={p.id}
              problem={p}
              bookmarked={bookmarks.includes(p.id)}
              onToggleBookmark={onToggleBookmark}
              onSimulate={handleJumpSimulate}
              ch2FocusMode={settings.ch2FocusMode}
              isPriorityChapter={chapter.priority}
            />
          ))}
        </div>
      )}

      {/* TAB 4: CIRCUIT LAB */}
      {activeTab === 'lab' && (
        <div className="space-y-4">
          {SimComponent ? (
            <SimComponent
              speed={settings.simSpeed}
              showProbes={settings.showProbes}
              theme={settings.theme}
            />
          ) : (
            <div className="paper-card p-8 text-center space-y-2">
              <Activity size={28} className="mx-auto" style={{ color: 'var(--text-muted)' }} />
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Interactive simulator linked to adjacent topic
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Use the sidebar navigator to open the nearest interactive Op-Amp, Active Filter, or Special-Purpose Lab.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: TOPIC QUIZ */}
      {activeTab === 'quiz' && (
        <QuizEngine
          topicId={topic.id}
          questions={topic.quiz || []}
          savedResults={quizResults[topic.id] || {}}
          onAnswer={onQuizAnswer}
          onResetTopic={onResetTopicQuiz}
        />
      )}

      {/* Bottom Prev/Next Navigation */}
      <footer
        className="pt-5 mt-8 flex items-center justify-between gap-3 border-t"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic.id)}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer max-w-[48%] transition-colors"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
          >
            <ChevronLeft size={16} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Previous
              </div>
              <div className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                {prevTopic.code} {prevTopic.shortTitle || prevTopic.title}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(nextTopic.id)}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-right cursor-pointer max-w-[48%] transition-colors ml-auto"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
          >
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Next Topic
              </div>
              <div className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                {nextTopic.code} {nextTopic.shortTitle || nextTopic.title}
              </div>
            </div>
            <ChevronRight size={16} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
          </button>
        )}
      </footer>
    </div>
  );
}
