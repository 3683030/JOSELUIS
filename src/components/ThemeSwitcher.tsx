import { useApp } from '../contexts/AppContext';
import type { Theme } from '../types';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useApp();

  const themes: { code: Theme; label: string }[] = [
    { code: 'light', label: '☀️' },
    { code: 'dark', label: '🌙' },
    { code: 'nature', label: '🌿' },
  ];

  return (
    <div className="switcher theme-switcher">
      {themes.map((t) => (
        <button
          key={t.code}
          className={`switcher-btn ${theme === t.code ? 'active' : ''}`}
          onClick={() => setTheme(t.code)}
          aria-label={t.label}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
