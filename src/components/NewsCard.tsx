import type { Post } from '../types';
import { useApp } from '../contexts/AppContext';

interface NewsCardProps {
  post: Post;
}

export default function NewsCard({ post }: NewsCardProps) {
  const { t } = useApp();

  return (
    <div className="card news-card">
      <div className="news-image">
        <img
          src={`https://picsum.photos/seed/${post.id}/400/200`}
          alt={post.title}
          loading="lazy"
        />
      </div>
      <div className="news-body">
        <h3>{post.title}</h3>
        <p>{post.body.slice(0, 150)}...</p>
        <button className="btn btn-text">{t('blog.readMore')}</button>
      </div>
    </div>
  );
}
