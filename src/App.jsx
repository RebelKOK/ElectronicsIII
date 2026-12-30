import { useEffect, useMemo, useState, useCallback } from 'react';
import { Menu, Library } from 'lucide-react';
import { ArabicPopoverProvider } from './components/ArabicPopover';
import Sidebar from './components/Sidebar';
import TopicWorkspace from './components/TopicWorkspace';
import FormulaVaultModal from './components/FormulaVaultModal';
import { getOrderedChapters, findTopicById, flattenTopics } from './data';
import { loadState, saveState, clearProgressKeepSettings } from './utils/storage';

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);

  const chapters = useMemo(
    () => getOrderedChapters(state.settings.ch2FocusMode),
    [state.settings.ch2FocusMode]
  );

  const allTopics = useMemo(() => flattenTopics(chapters), [chapters]);

  const [activeTopicId, setActiveTopicId] = useState(() => allTopics[0]?.id || 't1-1');

  // Sync HTML theme & scale attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.settings.theme);
    document.documentElement.setAttribute('data-scale', state.settings.scale);
  }, [state.settings.theme, state.settings.scale]);

  // Persist to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Scroll workspace top on topic change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTopicId]);

  const { chapter, topic } = useMemo(
    () => findTopicById(chapters, activeTopicId),
    [chapters, activeTopicId]
  );

  const { prevTopic, nextTopic } = useMemo(() => {
    const idx = allTopics.findIndex((t) => t.id === topic?.id);
    return {
      prevTopic: idx > 0 ? allTopics[idx - 1] : null,
      nextTopic: idx >= 0 && idx < allTopics.length - 1 ? allTopics[idx + 1] : null,
    };
  }, [allTopics, topic]);

  const handleUpdateSettings = useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const handleToggleComplete = useCallback((topicId) => {
    setState((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      return {
        ...prev,
        completedTopics: exists
          ? prev.completedTopics.filter((id) => id !== topicId)
          : [...prev.completedTopics, topicId],
      };
    });
  }, []);

  const handleToggleBookmark = useCallback((problemId) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(problemId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== problemId)
          : [...prev.bookmarks, problemId],
      };
    });
  }, []);

  const handleQuizAnswer = useCallback((topicId, questionId, selected, correct, clear = false) => {
    setState((prev) => {
      const topicRes = { ...(prev.quizResults[topicId] || {}) };
      if (clear) {
        delete topicRes[questionId];
      } else {
        topicRes[questionId] = { selected, correct };
      }
      return {
        ...prev,
        quizResults: { ...prev.quizResults, [topicId]: topicRes },
      };
    });
  }, []);

  const handleResetTopicQuiz = useCallback((topicId) => {
    setState((prev) => {
      const next = { ...prev.quizResults };
      delete next[topicId];
      return { ...prev, quizResults: next };
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    setState((prev) => clearProgressKeepSettings(prev.settings));
  }, []);

  return (
    <ArabicPopoverProvider style={state.settings.arabicStyle}>
      <div className="min-h-screen flex w-full" style={{ background: 'var(--bg-app)' }}>
        <Sidebar
          chapters={chapters}
          activeTopicId={topic?.id}
          onSelectTopic={setActiveTopicId}
          completedTopics={state.completedTopics}
          quizResults={state.quizResults}
          settings={state.settings}
          onUpdateSettings={handleUpdateSettings}
          onResetProgress={handleResetProgress}
          onOpenVault={() => setVaultOpen(true)}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          {/* Mobile Sticky Minimal Top Bar */}
          <header
            className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-2 px-3 py-2.5 backdrop-blur-md"
            style={{
              background: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
              borderBottom: '1px solid var(--border-hairline)',
            }}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="h-9 w-9 flex items-center justify-center rounded-lg shrink-0 cursor-pointer"
              style={{ background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0 flex-1 text-center">
              <div className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                {topic?.code} · {topic?.shortTitle || topic?.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setVaultOpen(true)}
              className="h-9 w-9 flex items-center justify-center rounded-lg shrink-0 cursor-pointer"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              aria-label="Open Formula Vault"
            >
              <Library size={17} />
            </button>
          </header>

          {/* Centered Academic Reading Workspace */}
          <main className="flex-1 min-w-0">
            {chapter && topic && (
              <TopicWorkspace
                chapter={chapter}
                topic={topic}
                prevTopic={prevTopic}
                nextTopic={nextTopic}
                onSelectTopic={setActiveTopicId}
                isCompleted={state.completedTopics.includes(topic.id)}
                onToggleComplete={handleToggleComplete}
                bookmarks={state.bookmarks}
                onToggleBookmark={handleToggleBookmark}
                quizResults={state.quizResults}
                onQuizAnswer={handleQuizAnswer}
                onResetTopicQuiz={handleResetTopicQuiz}
                settings={state.settings}
              />
            )}
          </main>
        </div>

        <FormulaVaultModal open={vaultOpen} onClose={() => setVaultOpen(false)} chapters={chapters} />
      </div>
    </ArabicPopoverProvider>
  );
}
