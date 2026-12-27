'use client';

import { useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import styles from './componentshowcase.module.css';

interface ComponentShowcaseProps {
  name: string;
  year: number | string;
  description: string;
  sourceUrl?: string;
  initialWidth?: number; // px
  minWidth?: number;     // px
  children: ReactNode;
}

export function ComponentShowcase({
  name,
  year,
  description,
  sourceUrl,
  initialWidth = 640,
  minWidth = 260,
  children,
}: ComponentShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(initialWidth);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!isDragging || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const maxWidth = rect.width;
    const nextWidth = e.clientX - rect.left;
    setWidth(Math.round(Math.max(minWidth, Math.min(maxWidth, nextWidth))));
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  return (
    <article className={styles.card}>
      {/* Top half: Metadata */}
      <header className={styles.info}>
        <div className={styles.metaRow}>
          <h2 className={styles.title}>{name}</h2>
          <span className={styles.year}>{year}</span>
        </div>
        <p className={styles.description}>{description}</p>
        <div className={styles.footerRow}>
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sourceLink}
            >
              Source code ↗
            </a>
          ) : (
            <span />
          )}
          <span className={styles.readout}>
            {width !== null ? `${width}px` : '100%'}
          </span>
        </div>
      </header>

      {/* Bottom half: Draggable RWD preview */}
      <div className={styles.stage} ref={trackRef}>
        <div
          className={styles.resizableFrame}
          style={{
            width: width !== null ? `${width}px` : '100%',
            maxWidth: '100%',
          }}
        >
          <div className={styles.viewport}>{children}</div>

          <button
            type="button"
            aria-label="Drag to resize component preview"
            className={`${styles.handle} ${isDragging ? styles.handleActive : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <span className={styles.grip} />
          </button>
        </div>
      </div>
    </article>
  );
}
