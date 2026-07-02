import { useApp } from '../contexts/AppContext';
import TeamCard from '../components/TeamCard';

const teamMembers = [
  { name: 'Ana García', role: 'CEO', photo: 'https://i.pravatar.cc/200?img=1', bioKey: 'team.bio1' },
  { name: 'Carlos López', role: 'CTO', photo: 'https://i.pravatar.cc/200?img=3', bioKey: 'team.bio2' },
  { name: 'María Rodríguez', role: 'team.designer', photo: 'https://i.pravatar.cc/200?img=5', bioKey: 'team.bio3' },
  { name: 'Pedro Martínez', role: 'team.dev', photo: 'https://i.pravatar.cc/200?img=8', bioKey: 'team.bio4' },
  { name: 'Laura Sánchez', role: 'team.marketing', photo: 'https://i.pravatar.cc/200?img=9', bioKey: 'team.bio5' },
  { name: 'Jorge Torres', role: 'team.support', photo: 'https://i.pravatar.cc/200?img=11', bioKey: 'team.bio6' },
];

export default function Team() {
  const { t } = useApp();

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('team.title')}</h1>
          <p className="page-subtitle">{t('team.subtitle')}</p>
          <div className="team-grid">
            {teamMembers.map((member, i) => (
              <TeamCard
                key={i}
                name={member.name}
                roleKey={member.role}
                photo={member.photo}
                bioKey={member.bioKey}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
