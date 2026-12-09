import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import Modal from './Modal';

// 1. Gallery items mapped from files stored in public/images/
const galleryPhotos = [
  {
    id: 1,
    src: '/images/SOCIT_Week.jpg',
    alt: 'SoCIT Week photo',
  },
  {
    id: 2,
    src: '/images/AuditoriumSelfie.jpg',
    alt: 'Auditorium photo',
  },
  {
    id: 3,
    src: '/images/Eating.jpg',
    alt: 'Meal photo',
  },
  {
    id: 4,
    src: '/images/MeAndHer.jpg',
    alt: 'Selfie photo',
  },
  {
    id: 5,
    src: '/images/PersonaPlushie.jpg',
    alt: 'Plushies photo',
  },
  {
    id: 6,
    src: '/images/Photobooth.png',
    alt: 'Photobooth photo',
  },
];

// 2. Clickable full-frame photo gallery with no text/descriptions on cards
const Gallery = () => {
  const { state } = useContext(ThemeContext);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="container">
      {/* 3. Render clickable full images dynamically with .map() */}
      <div className="project-grid">
        {galleryPhotos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() =>
              setSelectedPhoto({
                title: photo.alt,
                imageSrc: photo.src,
              })
            }
            aria-label={`Full view ${photo.alt}`}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '10px',
              border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
              backgroundColor: state.darkMode ? '#1b1b1f' : '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              style={{
                width: '100%',
                height: '260px',
                objectFit: 'contain',
                display: 'block',
              }}
            />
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