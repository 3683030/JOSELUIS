import { useApp } from '../contexts/AppContext';

interface TeamCardProps {
  name: string;
  roleKey: string;
  photo: string;
  bioKey: string;
}

export default function TeamCard({ name, roleKey, photo, bioKey }: TeamCardProps) {
  const { t } = useApp();

  return (
    <div className="card team-card">
      <div className="team-photo-wrapper">
        <img src={photo} alt={name} className="team-photo" />
      </div>
      <h3>{name}</h3>
      <p className="team-role">{t(roleKey)}</p>
      <p className="team-bio">{t(bioKey)}</p>
    </div>
  );
}
