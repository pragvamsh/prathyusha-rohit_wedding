
import React, { useState } from 'react';
import weddingImages from '../config/weddingImages';

function PortraitCard({ name, qualification, role, imageKey, side }) {
  const [errored, setErrored] = useState(false);
  const src = weddingImages[imageKey];

  return (
    <div className="flex flex-col items-center group">

      {/* Frame */}
      <div
        className="relative mb-5"
        style={{
          width: 'clamp(180px,22vw,260px)',
          height: 'clamp(240px,30vw,340px)',
        }}
      >

        {/* Rotated decorative backing */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            border: '1px solid rgba(201,168,76,0.3)',
            transform: 'rotate(3deg)',
            background: 'rgba(201,168,76,0.04)',
          }}
        />

        {/* Main frame */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            border: '2px solid rgba(201,168,76,0.5)',
            overflow: 'hidden',
          }}
        >

          {errored ? (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg,#F5EDD8,#E8D5C0)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: '4rem', color: '#C9A84C' }}>
                {side === 'bride' ? '👰' : '🤵'}
              </span>

              <p
                style={{
                  fontSize: '0.75rem',
                  color: '#6B1B2A',
                  marginTop: 8,
                }}
              >
                Photo coming soon
              </p>
            </div>
          ) : (
            <img
              src={src}
              alt={name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
                transition: 'transform 700ms ease',
              }}
              className="group-hover:scale-105"
              onError={() => setErrored(true)}
            />
          )}

          {/* Hover glow overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top,rgba(107,27,42,0.4),transparent 50%)',
              opacity: 0,
              transition: 'opacity 0.4s',
              pointerEvents: 'none',
            }}
            className="group-hover:opacity-100"
          />
        </div>

        {/* Gold corner accents */}
        {[
          ['tl', { top: 0, left: 0 }],
          ['tr', { top: 0, right: 0 }],
          ['bl', { bottom: 0, left: 0 }],
          ['br', { bottom: 0, right: 0 }],
        ].map(([k, s]) => (
          <div
            key={k}
            style={{
              position: 'absolute',
              width: 16,
              height: 16,
              ...s,
              ...(k === 'tl' && {
                borderTop: '2px solid #C9A84C',
                borderLeft: '2px solid #C9A84C',
              }),
              ...(k === 'tr' && {
                borderTop: '2px solid #C9A84C',
                borderRight: '2px solid #C9A84C',
              }),
              ...(k === 'bl' && {
                borderBottom: '2px solid #C9A84C',
                borderLeft: '2px solid #C9A84C',
              }),
              ...(k === 'br' && {
                borderBottom: '2px solid #C9A84C',
                borderRight: '2px solid #C9A84C',
              }),
            }}
          />
        ))}

        {/* Role badge */}
        <div
          style={{
            position: 'absolute',
            bottom: -12,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg,#6B1B2A,#4A1020)',
            border: '1px solid rgba(201,168,76,0.5)',
            color: '#E2C97E',
            fontSize: '0.6rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontFamily: "'Lato',sans-serif",
            padding: '4px 16px',
            whiteSpace: 'nowrap',
          }}
        >
          {role}
        </div>
      </div>

      {/* Name & qualification */}
      <div className="text-center mt-5">
        <h3
          className="font-script"
          style={{
            color: '#6B1B2A',
            fontSize: 'clamp(1.8rem,3vw,2.5rem)',
            lineHeight: 1.1,
          }}
        >
          {name.split(' ')[0]}
        </h3>

        <p
          className="font-serif"
          style={{
            color: '#6B1B2A',
            fontStyle: 'italic',
            fontSize: '0.95rem',
            marginTop: 2,
          }}
        >
          {name}
        </p>

        <div
          style={{
            width: 50,
            height: 1,
            background: 'linear-gradient(to right,transparent,#C9A84C,transparent)',
            margin: '8px auto',
          }}
        />

        <p
          style={{
            color: '#C9A84C',
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontFamily: "'Lato',sans-serif",
          }}
        >
          {qualification}
        </p>
      </div>
    </div>
  );
}

export default function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg,#FAF6EF 0%,#F5EDD8 50%,#FAF6EF 100%)',
      }}
    >

      {/* Faint dot background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle,#6B1B2A 1px,transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Floral watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-4"
        style={{
          fontSize: '28rem',
          color: '#C9A84C',
          userSelect: 'none',
        }}
        aria-hidden="true"
      >
        ✿
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">

        {/* Header */}
        <div className="section-header">
          <p className="section-label">The Couple</p>

          <h2 className="section-title">
            Two Souls, One Journey
          </h2>

          <div className="gold-divider mt-4 mb-6" />

          <p
            className="font-serif text-lg max-w-lg mx-auto"
            style={{
              color: '#6B1B2A',
              fontStyle: 'italic',
            }}
          >
            "A match written in the stars, blessed by elders, and celebrated with love."
          </p>
        </div>

        {/* Portraits */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-20 mt-16">

          <PortraitCard
            name="Prathyusha"
            qualification="BDS"
            role="Bride"
            imageKey="bridePortrait"
            side="bride"
          />

          {/* Centre connector */}
          <div className="flex flex-col items-center gap-4">

            <div
              style={{
                width: 1,
                height: 40,
                background: 'linear-gradient(to bottom,transparent,rgba(201,168,76,0.7))',
              }}
            />

            <span
              className="font-script"
              style={{
                color: '#6B1B2A',
                fontSize: '4rem',
                lineHeight: 1,
                animation: 'heartBeat 1.8s ease infinite',
              }}
            >
              ❤
            </span>

            <p
              style={{
                color: '#C9A84C',
                fontSize: '0.6rem',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                fontFamily: "'Lato',sans-serif",
              }}
            >
              Weds
            </p>

            <div
              style={{
                width: 1,
                height: 40,
                background: 'linear-gradient(to bottom,rgba(201,168,76,0.7),transparent)',
              }}
            />
          </div>

          <PortraitCard
            name="Rohit Kumar"
            qualification="MBA"
            role="Groom"
            imageKey="groomPortrait"
            side="groom"
          />
        </div>

        {/* Hosts card */}
        <div className="mt-20 flex justify-center">
          <div className="relative px-10 py-8 text-center event-card inline-block">

            <div className="border-corner tl" style={{ borderColor: '#C9A84C', width: 36, height: 36 }} />
            <div className="border-corner tr" style={{ borderColor: '#C9A84C', width: 36, height: 36 }} />
            <div className="border-corner bl" style={{ borderColor: '#C9A84C', width: 36, height: 36 }} />
            <div className="border-corner br" style={{ borderColor: '#C9A84C', width: 36, height: 36 }} />

            <p
              style={{
                color: '#C9A84C',
                fontSize: '0.6rem',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                fontFamily: "'Lato',sans-serif",
                marginBottom: 14,
              }}
            >
              Hosted with love by
            </p>

            <p className="font-serif text-xl" style={{ color: '#6B1B2A' }}>
              Smt. Ganji Baleshwari
            </p>

            <p
              style={{
                color: '#8B6B50',
                fontSize: '0.8rem',
                marginBottom: 12,
                marginTop: 2,
              }}
            >
              Ex-Councillor
            </p>

            <div className="gold-divider-thin" />

            <p
              className="font-serif text-xl mt-3"
              style={{ color: '#6B1B2A' }}
            >
              Sri Ganji Venkat Ramulu
            </p>

            <p
              style={{
                color: '#8B6B50',
                fontSize: '0.8rem',
                marginTop: 2,
              }}
            >
              Ex-Councillor
            </p>

            {/* ── Rohit's parents ── */}
            <div style={{
              marginTop: 20,
              paddingTop: 16,
              borderTop: '1px solid rgba(201,168,76,0.3)',
            }}>
              <p style={{
                color: '#C9A84C', fontSize: '0.55rem', letterSpacing: '0.3em',
                textTransform: 'uppercase', fontFamily: "'Lato',sans-serif",
                marginBottom: 12,
              }}>
                Groom's Family
              </p>

              <p className="font-serif text-xl" style={{ color: '#6B1B2A' }}>
                Smt. Madamoni Padmavathi
              </p>
              <p style={{ color: '#8B6B50', fontSize: '0.8rem', marginBottom: 12, marginTop: 2 }}>
                Mother of the Groom
              </p>

              <div className="gold-divider-thin" />

              <p className="font-serif text-xl mt-3" style={{ color: '#6B1B2A' }}>
                Sri Madamoni Shravan Kumar Mudhiraj
              </p>
              <p style={{ color: '#8B6B50', fontSize: '0.8rem', marginTop: 2 }}>
                Father of the Groom · R/o. Hyderabad
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Heart animation */}
      <style>{`
        @keyframes heartBeat {
          0%,100% { transform: scale(1); }
          14% { transform: scale(1.12); }
          28% { transform: scale(1); }
          42% { transform: scale(1.08); }
          56% { transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
