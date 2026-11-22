import React, { useState, useEffect, useRef } from 'react';

/* ─── Floating gold orbs canvas ──────────────────────────────── */
function GoldOrbs() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d');
    let raf;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize(); window.addEventListener('resize', resize);
    const COUNT = 60;
    const pts = Array.from({ length: COUNT }, () => ({
      x: Math.random() * (c.width || 1200),
      y: Math.random() * (c.height || 800),
      r: Math.random() * 2.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      a: Math.random(),
      da: (Math.random() * 0.006 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
      hue: Math.random() > 0.7 ? 'rgba(255,220,160,' : 'rgba(212,168,79,',
    }));
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.a += p.da;
        if (p.a > 0.9 || p.a < 0.05) p.da *= -1;
        if (p.x < 0) p.x = c.width; if (p.x > c.width) p.x = 0;
        if (p.y < 0) p.y = c.height; if (p.y > c.height) p.y = 0;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        g.addColorStop(0, p.hue + Math.min(p.a, 0.9) + ')');
        g.addColorStop(1, p.hue + '0)');
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }} />;
}

/* ─── Rotating mandala ring ──────────────────────────────────── */
function RotatingMandala() {
  return (
    <div style={{
      position: 'absolute', inset: 0, display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none', zIndex: 2,
    }}>
      {/* Slow outer ring */}
      <div style={{
        position: 'absolute',
        width: 'min(600px, 90vmin)', height: 'min(600px, 90vmin)',
        animation: 'rotateSlow 60s linear infinite',
      }}>
        <svg width="100%" height="100%" viewBox="0 0 600 600" fill="none" opacity="0.07">
          <circle cx="300" cy="300" r="295" stroke="#D4A84F" strokeWidth="0.6"/>
          <circle cx="300" cy="300" r="285" stroke="#D4A84F" strokeWidth="0.3" strokeDasharray="3 8"/>
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i * 15) * Math.PI / 180;
            return <line key={i} x1="300" y1="300" x2={300 + 290 * Math.cos(a)} y2={300 + 290 * Math.sin(a)} stroke="#D4A84F" strokeWidth="0.3" />;
          })}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30) * Math.PI / 180;
            const x = 300 + 290 * Math.cos(a), y = 300 + 290 * Math.sin(a);
            return <circle key={i} cx={x} cy={y} r="4" fill="#D4A84F" opacity="0.5" />;
          })}
        </svg>
      </div>
      {/* Medium ring — counter rotate */}
      <div style={{
        position: 'absolute',
        width: 'min(440px, 70vmin)', height: 'min(440px, 70vmin)',
        animation: 'rotateSlow 40s linear infinite reverse',
      }}>
        <svg width="100%" height="100%" viewBox="0 0 440 440" fill="none" opacity="0.09">
          <circle cx="220" cy="220" r="215" stroke="#D4A84F" strokeWidth="0.5" strokeDasharray="6 10"/>
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i * 22.5) * Math.PI / 180;
            const x1 = 220 + 185 * Math.cos(a), y1 = 220 + 185 * Math.sin(a);
            const x2 = 220 + 215 * Math.cos(a), y2 = 220 + 215 * Math.sin(a);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4A84F" strokeWidth="0.6" />;
          })}
          {/* 8 petals */}
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 45) * Math.PI / 180;
            const mx = 220 + 160 * Math.cos(a + Math.PI / 16);
            const my = 220 + 160 * Math.sin(a + Math.PI / 16);
            const ex = 220 + 185 * Math.cos(a + Math.PI / 8);
            const ey = 220 + 185 * Math.sin(a + Math.PI / 8);
            return <path key={i} d={`M220 220 Q${mx} ${my} ${ex} ${ey} Q${220+160*Math.cos(a+Math.PI/4)} ${220+160*Math.sin(a+Math.PI/4)} 220 220`} stroke="#D4A84F" strokeWidth="0.5" fill="none" />;
          })}
        </svg>
      </div>
      {/* Inner static lotus */}
      <div style={{ position: 'absolute', width: 'min(220px, 36vmin)', height: 'min(220px, 36vmin)' }}>
        <svg width="100%" height="100%" viewBox="0 0 220 220" fill="none" opacity="0.11">
          <circle cx="110" cy="110" r="104" stroke="#D4A84F" strokeWidth="0.7"/>
          <circle cx="110" cy="110" r="78" stroke="#D4A84F" strokeWidth="0.4" strokeDasharray="2 5"/>
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 45) * Math.PI / 180;
            return <ellipse key={i} cx={110 + 55 * Math.cos(a)} cy={110 + 55 * Math.sin(a)} rx="18" ry="30" transform={`rotate(${i*45} ${110+55*Math.cos(a)} ${110+55*Math.sin(a)})`} stroke="#D4A84F" strokeWidth="0.5" fill="none" />;
          })}
          <circle cx="110" cy="110" r="10" stroke="#D4A84F" strokeWidth="0.7" />
          <circle cx="110" cy="110" r="4" fill="#D4A84F" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

/* ─── Petal rain ─────────────────────────────────────────────── */
function PetalRain() {
  const petals = useRef(Array.from({ length: 22 }, (_, i) => ({
    id: i,
    sym: ['🌸','🌺','✿','❀','🌹'][i % 5],
    left: `${Math.random() * 96}%`,
    size: Math.random() * 13 + 10,
    dur: Math.random() * 9 + 8,
    delay: Math.random() * 14,
    drift: (Math.random() - 0.5) * 70,
  })));
  return (
    <>
      <style>{`
        @keyframes petalRain {
          0%   { transform: translateY(-50px) translateX(0) rotate(0deg); opacity: 0; }
          8%   { opacity: 0.8; }
          88%  { opacity: 0.5; }
          100% { transform: translateY(105vh) translateX(var(--pdrift)) rotate(600deg); opacity: 0; }
        }
      `}</style>
      {petals.current.map(p => (
        <span key={p.id} style={{
          position: 'absolute', top: 0, left: p.left,
          fontSize: p.size, '--pdrift': `${p.drift}px`,
          animation: `petalRain ${p.dur}s ${p.delay}s linear infinite`,
          pointerEvents: 'none', zIndex: 3,
          filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.3))',
        }}>{p.sym}</span>
      ))}
    </>
  );
}

/* ─── ENTRY GATE ─────────────────────────────────────────────── */
export default function EntryGate({ onEnter, onMusicStart }) {
  const [phase, setPhase]   = useState('idle');   // idle → glowing → opening → done
  const [nameIn, setNameIn] = useState(false);
  const [detIn,  setDetIn]  = useState(false);

  /* Staggered name entrance on mount */
  useEffect(() => {
    const t1 = setTimeout(() => setNameIn(true),  400);
    const t2 = setTimeout(() => setDetIn(true),   900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleOpen = () => {
    if (phase !== 'idle') return;

    // ── Start music SYNCHRONOUSLY here — still inside the click gesture ──
    // Browser gesture window is valid right now; setTimeout would lose it.
    if (onMusicStart) onMusicStart();

    setPhase('glowing');
    setTimeout(() => setPhase('opening'), 380);
    setTimeout(() => onEnter(), 1750);
  };

  const isOpening = phase === 'opening';
  const isGlowing = phase === 'glowing';

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, overflow: 'hidden', background: '#160409' }}>

      {/* ── Background radial glow ─── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse 70% 70% at 50% 50%, #3A0C1C 0%, #200812 55%, #110208 100%)',
      }} />

      {/* ── Particle canvas ─── */}
      <GoldOrbs />

      {/* ── Rotating mandala ─── */}
      <RotatingMandala />

      {/* ── Petal rain ─── */}
      <PetalRain />

      {/* ── LEFT CURTAIN ─── */}
      <Curtain side="left"  open={isOpening} />

      {/* ── RIGHT CURTAIN ─── */}
      <Curtain side="right" open={isOpening} />

      {/* ── Gold light burst on open ─── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 54, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, rgba(212,168,79,0.28) 0%, transparent 65%)',
        opacity: isOpening ? 1 : 0,
        transition: 'opacity 0.6s ease',
      }} />

      {/* ── CENTRE CONTENT ─── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 56,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '20px 16px',
        opacity: isOpening ? 0 : 1,
        transform: isOpening ? 'scale(0.94)' : 'scale(1)',
        transition: 'opacity 0.4s ease, transform 0.5s ease',
      }}>

        {/* Outer glow frame — NO border lines, only corner accents */}
        <div style={{
          position: 'relative',
          maxWidth: 'min(500px, 92vw)',
          width: '100%',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: 'clamp(28px,5vh,52px) clamp(28px,5vw,52px)',
        }}>

          {/* Corner ornaments only — no full border */}
          <CornerAccents />

          {/* Top ornamental SVG motif */}
          <div style={{ marginBottom: 12 }}>
            <svg width="64" height="40" viewBox="0 0 64 40" fill="none">
              <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5D791"/>
                  <stop offset="50%" stopColor="#D4A84F"/>
                  <stop offset="100%" stopColor="#C8903A"/>
                </linearGradient>
              </defs>
              <ellipse cx="32" cy="20" rx="10" ry="16" stroke="url(#cg)" strokeWidth="1" fill="none" opacity="0.8"/>
              <ellipse cx="10" cy="26" rx="6" ry="10" stroke="url(#cg)" strokeWidth="0.7" fill="none" opacity="0.55" transform="rotate(-28 10 26)"/>
              <ellipse cx="54" cy="26" rx="6" ry="10" stroke="url(#cg)" strokeWidth="0.7" fill="none" opacity="0.55" transform="rotate(28 54 26)"/>
              <circle cx="32" cy="20" r="2.5" fill="#D4A84F" opacity="0.7"/>
              <line x1="20" y1="4" x2="44" y2="4" stroke="url(#cg)" strokeWidth="0.5" opacity="0.4"/>
            </svg>
          </div>

          {/* Monogram */}
          <div style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(2rem, 5.5vw, 2.8rem)',
            color: '#E8C476', lineHeight: 1,
            textShadow: '0 0 30px rgba(212,168,79,0.6), 0 0 60px rgba(212,168,79,0.2)',
            marginBottom: 6,
            animation: 'entryGlow 3s ease-in-out infinite',
          }}>
            P ❤️ R
          </div>

          <p style={{
            fontSize: 'clamp(0.5rem,1vw,0.6rem)', letterSpacing: '0.42em',
            textTransform: 'uppercase', color: 'rgba(232,196,118,0.6)',
            marginBottom: 22,
            opacity: detIn ? 1 : 0,
            transition: 'opacity 0.9s ease',
          }}>
            You are cordially invited
          </p>

          {/* ── PRATHYUSHA — slides from left with glow ── */}
          <div style={{
            overflow: 'hidden',
            opacity: nameIn ? 1 : 0,
            transform: nameIn ? 'translateX(0)' : 'translateX(-50px)',
            transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)',
          }}>
            <h1 style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(2.6rem, 8vw, 4.2rem)',
              lineHeight: 1.05, margin: 0, textAlign: 'center',
              background: 'linear-gradient(135deg, #FFF0C0 0%, #E8C476 35%, #D4A84F 65%, #F5D791 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              filter: 'drop-shadow(0 2px 18px rgba(212,168,79,0.5))',
              animation: 'nameGlowPulse 5s ease-in-out 0s infinite',
            }}>Prathyusha</h1>
          </div>

          {/* ── & connector with floating lotus ── */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 14, margin: '4px 0',
            opacity: nameIn ? 1 : 0,
            transition: 'opacity 0.9s ease 0.2s',
          }}>
            <div style={{ width: 50, height: '0.5px', background: 'linear-gradient(to right, transparent, rgba(212,168,79,0.6))' }} />
            <span style={{
              fontFamily: "'Great Vibes', cursive", color: '#D4A84F',
              fontSize: '1.6rem', lineHeight: 1,
              textShadow: '0 0 14px rgba(212,168,79,0.6)',
              display: 'inline-block',
              animation: 'ampFloat 3s ease-in-out infinite',
            }}>&amp;</span>
            <div style={{ width: 50, height: '0.5px', background: 'linear-gradient(to left, transparent, rgba(212,168,79,0.6))' }} />
          </div>

          {/* ── ROHIT KUMAR — slides from right with glow ── */}
          <div style={{
            overflow: 'hidden', marginBottom: 20,
            opacity: nameIn ? 1 : 0,
            transform: nameIn ? 'translateX(0)' : 'translateX(50px)',
            transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1) 0.15s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.15s',
          }}>
            <h1 style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(2.6rem, 8vw, 4.2rem)',
              lineHeight: 1.05, margin: 0, textAlign: 'center',
              background: 'linear-gradient(135deg, #FFF0C0 0%, #E8C476 35%, #D4A84F 65%, #F5D791 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              filter: 'drop-shadow(0 2px 18px rgba(212,168,79,0.5))',
              animation: 'nameGlowPulse 5s ease-in-out 2.5s infinite',
            }}>Rohit Kumar</h1>
          </div>

          {/* Thin hairline divider */}
          <div style={{
            width: 100, height: '0.5px',
            background: 'linear-gradient(to right, transparent, rgba(212,168,79,0.7), transparent)',
            marginBottom: 16,
            opacity: detIn ? 1 : 0,
            transition: 'opacity 0.9s ease 0.3s',
          }} />

          {/* Date */}
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic', fontSize: 'clamp(0.85rem,2vw,1rem)',
            color: 'rgba(245,233,200,0.82)', marginBottom: 4,
            opacity: detIn ? 1 : 0,
            transition: 'opacity 0.9s ease 0.35s',
          }}>3 December 2026</p>
          <p style={{
            fontSize: 'clamp(0.5rem,1vw,0.6rem)', letterSpacing: '0.28em',
            textTransform: 'uppercase', color: 'rgba(212,168,79,0.55)',
            marginBottom: 30,
            opacity: detIn ? 1 : 0,
            transition: 'opacity 0.9s ease 0.42s',
          }}>Shubha Muhurtham · 11:49 AM</p>

          {/* ── OPEN INVITATION CTA ── */}
          <OpenButton onClick={handleOpen} isGlowing={isGlowing} />

          <p style={{
            marginTop: 14, fontSize: '0.52rem',
            color: 'rgba(212,168,79,0.28)', letterSpacing: '0.1em',
            opacity: detIn ? 1 : 0,
            transition: 'opacity 0.9s ease 0.6s',
          }}>Tap to begin your invitation experience</p>
        </div>
      </div>

      <style>{`
        @keyframes rotateSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes entryGlow {
          0%,100% { text-shadow: 0 0 20px rgba(212,168,79,0.4), 0 0 40px rgba(212,168,79,0.1); }
          50%      { text-shadow: 0 0 40px rgba(212,168,79,0.9), 0 0 80px rgba(212,168,79,0.4), 0 0 120px rgba(212,168,79,0.15); }
        }
        @keyframes nameGlowPulse {
          0%,100% { filter: drop-shadow(0 2px 18px rgba(212,168,79,0.5)); }
          50%      { filter: drop-shadow(0 2px 28px rgba(212,168,79,0.95)) drop-shadow(0 0 50px rgba(212,168,79,0.3)); }
        }
        @keyframes ampFloat {
          0%,100% { transform: scale(1) translateY(0); }
          50%      { transform: scale(1.15) translateY(-5px); }
        }
        @keyframes btnShimmer {
          0%   { background-position: 150% center; }
          40%  { background-position: -60% center; }
          100% { background-position: -60% center; }
        }
        @keyframes orbPulse {
          0%,100% { box-shadow: 0 0 0px rgba(212,168,79,0); }
          50%      { box-shadow: 0 0 40px rgba(212,168,79,0.3), 0 0 80px rgba(212,168,79,0.12); }
        }
      `}</style>
    </div>
  );
}

/* ─── Corner Accents (no full border) ────────────────────────── */
function CornerAccents() {
  const SIZE = 28;
  const corners = [
    { top: 0,    left: 0,    borderTop: '1.5px solid #D4A84F', borderLeft: '1.5px solid #D4A84F' },
    { top: 0,    right: 0,   borderTop: '1.5px solid #D4A84F', borderRight: '1.5px solid #D4A84F' },
    { bottom: 0, left: 0,    borderBottom: '1.5px solid #D4A84F', borderLeft: '1.5px solid #D4A84F' },
    { bottom: 0, right: 0,   borderBottom: '1.5px solid #D4A84F', borderRight: '1.5px solid #D4A84F' },
  ];
  return (
    <>
      {corners.map((s, i) => (
        <div key={i} style={{ position: 'absolute', width: SIZE, height: SIZE, ...s }} />
      ))}
      {/* Dot at each corner tip */}
      {[
        { top: -3, left: -3 }, { top: -3, right: -3 },
        { bottom: -3, left: -3 }, { bottom: -3, right: -3 },
      ].map((s, i) => (
        <div key={`dot-${i}`} style={{
          position: 'absolute', width: 6, height: 6, borderRadius: '50%',
          background: '#D4A84F', boxShadow: '0 0 8px rgba(212,168,79,0.8)',
          ...s,
        }} />
      ))}
    </>
  );
}

/* ─── Open Invitation Button ─────────────────────────────────── */
function OpenButton({ onClick, isGlowing }) {
  const [hov, setHov] = useState(false);
  const active = hov || isGlowing;
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: 'relative', overflow: 'hidden',
        fontFamily: "'Lato', sans-serif",
        fontSize: 'clamp(0.6rem,1.1vw,0.7rem)',
        letterSpacing: '0.3em', textTransform: 'uppercase',
        padding: 'clamp(12px,2vh,16px) clamp(32px,5vw,48px)',
        cursor: 'pointer',
        color: active ? '#1A0509' : '#E8C476',
        background: active
          ? 'linear-gradient(135deg, #F5D791 0%, #D4A84F 50%, #C8903A 100%)'
          : 'transparent',
        border: `1.5px solid ${active ? '#E8C476' : 'rgba(212,168,79,0.55)'}`,
        borderRadius: 1,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        boxShadow: active
          ? '0 0 50px rgba(212,168,79,0.6), 0 0 100px rgba(212,168,79,0.2), 0 8px 32px rgba(0,0,0,0.5)'
          : '0 4px 20px rgba(0,0,0,0.3)',
        transform: active ? 'translateY(-3px) scale(1.04)' : 'translateY(0) scale(1)',
        transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
        display: 'inline-flex', alignItems: 'center', gap: 12,
        fontWeight: 500,
      }}
    >
      {/* Diagonal shimmer sweep */}
      <span style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.22) 50%, transparent 80%)',
        backgroundSize: '220% 100%',
        backgroundPosition: active ? '-10% center' : '170% center',
        transition: 'background-position 0.55s ease',
        pointerEvents: 'none',
      }} />
      <span style={{ opacity: active ? 0.8 : 0.5, fontSize: '1rem', lineHeight: 1 }}>✦</span>
      Open Invitation
      <span style={{ opacity: active ? 0.8 : 0.5, fontSize: '1rem', lineHeight: 1 }}>✦</span>
    </button>
  );
}

/* ─── Curtain panel ──────────────────────────────────────────── */
function Curtain({ side, open }) {
  const left = side === 'left';
  return (
    <div style={{
      position: 'absolute', top: 0, bottom: 0,
      [left ? 'left' : 'right']: 0,
      width: '50%',
      background: left
        ? 'linear-gradient(135deg, #160409 0%, #2E0A17 40%, #3D0D1E 70%, #4A1025 100%)'
        : 'linear-gradient(225deg, #160409 0%, #2E0A17 40%, #3D0D1E 70%, #4A1025 100%)',
      transform: open ? `translateX(${left ? '-102%' : '102%'})` : 'translateX(0)',
      transition: open ? 'transform 1.3s cubic-bezier(0.77,0,0.175,1)' : 'none',
      zIndex: 52,
      boxShadow: open
        ? (left ? '-18px 0 60px rgba(0,0,0,0.6)' : '18px 0 60px rgba(0,0,0,0.6)')
        : 'none',
    }}>
      {/* Fabric texture — diagonal grain lines, NO vertical edge line */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} style={{
          position: 'absolute', top: 0, bottom: 0,
          left: `${i * 13}%`, width: '1px',
          background: `linear-gradient(to bottom, transparent, rgba(255,255,255,${0.015 + i * 0.004}) 50%, transparent)`,
          transform: 'skewX(-2deg)',
        }} />
      ))}
      {/* Floral filigree symbols, faded */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: left ? 'flex-end' : 'flex-start',
        justifyContent: 'center', gap: 24,
        padding: '0 2.5rem', opacity: 0.12,
      }}>
        {['✿', '❦', '✾', '❧', '✿', '❦'].map((s, i) => (
          <span key={i} style={{
            color: '#D4A84F',
            fontSize: `${1.2 + (i % 3) * 0.3}rem`,
            transform: !left ? 'scaleX(-1)' : 'none',
          }}>{s}</span>
        ))}
      </div>
    </div>
  );
}
