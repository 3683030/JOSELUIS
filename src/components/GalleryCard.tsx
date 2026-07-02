import { useState } from 'react';
import type { Photo } from '../types';
import { useApp } from '../contexts/AppContext';

interface GalleryCardProps {
  photo: Photo;
}

export default function GalleryCard({ photo }: GalleryCardProps) {
  const { t } = useApp();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="card gallery-card" onClick={() => setShowModal(true)}>
        <div className="gallery-image-wrapper">
          <img src={photo.thumbnailUrl} alt={photo.title} loading="lazy" />
          <div className="gallery-overlay">
            <span>{t('gallery.details')}</span>
          </div>
        </div>
        <div className="gallery-info">
          <h3>{photo.title.slice(0, 40)}</h3>
        </div>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>
              &times;
            </button>
            <img src={photo.url} alt={photo.title} className="modal-image" />
            <h3>{photo.title}</h3>
            <p>ID: {photo.id} | Album: {photo.albumId}</p>
          </div>
        </div>
      )}
    </>
  );
}
