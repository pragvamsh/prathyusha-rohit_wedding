import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const MUSIC_SRC = "/music/wedding-music.mp3";

/**
 * MusicPlayer
 *
 * Props:
 *  audioRef  — a shared React ref to the <audio> element (created in App and
 *              passed here so App can call .play() before this component mounts)
 *  autoStart — boolean: set true after entry gate so we attempt play on mount
 */
export default function MusicPlayer({ audioRef, autoStart }) {
  const [muted,   setMuted]   = useState(false);
  const [started, setStarted] = useState(false);

  // When this component first mounts (right after entry gate), try to play.
  // The browser gesture from the EntryGate click is still "warm" for a few
  // hundred ms, so this usually succeeds.
  useEffect(() => {
    if (!autoStart || !audioRef?.current) return;
    const audio = audioRef.current;
    audio.muted  = false;
    audio.volume = 0.7;
    audio.play()
      .then(() => setStarted(true))
      .catch(() => {
        // Gesture window expired — user can tap the button to start manually
      });
  }, [autoStart]);

  const toggleMute = () => {
    const audio = audioRef?.current;
    if (!audio) return;

    if (!started) {
      // User manually taps the floating button — this is a fresh gesture
      audio.muted  = false;
      audio.volume = 0.7;
      audio.play()
        .then(() => { setStarted(true); setMuted(false); })
        .catch(() => {});
      return;
    }

    const next = !muted;
    audio.muted = next;
    setMuted(next);
  };

  const isSounding = started && !muted;

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <button
        onClick={toggleMute}
        className="relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{
          background: isSounding
            ? 'linear-gradient(135deg, #C9A84C, #B8942E)'
            : 'linear-gradient(135deg, #6B1B2A, #4A1020)',
          border: '2px solid rgba(201,168,76,0.5)',
          boxShadow: isSounding
            ? '0 0 18px rgba(201,168,76,0.5), 0 4px 20px rgba(0,0,0,0.3)'
            : '0 4px 20px rgba(0,0,0,0.3)',
          animation: isSounding ? 'musicPulse 2s ease-in-out infinite' : 'none',
        }}
        aria-label={isSounding ? 'Mute music' : 'Unmute music'}
        title={isSounding ? 'Mute wedding music' : 'Unmute wedding music'}
      >
        {isSounding
          ? <Volume2 size={22} style={{ color: '#6B1B2A' }} />
          : <VolumeX  size={22} style={{ color: '#C9A84C' }} />
        }
      </button>

      {/* Tooltip */}
      <div
        className="absolute bottom-16 right-0 w-36 text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center"
        style={{ background: 'rgba(74,16,32,0.95)', color: '#E2C97E', border: '1px solid rgba(201,168,76,0.3)' }}
      >
        {isSounding ? 'Tap to mute' : started ? 'Tap to unmute' : 'Tap to play music'}
      </div>

      <style>{`
        @keyframes musicPulse {
          0%, 100% { box-shadow: 0 0 18px rgba(201,168,76,0.5), 0 4px 20px rgba(0,0,0,0.3); }
          50%       { box-shadow: 0 0 32px rgba(201,168,76,0.8), 0 4px 24px rgba(0,0,0,0.4); }
        }
      `}</style>
    </div>
  );
}
