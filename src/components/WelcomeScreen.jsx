import { useEffect, useMemo, useRef, useState } from 'react';
import SoundFX from '../utils/soundFx';

export default function WelcomeScreen({ onExitStart, onDone }) {
  const [exiting, setExiting] = useState(false);
  const exitedRef = useRef(false);
  const onExitStartRef = useRef(onExitStart);
  const onDoneRef = useRef(onDone);

  onExitStartRef.current = onExitStart;
  onDoneRef.current = onDone;

  const { cols, rows, shards } = useMemo(() => {
    const isCompact =
      typeof window !== 'undefined' && window.matchMedia('(max-width: 720px)').matches;
    const cCount = isCompact ? 4 : 6;
    const rCount = 4;
    const cellW = (typeof window !== 'undefined' ? window.innerWidth : 1280) / cCount;
    const cellH = (typeof window !== 'undefined' ? window.innerHeight : 800) / rCount;
    const centerCol = (cCount - 1) / 2;
    const centerRow = (rCount - 1) / 2;
    const list = [];

    for (let r = 0; r < rCount; r++) {
      for (let c = 0; c < cCount; c++) {
        const dx = c - centerCol;
        const dy = r - centerRow;
        const dist = Math.hypot(dx, dy);
        const jitterX = ((r * 7 + c * 13) % 11) - 5;
        const jitterY = ((r * 11 + c * 5) % 11) - 5;
        const tx = dx * 36 + jitterX * 3;
        const ty = dy * 34 + jitterY * 3;
        const rot = dx * 6 - dy * 4 + jitterX;
        const rx = -dy * 12;
        const ry = dx * 12;
        const delay = Math.round(dist * 45 + ((r + c) % 3) * 20);

        list.push({
          key: `${r}-${c}`,
          style: {
            '--bg-x': `${-(c * cellW)}px`,
            '--bg-y': `${-(r * cellH)}px`,
            '--tx': `${tx.toFixed(1)}px`,
            '--ty': `${ty.toFixed(1)}px`,
            '--rot': `${rot.toFixed(1)}deg`,
            '--rx': `${rx.toFixed(1)}deg`,
            '--ry': `${ry.toFixed(1)}deg`,
            '--delay': `${delay}ms`,
          },
        });
      }
    }
    return { cols: cCount, rows: rCount, shards: list };
  }, []);

  useEffect(() => {
    document.body.classList.add('welcome-pending');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let startTimer = null;
    let removeTimer = null;

    const dismiss = () => {
      if (exitedRef.current) return;
      exitedRef.current = true;
      document.body.classList.remove('welcome-pending');

      if (reducedMotion) {
        onExitStartRef.current?.();
        onDoneRef.current?.();
        return;
      }

      setExiting(true);
      SoundFX.welcomeShatter();
      startTimer = window.setTimeout(() => onExitStartRef.current?.(), 260);
      removeTimer = window.setTimeout(() => onDoneRef.current?.(), 960);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismiss();
    };

    window.addEventListener('keydown', onKeyDown, { once: true });
    const autoTimer = window.setTimeout(dismiss, 500);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(autoTimer);
      window.clearTimeout(startTimer);
      window.clearTimeout(removeTimer);
      document.body.classList.remove('welcome-pending');
    };
  }, []);

  const handleClick = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    document.body.classList.remove('welcome-pending');
    setExiting(true);
    SoundFX.welcomeShatter();
    window.setTimeout(() => onExitStartRef.current?.(), 260);
    window.setTimeout(() => onDoneRef.current?.(), 960);
  };

  return (
    <div
      className={`welcome-screen${exiting ? ' is-exiting' : ''}`}
      id="welcomeScreen"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcomeTitle"
      aria-describedby="welcomeCopy"
      onClick={handleClick}
    >
      <div
        className="welcome-shards"
        aria-hidden="true"
        style={{ '--cols': String(cols), '--rows': String(rows) }}
      >
        {shards.map((shard) => (
          <div key={shard.key} className="welcome-shard" style={shard.style} />
        ))}
      </div>
      <div className="welcome-content">
        <div className="welcome-emblem" aria-hidden="true">
          SK
        </div>
        <p className="welcome-eyebrow">SURAJ KUMAR · PORTFOLIO</p>
        <h2 id="welcomeTitle">
          Welcome<span aria-hidden="true">.</span>
        </h2>
        <p id="welcomeCopy">Glad you're here — explore my work, skills &amp; journey</p>
        <span className="welcome-line" aria-hidden="true" />
      </div>
    </div>
  );
}
