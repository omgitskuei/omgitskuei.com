"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type TechStackItem = {
    category: string;
    name: string;
};

export type SpeedPreset = "slow" | "normal" | "fast";

const SPEED_MS: Record<SpeedPreset, number> = {
    slow: 180,
    normal: 110,
    fast: 45,
};

const CATEGORY_META: Record<string, { label: string; color: string }> = {
    database: { label: "Database", color: "#74efff" },
    frontend: { label: "Frontend", color: "#ffb477" },
    backend: { label: "Backend", color: "#faf170" },
    tooling: { label: "Tooling", color: "#77fd87" },
    concept: { label: "Concept", color: "#ef7afa" },
};

type ColoredChar = {
    char: string;
    color?: string;
};

function buildColoredStream(
    items: TechStackItem[],
    separator: string
): ColoredChar[] {
    const stream: ColoredChar[] = [];
    for (const item of items) {
        const color = CATEGORY_META[item.category].color;
        for (const ch of item.name) {
            stream.push({ char: ch, color });
        }
        for (const sepCh of separator) {
            stream.push({ char: sepCh, color: undefined });
        }
    }
    return stream;
}

function sliceCircularColored(
    stream: ColoredChar[],
    start: number,
    length: number
): ColoredChar[] {
    if (!stream.length || length <= 0) return [];
    const n = stream.length;
    const normalizedStart = ((start % n) + n) % n;
    const out: ColoredChar[] = [];
    for (let i = 0; i < length; i++) {
        out.push(stream[(normalizedStart + i) % n]);
    }
    return out;
}

export function MarqueeDisplay({
    separator,
    ariaLabel,
    items,
    speed,
    paused
}: {
    separator: string,
    ariaLabel: string,
    items: TechStackItem[],
    speed: SpeedPreset,
    paused: boolean
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const sampleCharRef = useRef<HTMLSpanElement>(null);
    const offsetRef = useRef(0);

    const [displayedChars, setDisplayedChars] = useState<ColoredChar[]>([]);
    const [visibleChars, setVisibleChars] = useState<number>(40);
    const [mouseOverPaused, setMouseOverPaused] = useState(false);

    const coloredStream = useMemo(
        () => buildColoredStream(items, separator),
        [items, separator]
    );

    useEffect(() => {
        const container = containerRef.current;
        // Exit if the container ref isn't attached yet.
        if (!container) return;

        let timeoutId: ReturnType<typeof setTimeout> | undefined;

        const updateCapacity = () => {
            // Skip hidden or collapsed containers.
            const width = container.clientWidth;
            if (!width) return;

            // Fall back to 10px if the sample character isn't rendered yet.
            const charWidth =
                sampleCharRef.current?.getBoundingClientRect().width || 10;
            const count = Math.max(1, Math.floor(width / charWidth));
            setVisibleChars(count);
        };

        const debouncedUpdate = () => {
            // Debounce rapid resize events by 100ms.
            clearTimeout(timeoutId);
            timeoutId = setTimeout(updateCapacity, 100);
        };

        // Measure immediately on mount; ResizeObserver handles later changes.
        updateCapacity();

        const observer = new ResizeObserver(debouncedUpdate);
        observer.observe(container);

        return () => {
            clearTimeout(timeoutId);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!coloredStream.length) {
            return;
        }
        setDisplayedChars(
            sliceCircularColored(coloredStream, offsetRef.current, visibleChars)
        );
        if (paused || mouseOverPaused) {
            return;
        }
        const timer = window.setInterval(() => {
            offsetRef.current = (offsetRef.current + 1) % coloredStream.length;
            setDisplayedChars(
                sliceCircularColored(coloredStream, offsetRef.current, visibleChars)
            );
        }, SPEED_MS[speed]);

        return () => window.clearInterval(timer);
    }, [coloredStream, visibleChars, speed, paused, mouseOverPaused]);

    return (
        <div ref={containerRef}
            role="region"  // pairs with aria-label for screen readers "ariaLabel, region"
            aria-label={ariaLabel}
            tabIndex={0}  // Allows tabbing to trigger onFocus
            onMouseEnter={() => setMouseOverPaused(true)}
            onMouseLeave={() => setMouseOverPaused(false)}
            onFocus={() => setMouseOverPaused(true)}
            onBlur={() => setMouseOverPaused(false)}
            style={{
                position: "relative",
                width: "100%",
                maxWidth: "100vw",
                overflow: "hidden",
            }}>
            <span ref={sampleCharRef}
                aria-hidden="true"
                style={{
                    position: "absolute",
                    visibility: "hidden",
                    pointerEvents: "none",
                    whiteSpace: "pre",
                    fontFamily: "monospace"
                }}>
                M
            </span>
            <span style={{
                display: "inline-block",
                whiteSpace: "pre"
            }}>
                {
                    displayedChars.map((entry, idx) => (
                        <span key={idx}
                            style={{
                                color: entry.color,
                                fontFamily: "monospace"
                            }}>
                            {entry.char}
                        </span>
                    ))
                }
            </span>
        </div>
    );
}