import { useApp } from '../contexts/AppContext';
import type { Language } from '../types';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useApp();

  const languages: { code: Language; label: string }[] = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div className="switcher language-switcher">
      {languages.map((l) => (
        <button
          key={l.code}
          className={`switcher-btn ${language === l.code ? 'active' : ''}`}
          onClick={() => setLanguage(l.code)}
          aria-label={l.label}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
