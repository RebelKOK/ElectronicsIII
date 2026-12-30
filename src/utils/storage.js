const STORAGE_KEY = 'e3_maysan_exam_prep_v1';

export const DEFAULT_SETTINGS = {
  theme: 'light', // 'light' | 'dark'
  scale: 'standard', // 'compact' | 'standard' | 'large'
  ch2FocusMode: false,
  simSpeed: 1, // 0.5 - 2
  showProbes: true,
  arabicStyle: 'popover', // 'popover' | 'docked'
};

export const DEFAULT_STATE = {
  settings: DEFAULT_SETTINGS,
  bookmarks: [], // array of problem IDs
  completedTopics: [], // array of topic IDs
  quizResults: {}, // { [topicId]: { [questionId]: { selected: number, correct: boolean } } }
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      quizResults: parsed.quizResults && typeof parsed.quizResults === 'object' ? parsed.quizResults : {},
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function clearProgressKeepSettings(currentSettings) {
  const fresh = {
    ...DEFAULT_STATE,
    settings: currentSettings,
  };
  saveState(fresh);
  return fresh;
}
