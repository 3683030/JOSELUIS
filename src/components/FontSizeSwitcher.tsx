import { useApp } from '../contexts/AppContext';
import type { FontSize } from '../types';

export default function FontSizeSwitcher() {
  const { fontSize, setFontSize, t } = useApp();

  const sizes: { code: FontSize; label: string }[] = [
    { code: 'pequeno', label: 'A-' },
    { code: 'medio', label: 'A' },
    { code: 'normal', label: 'A' },
    { code: 'grande', label: 'A+' },
    { code: 'extragrande', label: 'A++' },
  ];

  return (
    <div className="switcher font-switcher">
      <span className="switcher-label">{t('settings.fontSize')}:</span>
      {sizes.map((s) => (
        <button
          key={s.code}
          className={`switcher-btn ${fontSize === s.code ? 'active' : ''}`}
          onClick={() => setFontSize(s.code)}
          aria-label={s.label}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
