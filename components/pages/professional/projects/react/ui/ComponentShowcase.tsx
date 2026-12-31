'use client';

import { useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import styles from './componentshowcase.module.css';

interface ComponentShowcaseProps {
    name: string;
    id: string;
    lastUpdated: number | string;
    description: string;
    // sourceUrl?: string;
    initialWidth?: number; // px
    minWidth?: number;     // px
    controls?: ReactNode;
    children: ReactNode;
}

export function ComponentShowcase({
    name,
    id,
    lastUpdated,
    description,
    // sourceUrl,
    initialWidth = 640,
    minWidth = 260,
    controls,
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
        <article className={styles.card} id={id}>
            {/* Top half: Metadata */}
            <section className={styles.info}>

                <div className={styles.metaRow}>
                    <h2 className={styles.title}>{name}</h2>
                    <span className={styles.year}>Last Updated: {lastUpdated}</span>
                </div>

                <p className={styles.description}>{description}</p>

                <div className={styles.footerRow}>
                    {/* {
            sourceUrl ? (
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
            )
          } */}
                </div>
            </section>
            <hr />

            {/* Middle section: Interactive user controls */}
            {
                controls ? (
                    <section className={styles.controls} aria-label={`${name} controls`} style={{ padding: "1rem" }}>
                        <h3 className={styles.controls_title}>Controls:</h3>
                        <div style={{ padding: "1rem" }}>
                            {controls}
                        </div>
                    </section>
                ) : null
            }
            <hr />

            {/* Bottom half: Draggable RWD preview */}
            <section className={styles.stage} ref={trackRef}>
                <span className={styles.readout}>
                    {width !== null ? `${width}px` : '100%'}
                </span>
                <div className={styles.resizableFrame}
                    style={{
                        width: width !== null ? `${width}px` : '100%',
                        maxWidth: '100%',
                    }}>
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
            </section>
        </article>
    );
}