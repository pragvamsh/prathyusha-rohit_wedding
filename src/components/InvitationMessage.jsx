import React from 'react';

/* ══════════════════════════════════════════════════════════
   GANESHA — Actual wedding-card brass-stamp photo
   Real image + animated eyelid blink overlay + divine aura
══════════════════════════════════════════════════════════ */
function GaneshaSvg() {
  return (
    <div style={{ position: 'relative', width: 240, height: 165, margin: '0 auto 8px' }}>

      {/* Pulsing divine gold aura */}
      <div style={{
        position: 'absolute',
        inset: '-12px',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse at center, rgba(255,215,60,0.32) 0%, rgba(201,168,76,0.12) 50%, transparent 72%)',
        animation: 'auraGlow 3s ease-in-out infinite alternate',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Rotating mandala ring */}
      <svg viewBox="0 0 240 165" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        animation: 'mandalaSpin 30s linear infinite',
        pointerEvents: 'none', zIndex: 1,
      }}>
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i * 15 * Math.PI) / 180;
          const rx = 118, ry = 80;
          const cx2 = 120 + rx * Math.cos(a);
          const cy2 = 82  + ry * Math.sin(a);
          return <circle key={i} cx={cx2} cy={cy2}
            r={i % 6 === 0 ? 4 : i % 3 === 0 ? 2.5 : 1.5}
            fill={i % 6 === 0 ? '#C9A84C' : i % 3 === 0 ? 'rgba(201,168,76,0.55)' : 'rgba(201,168,76,0.25)'} />;
        })}
        <ellipse cx="120" cy="82" rx="112" ry="76" fill="none"
          stroke="rgba(201,168,76,0.18)" strokeWidth="1" strokeDasharray="5 10" />
      </svg>

      {/* ── THE ACTUAL GANESHA PHOTO ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        animation: 'ganeshFloat 4.5s ease-in-out infinite',
        filter: 'drop-shadow(0 0 10px rgba(201,168,76,0.9)) drop-shadow(0 4px 18px rgba(107,27,42,0.5))',
      }}>
        <img
          src="/images/ganesha-stamp.jpg"
          alt="Ganesha"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: 4,
            display: 'block',
          }}
        />

      </div>

      <style>{`
        @keyframes ganeshFloat {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes mandalaSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes auraGlow {
          from { opacity: 0.55; transform: scale(0.96); }
          to   { opacity: 1;    transform: scale(1.04); }
        }
        @keyframes shimmer {
          0%,100% { opacity: 0.65; }
          50%     { opacity: 1; }
        }


      `}</style>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   WEDDING INVITATION CARD
══════════════════════════════════════════════════════════ */
export default function InvitationMessage() {
  return (
    <section
      id="invitation"
      className="relative py-12 md:py-20 overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#FFF8ED 0%,#FAF3E0 100%)' }}
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ fontSize: '20rem', color: 'rgba(107,27,42,0.028)', userSelect: 'none' }}
        aria-hidden="true">ॐ</div>

      {/* Dot texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle,rgba(201,168,76,0.08) 1px,transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      <div className="relative z-10 max-w-lg mx-auto px-4">

        {/* Section label */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <p style={{
            color: '#C9A84C', fontSize: '0.6rem', letterSpacing: '0.4em',
            textTransform: 'uppercase', fontFamily: "'Lato',sans-serif",
          }}>Wedding Invitation</p>
          <div style={{
            width: 60, height: 1,
            background: 'linear-gradient(to right,transparent,#C9A84C,transparent)',
            margin: '10px auto 0',
          }} />
        </div>

        {/* ══ THE CARD ══ */}
        <div style={{
          position: 'relative',
          background: 'linear-gradient(160deg,#FFFDF6 0%,#FFF8E8 100%)',
          border: '1.5px solid #C9A84C',
          boxShadow: '0 20px 70px rgba(201,168,76,0.22), 0 6px 28px rgba(107,27,42,0.10), inset 0 1px 0 rgba(255,255,255,0.8)',
          padding: 'clamp(1.5rem,5vw,2.8rem)',
          textAlign: 'center',
        }}>

          {/* Gold corner brackets */}
          {[
            { pos: { top: 0, left: 0 },   borders: { borderTop: '2px solid #C9A84C', borderLeft: '2px solid #C9A84C' } },
            { pos: { top: 0, right: 0 },  borders: { borderTop: '2px solid #C9A84C', borderRight: '2px solid #C9A84C' } },
            { pos: { bottom: 0, left: 0 },  borders: { borderBottom: '2px solid #C9A84C', borderLeft: '2px solid #C9A84C' } },
            { pos: { bottom: 0, right: 0 }, borders: { borderBottom: '2px solid #C9A84C', borderRight: '2px solid #C9A84C' } },
          ].map((c, i) => (
            <div key={i} style={{ position: 'absolute', width: 28, height: 28, ...c.pos, ...c.borders }} />
          ))}

          {/* Inner border */}
          <div style={{
            position: 'absolute', inset: 10,
            border: '0.5px solid rgba(201,168,76,0.2)',
            pointerEvents: 'none',
          }} />

          {/* Sanskrit blessings */}
          <p style={{
            color: '#C9A84C', fontSize: 'clamp(0.58rem,2.2vw,0.70rem)',
            letterSpacing: '0.12em', fontFamily: "'Lato',sans-serif", marginBottom: 18,
          }}>
            Srirasthu &nbsp;✦&nbsp; Shubhamasthu &nbsp;✦&nbsp; Kalyanamasthu
          </p>

          {/* ══ ANIMATED GANESHA ══ */}
          <GaneshaSvg />

          <p style={{
            color: 'rgba(107,27,42,0.45)', fontSize: '0.56rem',
            letterSpacing: '0.3em', fontFamily: "'Lato',sans-serif",
            textTransform: 'uppercase', marginBottom: 16,
            animation: 'shimmer 2.5s ease-in-out infinite',
          }}>
            Vighnaharta · Ganapati Bappa
          </p>

          {/* Main heading */}
          <p className="font-script" style={{
            color: '#6B1B2A', fontSize: 'clamp(2rem,7vw,2.8rem)',
            lineHeight: 1.2, marginBottom: 10,
          }}>Wedding Invitation</p>

          <div style={{
            width: 80, height: 1,
            background: 'linear-gradient(to right,transparent,#C9A84C,transparent)',
            margin: '0 auto 16px',
          }} />

          {/* Intro */}
          <p style={{
            color: '#5A3A1A', fontSize: 'clamp(0.75rem,2.5vw,0.88rem)',
            fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic',
            lineHeight: 1.75, marginBottom: 22,
          }}>
            We solicit your gracious presence with family &amp; friends on the auspicious
            occasion of the marriage of our Eldest Daughter
          </p>

          {/* Bride */}
          <p style={{
            color: '#8B6B50', fontSize: 'clamp(0.62rem,2vw,0.72rem)',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.08em', marginBottom: 2,
          }}>Chi.La.Sow.</p>
          <p className="font-script" style={{
            color: '#6B1B2A', fontSize: 'clamp(2rem,7vw,2.6rem)',
            lineHeight: 1.1, marginBottom: 2,
          }}>Dr. Prathyusha</p>
          <p style={{
            color: '#C9A84C', fontSize: 'clamp(0.58rem,1.8vw,0.68rem)',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.2em',
            textTransform: 'uppercase', marginBottom: 18,
          }}>B D S</p>

          {/* With divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '0 auto 18px', maxWidth: 220 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(201,168,76,0.4)' }} />
            <p style={{
              color: '#8B6B50', fontSize: '0.72rem',
              fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', letterSpacing: '0.15em',
            }}>With</p>
            <div style={{ flex: 1, height: 1, background: 'rgba(201,168,76,0.4)' }} />
          </div>

          {/* Groom */}
          <p style={{
            color: '#8B6B50', fontSize: 'clamp(0.62rem,2vw,0.72rem)',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.08em', marginBottom: 2,
          }}>Chi.</p>
          <p className="font-script" style={{
            color: '#6B1B2A', fontSize: 'clamp(2rem,7vw,2.6rem)',
            lineHeight: 1.1, marginBottom: 2,
          }}>Rohit Kumar</p>
          <p style={{
            color: '#C9A84C', fontSize: 'clamp(0.58rem,1.8vw,0.68rem)',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.2em',
            textTransform: 'uppercase', marginBottom: 10,
          }}>M B A</p>
          <p style={{
            color: '#8B6B50', fontSize: 'clamp(0.65rem,2.2vw,0.78rem)',
            fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic',
            lineHeight: 1.65, marginBottom: 24,
          }}>
            (Eldest S/o. Smt. &amp; Sri Madamoni Padmavathi ‑ Shravan Kumar Mudhiraj, R/o. Hyderabad.)
          </p>

          {/* Gold divider */}
          <div style={{
            width: '70%', height: 1,
            background: 'linear-gradient(to right,transparent,#C9A84C,transparent)',
            margin: '0 auto 22px',
          }} />

          {/* Muhurtham */}
          <p className="font-script" style={{
            color: '#6B1B2A', fontSize: 'clamp(1.3rem,5vw,1.7rem)', marginBottom: 8,
          }}>Muhurtham</p>
          <p style={{
            color: '#5A3A1A', fontSize: 'clamp(0.78rem,2.5vw,0.9rem)',
            fontFamily: "'Cormorant Garamond',serif", lineHeight: 1.65, marginBottom: 4,
          }}>
            On <strong>Thursday, 03rd December 2026</strong> at <strong>11:49 a.m.</strong>
          </p>
          <p style={{
            color: '#C9A84C', fontSize: 'clamp(0.6rem,2vw,0.70rem)',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.2em', marginBottom: 22,
          }}>MAKARA LAGNAM</p>

          {/* Venue box */}
          <div style={{
            border: '1px solid #C9A84C', padding: '12px 16px', marginBottom: 14,
            background: 'rgba(201,168,76,0.05)',
          }}>
            <p style={{
              color: '#8B6B50', fontSize: '0.6rem',
              fontFamily: "'Lato',sans-serif", letterSpacing: '0.2em',
              textTransform: 'uppercase', marginBottom: 4,
            }}>Venue</p>
            <p style={{
              color: '#6B1B2A', fontSize: 'clamp(0.85rem,3vw,1rem)',
              fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, lineHeight: 1.4,
            }}>White House Convention Hall,</p>
            <p style={{
              color: '#6B1B2A', fontSize: 'clamp(0.72rem,2.3vw,0.85rem)',
              fontFamily: "'Lato',sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase',
            }}>Mahabubnagar</p>
          </div>

          {/* Reception */}
          <div style={{
            padding: '12px 16px', marginBottom: 24,
            borderTop: '1px dashed rgba(201,168,76,0.4)',
            borderBottom: '1px dashed rgba(201,168,76,0.4)',
          }}>
            <p className="font-script" style={{
              color: '#6B1B2A', fontSize: 'clamp(1.1rem,4vw,1.4rem)', marginBottom: 4,
            }}>Reception</p>
            <p style={{
              color: '#5A3A1A', fontSize: 'clamp(0.72rem,2.3vw,0.84rem)',
              fontFamily: "'Cormorant Garamond',serif", lineHeight: 1.65,
            }}>Friday, 04th December 2026, 7.00 p.m. onwards at</p>
            <p style={{
              color: '#6B1B2A', fontSize: 'clamp(0.8rem,2.5vw,0.95rem)',
              fontFamily: "'Cormorant Garamond',serif", fontWeight: 700,
            }}>P.B.R. Convention Hall, Nagole, Hyderabad.</p>
          </div>

          {/* Warm note */}
          <div style={{
            background: 'rgba(107,27,42,0.04)',
            padding: '14px 16px', marginBottom: 22,
            border: '1px solid rgba(107,27,42,0.09)',
          }}>
            <p style={{
              color: '#6B1B2A', fontSize: 'clamp(0.78rem,2.5vw,0.9rem)',
              fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic',
              lineHeight: 1.75,
            }}>
              "We joyfully request your presence and blessings as we begin this beautiful
              journey. Your arrival will make our celebration complete and
              forever cherished."
            </p>
          </div>

          {/* Divider before hosts */}
          <div style={{
            width: '60%', height: 1,
            background: 'linear-gradient(to right,transparent,#C9A84C,transparent)',
            margin: '0 auto 20px',
          }} />

          {/* Hosts */}
          <p style={{
            color: '#8B6B50', fontSize: '0.62rem',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.3em',
            textTransform: 'uppercase', marginBottom: 14,
          }}>Your's</p>

          <p className="font-script" style={{
            color: '#6B1B2A', fontSize: 'clamp(1.5rem,5.5vw,2rem)',
            lineHeight: 1.2, marginBottom: 2,
          }}>Smt. Ganji Baleshwari</p>
          <p style={{
            color: '#C9A84C', fontSize: '0.65rem',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.18em',
            textTransform: 'uppercase', marginBottom: 10,
          }}>Ex-Councillor</p>

          <p className="font-script" style={{
            color: '#6B1B2A', fontSize: 'clamp(1.5rem,5.5vw,2rem)',
            lineHeight: 1.2, marginBottom: 2,
          }}>Sri Ganji Venkat Ramulu</p>
          <p style={{
            color: '#C9A84C', fontSize: '0.65rem',
            fontFamily: "'Lato',sans-serif", letterSpacing: '0.18em',
            textTransform: 'uppercase', marginBottom: 12,
          }}>Ex-Councillor</p>

          <p style={{
            color: '#8B6B50', fontSize: 'clamp(0.65rem,2vw,0.75rem)',
            fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', marginBottom: 20,
          }}>H.No. 7-2-21/C, New Premnagar, Mahabubnagar.</p>

          {/* Footer */}
          <div style={{
            width: 60, height: 1,
            background: 'linear-gradient(to right,transparent,#C9A84C,transparent)',
            margin: '0 auto 14px',
          }} />
          <p style={{
            color: '#8B6B50', fontSize: 'clamp(0.62rem,2vw,0.72rem)',
            fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic',
          }}>With Best Compliments from : Near &amp; Dear</p>

        </div>
      </div>
    </section>
  );
}
