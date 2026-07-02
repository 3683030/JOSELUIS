import { useApp } from '../contexts/AppContext';
import TestimonialCard from '../components/TestimonialCard';

const testimonials = [
  {
    name: 'John Smith',
    company: 'TechGlobal Inc.',
    textKey: 'testimonials.t1',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    name: 'María Fernández',
    company: 'Innovación SA',
    textKey: 'testimonials.t2',
    avatar: 'https://i.pravatar.cc/100?img=16',
  },
  {
    name: 'David Chen',
    company: 'StartupHub',
    textKey: 'testimonials.t3',
    avatar: 'https://i.pravatar.cc/100?img=20',
  },
  {
    name: 'Sofía Müller',
    company: 'Digital Solutions',
    textKey: 'testimonials.t4',
    avatar: 'https://i.pravatar.cc/100?img=23',
  },
  {
    name: 'Robert Williams',
    company: 'CloudFirst',
    textKey: 'testimonials.t5',
    avatar: 'https://i.pravatar.cc/100?img=26',
  },
  {
    name: 'Elena Petrova',
    company: 'DataFlow Systems',
    textKey: 'testimonials.t6',
    avatar: 'https://i.pravatar.cc/100?img=29',
  },
];

export default function Testimonials() {
  const { t } = useApp();

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('testimonials.title')}</h1>
          <p className="page-subtitle">{t('testimonials.subtitle')}</p>
          <div className="testimonials-grid">
            {testimonials.map((test, i) => (
              <TestimonialCard key={i} {...test} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
