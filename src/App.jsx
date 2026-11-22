import React, { useState, useEffect, useRef } from 'react';
import LoadingScreen from './components/LoadingScreen';
import EntryGate from './components/EntryGate';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FloatingPetals from './components/FloatingPetals';
import CoupleSection from './components/CoupleSection';
import CountdownSection from './components/CountdownSection';
import EventsSection from './components/EventsSection';
import GallerySection from './components/GallerySection';
import InvitationMessage from './components/InvitationMessage';
import ThankYouSection from './components/ThankYouSection';
import MusicPlayer from './components/MusicPlayer';

const MUSIC_SRC = "/music/wedding-music.mp3";

function App() {
  const [loading,    setLoading]    = useState(true);
  const [entered,    setEntered]    = useState(false);
  const [musicReady, setMusicReady] = useState(false);

  // Single <audio> element that persists across EntryGate → main page transition
  const audioRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  // Called synchronously inside the EntryGate button's onClick handler.
  // This is still inside the browser's user-gesture window → autoplay allowed.
  const handleMusicStart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted  = false;
    audio.volume = 0.7;
    audio.play().catch(() => {
      // Silently ignore — MusicPlayer button lets user start manually
    });
    setMusicReady(true);
  };

  if (loading) return <LoadingScreen />;

  const scrollToInvitation = () => {
    document.querySelector('#invitation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Audio element is always in the DOM so it preloads and stays alive
          through the EntryGate → main-page transition                        */}
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
      />

      {!entered ? (
        <EntryGate
          onEnter={() => setEntered(true)}
          onMusicStart={handleMusicStart}
        />
      ) : (
        <div className="relative">
          <FloatingPetals />
          <Navbar />
          <main>
            <HeroSection onOpenInvitation={scrollToInvitation} />
            <CoupleSection />
            <CountdownSection />
            <EventsSection />
            <GallerySection />
            <InvitationMessage />
            <ThankYouSection />
          </main>
          <MusicPlayer audioRef={audioRef} autoStart={musicReady} />
        </div>
      )}
    </>
  );
}

export default App;
