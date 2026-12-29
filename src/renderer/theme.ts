export const THEMES = ['green', 'charcoal', 'light'] as const;

export type Theme = typeof THEMES[number];
const STORAGE_KEY = 'agent-monitor.theme';

function isTheme(value: unknown): value is Theme {
  return THEMES.some(theme => theme === value);
}

export function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isTheme(stored) ? stored : 'green';
  } catch {
    return 'green';
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === 'light' ? 'light' : 'dark';
}

export function saveTheme(theme: Theme): void {
  applyTheme(theme);
  try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* Still usable without storage. */ }
}
