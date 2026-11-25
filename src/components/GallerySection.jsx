import React, { useState } from 'react';
import weddingImages from '../config/weddingImages';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const CATEGORIES = ['All', 'Couple', 'Bride', 'Groom', 'Family', 'Ceremonies'];

const GALLERY_ITEMS = [
  // ── Couple ───────────────────────────────────────────────
  { key: 'coupleGallery1', label: 'Together', category: 'Couple', span: 'col-span-2 row-span-2' },
  { key: 'coupleGallery2', label: 'Hand in Hand', category: 'Couple', span: '' },
  { key: 'coupleGallery3', label: 'Joy', category: 'Couple', span: '' },
  { key: 'coupleGallery4', label: 'Love Story', category: 'Couple', span: 'col-span-2' },
  { key: 'coupleGallery5', label: 'Forever', category: 'Couple', span: '' },

  // ── Bride ────────────────────────────────────────────────
  { key: 'brideGallery1', label: 'The Bride', category: 'Bride', span: '' },
  { key: 'brideGallery2', label: 'Bridal Glow', category: 'Bride', span: '' },

  // ── Groom ────────────────────────────────────────────────
  { key: 'groomGallery1', label: 'The Groom', category: 'Groom', span: '' },
  { key: 'groomGallery2', label: 'Dapper', category: 'Groom', span: '' },

  // ── Family ───────────────────────────────────────────────
  { key: 'brideFamilyPhoto', label: "Bride's Family", category: 'Family', span: '' },
  { key: 'groomFamilyPhoto', label: "Groom's Family", category: 'Family', span: '' },

  // ── Ceremonies ───────────────────────────────────────────
  { key: 'mehendiSangeetGallery',  label: 'Mehendi & Sangeet',   category: 'Ceremonies', span: 'col-span-2' },
  { key: 'haldiGallery',           label: "Bride's Haldi",        category: 'Ceremonies', span: 'col-span-2' },
  { key: 'rohitPellikodukuBackground', label: "Rohit's Pellikoduku", category: 'Ceremonies', span: 'col-span-2' },
  { key: 'rohitHaldiBackground',   label: "Rohit's Haldi",        category: 'Ceremonies', span: 'col-span-2' },
];

function GalleryImage({ src, alt, label, onClick, span }) {
  const [errored, setErrored] = useState(false);
  return (
    <div
      className={`gallery-item group cursor-pointer overflow-hidden relative ${span}`}
      style={{ minHeight: 200 }}
      onClick={onClick}
    >
      {errored ? (
        <div style={{
          width: '100%', height: '100%', minHeight: 200,
          background: 'linear-gradient(135deg,#F5EDD8,#E8D5C0)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: '3rem', color: '#C9A84C' }}>📷</span>
          <p style={{ fontSize: '0.75rem', color: '#6B1B2A', marginTop: 8 }}>Photo coming soon</p>
        </div>
      ) : (
        <img
          src={src} alt={alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          style={{ minHeight: 200 }}
          onError={() => setErrored(true)}
        />
      )}
      <div className="gallery-overlay">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <span style={{ color: 'white', fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: '0.95rem' }}>{label}</span>
          <ZoomIn size={18} style={{ color: 'white', opacity: 0.8 }} />
        </div>
      </div>
    </div>
  );
}

function Lightbox({ images, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex);
  const [errored, setErrored] = useState(false);

  const prev = () => { setErrored(false); setCurrent(c => (c - 1 + images.length) % images.length); };
  const next = () => { setErrored(false); setCurrent(c => (c + 1) % images.length); };

  React.useEffect(() => {
    const h = e => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const item = images[current];
  const src = weddingImages[item.key];

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button onClick={onClose}
        style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: 8, cursor: 'pointer', borderRadius: '50%' }}
        aria-label="Close"><X size={24} /></button>
      <button onClick={e => { e.stopPropagation(); prev(); }}
        style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: 12, cursor: 'pointer', borderRadius: '50%' }}
        aria-label="Previous"><ChevronLeft size={28} /></button>

      <div onClick={e => e.stopPropagation()} style={{ maxWidth: '90vw', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {errored ? (
          <div style={{ width: 400, height: 400, background: 'rgba(107,27,42,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '5rem', color: '#C9A84C' }}>📷</span>
            <p style={{ color: '#E2C97E', marginTop: 16 }}>Photo coming soon</p>
          </div>
        ) : (
          <img src={src} alt={item.label}
            style={{ maxWidth: '85vw', maxHeight: '80vh', objectFit: 'contain', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}
            onError={() => setErrored(true)}
          />
        )}
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <p style={{ color: '#E2C97E', fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: '1.1rem' }}>{item.label}</p>
          <p style={{ color: 'rgba(217,183,110,0.5)', fontSize: '0.75rem', marginTop: 4 }}>{current + 1} / {images.length}</p>
        </div>
      </div>

      <button onClick={e => { e.stopPropagation(); next(); }}
        style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: 12, cursor: 'pointer', borderRadius: '50%' }}
        aria-label="Next"><ChevronRight size={28} /></button>
    </div>
  );
}

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === activeCategory);

  return (
    <section id="gallery" className="relative py-20 md:py-28 overflow-hidden" style={{ background: 'linear-gradient(180deg,#FAF6EF,#F5EDD8)' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="section-header">
          <p className="section-label">Memories</p>
          <h2 className="section-title">Photo Gallery</h2>
          <div className="gold-divider mt-4 mb-6" />
          <p style={{ color: '#8B6B50', fontSize: '0.85rem' }}>Click any photo to view full-size</p>
        </div>

        {/* Category filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: '3rem' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: '6px 18px',
              fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase',
              fontFamily: "'Lato',sans-serif",
              cursor: 'pointer', transition: 'all 0.3s ease',
              background: activeCategory === cat ? '#6B1B2A' : 'transparent',
              color: activeCategory === cat ? 'white' : '#6B1B2A',
              border: `1px solid ${activeCategory === cat ? '#6B1B2A' : 'rgba(201,168,76,0.4)'}`,
            }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, gridAutoRows: 200 }}>
          {filtered.map((item, idx) => (
            <GalleryImage
              key={item.key}
              src={weddingImages[item.key]}
              alt={item.label}
              label={item.label}
              span={activeCategory === 'All' ? item.span : ''}
              onClick={() => setLightboxIndex(idx)}
            />
          ))}
        </div>

        {/* Mobile note */}
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'rgba(107,27,42,0.4)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
          Scroll to explore · Tap to view full size
        </p>
      </div>

      {lightboxIndex !== null && (
        <Lightbox images={filtered} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </section>
  );
}
