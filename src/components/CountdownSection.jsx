import React, { useState, useEffect } from 'react';
import { weddingDetails } from '../config/weddingDetails';

function pad(n) {
  return String(n).padStart(2, '0');
}

function useCountdown(target) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [target]);

  return timeLeft;
}

function CountBox({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="countdown-box relative flex items-center justify-center rounded-sm"
        style={{ width: 80, height: 80, minWidth: 70 }}
      >
        {/* Inner glow */}
        <div
          className="absolute inset-0 opacity-20 rounded-sm"
          style={{ background: 'radial-gradient(circle at center, #C9A84C, transparent)' }}
        />
        <span
          className="font-serif text-3xl md:text-4xl font-semibold relative z-10"
          style={{ color: '#E2C97E' }}
        >
          {pad(value ?? 0)}
        </span>
      </div>
      <p
        className="mt-3 text-xs tracking-widest uppercase"
        style={{ color: 'rgba(226,201,126,0.7)', letterSpacing: '0.2em' }}
      >
        {label}
      </p>
    </div>
  );
}

export default function CountdownSection() {
  const target = weddingDetails.ceremony.countdownTarget;
  const { days, hours, minutes, seconds } = useCountdown(target);

  const isOver = days === 0 && hours === 0 && minutes === 0 && seconds === 0;

  return (
    <section
      id="countdown"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #4A1020 0%, #6B1B2A 50%, #4A1020 100%)' }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Header */}
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: 'rgba(226,201,126,0.7)', letterSpacing: '0.3em' }}
        >
          Until We Say "I Do"
        </p>
        <h2
          className="font-script text-5xl md:text-6xl mb-2"
          style={{ color: '#E2C97E' }}
        >
          Counting Down
        </h2>
        <div className="gold-divider my-6" />

        {isOver ? (
          <div className="mt-8">
            <span className="font-script text-5xl" style={{ color: '#E2C97E' }}>
              We are Married! 🎉
            </span>
          </div>
        ) : (
          <>
            {/* Countdown boxes */}
            <div className="flex items-center justify-center gap-4 md:gap-8 mt-10 flex-wrap">
              <CountBox value={days} label="Days" />
              <span className="font-serif text-3xl pb-6" style={{ color: '#C9A84C' }}>:</span>
              <CountBox value={hours} label="Hours" />
              <span className="font-serif text-3xl pb-6" style={{ color: '#C9A84C' }}>:</span>
              <CountBox value={minutes} label="Minutes" />
              <span className="font-serif text-3xl pb-6" style={{ color: '#C9A84C' }}>:</span>
              <CountBox value={seconds} label="Seconds" />
            </div>

            {/* Target date */}
            <p
              className="mt-10 font-serif text-base md:text-lg"
              style={{ color: 'rgba(245,233,200,0.75)', fontStyle: 'italic' }}
            >
              Thursday, 3 December 2026 · 11:49 AM IST
            </p>
          </>
        )}
      </div>
    </section>
  );
}
