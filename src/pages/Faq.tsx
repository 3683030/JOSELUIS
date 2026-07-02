import { useApp } from '../contexts/AppContext';
import FaqItem from '../components/FaqItem';

const faqs = [
  { questionKey: 'faq.q1', answerKey: 'faq.a1' },
  { questionKey: 'faq.q2', answerKey: 'faq.a2' },
  { questionKey: 'faq.q3', answerKey: 'faq.a3' },
  { questionKey: 'faq.q4', answerKey: 'faq.a4' },
  { questionKey: 'faq.q5', answerKey: 'faq.a5' },
];

export default function Faq() {
  const { t } = useApp();

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('faq.title')}</h1>
          <p className="page-subtitle">{t('faq.subtitle')}</p>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <FaqItem key={i} {...faq} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
