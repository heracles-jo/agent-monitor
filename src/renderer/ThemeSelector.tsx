import { useState } from 'react';
import { Dropdown } from './Dropdown';
import { useMessages } from './i18n';
import { readTheme, saveTheme, THEMES, type Theme } from './theme';

export function ThemeSelector() {
  const t = useMessages();
  const [theme, setTheme] = useState(readTheme);
  return <Dropdown label={t.theme} value={theme} options={THEMES.map(id => ({ value: id, label: t.themes[id] }))}
    onChange={value => {
      const next = value as Theme;
      setTheme(next);
      saveTheme(next);
    }} />;
}
