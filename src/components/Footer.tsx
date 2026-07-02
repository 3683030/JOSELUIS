import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>TechCorp</h3>
          <p>{t('home.description')}</p>
        </div>
        <div className="footer-section">
          <h4>{t('footer.links')}</h4>
          <ul>
            <li><Link to="/">{t('nav.home')}</Link></li>
            <li><Link to="/about">{t('nav.about')}</Link></li>
            <li><Link to="/services">{t('nav.services')}</Link></li>
            <li><Link to="/contact">{t('nav.contact')}</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>{t('footer.contact')}</h4>
          <p>📍 {t('map.address')}</p>
          <p>📞 {t('map.phone')}</p>
          <p>✉️ {t('map.email')}</p>
        </div>
        <div className="footer-section">
          <h4>{t('footer.social')}</h4>
          <div className="social-icons">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TechCorp. {t('footer.rights')}</p>
      </div>
    </footer>
  );
}
