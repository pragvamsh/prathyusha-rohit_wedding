import React, { useState, useEffect } from 'react';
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

function App() {
  const [loading, setLoading]   = useState(true);
  const [entered, setEntered]   = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <LoadingScreen />;

  if (!entered) return <EntryGate onEnter={() => setEntered(true)} />;

  const scrollToInvitation = () => {
    document.querySelector('#invitation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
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
      <MusicPlayer />
    </div>
  );
}

export default App;
