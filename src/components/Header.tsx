import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeSwitcher from './ThemeSwitcher';
import FontSizeSwitcher from './FontSizeSwitcher';

const navItems = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'gallery', path: '/gallery' },
  { key: 'map', path: '/map' },
  { key: 'blog', path: '/blog' },
  { key: 'team', path: '/team' },
  { key: 'faq', path: '/faq' },
  { key: 'testimonials', path: '/testimonials' },
  { key: 'contact', path: '/contact' },
];

export default function Header() {
  const { t, language } = useApp();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">🏢</span>
          <span className="logo-text">TechCorp</span>
        </Link>
        <div className="header-controls">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <FontSizeSwitcher />
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
      <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.key} className="nav-item">
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {t(`nav.${item.key}`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
