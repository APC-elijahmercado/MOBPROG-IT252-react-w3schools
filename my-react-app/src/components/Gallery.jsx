import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import Modal from './Modal';

// 1. Gallery items mapped from files stored in public/images/
const galleryPhotos = [
  {
    id: 1,
    src: '/images/SOCIT_Week.jpg',
    title: 'SoCIT Week Campus Gathering',
    caption: 'Hanging out with classmates during SoCIT Week at Asia Pacific College.',
  },
  {
    id: 2,
    src: '/images/AuditoriumSelfie.jpg',
    title: 'APC Auditorium Event',
    caption: 'Group selfie during a school talk/event at the APC auditorium.',
  },
  {
    id: 3,
    src: '/images/Eating.jpg',
    title: 'Study & Gaming Meal Break',
    caption: 'Quick lunch break with headphones on between coding and gaming.',
  },
  {
    id: 4,
    src: '/images/MeAndHer.jpg',
    title: 'Hangout Selfie',
    caption: 'Casual snapshot together outside class hours.',
  },
  {
    id: 5,
    src: '/images/PersonaPlushie.jpg',
    title: 'Persona Plushies Crew',
    caption: 'Morgana, Koromaru, and Akihiko plushies lined up on the table.',
  },
  {
    id: 6,
    src: '/images/Photobooth.png',
    title: 'Four-Frame Photobooth Strip',
    caption: 'Fun four-panel photobooth strip with props and poses.',
  },
];

// 2. Responsive photo gallery with click-to-preview modal
const Gallery = () => {
  const { state } = useContext(ThemeContext);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="container">
      <p style={{ color: '#f2a900', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.85rem' }}>
        Photo Gallery
      </p>
      <h2 style={{ margin: '0.35rem 0 0.75rem' }}>Campus &amp; Personal Snapshots</h2>
      <p style={{ marginBottom: '1.75rem', opacity: 0.88 }}>
        Click any photo to view a larger preview in the portal modal.
      </p>

      {/* 3. Render gallery cards dynamically with .map() */}
      <div className="project-grid">
        {galleryPhotos.map((photo) => (
          <article
            key={photo.id}
            style={{
              backgroundColor: state.darkMode ? '#1b1b1f' : '#ffffff',
              color: state.darkMode ? '#f5f3ee' : '#141416',
              border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
              borderTop: '4px solid #d91c24',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: state.darkMode ? '0 4px 12px rgba(0, 0, 0, 0.35)' : '4px 4px 0px #141416',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <img
              src={photo.src}
              alt={photo.title}
              style={{
                width: '100%',
                height: '260px',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div style={{ padding: '1.15rem' }}>
              <h3 style={{ marginBottom: '0.35rem' }}>{photo.title}</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.88, marginBottom: '1rem' }}>{photo.caption}</p>
              <button
                type="button"
                className="btn-gold"
                onClick={() =>
                  setSelectedPhoto({
                    title: photo.title,
                    course: 'GALLERY SNAPSHOT',
                    description: photo.caption,
                    tools: [photo.src],
                  })
                }
              >
                Preview Photo
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* 4. Reuse portal Modal for full preview */}
      <Modal
        isOpen={Boolean(selectedPhoto)}
        onClose={() => setSelectedPhoto(null)}
        project={selectedPhoto}
      />
    </section>
  );
};

export default Gallery;