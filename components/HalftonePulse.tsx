'use client'

import { useEffect, useRef, useState } from "react";

const FRAME_MS = 1000 / 30;
const CIRCLE_THRESHOLD = 0.90;
const SHAPE_COUNT = 2; // 0 = square, 1 = dot

const IDLE_UNDULATION_DROP = 0.2;     // 0 to -20% size dip when no wave is pulsing
const IDLE_UNDULATION_SPEED = 0.003;  // radians per ms
const MAX_SIZE_FACTOR = 0.8;          // biggest square = cellSize * MAX_SIZE_FACTOR
const MIN_SIZE_FACTOR = 0.15;         // smallest dot/circle = cellSize * MIN_SIZE_FACTOR
const FADE_CURVE = 0.8;

// Top-left corner wedge with idle undulation disabled
const CORNER_X_WEIGHT = 1.6;
const CORNER_Y_WEIGHT = 1.2;
const CORNER_THRESHOLD = 0.8;

export type Origin = "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
export type PulsePreset = "pingPong" | "oneWay" | "corners" | "ripple";

const ORIGINS: Record<Origin, [number, number]> = {
    "top-left": [0, 0],
    "top-right": [1, 0],
    "bottom-left": [0, 1],
    "bottom-right": [1, 1],
    "center": [0.5, 0.5],
};

export type PulseConfig = {
    sequence: Origin[],
    sweepMs: number,
    gapMs: number,
    waveWidth: number,
    minArea: number,
};

export const DEFAULT_PULSE: PulseConfig = {
    sequence: ["top-left", "bottom-right"],
    sweepMs: 7000,
    gapMs: 500,
    waveWidth: 0.40,
    minArea: 0.05,
};

export const PULSE_PRESETS: Record<PulsePreset, Partial<PulseConfig>> = {
    pingPong: { sequence: ["top-left", "bottom-right"] },
    oneWay: { sequence: ["top-left"] },
    corners: { sequence: ["top-left", "bottom-right", "top-right", "bottom-left"] },
    ripple: { sequence: ["center"] },
};

type Cells = {
    x: Float32Array,
    y: Float32Array,
    size: Float32Array,
    order: Uint32Array,
    splitIndex: number,
    noUndulate: Uint8Array,
    colorIndex: Uint8Array,
    distance: Partial<Record<Origin, Float32Array>>,
};

function buildCells(
    width: number,
    height: number,
    cellSize: number,
    origins: Origin[],
    colorCount: number,
): Cells {
    const cols = Math.max(1, Math.ceil(width / cellSize));
    const rows = Math.max(1, Math.ceil(height / cellSize));
    const total = cols * rows;

    const x = new Float32Array(total);
    const y = new Float32Array(total);
    const size = new Float32Array(total);
    const shape = new Uint8Array(total);
    const noUndulate = new Uint8Array(total);
    const colorIndex = new Uint8Array(total);

    const safeW = width || 1;
    const safeH = height || 1;
    const safeColorCount = Math.max(1, colorCount);

    for (let i = 0; i < total; i++) {
        const cx = ((i % cols) + 0.5) * cellSize;
        const cy = (Math.floor(i / cols) + 0.5) * cellSize;

        const nx = cx / safeW;
        const ny = cy / safeH;

        noUndulate[i] = nx * CORNER_X_WEIGHT + ny * CORNER_Y_WEIGHT < CORNER_THRESHOLD ? 1 : 0;

        const d = Math.hypot(nx / 0.9, ny / 1.4);
        const fade = Math.min(1, Math.max(0, (d - 0.4) / 0.6));

        x[i] = cx;
        y[i] = cy;
        const t = Math.pow(fade, FADE_CURVE);
        size[i] = cellSize * (MAX_SIZE_FACTOR + (MIN_SIZE_FACTOR - MAX_SIZE_FACTOR) * t);

        shape[i] = fade >= CIRCLE_THRESHOLD ? 1 : 0;
        colorIndex[i] = Math.floor(Math.random() * safeColorCount);
    }

    const distance: Partial<Record<Origin, Float32Array>> = {};
    for (const origin of origins) {
        if (distance[origin]) continue;

        const [ox, oy] = ORIGINS[origin];
        const px = ox * width;
        const py = oy * height;
        const farthest = Math.max(
            Math.hypot(px, py),
            Math.hypot(width - px, py),
            Math.hypot(px, height - py),
            Math.hypot(width - px, height - py),
        ) || 1;

        const dist = new Float32Array(total);
        for (let i = 0; i < total; i++) {
            dist[i] = Math.hypot(x[i] - px, y[i] - py) / farthest;
        }
        distance[origin] = dist;
    }

    const order = Uint32Array.from({ length: total }, (_, i) => i)
        .sort((a, b) => shape[a] - shape[b]);

    let splitIndex = 0;
    while (splitIndex < total && shape[order[splitIndex]] === 0) {
        splitIndex++;
    }

    return { x, y, size, order, splitIndex, noUndulate, colorIndex, distance };
}

function addShape(ctx: CanvasRenderingContext2D, shape: number, x: number, y: number, half: number) {
    if (shape === 0) {
        ctx.rect(x - half, y - half, half * 2, half * 2);
        return;
    }
    ctx.moveTo(x + half, y);
    ctx.arc(x, y, half, 0, Math.PI * 2);
}

function getWave(
    clockMs: number,
    cells: Cells,
    config: PulseConfig,
): { distance: Float32Array, center: number } | null {
    const stepMs = config.sweepMs + config.gapMs;
    const step = Math.floor(clockMs / stepMs) % config.sequence.length;
    const progress = (clockMs % stepMs) / config.sweepMs;
    const distance = cells.distance[config.sequence[step]];
    if (progress > 1 || !distance) return null;

    return {
        distance,
        center: -config.waveWidth / 2 + progress * (1 + config.waveWidth),
    };
}

function drawFrame(
    ctx: CanvasRenderingContext2D,
    cells: Cells,
    clockMs: number,
    config: PulseConfig,
    width: number,
    height: number,
    colors: string[],
) {
    const { x, y, size, order, splitIndex, noUndulate, colorIndex } = cells;
    const wave = getWave(clockMs, cells, config);
    const halfWidth = config.waveWidth / 2;
    const minScale = Math.sqrt(config.minArea);
    const phase = clockMs * IDLE_UNDULATION_SPEED;
    const palette = colors.length ? colors : ["#FFFFFF"];

    ctx.clearRect(0, 0, width, height);

    const ranges: [number, number][] = [
        [0, splitIndex],
        [splitIndex, order.length],
    ];

    for (let shape = 0; shape < SHAPE_COUNT; shape++) {
        const [start, end] = ranges[shape];
        if (start >= end) continue;

        const buckets: number[][] = Array.from({ length: palette.length }, () => []);
        for (let k = start; k < end; k++) {
            const i = order[k];
            buckets[colorIndex[i] % palette.length].push(i);
        }

        for (let c = 0; c < buckets.length; c++) {
            const indices = buckets[c];
            if (indices.length === 0) continue;

            ctx.fillStyle = palette[c];
            ctx.beginPath();

            for (let b = 0; b < indices.length; b++) {
                const i = indices[b];
                const idleDip = 0.5 - 0.5 * Math.cos(phase + i * 0.35);
                let scale = noUndulate[i]
                    ? 1
                    : 1 - IDLE_UNDULATION_DROP * idleDip;

                if (wave) {
                    const offset = (wave.distance[i] - wave.center) / halfWidth;
                    if (offset > -1 && offset < 1) {
                        const waveFactor = 0.5 + 0.5 * Math.cos(Math.PI * offset);
                        const pulseScale = 1 - (1 - minScale) * waveFactor;
                        scale = scale * (1 - waveFactor) + pulseScale * waveFactor;
                    }
                }

                addShape(ctx, shape, x[i], y[i], 0.5 * size[i] * scale);
            }

            ctx.fill();
        }
    }
}

export const HalftonePulse = ({
    cellSize = 18,
    shapeColors = [
        "#7DF08A",
        "#46834d",
        "#46834d",
        "#46834d",
        "#CCFF00",
        "#678100",
        "#678100",
        "#678100",
        "#ff6624",
        "#8f3b17",
        "#8f3b17",
        "#8f3b17",
        "#00ccff",
        "#00718d",
        "#00718d",
        "#00718d",
        "#be04cf",
        "#7f2288",
        "#7f2288",
        "#7f2288",
    ],
    backgroundColor = "#0B0F0C",
    wave,
}: {
    cellSize?: number,
    shapeColors?: string[],
    backgroundColor?: string,
    wave?: PulsePreset | Partial<PulseConfig>
}) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const clockRef = useRef<number>(0);
    const visibleRef = useRef<boolean>(true);

    const [reducedMotion, setReducedMotion] = useState<boolean>(false);

    const preset = typeof wave === "string" ? PULSE_PRESETS[wave] : wave;
    const settings = { ...DEFAULT_PULSE, ...preset };
    const sequence = settings.sequence.length ? settings.sequence : DEFAULT_PULSE.sequence;
    const sequenceKey = sequence.join(",");
    const { sweepMs, gapMs, waveWidth, minArea } = settings;

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReducedMotion(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    const animate = !reducedMotion;

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!wrapper || !canvas || !ctx) return;

        const waveConfig: PulseConfig = {
            sequence: sequenceKey.split(",") as Origin[],
            sweepMs: Math.max(sweepMs, 1),
            gapMs: Math.max(gapMs, 0),
            waveWidth: Math.max(waveWidth, 0.01),
            minArea: Math.min(Math.max(minArea, 0), 1),
        };

        let cells: Cells | null = null;
        let width = 0;
        let height = 0;
        let rafId = 0;
        let prev = 0;

        const render = () => {
            if (cells && width > 0 && height > 0) {
                drawFrame(ctx, cells, clockRef.current, waveConfig, width, height, shapeColors);
            }
        };

        const loop = (now: number) => {
            rafId = requestAnimationFrame(loop);

            if (!prev) prev = now;
            const delta = now - prev;
            if (delta < FRAME_MS) return;

            prev = now;
            clockRef.current += delta;
            render();
        };

        const sync = () => {
            cancelAnimationFrame(rafId);
            prev = 0;
            if (animate && visibleRef.current) {
                rafId = requestAnimationFrame(loop);
            } else {
                render();
            }
        };

        const resize = () => {
            const rect = wrapper.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            width = rect.width;
            height = rect.height;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            cells = buildCells(width, height, cellSize, waveConfig.sequence, shapeColors.length);
            sync();
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(wrapper);

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                visibleRef.current = entry.isIntersecting;
                sync();
            },
            { rootMargin: "200px" },
        );
        intersectionObserver.observe(wrapper);

        return () => {
            cancelAnimationFrame(rafId);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
        };
    }, [animate, cellSize, shapeColors, sequenceKey, sweepMs, gapMs, waveWidth, minArea]);

    return (
        <div
            ref={wrapperRef}
            style={{
                position: "relative",
                overflow: "hidden",
                inlineSize: "100%",
                blockSize: "100%",
                background: backgroundColor,
                contentVisibility: "auto",
                containIntrinsicSize: "auto none auto 30rem",
            }}>
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                style={{ display: "block", inlineSize: "100%", blockSize: "100%" }}
            />
            <div style={{
                fontFamily: "monospace",
                fontSize: "0.75rem",
                color: "white",
                backgroundColor: "#0B0F0C",
                padding: "5px 10px",
                position: "absolute",
                bottom: 0,
                left: 0,
            }}>
                30 FPS Canvas • Respects prefers-reduced-motion
            </div>
        </div>
    );
};