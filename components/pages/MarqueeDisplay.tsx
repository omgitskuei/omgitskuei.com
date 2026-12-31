"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type MarqueeItem = {
    text: string;
    color: string;
};

export type SpeedPreset = "slow" | "normal" | "fast";

const SPEED_MS: Record<SpeedPreset, number> = {
    slow: 360,
    normal: 240,
    fast: 120,
};

type ColoredChar = {
    char: string;
    color?: string;
};

function sliceCircularColoredStream(
    items: readonly MarqueeItem[],
    separator: string,
    start: number,
    length: number
): ColoredChar[] {
    if (!items.length || length <= 0) return [];

    const stream: ColoredChar[] = [];
    for (const item of items) {
        for (const ch of item.text) {
            stream.push({ char: ch, color: item.color });
        }
        for (const sepCh of separator) {
            stream.push({ char: sepCh, color: undefined });
        }
    }

    const n = stream.length;
    if (!n) return [];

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
    paused,
}: {
    separator: string;
    ariaLabel: string;
    items: MarqueeItem[];
    speed: SpeedPreset;
    paused: boolean;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const sampleCharRef = useRef<HTMLSpanElement>(null);
    const offsetRef = useRef(0);

    const [displayedChars, setDisplayedChars] = useState<ColoredChar[]>([]);
    const [visibleChars, setVisibleChars] = useState<number>(40);
    const [mouseOverPaused, setMouseOverPaused] = useState(false);

    const streamLength = useMemo(() => {
        if (!items.length) return 0;
        return items.reduce(
            (sum, item) => sum + item.text.length + separator.length,
            0
        );
    }, [items, separator]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let timeoutId: ReturnType<typeof setTimeout> | undefined;

        const updateCapacity = () => {
            const width = container.clientWidth;
            if (!width) return;

            const charWidth =
                sampleCharRef.current?.getBoundingClientRect().width || 10;
            const count = Math.max(1, Math.floor(width / charWidth));
            setVisibleChars(count);
        };

        const debouncedUpdate = () => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(updateCapacity, 100);
        };

        updateCapacity();

        const observer = new ResizeObserver(debouncedUpdate);
        observer.observe(container);

        return () => {
            clearTimeout(timeoutId);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!streamLength) {
            offsetRef.current = 0;
            setDisplayedChars([]);
            return;
        }

        offsetRef.current = offsetRef.current % streamLength;
        setDisplayedChars(
            sliceCircularColoredStream(items, separator, offsetRef.current, visibleChars)
        );

        if (paused || mouseOverPaused) {
            return;
        }

        const timer = window.setInterval(() => {
            offsetRef.current = (offsetRef.current + 1) % streamLength;
            setDisplayedChars(
                sliceCircularColoredStream(items, separator, offsetRef.current, visibleChars)
            );
        }, SPEED_MS[speed]);

        return () => window.clearInterval(timer);
    }, [items, separator, streamLength, visibleChars, speed, paused, mouseOverPaused]);

    return (
        <div
            ref={containerRef}
            role="region"
            aria-label={ariaLabel}
            tabIndex={0}
            onMouseEnter={() => setMouseOverPaused(true)}
            onMouseLeave={() => setMouseOverPaused(false)}
            onFocus={() => setMouseOverPaused(true)}
            onBlur={() => setMouseOverPaused(false)}
            style={{
                position: "relative",
                width: "100%",
                maxWidth: "100vw",
                overflow: "hidden",
                fontFamily: "monospace",
            }}
        >
            <span
                ref={sampleCharRef}
                aria-hidden="true"
                style={{
                    position: "absolute",
                    visibility: "hidden",
                    pointerEvents: "none",
                    whiteSpace: "pre",
                    fontFamily: "monospace",
                }}
            >
                M
            </span>
            <span style={{ display: "inline-block", whiteSpace: "pre" }}>
                {displayedChars.map((entry, idx) => (
                    <span
                        key={idx}
                        style={{
                            color: entry.color,
                            fontFamily: "monospace",
                        }}
                    >
                        {entry.char}
                    </span>
                ))}
            </span>
        </div>
    );
}