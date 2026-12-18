"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./page.module.css";
import { useI18n } from "@/components/Providers/I18nProvider";

type TechStackItem = {
    category: string;
    name: string;
};

type SpeedPreset = "slow" | "normal" | "fast";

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

const fullTechStack: TechStackItem[] = [
    { category: "database", name: "SQL" },
    { category: "concept", name: "RESTful API" },
    { category: "frontend", name: "HTML" },
    { category: "frontend", name: "CSS" },
    { category: "frontend", name: "JavaScript" },
    { category: "frontend", name: "TypeScript" },
    { category: "frontend", name: "React 19" },
    { category: "frontend", name: "Next.js 15, App Router" },
    { category: "backend", name: "Express.js" },
    { category: "backend", name: "Node.js" },
    { category: "tooling", name: "Vite" },
    { category: "database", name: "Neon" },
    { category: "database", name: "Postgres" },
    { category: "database", name: "SQLite" },
    { category: "tooling", name: "npm" },
    { category: "tooling", name: "nvm" },
    { category: "backend", name: "Fetch API" },
    { category: "frontend", name: "LocalStorage API" },
    { category: "tooling", name: "VSCode" },
    { category: "tooling", name: "Spring Tools for Eclipse" },

    { category: "backend", name: "Java 16" },
    { category: "backend", name: "Spring Boot" },
    { category: "backend", name: "Spring Security" },
    { category: "backend", name: "Spring Data JPA" },
    { category: "backend", name: "Spring gRPC" },
    { category: "backend", name: "Spring Actuator" },
    { category: "backend", name: "SpringDoc OpenAPI" },
    { category: "frontend", name: "Vue 3" },
    { category: "frontend", name: "Google Material UI (MUI)" },
    { category: "tooling", name: "JUnit" },
    { category: "database", name: "Stored Procedure" },
    { category: "database", name: "IBM Db2" },
    { category: "database", name: "Informix" },
    { category: "database", name: "H2" },
    { category: "backend", name: "gRPC" },
    { category: "database", name: "ElasticSearch" },
    { category: "backend", name: "Apollo GraphQL" },
    { category: "tooling", name: "Intellij (Community)" },

    { category: "tooling", name: "Selenium" },
    { category: "backend", name: "Java 8" },
    { category: "tooling", name: "Maven" },
    { category: "backend", name: "Spring MVC" },
    { category: "frontend", name: "JSP" },
    { category: "frontend", name: "JSTL" },
    { category: "frontend", name: "EL" },
    { category: "frontend", name: "Thymeleaf" },
    { category: "tooling", name: "Ant" },
    { category: "backend", name: "Swagger UI" },
    { category: "database", name: "Microsoft SQL Server" },
    { category: "database", name: "T-SQL" },
    { category: "frontend", name: "Vue 2" },
    { category: "frontend", name: "Bootstrap" },
    { category: "frontend", name: "jQuery" },
    { category: "frontend", name: "Prototype JS" },
    { category: "backend", name: "AJAX" },
    { category: "frontend", name: "Cookies" },
    { category: "tooling", name: "Eclipse" },



];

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

export function Marquee({
    defaultSpeed = "normal",
    separator = "   •   ",
    ariaLabel = "Tech stack",
}: {
    defaultSpeed?: SpeedPreset;
    separator?: string;
    ariaLabel?: string;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const sampleCharRef = useRef<HTMLSpanElement>(null);
    const offsetRef = useRef(0);

    const [displayedChars, setDisplayedChars] = useState<ColoredChar[]>([]);
    const [visibleChars, setVisibleChars] = useState<number>(40);
    const [speed, setSpeed] = useState<SpeedPreset>(defaultSpeed);
    const [paused, setPaused] = useState(false);

    const coloredStream = useMemo(
        () => buildColoredStream(fullTechStack, separator),
        [separator]
    );

    const { i18n } = useI18n();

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
        if (!coloredStream.length) return;

        setDisplayedChars(
            sliceCircularColored(coloredStream, offsetRef.current, visibleChars)
        );

        if (paused) return;

        const timer = window.setInterval(() => {
            offsetRef.current = (offsetRef.current + 1) % coloredStream.length;
            setDisplayedChars(
                sliceCircularColored(coloredStream, offsetRef.current, visibleChars)
            );
        }, SPEED_MS[speed]);

        return () => window.clearInterval(timer);
    }, [coloredStream, visibleChars, speed, paused]);

    return (
        <div style={{
            width: "100%",
            maxWidth: "100vw"
        }}>
            <div style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                padding: "0 1rem 0.65rem",
                fontSize: "0.875rem",
            }}>
                {/* Categories button */}
                <div aria-label="Category legend"
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "0.5rem",
                    }}>
                    <span style={{ opacity: 0.75, marginRight: "0.25rem" }}>
                        {i18n.pages.home.marquee.categories}:
                    </span>
                    {/* Database */}
                    <button style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "10px",
                        border: `1px solid ${CATEGORY_META.database.color}55`,
                        backgroundColor: `${CATEGORY_META.database.color}18`,
                        color: `${CATEGORY_META.database.color}`,
                        fontWeight: 500,
                    }}
                        onClick={(btn) => {
                            // TODO expand or highlight the Database section
                        }}>
                        <span aria-hidden="true"
                            style={{
                                width: "0.45rem",
                                height: "0.45rem",
                                borderRadius: "50%",
                                backgroundColor: `${CATEGORY_META.database.color}`,
                            }}>
                        </span>
                        {i18n.pages.home.marquee.database}
                    </button>
                    {/* Frontend */}
                    <button style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "10px",
                        border: `1px solid ${CATEGORY_META.frontend.color}55`,
                        backgroundColor: `${CATEGORY_META.frontend.color}18`,
                        color: `${CATEGORY_META.frontend.color}`,
                        fontWeight: 500,
                    }}
                        onClick={(btn) => {
                            // TODO expand or highlight the Frontend section
                        }}>
                        <span aria-hidden="true"
                            style={{
                                width: "0.45rem",
                                height: "0.45rem",
                                borderRadius: "50%",
                                backgroundColor: `${CATEGORY_META.frontend.color}`,
                            }}>
                        </span>
                        {i18n.pages.home.marquee.frontend}
                    </button>
                    {/* Backend */}
                    <button style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "10px",
                        border: `1px solid ${CATEGORY_META.backend.color}55`,
                        backgroundColor: `${CATEGORY_META.backend.color}18`,
                        color: `${CATEGORY_META.backend.color}`,
                        fontWeight: 500,
                    }}
                        onClick={(btn) => {
                            // TODO expand or highlight the Backend section
                        }}>
                        <span aria-hidden="true"
                            style={{
                                width: "0.45rem",
                                height: "0.45rem",
                                borderRadius: "50%",
                                backgroundColor: `${CATEGORY_META.backend.color}`,
                            }}>
                        </span>
                        {i18n.pages.home.marquee.backend}
                    </button>
                    {/* Tooling */}
                    <button style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "10px",
                        border: `1px solid ${CATEGORY_META.tooling.color}55`,
                        backgroundColor: `${CATEGORY_META.tooling.color}18`,
                        color: `${CATEGORY_META.tooling.color}`,
                        fontWeight: 500,
                    }}
                        onClick={(btn) => {
                            // TODO expand or highlight the Tooling section
                        }}>
                        <span aria-hidden="true"
                            style={{
                                width: "0.45rem",
                                height: "0.45rem",
                                borderRadius: "50%",
                                backgroundColor: `${CATEGORY_META.tooling.color}`,
                            }}>
                        </span>
                        {i18n.pages.home.marquee.tooling}
                    </button>
                    {/* Concept */}
                    <button style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "10px",
                        border: `1px solid ${CATEGORY_META.concept.color}55`,
                        backgroundColor: `${CATEGORY_META.concept.color}18`,
                        color: `${CATEGORY_META.concept.color}`,
                        fontWeight: 500,
                    }}
                        onClick={(btn) => {
                            // TODO expand or highlight the Concept section
                        }}>
                        <span aria-hidden="true"
                            style={{
                                width: "0.45rem",
                                height: "0.45rem",
                                borderRadius: "50%",
                                backgroundColor: `${CATEGORY_META.concept.color}`,
                            }}>
                        </span>
                        {i18n.pages.home.marquee.concept}
                    </button>
                </div>
                {/* Speed controls panel */}
                <div role="group"
                    aria-label="Marquee speed controls"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                    }}>
                    <span style={{ opacity: 0.75, marginRight: "0.25rem" }}>Speed:</span>
                    {
                        (["slow", "normal", "fast"] as SpeedPreset[]).map((speedPreset) => {
                            const active = speed === speedPreset && !paused;
                            return (
                                <button key={speedPreset}
                                    type="button"
                                    onClick={() => {
                                        setPaused(false);
                                        setSpeed(speedPreset);
                                    }}
                                    aria-pressed={active}
                                    style={{
                                        padding: "0.25rem 0.6rem",
                                        borderRadius: "0.375rem",
                                        border: active
                                            ? "1px solid currentColor"
                                            : "1px solid rgba(255, 255, 255, 0.2)",
                                        backgroundColor: active
                                            ? "rgba(255, 255, 255, 0.14)"
                                            : "transparent",
                                        color: "inherit",
                                        cursor: "pointer",
                                        textTransform: "capitalize",
                                    }}>
                                    {speedPreset}
                                </button>
                            );
                        })
                    }
                    <button aria-label={paused ? "Resume marquee" : "Pause marquee"}
                        aria-pressed={paused}
                        type="button"
                        onClick={() => setPaused((prev) => !prev)}
                        style={{
                            padding: "0.25rem 0.6rem",
                            borderRadius: "0.375rem",
                            border: paused
                                ? "1px solid currentColor"
                                : "1px solid rgba(255, 255, 255, 0.2)",
                            backgroundColor: paused
                                ? "rgba(255, 255, 255, 0.14)"
                                : "transparent",
                            color: "inherit",
                            cursor: "pointer",
                        }}
                    >
                        {paused ? "▶" : "❚❚"}
                    </button>
                </div>
            </div>
            {/* Marquee items */}
            <div ref={containerRef}
                className={"marquee"}
                role="region"
                aria-label={ariaLabel}
                tabIndex={0}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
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
                {/* TODO change this into button, but no longer create a span per character, instead creating a button per word (not including the separators) */}
                <span style={{
                    display: "inline-block",
                    whiteSpace: "pre",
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
        </div>
    );
}