import React, { useState, useEffect, useRef } from 'react';
import weddingImages from '../config/weddingImages';

/* ─── Safe Image ─────────────────────────────────────────────── */
function SafeImage({ src, alt, style }) {
  const [errored, setErrored] = useState(false);
  return errored ? (
    <div style={{
      ...style, position: 'absolute', inset: 0,
      background: 'linear-gradient(160deg,#2B0814,#4A0E23)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <span style={{ color: '#D4A84F', fontSize: '8rem', opacity: 0.3 }}>✿</span>
    </div>
  ) : (
    <img
      src={src} alt={alt}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        objectFit: 'cover',
        objectPosition: 'center 22%',
        filter: 'brightness(1.07) contrast(1.03) saturate(1.04)',
        willChange: 'transform',
        ...style,
      }}
      onError={() => setErrored(true)}
    />
  );
}

/* ─── Sparse gold dust particles — bottom 45% only ──────────── */
function GoldDust() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);
    const COUNT = 35;
    const startY = () => canvas.height * 0.55 + Math.random() * canvas.height * 0.45;
    const pts = Array.from({ length: COUNT }, () => ({
      x: Math.random() * (canvas.width || 1200),
      y: startY(),
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.08),
      a: Math.random() * 0.45,
      da: (Math.random() * 0.004 + 0.001) * (Math.random() > 0.5 ? 1 : -1),
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const floor = canvas.height * 0.55;
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.a += p.da;
        if (p.a > 0.45 || p.a < 0) p.da *= -1;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < floor) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.a) * 0.8;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = '#E8C476'; ctx.shadowColor = '#D4A84F'; ctx.shadowBlur = 6;
        ctx.fill(); ctx.restore();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 8 }} />;
}

/* ─── HERO SECTION ───────────────────────────────────────────── */
export default function HeroSection({ onOpenInvitation }) {
  const [ready, setReady] = useState(false);
  const [nameIn, setNameIn] = useState(false);
  const [detailsIn, setDetailsIn] = useState(false);
  const [shimmer, setShimmer] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setReady(true), 150);
    const t2 = setTimeout(() => setNameIn(true), 700);
    const t3 = setTimeout(() => setDetailsIn(true), 1200);
    const t4 = setTimeout(() => setShimmer(true), 2600);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  const share = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'Prathyusha ❤️ Rohit Kumar', text: 'You are cordially invited to our wedding on 3 December 2026.', url: window.location.href }); } catch {}
    } else {
      try { await navigator.clipboard.writeText(window.location.href); alert('Invitation link copied!'); } catch { prompt('Copy this link:', window.location.href); }
    }
  };

  return (
    <section
      id="home"
      style={{
        position: 'relative', width: '100%', height: '100svh', minHeight: 580,
        overflow: 'hidden', background: '#200812',
      }}
    >
      {/* ── Background photo with cinematic zoom-out ─────────── */}
      <div
        style={{
          position: 'absolute', inset: 0, zIndex: 1,
          opacity: ready ? 1 : 0,
          transition: 'opacity 1.4s ease',
        }}
      >
        <div style={{
          position: 'absolute', inset: 0,
          transform: ready ? 'scale(1)' : 'scale(1.06)',
          transition: 'transform 2.4s cubic-bezier(0.22,1,0.36,1)',
          willChange: 'transform',
        }}>
          <SafeImage
            src={weddingImages.heroCouple}
            alt="Prathyusha and Rohit Kumar"
          />
        </div>

        {/* ── Bottom scrim — ONLY bottom 38%, faces fully clear ── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: 'linear-gradient(to top, rgba(32,8,18,0.96) 0%, rgba(32,8,18,0.80) 20%, rgba(32,8,18,0.48) 42%, rgba(32,8,18,0) 62%)',
        }} />
        {/* Top edge — very faint, just for nav readability */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '14%', zIndex: 2,
          background: 'linear-gradient(to bottom, rgba(32,8,18,0.45), transparent)',
        }} />
        {/* Side edge vignette — slim, never over faces */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: 'radial-gradient(ellipse 90% 80% at 50% 38%, transparent 55%, rgba(32,8,18,0.32) 100%)',
        }} />
      </div>

      {/* ── Gold dust particles ───────────────────────────────── */}
      {ready && <GoldDust />}

      {/* ── Screen corner gold brackets ──────────────────────── */}
      <div style={{ position: 'absolute', inset: 14, zIndex: 20, pointerEvents: 'none' }}>
        {[
          { t: 0, l: 0, style: { borderTop: '1px solid rgba(212,168,79,0.55)', borderLeft: '1px solid rgba(212,168,79,0.55)' } },
          { t: 0, r: 0, style: { borderTop: '1px solid rgba(212,168,79,0.55)', borderRight: '1px solid rgba(212,168,79,0.55)' } },
          { b: 0, l: 0, style: { borderBottom: '1px solid rgba(212,168,79,0.55)', borderLeft: '1px solid rgba(212,168,79,0.55)' } },
          { b: 0, r: 0, style: { borderBottom: '1px solid rgba(212,168,79,0.55)', borderRight: '1px solid rgba(212,168,79,0.55)' } },
        ].map((corner, i) => (
          <div key={i} style={{
            position: 'absolute', width: 44, height: 44,
            top:    corner.t !== undefined ? corner.t : undefined,
            bottom: corner.b !== undefined ? corner.b : undefined,
            left:   corner.l !== undefined ? corner.l : undefined,
            right:  corner.r !== undefined ? corner.r : undefined,
            ...corner.style,
          }} />
        ))}
      </div>

      {/* ── LOWER THIRD — editorial layout ───────────────────── */}
      <div
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 25,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          paddingBottom: 'clamp(28px, 4vh, 44px)',
          paddingLeft: 16, paddingRight: 16,
        }}
      >
        {/* 1 · Couple names — single horizontal line ── */}
        <div
          style={{
            display: 'flex', alignItems: 'baseline', gap: 'clamp(0.4rem, 1.5vw, 1rem)',
            flexWrap: 'wrap', justifyContent: 'center',
            marginBottom: 'clamp(10px, 1.5vh, 18px)',
            overflow: 'hidden',
          }}
        >
          {/* Prathyusha — slides from left */}
          <h1
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(2.6rem, 7.5vw, 5.4rem)',
              lineHeight: 1,
              margin: 0,
              background: 'linear-gradient(135deg, #F8E3A3 0%, #D4A84F 50%, #F5D791 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 4px 20px rgba(25,5,12,0.75))',
              opacity: nameIn ? 1 : 0,
              transform: nameIn ? 'translateX(0)' : 'translateX(-48px)',
              transition: 'opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1)',
              position: 'relative',
              animation: shimmer ? 'nameGlowA 7s ease-in-out 0s infinite' : 'none',
            }}
          >
            Prathyusha
            {/* Shimmer sweep overlay */}
            {shimmer && (
              <span style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)',
                backgroundSize: '200% 100%',
                animation: 'nameShimmer 6s ease-in-out 0s infinite',
                WebkitBackgroundClip: 'text',
                pointerEvents: 'none',
              }} />
            )}
          </h1>

          {/* & — fades + scales in + continuous gentle float */}
          <span
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(1.8rem, 4.5vw, 3.4rem)',
              lineHeight: 1,
              color: '#D4A84F',
              filter: 'drop-shadow(0 2px 12px rgba(25,5,12,0.6))',
              opacity: nameIn ? 1 : 0,
              transition: 'opacity 1.1s cubic-bezier(0.22,1,0.36,1) 0.1s',
              display: 'inline-block',
              animation: shimmer ? 'ampFloat 3.5s ease-in-out infinite' : 'none',
            }}
          >
            &amp;
          </span>

          {/* Rohit Kumar — slides from right, alternating gold glow */}
          <h1
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(2.6rem, 7.5vw, 5.4rem)',
              lineHeight: 1,
              margin: 0,
              background: 'linear-gradient(135deg, #F8E3A3 0%, #D4A84F 50%, #F5D791 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 4px 20px rgba(25,5,12,0.75))',
              opacity: nameIn ? 1 : 0,
              transform: nameIn ? 'translateX(0)' : 'translateX(48px)',
              transition: 'opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1)',
              position: 'relative',
              animation: shimmer ? 'nameGlowB 7s ease-in-out 0s infinite' : 'none',
            }}
          >
            Rohit Kumar
            {shimmer && (
              <span style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)',
                backgroundSize: '200% 100%',
                animation: 'nameShimmer 6s ease-in-out 0.3s infinite',
                pointerEvents: 'none',
              }} />
            )}
          </h1>
        </div>

        {/* 2 · Family line ── */}
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: 'clamp(0.6rem, 1.2vw, 0.78rem)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#E8C476',
            margin: 0,
            marginBottom: 'clamp(8px, 1.2vh, 14px)',
            opacity: detailsIn ? 1 : 0,
            transform: detailsIn ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.8s ease 0s, transform 0.8s ease 0s',
          }}
        >
          Together with our families
        </p>

        {/* 3 · Date with hairline dividers ── */}
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 14,
            marginBottom: 'clamp(16px, 2.2vh, 24px)',
            opacity: detailsIn ? 1 : 0,
            transform: detailsIn ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.8s ease 0.12s, transform 0.8s ease 0.12s',
          }}
        >
          <div style={{ width: 40, height: 1, background: 'rgba(212,168,79,0.5)' }} />
          <span style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: 'clamp(0.58rem, 1.1vw, 0.72rem)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(232,196,118,0.92)',
          }}>
            Thursday · 3 December 2026
          </span>
          <div style={{ width: 40, height: 1, background: 'rgba(212,168,79,0.5)' }} />
        </div>

        {/* 4 · Buttons side-by-side ── */}
        <div
          style={{
            display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
            opacity: detailsIn ? 1 : 0,
            transform: detailsIn ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.8s ease 0.24s, transform 0.8s ease 0.24s',
          }}
        >
          {/* Primary — Open Invitation */}
          <HeroButton
            primary
            onClick={onOpenInvitation}
            label="Open Invitation →"
          />
          {/* Secondary — Share */}
          <HeroButton
            onClick={share}
            label="Share Invitation ♡"
          />
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────── */}
      <div style={{
        position: 'absolute',
        bottom: 'clamp(70px, 10vh, 90px)',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        zIndex: 28,
        opacity: detailsIn ? 0.7 : 0,
        transition: 'opacity 1s ease 1s',
        pointerEvents: 'none',
      }}>
        <div style={{
          width: 24, height: 38, borderRadius: 14,
          border: '1.5px solid rgba(212,168,79,0.55)',
          display: 'flex', justifyContent: 'center', paddingTop: 6,
        }}>
          <div style={{
            width: 4, height: 8, borderRadius: 4,
            background: 'rgba(212,168,79,0.75)',
            animation: 'scrollBob 1.8s ease-in-out infinite',
          }} />
        </div>
        <span style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: '0.52rem', letterSpacing: '0.22em',
          textTransform: 'uppercase', color: 'rgba(212,168,79,0.6)',
        }}>Scroll Down</span>
      </div>

      {/* ── Keyframes ────────────────────────────────────────── */}
      <style>{`
        @keyframes nameShimmer {
          0%   { background-position: 150% center; }
          40%  { background-position: -50% center; }
          100% { background-position: -50% center; }
        }

        /* Soft golden glow pulse — alternates on each name */
        @keyframes nameGlowA {
          0%,100% { filter: drop-shadow(0 4px 20px rgba(25,5,12,0.75)) drop-shadow(0 0 0px rgba(212,168,79,0)); }
          20%,30% { filter: drop-shadow(0 4px 20px rgba(25,5,12,0.75)) drop-shadow(0 0 22px rgba(212,168,79,0.75)) drop-shadow(0 0 42px rgba(212,168,79,0.3)); }
        }
        @keyframes nameGlowB {
          0%,100% { filter: drop-shadow(0 4px 20px rgba(25,5,12,0.75)) drop-shadow(0 0 0px rgba(212,168,79,0)); }
          55%,65% { filter: drop-shadow(0 4px 20px rgba(25,5,12,0.75)) drop-shadow(0 0 22px rgba(212,168,79,0.75)) drop-shadow(0 0 42px rgba(212,168,79,0.3)); }
        }

        /* Gentle float for the & connector */
        @keyframes ampFloat {
          0%,100% { transform: scale(1) translateY(0px); }
          50%      { transform: scale(1.08) translateY(-4px); }
        }

        /* Subtle scale breathe for each name */
        @keyframes nameBreatheA {
          0%,100% { letter-spacing: normal; }
          20%,30% { letter-spacing: 0.03em; }
        }
        @keyframes nameBreatheB {
          0%,100% { letter-spacing: normal; }
          55%,65% { letter-spacing: 0.03em; }
        }

        @keyframes scrollBob {
          0%, 100% { transform: translateY(0); opacity: 0.9; }
          50%       { transform: translateY(8px); opacity: 0.3; }
        }
        @media (max-width: 640px) {
          #home img { object-position: center 18% !important; }
        }
      `}</style>
    </section>
  );
}

/* ─── Hero CTA Button ────────────────────────────────────────── */
function HeroButton({ primary = false, onClick, label }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        fontFamily: "'Lato', sans-serif",
        fontSize: 'clamp(0.58rem, 1vw, 0.7rem)',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        padding: 'clamp(10px,1.5vh,13px) clamp(20px,3vw,32px)',
        cursor: 'pointer',
        border: `1px solid ${hovered ? '#D4A84F' : 'rgba(212,168,79,0.72)'}`,
        color: primary ? (hovered ? '#fff' : '#E8C476') : (hovered ? '#E8C476' : 'rgba(212,168,79,0.88)'),
        background: primary
          ? (hovered ? 'rgba(94,18,40,0.98)' : 'rgba(94,18,40,0.90)')
          : (hovered ? 'rgba(38,12,22,0.65)' : 'rgba(38,12,22,0.45)'),
        backdropFilter: primary ? 'none' : 'blur(8px)',
        WebkitBackdropFilter: primary ? 'none' : 'blur(8px)',
        transform: hovered ? 'translateY(-2px) scale(1.03)' : 'translateY(0) scale(1)',
        boxShadow: hovered
          ? (primary
              ? '0 8px 28px rgba(94,18,40,0.55), 0 0 0 1px rgba(212,168,79,0.5), 0 0 20px rgba(212,168,79,0.15)'
              : '0 6px 24px rgba(0,0,0,0.3)')
          : 'none',
        transition: 'all 0.28s cubic-bezier(0.22,1,0.36,1)',
        overflow: 'hidden',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        whiteSpace: 'nowrap',
        borderRadius: 2,
      }}
    >
      {/* Gold sheen sweep on hover */}
      <span style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.14) 50%, transparent 75%)',
        backgroundSize: '200% 100%',
        backgroundPosition: hovered ? '-10% center' : '150% center',
        transition: 'background-position 0.5s ease',
        pointerEvents: 'none',
      }} />
      {label}
    </button>
  );
}
