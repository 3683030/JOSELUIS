import { useApp } from '../contexts/AppContext';
import HeroBanner from '../components/HeroBanner';

export default function Home() {
  const { t } = useApp();

  const features = [
    { icon: '💻', key: 'feature1' },
    { icon: '👥', key: 'feature2' },
    { icon: '🎧', key: 'feature3' },
  ];

  return (
    <main className="page">
      <HeroBanner />
      <section id="features" className="section">
        <div className="container">
          <h2 className="section-title">{t('home.features')}</h2>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.key} className="card feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{t(`home.${f.key}`)}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="home-about">
            <div className="home-about-text">
              <h2>{t('about.title')}</h2>
              <p>{t('about.missionText')}</p>
              <p>{t('about.visionText')}</p>
            </div>
            <div className="home-about-image">
              <img src="https://picsum.photos/seed/company/600/400" alt="Company" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
