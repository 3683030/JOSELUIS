import { useApp } from '../contexts/AppContext';

interface ServiceCardProps {
  icon: string;
  titleKey: string;
  descKey: string;
}

export default function ServiceCard({ icon, titleKey, descKey }: ServiceCardProps) {
  const { t } = useApp();

  return (
    <div className="card service-card">
      <div className="service-icon">{icon}</div>
      <h3>{t(titleKey)}</h3>
      <p>{t(descKey)}</p>
    </div>
  );
}
