import React, { useState } from 'react';
import weddingImages from '../config/weddingImages';
import { MapPin, Calendar, Clock } from 'lucide-react';

function SafeImage({ src, alt, className }) {
  const [errored, setErrored] = useState(false);
  return errored ? (
    <div
      className={className}
      style={{ background: 'linear-gradient(135deg, #6B1B2A 0%, #4A1020 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <span style={{ fontSize: '5rem', color: '#C9A84C' }}>🏛</span>
    </div>
  ) : (
    <img src={src} alt={alt} className={className} onError={() => setErrored(true)} />
  );
}

export default function ReceptionSection() {
  return (
    <section
      id="reception"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #F5EDD8 0%, #FAF6EF 100%)' }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="section-header animate-fade-up">
          <p className="section-label">Celebration Continues</p>
          <h2 className="section-title">Reception</h2>
          <div className="gold-divider mt-4" />
        </div>

        {/* Card — reversed layout */}
        <div className="mt-14 event-card max-w-3xl mx-auto overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Details side */}
            <div className="p-8 md:p-10 flex flex-col justify-center order-2 md:order-1">
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 self-start"
                style={{ background: 'rgba(232,180,184,0.2)', border: '1px solid rgba(232,180,184,0.5)' }}
              >
                <span style={{ color: '#E8B4B8', fontSize: '0.9rem' }}>✦</span>
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{ color: '#6B1B2A', letterSpacing: '0.15em' }}
                >
                  Reception Evening
                </span>
              </div>

              {/* Date */}
              <div className="flex items-start gap-3 mb-5">
                <Calendar size={18} style={{ color: '#C9A84C', marginTop: 3, flexShrink: 0 }} />
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#C9A84C' }}>Date</p>
                  <p className="font-serif text-xl" style={{ color: '#6B1B2A' }}>Friday, 4 December 2026</p>
                </div>
              </div>

              {/* Time */}
              <div className="flex items-start gap-3 mb-5">
                <Clock size={18} style={{ color: '#C9A84C', marginTop: 3, flexShrink: 0 }} />
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#C9A84C' }}>Time</p>
                  <p className="font-serif text-xl" style={{ color: '#6B1B2A' }}>7:00 PM onwards</p>
                </div>
              </div>

              {/* Venue */}
              <div className="flex items-start gap-3 mb-8">
                <MapPin size={18} style={{ color: '#C9A84C', marginTop: 3, flexShrink: 0 }} />
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#C9A84C' }}>Venue</p>
                  <p className="font-serif text-lg font-semibold" style={{ color: '#6B1B2A' }}>
                    P.B.R. Convention Hall
                  </p>
                  <p className="text-sm mt-1" style={{ color: '#8B6B50' }}>
                    Nagole, Hyderabad, Telangana, India
                  </p>
                </div>
              </div>

              {/* Button */}
              <a
                href="https://www.google.com/maps/search/PBR+Convention+Hall+Nagole+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2 self-start no-underline"
              >
                <MapPin size={15} />
                Get Directions
              </a>
            </div>

            {/* Image side */}
            <div className="relative h-72 md:h-auto min-h-72 order-1 md:order-2">
              <SafeImage
                src={weddingImages.receptionBackground}
                alt="Reception"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to left, transparent 60%, rgba(255,249,240,0.8) 100%)' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="font-script text-4xl"
                  style={{ color: 'white', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
                >
                  Celebrate
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
