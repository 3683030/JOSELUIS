import { useApp } from '../contexts/AppContext';
import ServiceCard from '../components/ServiceCard';

export default function Services() {
  const { t } = useApp();

  const services = [
    { icon: '📊', titleKey: 'services.consulting', descKey: 'services.consultingDesc' },
    { icon: '🌐', titleKey: 'services.development', descKey: 'services.developmentDesc' },
    { icon: '📱', titleKey: 'services.mobile', descKey: 'services.mobileDesc' },
    { icon: '☁️', titleKey: 'services.cloud', descKey: 'services.cloudDesc' },
    { icon: '🎨', titleKey: 'services.design', descKey: 'services.designDesc' },
    { icon: '🔧', titleKey: 'services.support', descKey: 'services.supportDesc' },
  ];

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('services.title')}</h1>
          <p className="page-subtitle">{t('services.subtitle')}</p>
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={i} {...s} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
