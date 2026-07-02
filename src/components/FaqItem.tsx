import { useState } from 'react';
import { useApp } from '../contexts/AppContext';

interface FaqItemProps {
  questionKey: string;
  answerKey: string;
}

export default function FaqItem({ questionKey, answerKey }: FaqItemProps) {
  const { t } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item ${open ? 'faq-open' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{t(questionKey)}</span>
        <span className="faq-icon">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="faq-answer">
          <p>{t(answerKey)}</p>
        </div>
      )}
    </div>
  );
}
