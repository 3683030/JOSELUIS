import { useApp } from '../contexts/AppContext';

interface TestimonialCardProps {
  name: string;
  company: string;
  textKey: string;
  avatar: string;
}

export default function TestimonialCard({ name, company, textKey, avatar }: TestimonialCardProps) {
  const { t } = useApp();

  return (
    <div className="card testimonial-card">
      <div className="testimonial-avatar">
        <img src={avatar} alt={name} />
      </div>
      <p className="testimonial-text">"{t(textKey)}"</p>
      <div className="testimonial-author">
        <strong>{name}</strong>
        <span>{company}</span>
      </div>
    </div>
  );
}
