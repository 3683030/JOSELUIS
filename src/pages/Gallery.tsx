import { useEffect, useState } from 'react';
import { useApp } from '../contexts/AppContext';
import GalleryCard from '../components/GalleryCard';
import type { Photo } from '../types';

export default function Gallery() {
  const { t } = useApp();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos?_limit=12')
      .then((res) => res.json())
      .then((data: Photo[]) => {
        setPhotos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="page">
      <section className="section">
        <div className="container">
          <h1 className="page-title">{t('gallery.title')}</h1>
          <p className="page-subtitle">{t('gallery.subtitle')}</p>
          {loading ? (
            <div className="loading">{t('blog.loading')}</div>
          ) : (
            <div className="gallery-grid">
              {photos.map((photo) => (
                <GalleryCard key={photo.id} photo={photo} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
