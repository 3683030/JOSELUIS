import { useEffect, useState } from 'react';
import { useApp } from '../contexts/AppContext';
import NewsCard from '../components/NewsCard';
import type { Post } from '../types';

export default function Blog() {
  const { t } = useApp();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=9')
      .then((res) => res.json())
      .then((data: Post[]) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('blog.title')}</h1>
          <p className="page-subtitle">{t('blog.subtitle')}</p>
          {loading ? (
            <div className="loading">{t('blog.loading')}</div>
          ) : (
            <div className="blog-grid">
              {posts.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
