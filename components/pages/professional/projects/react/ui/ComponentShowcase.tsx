'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import styles from './componentshowcase.module.css';

interface ComponentShowcaseProps {
    name: string;
    id: string;
    version: string;
    lastUpdated: number | string;
    description: string;
    // sourceUrl?: string;
    initialWidth?: number; // px
    minWidth?: number;     // px
    controls?: ReactNode;
    children: ReactNode;
}

function clampToRange(value: number, min: number, max: number): number {
    if (max <= 0) return Math.round(value);
    const effectiveMin = Math.min(min, max);
    return Math.round(Math.max(effectiveMin, Math.min(max, value)));
}

function getMaxFrameWidth(track: HTMLDivElement, fallback: number): number {
    const style = window.getComputedStyle(track);
    const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const innerWidth = track.clientWidth - (Number.isNaN(padX) ? 0 : padX);
    const resolved = innerWidth > 0 ? innerWidth : track.clientWidth;
    return resolved > 0 ? Math.floor(resolved) : fallback;
}

export function ComponentShowcase({
    name,
    id,
    version,
    lastUpdated,
    description,
    // sourceUrl,
    initialWidth = 640,
    minWidth = 260,
    controls,
    children,
}: ComponentShowcaseProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const hasUserResizedRef = useRef(false);

    const [width, setWidth] = useState<number>(initialWidth);
    const [isDragging, setIsDragging] = useState(false);

    useLayoutEffect(() => {
        const track = trackRef.current;
        const frame = frameRef.current;
        if (!track || !frame) return;

        const syncWidth = () => {
            const maxWidth = getMaxFrameWidth(track, initialWidth);
            if (!maxWidth) return;

            setWidth((prev) => {
                if (!hasUserResizedRef.current) {
                    const actualFrameWidth = Math.round(frame.getBoundingClientRect().width);
                    const candidate =
                        actualFrameWidth > 0
                            ? Math.min(initialWidth, actualFrameWidth)
                            : initialWidth;
                    return clampToRange(candidate, minWidth, maxWidth);
                }

                return clampToRange(prev, minWidth, maxWidth);
            });
        };

        syncWidth();

        const observer = new ResizeObserver(syncWidth);
        observer.observe(track);

        return () => observer.disconnect();
    }, [initialWidth, minWidth]);

    const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        setIsDragging(true);
    };

    const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
        const track = trackRef.current;
        if (!isDragging || !track) {
            return;
        }

        const rect = track.getBoundingClientRect();
        const maxWidth = getMaxFrameWidth(track, initialWidth);
        hasUserResizedRef.current = true;
        setWidth(clampToRange(e.clientX - rect.left, minWidth, maxWidth));
    };

    const finishDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
        try {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
            }
        } catch {
            // Browser already released or invalidated capture offscreen.
            console.log("Browser already released or invalidated capture offscreen.");
        }
        setIsDragging(false);

        const track = trackRef.current;
        const maxWidth = track ? getMaxFrameWidth(track, initialWidth) : initialWidth;
        setWidth((prev) => clampToRange(prev, minWidth, maxWidth));
    };

    return (
        <article className={styles.card} id={id}>
            {/* Top half: Metadata */}
            <section className={styles.info}>
                <div className={styles.metaRow}>
                    <h2 className={styles.title}>{name}</h2>
                    <div>
                        <span className={styles.year}>Version {version}</span>{', '}
                        <span className={styles.year}>{lastUpdated}</span>
                    </div>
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
            {controls ? (
                <section
                    className={styles.controls}
                    aria-label={`${name} controls`}
                    style={{ padding: '1rem' }}
                >
                    <h3 className={styles.controls_title}>Controls:</h3>
                    <div style={{ padding: '1rem' }}>
                        {controls}
                    </div>
                </section>
            ) : null}
            <hr />

            {/* Bottom half: Draggable RWD preview */}
            <section className={styles.stage} ref={trackRef}>
                <p
                    style={{
                        position: 'absolute',
                        top: '0',
                        left: '0',
                        fontFamily: 'monospace',
                        fontSize: '0.75rem',
                        color: 'white',
                        backgroundColor: '#0B0F0C',
                        padding: '5px 10px',
                    }}
                >
                    Drag to resize component preview
                </p>
                <div className={styles.readout}>
                    📐{width}px
                </div>
                <div
                    ref={frameRef}
                    className={styles.resizableFrame}
                    style={{
                        width: `${width}px`,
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
                        onPointerUp={finishDrag}
                        onPointerCancel={finishDrag}
                    >
                        <span className={styles.grip} />
                    </button>
                </div>
            </section>
        </article>
    );
}