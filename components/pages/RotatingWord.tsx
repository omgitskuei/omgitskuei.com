// components/RotatingWord.tsx
'use client';

import { useEffect, useMemo, useState, CSSProperties } from 'react';
import styles from './rotatingword.module.css';

interface RotatingWordProps {
  words: string[];
  intervalMs?: number;
}

export function RotatingWord({ words, intervalMs = 2400 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [words.length, intervalMs]);

  const columns = useMemo(() => {
    const maxLen = Math.max(...words.map((w) => w.length), 0);
    return Array.from({ length: maxLen }, (_, colIdx) => ({
      colIdx,
      char: words[index]?.[colIdx] ?? '',
      direction: colIdx % 2 === 0 ? 'up' : 'down',
    }));
  }, [words, index]);

  const currentWord = words[index] ?? '';

  return (
    <span className={styles.wrapper} aria-label={currentWord}>
      <span className={styles.columns} aria-hidden="true">
        {columns.map(({ colIdx, char, direction }) => (
          <span
            key={colIdx}
            className={styles.slot}
            style={{ '--delay': `${colIdx * 35}ms` } as CSSProperties}
          >
            <span
              key={`${index}-${char}-${direction}`}
              className={direction === 'up' ? styles.glyphUp : styles.glyphDown}
            >
              {char || '\u00A0'}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
