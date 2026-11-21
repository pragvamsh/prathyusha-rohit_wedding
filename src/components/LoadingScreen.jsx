import React from 'react';

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: 'linear-gradient(135deg, #4A1020 0%, #6B1B2A 50%, #4A1020 100%)' }}
    >
      {/* Decorative corners */}
      <div className="border-corner tl" style={{borderColor:'#C9A84C'}} />
      <div className="border-corner tr" style={{borderColor:'#C9A84C'}} />
      <div className="border-corner bl" style={{borderColor:'#C9A84C'}} />
      <div className="border-corner br" style={{borderColor:'#C9A84C'}} />

      {/* Floral ornament */}
      <div className="text-5xl mb-6 animate-pulse" style={{ color: '#C9A84C' }}>✿</div>

      {/* Names */}
      <div className="text-center mb-8">
        <p className="font-script text-5xl md:text-6xl" style={{ color: '#E2C97E' }}>
          Prathyusha & Rohit
        </p>
        <div className="gold-divider mt-4" />
      </div>

      {/* Spinner */}
      <div className="loading-ring" />

      {/* Subtitle */}
      <p
        className="mt-8 text-sm tracking-widest uppercase"
        style={{ color: 'rgba(226,201,126,0.7)', letterSpacing: '0.3em' }}
      >
        Loading your invitation…
      </p>
    </div>
  );
}
