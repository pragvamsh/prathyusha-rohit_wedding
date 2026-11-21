import React, { useState } from 'react';
import weddingImages from '../config/weddingImages';
import { Heart } from 'lucide-react';

export default function ThankYouSection() {
  const [errored, setErrored] = useState(false);

  return (
    <section
      id="thankyou"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {!errored ? (
          <img
            src={weddingImages.thankYouBackground}
            alt="Thank you background"
            className="w-full h-full object-cover"
            onError={() => setErrored(true)}
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ background: 'linear-gradient(135deg, #4A1020 0%, #6B1B2A 100%)' }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(74,16,32,0.75) 0%, rgba(74,16,32,0.9) 100%)' }}
        />
      </div>

      {/* Decorative border */}
      <div className="absolute inset-6 md:inset-12 pointer-events-none z-10">
        <div className="border-corner tl" style={{ borderColor: '#C9A84C', width: 50, height: 50 }} />
        <div className="border-corner tr" style={{ borderColor: '#C9A84C', width: 50, height: 50 }} />
        <div className="border-corner bl" style={{ borderColor: '#C9A84C', width: 50, height: 50 }} />
        <div className="border-corner br" style={{ borderColor: '#C9A84C', width: 50, height: 50 }} />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-3xl mx-auto">
        {/* Top ornament */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
          <span style={{ color: '#C9A84C', fontSize: '1.5rem' }}>✿</span>
          <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
        </div>

        {/* Heart */}
        <div className="flex justify-center mb-6">
          <Heart
            size={40}
            fill="#C9A84C"
            style={{ color: '#C9A84C' }}
            className="animate-pulse"
          />
        </div>

        {/* Couple names */}
        <h2
          className="font-script leading-tight mb-6"
          style={{ color: '#E2C97E', fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
        >
          Prathyusha & Rohit
        </h2>

        <div className="gold-divider mb-8" />

        {/* Thank you message */}
        <p
          className="font-serif text-xl md:text-2xl mb-4"
          style={{ color: 'rgba(245,233,200,0.95)', fontStyle: 'italic', lineHeight: 1.8 }}
        >
          "Your presence and blessings mean the world to us."
        </p>

        <p
          className="text-sm md:text-base mb-10"
          style={{ color: 'rgba(226,201,126,0.8)', letterSpacing: '0.05em' }}
        >
          We look forward to celebrating this special day with you.
        </p>

        <div className="gold-divider mb-10" />

        {/* Hosts */}
        <div>
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: 'rgba(226,201,126,0.6)', letterSpacing: '0.3em' }}
          >
            With Love
          </p>
          <p
            className="font-serif text-xl md:text-2xl mb-1"
            style={{ color: '#E2C97E' }}
          >
            Ganji Baleshwari
          </p>
          <p className="text-sm mb-4" style={{ color: 'rgba(226,201,126,0.6)' }}>Ex-Councillor</p>
          <div className="gold-divider-thin mb-4" />
          <p
            className="font-serif text-xl md:text-2xl mb-1"
            style={{ color: '#E2C97E' }}
          >
            Ganji Venkat Ramulu
          </p>
          <p className="text-sm" style={{ color: 'rgba(226,201,126,0.6)' }}>Ex-Councillor</p>
        </div>

        {/* Bottom ornament */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
          <span style={{ color: '#C9A84C', fontSize: '1.5rem' }}>✿</span>
          <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
        </div>

        {/* Scroll to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-10 text-xs tracking-widest uppercase transition-opacity hover:opacity-70"
          style={{ color: 'rgba(226,201,126,0.5)', letterSpacing: '0.3em' }}
        >
          ↑ Back to Top
        </button>
      </div>
    </section>
  );
}
