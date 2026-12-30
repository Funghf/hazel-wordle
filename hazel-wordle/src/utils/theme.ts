const THEME_STORAGE_KEY = 'hazel_wordle_theme';

export type HazelTheme = 'light' | 'dark';

export function getStoredTheme(): HazelTheme | null {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    /* ignore */
  }
  return null;
}

export function getPreferredTheme(): HazelTheme {
  const stored = getStoredTheme();
  if (stored) return stored;
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function applyTheme(theme: HazelTheme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* ignore */
  }
}

export function toggleTheme(current: HazelTheme): HazelTheme {
  const next: HazelTheme = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  return next;
}
