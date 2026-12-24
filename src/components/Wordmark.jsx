import { useEffect, useMemo, useRef, useState } from 'react';
import SoundFX from '../utils/soundFx';

export default function Wordmark({ text, start, onComplete }) {
  const [typedCount, setTypedCount] = useState(0);
  const [caretIndex, setCaretIndex] = useState(-1);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const chars = useMemo(() => {
    let letterIdx = 0;
    return Array.from(text).map((ch, rawIdx) => {
      if (ch === ' ') return { isSpace: true, key: `sp-${rawIdx}` };
      const idx = letterIdx++;
      return { isSpace: false, ch, idx, key: `${ch}-${rawIdx}` };
    });
  }, [text]);

  const totalLetters = useMemo(() => chars.filter((c) => !c.isSpace).length, [chars]);

  useEffect(() => {
    setTypedCount(0);
    setCaretIndex(-1);
    completedRef.current = false;
  }, [text]);

  useEffect(() => {
    if (!start || completedRef.current) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || totalLetters === 0) {
      completedRef.current = true;
      setTypedCount(totalLetters);
      setCaretIndex(-1);
      onCompleteRef.current?.();
      return;
    }

    const stepDelay = text.length > 9 ? 76 : 86;
    const timers = [];

    for (let i = 0; i < totalLetters; i++) {
      timers.push(
        window.setTimeout(() => {
          setTypedCount(i + 1);
          setCaretIndex(i);
          SoundFX.typeTick(i);

          if (i === totalLetters - 1) {
            timers.push(
              window.setTimeout(() => {
                setCaretIndex(-1);
                completedRef.current = true;
                SoundFX.revealChime();
                onCompleteRef.current?.();
              }, 220)
            );
          }
        }, i * stepDelay)
      );
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [start, text, totalLetters]);

  return (
    <div
      className="portfolio-wordmark"
      data-wordmark={text}
      role="img"
      aria-label={text}
    >
      {chars.map((item) =>
        item.isSpace ? (
          <span key={item.key} className="wm-space" aria-hidden="true" />
        ) : (
          <span
            key={item.key}
            className={`wm-char${item.idx < typedCount ? ' is-typed' : ''}${
              item.idx === caretIndex ? ' is-active-caret' : ''
            }`}
            aria-hidden="true"
          >
            {item.ch}
          </span>
        )
      )}
    </div>
  );
}
