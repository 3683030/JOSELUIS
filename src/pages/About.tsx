import { useApp } from '../contexts/AppContext';

export default function About() {
  const { t } = useApp();

  const values = [
    { key: 'value1', icon: '💡' },
    { key: 'value2', icon: '✅' },
    { key: 'value3', icon: '🤝' },
    { key: 'value4', icon: '🌍' },
  ];

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('about.title')}</h1>
          <div className="about-grid">
            <div className="about-card">
              <h2>{t('about.mission')}</h2>
              <p>{t('about.missionText')}</p>
            </div>
            <div className="about-card">
              <h2>{t('about.vision')}</h2>
              <p>{t('about.visionText')}</p>
            </div>
          </div>
          <div className="about-history">
            <h2>{t('about.history')}</h2>
            <p>{t('about.historyText')}</p>
            <div className="about-timeline">
              <div className="timeline-item">
                <span className="timeline-year">2010</span>
                <p>Fundación de la empresa</p>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2015</span>
                <p>Expansión internacional</p>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2020</span>
                <p>Lanzamiento de plataforma cloud</p>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2024</span>
                <p>Líderes del sector tecnológico</p>
              </div>
            </div>
          </div>
          <h2 className="section-title">{t('about.values')}</h2>
          <div className="values-grid">
            {values.map((v) => (
              <div key={v.key} className="card value-card">
                <span className="value-icon">{v.icon}</span>
                <h3>{t(`about.${v.key}`)}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
