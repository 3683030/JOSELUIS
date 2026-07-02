import { useApp } from '../contexts/AppContext';
import MapView from '../components/MapView';

export default function MapPage() {
  const { t } = useApp();

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('map.title')}</h1>
          <p className="page-subtitle">{t('map.subtitle')}</p>
          <div className="map-section">
            <MapView />
            <div className="map-info">
              <div className="info-item">
                <span className="info-label">📍</span>
                <span>{t('map.address')}</span>
              </div>
              <div className="info-item">
                <span className="info-label">📞</span>
                <span>{t('map.phone')}</span>
              </div>
              <div className="info-item">
                <span className="info-label">✉️</span>
                <span>{t('map.email')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
