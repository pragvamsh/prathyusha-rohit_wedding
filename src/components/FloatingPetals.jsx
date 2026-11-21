import React, { useEffect, useState } from 'react';

const PETALS = ['🌸', '🌺', '✿', '❀', '🌼'];

function Petal({ id }) {
  const style = {
    left: `${Math.random() * 100}%`,
    fontSize: `${0.8 + Math.random() * 1.2}rem`,
    animationDuration: `${8 + Math.random() * 12}s`,
    animationDelay: `${Math.random() * 10}s`,
    opacity: 0.6 + Math.random() * 0.3,
  };

  return (
    <span className="petal" style={style} aria-hidden="true">
      {PETALS[Math.floor(Math.random() * PETALS.length)]}
    </span>
  );
}

export default function FloatingPetals() {
  const count = 12;
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <Petal key={i} id={i} />
      ))}
    </div>
  );
}
