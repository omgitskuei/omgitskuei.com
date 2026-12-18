"use client";

import { useI18n } from "@/components/Providers/I18nProvider";
import { Dispatch, SetStateAction } from "react";
import { SpeedPreset } from "./MarqueeDisplay";

const btnHeight = "28px";

export function MarqueeSpeedControl({
    speed,
    setSpeed,
    paused,
    setPaused
}: {
    speed: SpeedPreset,
    setSpeed: Dispatch<SetStateAction<SpeedPreset>>,
    paused: boolean,
    setPaused: Dispatch<SetStateAction<boolean>>
}) {

    const { i18n } = useI18n();

    return (
        <div role="group"
            aria-label="Marquee speed controls"
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
            }
            }>
            <span style={{ opacity: 0.90, marginRight: "0.25rem" }}>
                {i18n.marqueeSpeedControl.speed}:
            </span>
            {/* Slow btn */}
            <button type="button"
                aria-pressed={speed === "slow"}
                onClick={() => {
                    setPaused(false);
                    setSpeed("slow");
                }}
                style={{
                    padding: "0.25rem 0.6rem",
                    borderRadius: "10px",
                    border: (speed === "slow" && !paused)
                        ? "1px solid currentColor"
                        : "1px solid rgba(255, 255, 255, 0.2)",
                    backgroundColor: (speed === "slow" && !paused)
                        ? "rgba(255, 255, 255, 0.14)"
                        : "transparent",
                    color: "inherit",
                    cursor: "pointer",
                    height: btnHeight
                }}>
                {i18n.marqueeSpeedControl.slow}
            </button>
            {/* Normal btn */}
            <button type="button"
                aria-pressed={speed === "normal"}
                onClick={() => {
                    setPaused(false);
                    setSpeed("normal");
                }}
                style={{
                    padding: "0.25rem 0.6rem",
                    borderRadius: "10px",
                    border: (speed === "normal" && !paused)
                        ? "1px solid currentColor"
                        : "1px solid rgba(255, 255, 255, 0.2)",
                    backgroundColor: (speed === "normal" && !paused)
                        ? "rgba(255, 255, 255, 0.14)"
                        : "transparent",
                    color: "inherit",
                    cursor: "pointer",
                    height: btnHeight
                }}>
                {i18n.marqueeSpeedControl.normal}
            </button>
            {/* Fast btn */}
            <button type="button"
                aria-pressed={speed === "fast"}
                onClick={() => {
                    setPaused(false);
                    setSpeed("fast");
                }}
                style={{
                    padding: "0.25rem 0.6rem",
                    borderRadius: "10px",
                    border: (speed === "fast" && !paused)
                        ? "1px solid currentColor"
                        : "1px solid rgba(255, 255, 255, 0.2)",
                    backgroundColor: (speed === "fast" && !paused)
                        ? "rgba(255, 255, 255, 0.14)"
                        : "transparent",
                    color: "inherit",
                    cursor: "pointer",
                    height: btnHeight
                }}>
                {i18n.marqueeSpeedControl.fast}
            </button>
            {/* Pause btn */}
            <button aria-label={paused ? "Resume marquee" : "Pause marquee"}
                aria-pressed={paused}
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                style={{
                    padding: "0.25rem 0.6rem",
                    borderRadius: "10px",
                    border: paused
                        ? "1px solid currentColor"
                        : "1px solid rgba(255, 255, 255, 0.2)",
                    backgroundColor: paused
                        ? "rgba(255, 255, 255, 0.14)"
                        : "transparent",
                    color: "inherit",
                    cursor: "pointer",
                    height: btnHeight
                }}
            >
                {paused ? "▶" : "❚❚"}
            </button>
        </div >
    );
}