import { useState, useMemo } from 'react';
import {
  BookOpen,
  Settings,
  ChevronDown,
  ChevronRight,
  Search,
  Star,
  CheckCircle2,
  Library,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
  RotateCcw,
  X,
} from 'lucide-react';

export default function Sidebar({
  chapters,
  activeTopicId,
  onSelectTopic,
  completedTopics,
  quizResults,
  settings,
  onUpdateSettings,
  onResetProgress,
  onOpenVault,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const [tab, setTab] = useState('nav'); // 'nav' | 'settings'
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState({ ch1: true, ch2: true, ch3: true });
  const [confirmReset, setConfirmReset] = useState(false);

  const totalTopics = useMemo(
    () => chapters.reduce((acc, ch) => acc + ch.topics.length, 0),
    [chapters]
  );

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return chapters;
    return chapters
      .map((ch) => ({
        ...ch,
        topics: ch.topics.filter((t) => {
          if (t.title.toLowerCase().includes(q) || t.code.toLowerCase().includes(q)) return true;
          if ((t.formulas || []).some((f) => f.name.toLowerCase().includes(q))) return true;
          if ((t.problems || []).some((p) => p.title.toLowerCase().includes(q) || (p.refNumber || '').toLowerCase().includes(q)))
            return true;
          return false;
        }),
      }))
      .filter((ch) => ch.topics.length > 0);
  }, [chapters, search]);

  const toggleCh = (id) => setExpanded((e) => ({ ...e, [id]: !e[id] }));

  const handleSelect = (topicId) => {
    onSelectTopic(topicId);
    onCloseMobile?.();
  };

  const getTopicQuizPct = (topic) => {
    const res = quizResults[topic.id];
    const total = (topic.quiz || []).length;
    if (!res || !total) return null;
    const correct = Object.values(res).filter((r) => r?.correct).length;
    return { correct, total };
  };

  const sidebarBody = (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div
        className="flex items-center justify-between gap-2 px-3.5 py-3 shrink-0"
        style={{ borderBottom: '1px solid var(--border-hairline)' }}
      >
        <div className="min-w-0">
          <div className="text-sm font-bold tracking-tight truncate" style={{ color: 'var(--text-primary)' }}>
            Electronics III
          </div>
          <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
            Univ. of Maysan · Exam Prep
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer shrink-0"
          style={{ color: 'var(--text-muted)', background: 'var(--bg-subtle)' }}
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
        >
          <PanelLeftClose size={16} />
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          className="flex lg:hidden h-8 w-8 items-center justify-center rounded-lg cursor-pointer shrink-0"
          style={{ color: 'var(--text-muted)', background: 'var(--bg-subtle)' }}
          aria-label="Close navigation menu"
        >
          <X size={16} />
        </button>
      </div>

      {/* Internal Tab Switcher */}
      <div
        className="grid grid-cols-2 p-2 gap-1.5 shrink-0"
        style={{ borderBottom: '1px solid var(--border-hairline)' }}
      >
        <button
          type="button"
          onClick={() => setTab('nav')}
          className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          style={{
            background: tab === 'nav' ? 'var(--bg-surface)' : 'transparent',
            color: tab === 'nav' ? 'var(--accent-text)' : 'var(--text-secondary)',
            border: tab === 'nav' ? '1px solid var(--border-strong)' : '1px solid transparent',
          }}
        >
          <BookOpen size={14} />
          <span>Curriculum</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('settings')}
          className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          style={{
            background: tab === 'settings' ? 'var(--bg-surface)' : 'transparent',
            color: tab === 'settings' ? 'var(--accent-text)' : 'var(--text-secondary)',
            border: tab === 'settings' ? '1px solid var(--border-strong)' : '1px solid transparent',
          }}
        >
          <Settings size={14} />
          <span>Settings</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {tab === 'nav' ? (
          <>
            {/* Search */}
            <div className="relative">
              <Search
                size={14}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics, formulas, ex..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs outline-none border"
                style={{
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-hairline)',
                }}
              />
            </div>

            {/* Global Formula Vault Shortcut */}
            <button
              type="button"
              onClick={() => {
                onOpenVault();
                onCloseMobile?.();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer border transition-colors"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent-text)',
                borderColor: 'color-mix(in srgb, var(--accent) 30%, transparent)',
              }}
            >
              <Library size={14} />
              <span>Global Formula Vault</span>
            </button>

            {/* Chapter Tree */}
            <nav className="space-y-2.5" aria-label="Course chapters">
              {filteredChapters.map((ch) => {
                const isOpen = expanded[ch.id] !== false;
                const doneCount = ch.topics.filter((t) => completedTopics.includes(t.id)).length;
                const pct = ch.topics.length ? Math.round((doneCount / ch.topics.length) * 100) : 0;

                return (
                  <div key={ch.id} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => toggleCh(ch.id)}
                      className="w-full text-left px-2 py-1.5 rounded-lg cursor-pointer transition-colors"
                      style={{
                        background: ch.priority ? 'color-mix(in srgb, var(--priority-bg) 55%, transparent)' : 'transparent',
                      }}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} className="shrink-0" />
                          ) : (
                            <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} className="shrink-0" />
                          )}
                          <span className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                            {ch.shortTitle || ch.title}
                          </span>
                        </div>
                        {ch.priority && (
                          <span
                            className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0"
                            style={{ background: 'var(--priority-bg)', color: 'var(--priority-text)' }}
                          >
                            <Star size={10} fill="currentColor" />
                            <span>Priority</span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1.5 pl-5">
                        <div className="h-1 flex-1 rounded-full overflow-hidden" style={{ background: 'var(--border-hairline)' }}>
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${pct}%`,
                              background: ch.priority ? 'var(--warn)' : 'var(--accent)',
                            }}
                          />
                        </div>
                        <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                          {doneCount}/{ch.topics.length}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="space-y-0.5 pl-3">
                        {ch.topics.map((t) => {
                          const isActive = t.id === activeTopicId;
                          const isDone = completedTopics.includes(t.id);
                          const qp = getTopicQuizPct(t);
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => handleSelect(t.id)}
                              className="w-full text-left px-2.5 py-2 rounded-lg text-xs cursor-pointer transition-colors flex items-start justify-between gap-2"
                              style={{
                                background: isActive ? 'var(--bg-surface)' : 'transparent',
                                color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
                                border: isActive ? '1px solid var(--border-strong)' : '1px solid transparent',
                                fontWeight: isActive ? 600 : 400,
                              }}
                            >
                              <div className="flex items-start gap-2 min-w-0">
                                <CheckCircle2
                                  size={13}
                                  className="shrink-0 mt-0.5"
                                  style={{ color: isDone ? 'var(--success)' : 'var(--border-strong)' }}
                                />
                                <span className="leading-snug">
                                  <span className="font-mono font-semibold mr-1">{t.code}</span>
                                  {t.shortTitle || t.title}
                                </span>
                              </div>
                              {qp && (
                                <span className="text-[10px] font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                                  {qp.correct}/{qp.total}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </>
        ) : (
          /* SYSTEM SETTINGS PANEL */
          <div className="space-y-4 text-xs">
            {/* Theme Switch */}
            <div className="space-y-2">
              <div className="font-bold uppercase tracking-wider text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                Appearance
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'light', label: 'Paper Light', icon: Sun },
                  { id: 'dark', label: 'Lab Slate', icon: Moon },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onUpdateSettings({ theme: id })}
                    className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg border font-medium cursor-pointer"
                    style={{
                      background: settings.theme === id ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      color: settings.theme === id ? 'var(--accent-text)' : 'var(--text-secondary)',
                      borderColor: settings.theme === id ? 'var(--accent)' : 'var(--border-hairline)',
                    }}
                  >
                    <Icon size={13} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reading & Equation Scale Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                  Reading &amp; Math Scale
                </span>
                <span className="font-mono capitalize" style={{ color: 'var(--accent-text)' }}>
                  {settings.scale}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={['compact', 'standard', 'large'].indexOf(settings.scale)}
                onChange={(e) => {
                  const scales = ['compact', 'standard', 'large'];
                  onUpdateSettings({ scale: scales[Number(e.target.value)] });
                }}
                className="lab-slider"
              />
              <div className="flex justify-between text-[10px]" style={{ color: 'var(--text-muted)' }}>
                <span>Compact</span>
                <span>Standard</span>
                <span>Large</span>
              </div>
            </div>

            {/* Chapter 2 Focus Mode */}
            <label className="flex items-start justify-between gap-3 p-2.5 rounded-lg border cursor-pointer" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}>
              <div>
                <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Chapter 2 Focus Mode
                </div>
                <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Pins Active Filters to top &amp; highlights exam traps.
                </div>
              </div>
              <input
                type="checkbox"
                checked={!!settings.ch2FocusMode}
                onChange={(e) => onUpdateSettings({ ch2FocusMode: e.target.checked })}
                className="mt-1 accent-blue-600 h-4 w-4 shrink-0"
              />
            </label>

            {/* Simulation Speed */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                  Simulation Speed
                </span>
                <span className="font-mono" style={{ color: 'var(--accent-text)' }}>
                  {Number(settings.simSpeed).toFixed(2)}×
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2}
                step={0.25}
                value={settings.simSpeed}
                onChange={(e) => onUpdateSettings({ simSpeed: Number(e.target.value) })}
                className="lab-slider"
              />
            </div>

            {/* Node Probes Toggle */}
            <label className="flex items-center justify-between gap-3 p-2.5 rounded-lg border cursor-pointer" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}>
              <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                Show Current Arrows / Probes
              </span>
              <input
                type="checkbox"
                checked={!!settings.showProbes}
                onChange={(e) => onUpdateSettings({ showProbes: e.target.checked })}
                className="accent-blue-600 h-4 w-4 shrink-0"
              />
            </label>

            {/* Arabic '?' Style */}
            <div className="space-y-2">
              <div className="font-bold uppercase tracking-wider text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                Arabic “?” Style (Desktop)
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'popover', label: 'Floating Popover' },
                  { id: 'docked', label: 'Docked Panel' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateSettings({ arabicStyle: opt.id })}
                    className="py-2 px-2 rounded-lg border font-medium cursor-pointer text-[11px]"
                    style={{
                      background: settings.arabicStyle === opt.id ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      color: settings.arabicStyle === opt.id ? 'var(--accent-text)' : 'var(--text-secondary)',
                      borderColor: settings.arabicStyle === opt.id ? 'var(--accent)' : 'var(--border-hairline)',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Overall Progress + Reset */}
            <div className="pt-3 border-t space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-medium">
                <span style={{ color: 'var(--text-secondary)' }}>Completed Topics</span>
                <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                  {completedTopics.length} / {totalTopics}
                </span>
              </div>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border cursor-pointer font-medium"
                  style={{
                    background: 'var(--bg-surface)',
                    color: 'var(--error)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <RotateCcw size={13} />
                  <span>Reset Progress</span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="py-2 rounded-lg font-semibold cursor-pointer"
                    style={{ background: 'var(--error)', color: '#fff' }}
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="py-2 rounded-lg border cursor-pointer"
                    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-screen transition-all duration-200 ${
          collapsed ? 'w-[56px]' : 'w-[280px]'
        }`}
        style={{ background: 'var(--bg-sidebar)', borderRight: '1px solid var(--border-hairline)' }}
      >
        {collapsed ? (
          <div className="flex flex-col items-center py-3 gap-3">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="h-9 w-9 flex items-center justify-center rounded-lg cursor-pointer"
              style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)' }}
              title="Expand sidebar"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen size={17} />
            </button>
            <button
              type="button"
              onClick={onOpenVault}
              className="h-9 w-9 flex items-center justify-center rounded-lg cursor-pointer"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              title="Formula Vault"
              aria-label="Open Formula Vault"
            >
              <Library size={17} />
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })}
              className="h-9 w-9 flex items-center justify-center rounded-lg cursor-pointer"
              style={{ background: 'var(--bg-surface)', color: 'var(--text-secondary)', border: '1px solid var(--border-hairline)' }}
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {settings.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        ) : (
          sidebarBody
        )}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex anim-backdrop"
          style={{ background: 'var(--backdrop)' }}
          onClick={onCloseMobile}
        >
          <aside
            className="w-[290px] max-w-[85vw] h-full shadow-2xl"
            style={{ background: 'var(--bg-sidebar)', borderRight: '1px solid var(--border-hairline)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
