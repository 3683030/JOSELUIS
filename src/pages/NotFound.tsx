import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

export default function NotFound() {
  const { t } = useApp();

  return (
    <main className="page not-found-page">
      <div className="container">
        <div className="not-found-content">
          <h1>404</h1>
          <h2>{t('notFound.title')}</h2>
          <p>{t('notFound.message')}</p>
          <Link to="/" className="btn btn-primary">
            {t('notFound.back')}
          </Link>
        </div>
      </div>
    </main>
  );
}
