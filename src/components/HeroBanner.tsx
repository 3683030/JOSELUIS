import { useApp } from '../contexts/AppContext';

interface HeroBannerProps {
  title?: string;
  subtitle?: string;
}

export default function HeroBanner({ title, subtitle }: HeroBannerProps) {
  const { t } = useApp();

  return (
    <section className="hero-banner">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>{title || t('home.title')}</h1>
        <p>{subtitle || t('home.subtitle')}</p>
        {!title && (
          <a href="#features" className="btn btn-primary">{t('home.cta')}</a>
        )}
      </div>
    </section>
  );
}
