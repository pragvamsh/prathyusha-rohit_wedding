import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MapPin, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import weddingImages from '../config/weddingImages';

/* ─────────────────────────────────────────────────────────────
   EVENT DATA
───────────────────────────────────────────────────────────── */
const ROHIT_ADDRESS = '16-11-405/75, SBI Officers Colony Rd, Moosarambagh, Dilsukhnagar, Hyderabad, Telangana 500036';
const ROHIT_MAPS_URL = 'https://www.google.com/maps/search/16-11-405+75+SBI+Officers+Colony+Rd+Moosarambagh+Dilsukhnagar+Hyderabad+Telangana+500036';

// These 4 go into the horizontal carousel
const SLIDER_EVENTS = [
  {
    id: 'pellikoduku',
    emoji: '🎺',
    title: 'Pellikoduku',
    subtitle: 'Pellikoduku',
    groomSide: true,
    date: 'Sunday, 30 November 2026',
    time: '11:00 AM',
    venue: "Rohit's Residence",
    location: ROHIT_ADDRESS,
    mapsUrl: ROHIT_MAPS_URL,
    accent: '#1A4A6B',
    accentLight: 'rgba(26,74,107,0.08)',
    accentBorder: 'rgba(26,74,107,0.35)',
    bg: 'linear-gradient(135deg,#F0F6FF 0%,#E3EFFF 100%)',
    image: 'rohitPellikodukuBackground',
    imageFallback: '🎺',
    objPos: 'center center',
    description: "The auspicious Pellikoduku ceremony marks the beginning of wedding festivities from the Groom's side — a joyful celebration with rituals, blessings and family traditions.",
  },
  {
    id: 'groom_haldi',
    emoji: '🌼',
    title: 'Haldi Ceremony',
    subtitle: 'Haldi · Groom\'s Side',
    groomSide: true,
    date: 'Monday, 1 December 2026',
    time: '3:00 PM',
    venue: "Rohit's Residence",
    location: ROHIT_ADDRESS,
    mapsUrl: ROHIT_MAPS_URL,
    accent: '#7A5200',
    accentLight: 'rgba(122,82,0,0.09)',
    accentBorder: 'rgba(122,82,0,0.38)',
    bg: 'linear-gradient(135deg,#FFFDF0 0%,#FEF8D8 100%)',
    image: 'rohitHaldiBackground',
    imageFallback: '🌼',
    objPos: 'center center',
    description: "A sacred turmeric ceremony from the Groom's side — family and friends gather to anoint Rohit with haldi paste, bestowing blessings of radiance and prosperity.",
  },
  {
    id: 'mehendi_sangeet',
    emoji: '🌿',
    title: 'Mehendi & Sangeet',
    subtitle: 'Mehendi · Sangeet',
    groomSide: false,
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
    objPos: 'center top',
    description: 'An evening of intricate henna art followed by music, dance and joyful celebrations as both families unite.',
  },
  {
    id: 'haldi',
    emoji: '🌼',
    title: 'Haldi Ceremony',
    subtitle: 'Haldi · Bride\'s Side',
    groomSide: false,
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
    objPos: 'center top',
    description: 'A joyful turmeric ritual where family and friends anoint the couple with sacred haldi paste for blessings and radiance.',
  },
];

// These 2 stay as vertical cards, shown FIRST (unchanged)
const MAIN_EVENTS = [
  {
    id: 'wedding',
    emoji: '🪔',
    title: 'Wedding Ceremony',
    subtitle: 'Vivah',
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
    objPos: 'center center',
    description: 'The sacred Vivah — the holy union of two souls around the divine fire at the auspicious Makara Lagnam.',
  },
  {
    id: 'reception',
    emoji: '🎊',
    title: 'Reception',
    subtitle: 'Reception',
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
    objPos: 'center center',
    description: 'A grand evening reception with family and friends to celebrate and bless the newlyweds as they begin their journey together.',
  },
];

/* ─────────────────────────────────────────────────────────────
   EVENT CARD — used for both slider and main vertical cards
───────────────────────────────────────────────────────────── */
function EventCard({ event, even = true, hideOverlay = false }) {
  const [imgErr, setImgErr] = React.useState(false);
  const imgSrc = event.image ? weddingImages[event.image] : null;

  return (
    <div
      style={{
        background: event.bg,
        border: `1px solid ${event.accentBorder}`,
        boxShadow: '0 8px 40px rgba(0,0,0,0.07)',
        overflow: 'hidden',
      }}
    >
      {/* Top colour bar */}
      <div style={{ height: 4, background: `linear-gradient(to right,${event.accent},${event.accent === '#6B1B2A' ? '#C9A84C' : event.accent},transparent)` }} />

      {/* Mobile: image on top, details below (single column) */}
      {/* Desktop: side-by-side grid */}
      <div className={`grid md:grid-cols-2 ${even ? '' : 'md:[direction:rtl]'}`}>

        {/* Image pane */}
        <div className={`${even ? '' : 'md:[direction:ltr]'}`}>

          {/* Mobile image — 3:4 ratio, full width */}
          <div className="md:hidden" style={{ position: 'relative', width: '100%', aspectRatio: '3/4', overflow: 'hidden' }}>
            {imgSrc && !imgErr ? (
              <img src={imgSrc} alt={event.title}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: event.objPos }}
                onError={() => setImgErr(true)}
              />
            ) : (
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(135deg,${event.accent}22,${event.accent}55)`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
              }}>
                <span style={{ fontSize: '5rem' }}>{event.imageFallback}</span>
                <p style={{ color: event.accent, fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif" }}>{event.title}</p>
              </div>
            )}
            {/* Script title overlay — only for main cards, not carousel */}
            {!hideOverlay && (
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none',
                background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.25) 100%)'
              }}>
                <span className="font-script" style={{ color: 'white', fontSize: '2.4rem', textShadow: '0 2px 16px rgba(0,0,0,0.7)' }}>{event.subtitle}</span>
              </div>
            )}
          </div>

          {/* Desktop image — fixed height side panel */}
          <div className="hidden md:block" style={{ position: 'relative', minHeight: 300, height: '100%', overflow: 'hidden' }}>
            {imgSrc && !imgErr ? (
              <img src={imgSrc} alt={event.title}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: event.objPos }}
                onError={() => setImgErr(true)}
              />
            ) : (
              <div style={{
                position: 'absolute', inset: 0, background: `linear-gradient(135deg,${event.accent}22,${event.accent}55)`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16
              }}>
                <span style={{ fontSize: '5rem' }}>{event.imageFallback}</span>
                <p style={{ color: event.accent, fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif" }}>{event.title}</p>
              </div>
            )}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: even
                ? 'linear-gradient(to right,transparent 60%,rgba(255,249,240,0.7) 100%)'
                : 'linear-gradient(to left,transparent 60%,rgba(255,249,240,0.7) 100%)',
            }} />
            {!hideOverlay && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                <span className="font-script" style={{ color: 'white', fontSize: '2.2rem', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>{event.subtitle}</span>
              </div>
            )}
          </div>
        </div>

        {/* Details pane */}
        <div className={`flex flex-col justify-center ${even ? '' : 'md:[direction:ltr]'}`} style={{ padding: '20px 24px 24px' }}>

          {/* Groom badge */}
          {event.groomSide && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '3px 12px', marginBottom: 10, alignSelf: 'flex-start',
              background: 'rgba(26,74,107,0.08)', border: '1px solid rgba(26,74,107,0.3)', borderRadius: 50,
            }}>
              <span style={{ fontSize: '0.65rem' }}>🤵</span>
              <span style={{ color: '#1A4A6B', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif" }}>
                Groom's Side · Rohit Kumar
              </span>
            </div>
          )}

          {/* Event type badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '4px 14px', marginBottom: 12, alignSelf: 'flex-start',
            background: event.accentLight, border: `1px solid ${event.accentBorder}`, borderRadius: 50,
          }}>
            <span style={{ fontSize: '0.8rem' }}>{event.emoji}</span>
            <span style={{ color: event.accent, fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif" }}>{event.emoji === '🪔' ? 'Vivah' : event.subtitle.split('·')[0].trim()}</span>
          </div>

          <h3 className="font-serif" style={{ color: event.accent, fontSize: 'clamp(1.3rem,2.5vw,1.9rem)', fontWeight: 600, marginBottom: 6 }}>
            {event.title}
          </h3>
          <p style={{ color: '#8B6B50', fontStyle: 'italic', fontSize: '0.85rem', marginBottom: 16, fontFamily: "'Cormorant Garamond',serif", lineHeight: 1.6 }}>
            {event.description}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <InfoRow icon={<Calendar size={14} style={{ color: '#C9A84C', flexShrink: 0 }} />} label="Date" value={event.date} />
            <InfoRow icon={<Clock size={14} style={{ color: '#C9A84C', flexShrink: 0 }} />} label="Time" value={event.time} />
            {event.lagnam && (
              <InfoRow icon={<span style={{ fontSize: '0.85rem', color: '#C9A84C', flexShrink: 0 }}>✦</span>} label="Lagnam" value={event.lagnam} />
            )}
            <InfoRow icon={<MapPin size={14} style={{ color: '#C9A84C', flexShrink: 0 }} />} label="Venue" value={`${event.venue} · ${event.location}`} />
          </div>

          {event.mapsUrl && (
            <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 no-underline"
              style={{ marginTop: 16, alignSelf: 'flex-start' }}
            >
              <MapPin size={13} />
              Get Directions
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      <div style={{ marginTop: 2 }}>{icon}</div>
      <div>
        <p style={{ color: '#C9A84C', fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif", marginBottom: 1 }}>{label}</p>
        <p className="font-serif" style={{ color: '#6B1B2A', fontSize: 'clamp(0.82rem,1.5vw,0.98rem)' }}>{value}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   CEREMONY CAROUSEL
   Uses native CSS scroll-snap — zero JS touch hacks needed.
   The browser handles all swipe physics natively on mobile.
───────────────────────────────────────────────────────────── */
function CeremonyCarousel({ events }) {
  const scrollRef = useRef(null);
  const [current, setCurrent] = useState(0);

  // Track which slide is visible using the scroll position
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / el.offsetWidth);
      setCurrent(Math.max(0, Math.min(idx, events.length - 1)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [events.length]);

  // Programmatic navigation (dots + arrows)
  const goTo = useCallback((idx) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.offsetWidth, behavior: 'smooth' });
  }, []);

  return (
    <div style={{ position: 'relative' }}>

      {/* ── Scroll track — full-bleed so card fills phone width ── */}
      {/* Negative margin breaks out of the section's px-6 padding  */}
      <div
        ref={scrollRef}
        className="ceremony-carousel"
        style={{
          display: 'flex',
          overflowX: 'scroll',
          overflowY: 'hidden',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',  // smooth momentum on iOS
          scrollBehavior: 'auto',            // let goTo() use 'smooth' explicitly
          /* pull out of the max-w container's px-6 so card = full viewport width */
          margin: '0 -24px',
        }}
      >
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              minWidth: '100%',
              maxWidth: '100%',
              scrollSnapAlign: 'start',
              scrollSnapStop: 'always',       // force stop at each card, not coast
              boxSizing: 'border-box',
              padding: '0 24px',             // restore the visual padding inside each card
            }}
          >
            <EventCard event={event} even={true} hideOverlay={true} />
          </div>
        ))}
      </div>

      {/* ── Desktop arrow buttons (hidden on small screens) ── */}
      {current > 0 && (
        <button onClick={() => goTo(current - 1)} aria-label="Previous"
          className="hidden md:flex"
          style={{
            position: 'absolute', left: -16, top: '38%', transform: 'translateY(-50%)',
            width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', zIndex: 5,
            background: 'rgba(255,249,240,0.96)', border: '1px solid rgba(201,168,76,0.5)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
            alignItems: 'center', justifyContent: 'center',
          }}>
          <ChevronLeft size={20} style={{ color: '#6B1B2A' }} />
        </button>
      )}
      {current < events.length - 1 && (
        <button onClick={() => goTo(current + 1)} aria-label="Next"
          className="hidden md:flex"
          style={{
            position: 'absolute', right: -16, top: '38%', transform: 'translateY(-50%)',
            width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', zIndex: 5,
            background: 'rgba(255,249,240,0.96)', border: '1px solid rgba(201,168,76,0.5)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
            alignItems: 'center', justifyContent: 'center',
          }}>
          <ChevronRight size={20} style={{ color: '#6B1B2A' }} />
        </button>
      )}

      {/* ── Navigation dots + counter ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, marginTop: 18 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {events.map((e, i) => (
            <button key={e.id} onClick={() => goTo(i)} aria-label={`Go to ${e.title}`}
              style={{
                width: i === current ? 28 : 8,
                height: 8, borderRadius: 4,
                border: 'none', cursor: 'pointer', padding: 0,
                background: i === current ? '#C9A84C' : 'rgba(201,168,76,0.3)',
                transition: 'width 0.3s ease, background 0.3s ease',
              }}
            />
          ))}
        </div>
        <p style={{ color: 'rgba(107,27,42,0.4)', fontSize: '0.65rem', letterSpacing: '0.12em', fontFamily: "'Lato',sans-serif" }}>
          {events[current]?.title} · {current + 1} of {events.length}
        </p>
      </div>

      {/* Hide the browser's native scrollbar — it's ugly, we have dots */}
      <style>{`
        .ceremony-carousel::-webkit-scrollbar { display: none; }
        .ceremony-carousel { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECTION EXPORT
   ORDER: Wedding & Reception FIRST (unchanged), then carousel
───────────────────────────────────────────────────────────── */
export default function EventsSection() {
  return (
    <section id="ceremony" className="relative pt-20 pb-10 md:pt-28 md:pb-14" style={{ background: '#FAF6EF', overflow: 'hidden' }}>
      {/* Background dot texture */}
      <div className="absolute inset-0 opacity-4 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle,#C9A84C 1px,transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6">

        {/* ── Section header ── */}
        <div className="section-header">
          <p className="section-label">Save The Date</p>
          <h2 className="section-title">The Celebrations</h2>
          <div className="gold-divider mt-4 mb-4" />
          <p style={{ color: '#8B6B50', fontSize: '0.9rem', fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>
            Six beautiful ceremonies celebrating our sacred Hindu union
          </p>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* ── 1. Wedding & Reception — UNCHANGED vertical stack ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <SectionLabel color="#6B1B2A" borderColor="rgba(201,168,76,0.5)" label="✦ The Wedding ✦" />
            {MAIN_EVENTS.map((event, idx) => (
              <EventCard key={event.id} event={event} even={idx % 2 === 0} />
            ))}
          </div>

          {/* ── 2. Pre-wedding Carousel ── */}
          <div>
            <SectionLabel color="#8B6B50" borderColor="rgba(201,168,76,0.4)" label="✦ Pre-Wedding Ceremonies ✦" />
            <div style={{ marginTop: '1.5rem' }}>
              <CeremonyCarousel events={SLIDER_EVENTS} />
            </div>
            {/* Mobile swipe hint */}
            <p className="md:hidden" style={{
              textAlign: 'center', marginTop: 10,
              color: 'rgba(107,27,42,0.35)', fontSize: '0.65rem',
              letterSpacing: '0.15em', fontFamily: "'Lato',sans-serif",
            }}>
              ‹ swipe left or right to explore ›
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

function SectionLabel({ color, borderColor, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 4 }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right,transparent,${borderColor})` }} />
      <span style={{ color, fontSize: '0.58rem', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: "'Lato',sans-serif", whiteSpace: 'nowrap' }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left,transparent,${borderColor})` }} />
    </div>
  );
}
