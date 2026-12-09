import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import Modal from './Modal';

// 1. Gallery items mapped from files stored in public/images/ with titles
const galleryPhotos = [
  {
    id: 1,
    src: '/images/SOCIT_Week.jpg',
    title: 'Me and friends 1',
  },
  {
    id: 2,
    src: '/images/AuditoriumSelfie.jpg',
    title: 'Me and Friends 2',
  },
  {
    id: 3,
    src: '/images/Eating.jpg',
    title: 'Me eating',
  },
  {
    id: 4,
    src: '/images/MeAndHer.jpg',
    title: 'Me and my partner',
  },
  {
    id: 5,
    src: '/images/PersonaPlushie.jpg',
    title: 'Persona plushies',
  },
  {
    id: 6,
    src: '/images/Photobooth.png',
    title: 'Photobooth of me and my partner',
  },
];

// 2. Clickable full-frame photo gallery with titles and no descriptions
const Gallery = () => {
  const { state } = useContext(ThemeContext);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="container">
      {/* 3. Render clickable full images and titles dynamically with .map() */}
      <div className="project-grid">
        {galleryPhotos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() =>
              setSelectedPhoto({
                title: photo.title,
                imageSrc: photo.src,
              })
            }
            aria-label={`Full view ${photo.title}`}
            style={{
              width: '100%',
              padding: '0.65rem',
              borderRadius: '10px',
              border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
              backgroundColor: state.darkMode ? '#1b1b1f' : '#ffffff',
              color: state.darkMode ? '#f5f3ee' : '#141416',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem',
              overflow: 'hidden',
            }}
          >
            <img
              src={photo.src}
              alt={photo.title}
              style={{
                width: '100%',
                height: '260px',
                objectFit: 'contain',
                display: 'block',
              }}
            />
            <span style={{ fontWeight: 700, fontSize: '0.95rem', textAlign: 'center' }}>
              {photo.title}
            </span>
          </button>
        ))}
      </div>

      {/* 4. Portal modal for full-size image view */}
      <Modal
        isOpen={Boolean(selectedPhoto)}
        onClose={() => setSelectedPhoto(null)}
        project={selectedPhoto}
      />
    </section>
  );
};

export default Gallery;