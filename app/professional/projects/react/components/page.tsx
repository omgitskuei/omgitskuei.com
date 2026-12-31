'use client'

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Clock } from "@/components/Clock";
import { InputGroup } from "@/components/InputGroup";
import { MarqueeDisplay, MarqueeItem, SpeedPreset } from "@/components/pages/MarqueeDisplay";
import { ComponentShowcase } from "@/components/pages/professional/projects/react/ui/ComponentShowcase";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
    // Constants
    const PALETTE = ["#ef4444", "#f97316", "#eab308", "#3b82f6", "#a855f7"];

    const [separator, setSeparator] = useState(" / ");
    const [items, setItems] = useState<MarqueeItem[]>([
        { color: "#ef4444", text: "Mon" },
        { color: "#f97316", text: "Tues" },
        { color: "#eab308", text: "Wed" },
        { color: "#3b82f6", text: "Thurs" },
        { color: "#a855f7", text: "Fri" },
    ]);
    const [speed, setSpeed] = useState<SpeedPreset>("slow");
    const [pauseOverride, setPauseOverride] = useState(false);

    const updateItem = (index: number, patch: Partial<MarqueeItem>) => {
        setItems((prev) =>
            prev.map((item, i) => (i === index ? { ...item, ...patch } : item))
        );
    };

    const addItem = () => {
        setItems((prev) => [
            ...prev,
            {
                text: `Day ${prev.length + 1}`,
                color: PALETTE[prev.length % PALETTE.length],
            },
        ]);
    };

    const removeItem = (index: number) => {
        setItems((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <>
            <Breadcrumbs separator="/"></Breadcrumbs>
            <h1>Components</h1>

            <section id="table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                <h2>
                    Table of Contents
                </h2>
                <Link href="#inputs">Inputs</Link>
                <Link href="#data_display">Data display</Link>
                <Link href="#feedback">Feedback</Link>
                <Link href="#surfaces">Surfaces</Link>
                <Link href="#navigation">Navigation</Link>
                <Link href="#layout">Layout</Link>
                <Link href="#utils">Utils</Link>
            </section>

            <article>
                <h2 id="inputs">Inputs</h2>
            </article>

            <article>
                <h2 id="data_display">Data display</h2>
                <ComponentShowcase name={"Clock"}
                    year={"2026"}
                    description={"A clock component that updates time accurately by the second."}>
                    <div style={{ width: "min-content" }}>


                        {/* <InputGroup id={"clock_input_timezone"}
                        label={"Timezone"}
                        type={"text"}
                        inputWidth={"200px"}
                        value={timezone}></InputGroup> */}
                    </div>
                    <Clock></Clock>
                </ComponentShowcase>




                <ComponentShowcase
                    name={"MarqueeDisplay"}
                    year={"2026"}
                    description={"A marquee"}
                >
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label>
                            Separator:{" "}
                            <input
                                type="text"
                                placeholder=" / "
                                value={separator}
                                onChange={(e) => setSeparator(e.target.value)}
                            />
                        </label>


                        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                            {items.map((item, idx) => (
                                <div key={idx} style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                                    <input
                                        type="color"
                                        aria-label={`Item ${idx + 1} color`}
                                        value={item.color.startsWith("#") ? item.color : "#ef4444"}
                                        onChange={(e) => updateItem(idx, { color: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        aria-label={`Item ${idx + 1} text`}
                                        value={item.text}
                                        onChange={(e) => updateItem(idx, { text: e.target.value })}
                                    />
                                    <button type="button" onClick={() => removeItem(idx)}>
                                        Remove
                                    </button>
                                </div>
                            ))}
                            <button type="button" onClick={addItem}>
                                + Add item
                            </button>
                        </div>

                        <label>
                            Speed:{" "}
                            <select
                                aria-label="Speed"
                                value={speed}
                                onChange={(e) => setSpeed(e.target.value as SpeedPreset)}
                            >
                                <option value="slow">slow</option>
                                <option value="normal">normal</option>
                                <option value="fast">fast</option>
                            </select>
                        </label>

                        <button
                            type="button"
                            aria-pressed={pauseOverride}
                            onClick={() => setPauseOverride((prev) => !prev)}
                        >
                            Pause Override: {pauseOverride ? "ON" : "OFF"}
                        </button>

                    </div>

                    <MarqueeDisplay
                        ariaLabel={"MarqueeDisplay"}
                        separator={separator}
                        items={items}
                        speed={speed}
                        paused={pauseOverride}
                    />
                </ComponentShowcase>



            </article>

            <article>
                <h2 id="feedback">Feedback</h2>
            </article>
            <article>
                <h2 id="surfaces">Surfaces</h2>
            </article>
            <article>
                <h2 id="navigation">Navigation</h2>
            </article>
            <article>
                <h2 id="layout">Layout</h2>
            </article>
            <article>
                <h2 id="utils">Utils</h2>
            </article>
        </>
    );
}
