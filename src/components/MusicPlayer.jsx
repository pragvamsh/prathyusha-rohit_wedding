import React, { useState, useRef, useEffect } from 'react';
import { Music, VolumeX, Volume2 } from 'lucide-react';

/**
 * Music Player — floating button, bottom-right corner.
 * Does NOT autoplay. User must click to start.
 *
 * To add your own music:
 *   1. Place an MP3 file in public/music/wedding-music.mp3
 *   2. Update MUSIC_SRC below to "/music/wedding-music.mp3"
 *   Or use an external URL.
 */
const MUSIC_SRC = null; // e.g. "/music/wedding-music.mp3"

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hasMusic] = useState(!!MUSIC_SRC);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  if (!hasMusic) {
    return (
      <div
        className="fixed bottom-6 right-6 z-50 group"
        title="Add music: place MP3 in public/music/ and update MusicPlayer.jsx"
      >
        <div
          className="relative w-14 h-14 rounded-full flex items-center justify-center cursor-default opacity-60"
          style={{ background: 'linear-gradient(135deg, #6B1B2A, #4A1020)', border: '2px solid rgba(201,168,76,0.4)' }}
        >
          <Music size={22} style={{ color: '#C9A84C' }} />
        </div>
        <div
          className="absolute bottom-16 right-0 w-48 text-xs p-3 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{ background: 'rgba(74,16,32,0.95)', color: '#E2C97E', border: '1px solid rgba(201,168,76,0.3)' }}
        >
          Add wedding music: place an MP3 in public/music/ and update MUSIC_SRC in MusicPlayer.jsx
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {hasMusic && (
        <audio ref={audioRef} loop src={MUSIC_SRC} preload="none" />
      )}
      <button
        onClick={toggle}
        className="relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 music-pulse"
        style={{
          background: playing
            ? 'linear-gradient(135deg, #C9A84C, #B8942E)'
            : 'linear-gradient(135deg, #6B1B2A, #4A1020)',
          border: '2px solid rgba(201,168,76,0.5)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={playing ? 'Pause music' : 'Play wedding music'}
      >
        {playing ? (
          <Volume2 size={22} style={{ color: playing ? '#6B1B2A' : '#C9A84C' }} />
        ) : (
          <Music size={22} style={{ color: '#C9A84C' }} />
        )}
      </button>
    </div>
  );
}
