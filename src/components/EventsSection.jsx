import React from 'react';
import { MapPin, Calendar, Clock, AlertCircle } from 'lucide-react';
import weddingImages from '../config/weddingImages';

const EVENTS = [
  {
    id: 'mehendi_sangeet',
    emoji: '🌿',
    title: 'Mehendi & Sangeet',
    subtitle: 'Mehendi · Sangeet',
    tba: false,
    date: 'Monday, 1 December 2026',
    time: '6:00 PM onwards',
    venue: 'At Home',
    location: 'Mahabubnagar, Telangana',
    mapsUrl: null,
    accent: '#5A3A1A',
    accentLight: 'rgba(90,58,26,0.1)',
    accentBorder: 'rgba(90,58,26,0.38)',
    bg: 'linear-gradient(135deg,#FDFAF0 0%,#F9F3DC 100%)',
    image: 'mehendiSangeetBackground',
    imageFallback: '🌿',
    description: 'An evening of intricate henna art followed by music, dance and joyful celebrations as both families unite.',
  },
  {
    id: 'haldi',
    emoji: '🌼',
    title: 'Haldi Ceremony',
    subtitle: 'Haldi',
    tba: false,
    date: 'Tuesday, 2 December 2026',
    time: '1:00 PM',
    venue: 'At Home',
    location: 'Mahabubnagar, Telangana',
    mapsUrl: null,
    accent: '#9A6B00',
    accentLight: 'rgba(154,107,0,0.1)',
    accentBorder: 'rgba(154,107,0,0.38)',
    bg: 'linear-gradient(135deg,#FFFCF0 0%,#FEF6CC 100%)',
    image: 'haldiBackground',
    imageFallback: '🌼',
    description: 'A joyful turmeric ritual where family and friends anoint the couple with sacred haldi paste for blessings and radiance.',
  },
  {
    id: 'wedding',
    emoji: '🪔',
    title: 'Wedding Ceremony',
    subtitle: 'Vivah',
    tba: false,
    date: 'Thursday, 3 December 2026',
    time: '11:49 AM',
    lagnam: 'Makara Lagnam',
    venue: 'White House Convention Hall',
    location: 'Mahabubnagar, Telangana, India',
    mapsUrl: 'https://www.google.com/maps/search/White+House+Convention+Hall+Mahabubnagar+Telangana',
    accent: '#6B1B2A',
    accentLight: 'rgba(107,27,42,0.1)',
    accentBorder: 'rgba(201,168,76,0.5)',
    bg: 'linear-gradient(135deg,#FFF9F0 0%,#FDF4E3 100%)',
    image: 'weddingBackground',
    imageFallback: '🪔',
    description: 'The sacred Vivah — the holy union of two souls around the divine fire at the auspicious Makara Lagnam.',
  },
  {
    id: 'reception',
    emoji: '🎊',
    title: 'Reception',
    subtitle: 'Celebration',
    tba: false,
    date: 'Friday, 4 December 2026',
    time: '7:00 PM onwards',
    venue: 'P.B.R. Convention Hall',
    location: 'Nagole, Hyderabad, Telangana, India',
    mapsUrl: 'https://www.google.com/maps/search/PBR+Convention+Hall+Nagole+Hyderabad',
    accent: '#4A1060',
    accentLight: 'rgba(74,16,96,0.08)',
    accentBorder: 'rgba(74,16,96,0.35)',
    bg: 'linear-gradient(135deg,#FAF5FF 0%,#F3E8FF 100%)',
    image: 'receptionBackground',
    imageFallback: '🎊',
    description: 'A grand evening reception with family and friends to celebrate and bless the newlyweds as they begin their journey together.',
  },
];

function EventCard({ event, idx }) {
  const [imgErr, setImgErr] = React.useState(false);
  const imgSrc = event.image ? weddingImages[event.image] : null;
  const even = idx % 2 === 0;

  // All events use the same 3:4 aspect-ratio container on mobile.
  // This matches the natural size of the portrait Mehendi & Haldi photos
  // and gives Wedding/Reception the same generous height on mobile.
  // On desktop the grid is 2-col side-by-side so we use a fixed min-height instead.

  // Per-event objectPosition to focus on the most important part of the image
  const objPos = {
    mehendi_sangeet: 'center top',
    haldi:           'center top',
    wedding:         'center center',
    reception:       'center center',
  }[event.id] || 'center center';

  return (
    <div
      className="relative transition-shadow duration-400 hover:shadow-2xl overflow-hidden"
      style={{
        background: event.bg,
        border: `1px solid ${event.accentBorder}`,
        boxShadow: `0 8px 40px rgba(0,0,0,0.07)`,
      }}
    >
      {/* Top colour bar */}
      <div style={{ height: 4, background: `linear-gradient(to right,${event.accent},${event.accent === '#6B1B2A' ? '#C9A84C' : event.accent},transparent)` }} />

      <div className={`grid md:grid-cols-2 ${even ? '' : 'md:[direction:rtl]'}`}>
        {/* ── Image pane ── */}
        <div className={`${even ? '' : 'md:[direction:ltr]'}`}>

          {/* MOBILE: unified 3:4 aspect-ratio box — same size for every event */}
          <div
            className="md:hidden relative w-full"
            style={{ aspectRatio: '3/4', overflow: 'hidden' }}
          >
            {imgSrc && !imgErr ? (
              <img
                src={imgSrc} alt={event.title}
                style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  objectPosition: objPos,
                }}
                onError={() => setImgErr(true)}
              />
            ) : (
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(135deg,${event.accent}22,${event.accent}44)`,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 12,
              }}>
                <span style={{ fontSize: '4rem' }}>{event.imageFallback}</span>
                <p style={{ color: event.accent, fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif" }}>
                  {event.title}
                </p>
              </div>
            )}
            {/* Gradient blend */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, transparent 55%, rgba(255,249,240,0.75) 100%)',
              pointerEvents: 'none',
            }} />
            {/* Title overlay */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
              <span className="font-script" style={{ color: 'white', fontSize: '2.2rem', textShadow: '0 2px 12px rgba(0,0,0,0.6)' }}>
                {event.subtitle}
              </span>
            </div>
          </div>

          {/* DESKTOP: fixed-height side panel (unchanged) */}
          <div
            className="hidden md:block relative"
            style={{ minHeight: 300, height: '100%' }}
          >
            {imgSrc && !imgErr ? (
              <img
                src={imgSrc} alt={event.title}
                style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  objectPosition: objPos,
                }}
                onError={() => setImgErr(true)}
              />
            ) : (
              <div style={{
                width: '100%', height: '100%', minHeight: 300,
                background: `linear-gradient(135deg,${event.accent}22,${event.accent}44)`,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 12,
              }}>
                <span style={{ fontSize: '4rem' }}>{event.imageFallback}</span>
                <p style={{ color: event.accent, fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif" }}>
                  {event.title}
                </p>
              </div>
            )}
            {/* Gradient blend */}
            <div style={{
              position: 'absolute', inset: 0,
              background: even
                ? 'linear-gradient(to right,transparent 60%,rgba(255,249,240,0.7) 100%)'
                : 'linear-gradient(to left,transparent 60%,rgba(255,249,240,0.7) 100%)',
              pointerEvents: 'none',
            }} />
            {/* Title overlay */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
              <span className="font-script" style={{ color: 'white', fontSize: '2.2rem', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
                {event.subtitle}
              </span>
            </div>
          </div>
        </div>

        {/* Details pane */}
        <div className={`p-8 md:p-10 flex flex-col justify-center ${even ? '' : 'md:[direction:ltr]'}`}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '4px 14px', marginBottom: 16, alignSelf: 'flex-start',
            background: event.accentLight, border: `1px solid ${event.accentBorder}`, borderRadius: 50,
          }}>
            <span style={{ fontSize: '0.8rem' }}>{event.emoji}</span>
            <span style={{ color: event.accent, fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif" }}>
              {event.subtitle}
            </span>
          </div>

          <h3 className="font-serif" style={{ color: event.accent, fontSize: 'clamp(1.4rem,2.5vw,2rem)', fontWeight: 600, marginBottom: 8 }}>
            {event.title}
          </h3>
          <p style={{ color: '#8B6B50', fontStyle: 'italic', fontSize: '0.9rem', marginBottom: 20, fontFamily: "'Cormorant Garamond',serif" }}>
            {event.description}
          </p>

          {event.tba && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16,
              padding: '10px 14px',
              background: 'rgba(255,200,100,0.12)', border: '1px solid rgba(255,180,50,0.3)',
            }}>
              <AlertCircle size={15} style={{ color: '#B8842E', flexShrink: 0 }} />
              <span style={{ color: '#8B6B50', fontSize: '0.78rem', fontFamily: "'Lato',sans-serif" }}>
                Details will be updated soon. Stay tuned!
              </span>
            </div>
          )}

          {/* Event details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <InfoRow icon={<Calendar size={16} style={{ color: '#C9A84C', flexShrink: 0 }} />} label="Date" value={event.date} dim={event.tba} />
            <InfoRow icon={<Clock size={16} style={{ color: '#C9A84C', flexShrink: 0 }} />} label="Time" value={event.time} dim={event.tba} />
            {event.lagnam && (
              <InfoRow icon={<span style={{ fontSize: '0.9rem', color: '#C9A84C' }}>✦</span>} label="Lagnam" value={event.lagnam} />
            )}
            <InfoRow icon={<MapPin size={16} style={{ color: '#C9A84C', flexShrink: 0 }} />} label="Venue" value={`${event.venue} · ${event.location}`} dim={event.tba} />
          </div>

          {/* Directions button */}
          {!event.tba && event.mapsUrl && (
            <a
              href={event.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 mt-8 self-start no-underline"
            >
              <MapPin size={14} />
              Get Directions
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, dim }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      <div style={{ marginTop: 1 }}>{icon}</div>
      <div>
        <p style={{ color: '#C9A84C', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif", marginBottom: 1 }}>{label}</p>
        <p className="font-serif" style={{ color: dim ? '#B8A898' : '#6B1B2A', fontSize: 'clamp(0.9rem,1.5vw,1.05rem)', fontStyle: dim ? 'italic' : 'normal' }}>
          {value}
        </p>
      </div>
    </div>
  );
}

export default function EventsSection() {
  return (
    <section id="ceremony" className="relative py-20 md:py-28 overflow-hidden" style={{ background: '#FAF6EF' }}>
      {/* Background texture */}
      <div className="absolute inset-0 opacity-4 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle,#C9A84C 1px,transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="section-header">
          <p className="section-label">Save The Date</p>
          <h2 className="section-title">The Celebrations</h2>
          <div className="gold-divider mt-4 mb-4" />
          <p style={{ color: '#8B6B50', fontSize: '0.9rem', fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>
            Five beautiful ceremonies celebrating our sacred Hindu union
          </p>
        </div>

        {/* Event cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', marginTop: '3rem' }}>
          {EVENTS.map((event, idx) => (
            <EventCard key={event.id} event={event} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
