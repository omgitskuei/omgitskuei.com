'use client'

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Clock } from "@/components/Clock";
import { InputGroup, InputGroupWrapperStyle } from "@/components/InputGroup";
import { MarqueeDisplay, MarqueeItem, SpeedPreset } from "@/components/pages/MarqueeDisplay";
import { ComponentShowcase } from "@/components/pages/professional/projects/react/ui/ComponentShowcase";
import Image from "next/image";
import Link from "next/link";
import { CSSProperties, useEffect, useState } from "react";

const componentsCategoryStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    width: "100%",
    paddingLeft: "5%",
    paddingRight: "5%",
    marginBottom: "3rem"
};

const controlsWrapperStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: "2rem" };

const backToTopWrapperStyle: CSSProperties = { padding: "1rem" };


export default function Page() {
    // Constants
    const PALETTE = ["#ef4444", "#16f929"];

    // Controls for components
    // Data display > Clock
    const [timezone, setTimezone] = useState("Asia/Taipei");
    const [timezones, setTimezones] = useState<string[]>(["Asia/Taipei"]);
    useEffect(() => {
        if (typeof Intl !== "undefined" && "supportedValuesOf" in Intl) {
            setTimezones(Intl.supportedValuesOf("timeZone"));
        }
    }, []);

    // Data display > MarqueeDisplay
    const [separator, setSeparator] = useState(" / ");
    const [items, setItems] = useState<MarqueeItem[]>([
        { color: "#ef4444", text: "AMD : ▲ 1.05%" },
        { color: "#16f929", text: "AAPL : ▼ 99.99%" },
        { color: "#ef4444", text: "TSM : ▲ 2.08%" },
        { color: "#ef4444", text: "NVDA : ▲ 0.69%" },
        { color: "#16f929", text: "MSFT : ▼ 4.44%" },
        { color: "#ef4444", text: "GOOG : ▲ 5.88" },
    ]);
    const [speed, setSpeed] = useState<SpeedPreset>("slow");
    const [pauseOverride, setPauseOverride] = useState(false);

    const updateItem = (index: number, patch: Partial<MarqueeItem>) => {
        setItems((prev) =>
            prev.map((item, i) => (i === index ? { ...item, ...patch } : item))
        );
    };

    // Navigation > Breadcrumbs
    const [breadcrumbsItems, setBreadcrumbsItems] = useState<string>("Professional, Projects, React, Components");
    const [breadcrumbsSeparator, setBreadcrumbsSeparator] = useState<string>(" / ");
    const [breadcrumbsMaxlinks, setBreadcrumbsMaxlinks] = useState<string>("3");


    return (
        <>
            {/* Breadcrumbs */}
            <Breadcrumbs separator="/"></Breadcrumbs>
            <h1>Components</h1>
            {/* Table of contents */}
            <section id="table_of_contents"
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                    width: "100%",
                    paddingLeft: "5%",
                    paddingRight: "5%",
                    marginBottom: "3rem"
                }}>
                <h2>
                    Table of Contents
                </h2>
                <Link href="#inputs">Inputs</Link>
                <Link href="#datadisplay">Data display</Link>
                <Link href="#feedback">Feedback</Link>
                <Link href="#surfaces">Surfaces</Link>
                <Link href="#navigation">Navigation</Link>
                <Link href="#layout">Layout</Link>
                <Link href="#utils">Utils</Link>
            </section>
            {/* Inputs */}
            <article style={componentsCategoryStyle}>
                <h2 id="inputs">Inputs</h2>
                {/* Table of contents */}
                <section id="inputs_table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                    <Link href="#inputs_???">???</Link>
                    {/* Back */}
                    <div style={backToTopWrapperStyle}>
                        <Link href={'#table_of_contents'}>Back to Top</Link>
                    </div>
                </section>

                {/* ADD COMPONENTSHOWCASE HERE */}
                <hr />
            </article>
            {/* Data display */}
            <article style={componentsCategoryStyle}>
                <h2 id="datadisplay">Data display</h2>
                {/* Table of contents */}
                <section id="datadisplay_table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                    <Link href="#datadisplay_clock">Clock</Link>
                    <Link href="#datadisplay_marqueedisplay">MarqueeDisplay</Link>
                    {/* Back */}
                    <div style={backToTopWrapperStyle}>
                        <Link href={'#table_of_contents'}>Back to Top</Link>
                    </div>
                </section>
                {/* Clock */}
                <ComponentShowcase name={"Clock"} id={"datadisplay_clock"}
                    version={"4.0"}
                    lastUpdated={"Dec 2026"}
                    description={"A clock component that displays local time. This clock updates time accurately by the second. The parent can choose to provide a timezone but it would have to be a valid Intl.supportedValuesOf('timeZone') string value."}
                    controls={
                        <div style={controlsWrapperStyle}>
                            {/* Timezone */}
                            <div style={InputGroupWrapperStyle}>
                                <label>
                                    Timezone:
                                </label>
                                <select value={timezone}
                                    aria-label="Data Display, Clock, Timezone select"
                                    onChange={(e) => setTimezone(e.target.value as string)}>
                                    {
                                        timezones.map((eachTimezone) => {
                                            return (
                                                <option key={`datadisplay_clock_${eachTimezone}`} value={eachTimezone}>
                                                    {eachTimezone}
                                                </option>
                                            );
                                        })
                                    }
                                </select>
                            </div>
                        </div>
                    }>
                    <Clock timezone={timezone}></Clock>
                </ComponentShowcase>
                {/* Marquee Display */}
                <ComponentShowcase name={"MarqueeDisplay"} id={"datadisplay_marqueedisplay"}
                    version={"5.0"}
                    lastUpdated={"Dec 2026"}
                    description={"A marquee display that allows the parent component to pass in a separator, items (text and color), and override the speed and pause/unpause state. This component by default pauses when moused-over."}
                    controls={
                        <div style={controlsWrapperStyle}>
                            {/* Separator */}
                            <InputGroup label={"Separator"} type={"text"}
                                value={separator}
                                placeholder=" / "
                                onChange={(e) => setSeparator(e.target.value)}
                                maxLength={5}>
                            </InputGroup>
                            {/* Items */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "min-content" }}>
                                <label>Items:</label>
                                {
                                    items.map((item, idx) => (
                                        <div key={idx} style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                                            <input
                                                type="color"
                                                aria-label={`Item ${idx + 1} color`}
                                                value={item.color.startsWith("#") ? item.color : "#ef4444"}
                                                onChange={(e) => updateItem(idx, { color: e.target.value })}
                                                style={{
                                                    height: "1rem",
                                                    width: "1.6rem",
                                                    borderRadius: "4px",
                                                    cursor: "pointer"
                                                }} />
                                            <input value={item.text}
                                                type="text"
                                                aria-label={`Item ${idx + 1} text`}
                                                onChange={(e) => updateItem(idx, { text: e.target.value })}
                                                maxLength={50}
                                                style={{
                                                    width: "180px"
                                                }}
                                            />
                                            <button type="button" onClick={() => {
                                                setItems((prev) => prev.filter((_, i) => i !== idx));
                                            }}>
                                                Remove
                                            </button>
                                        </div>
                                    ))
                                }
                                <button type="button" onClick={() => {
                                    setItems((prev) => [
                                        ...prev,
                                        {
                                            text: `New item ${prev.length + 1}`,
                                            color: PALETTE[prev.length % PALETTE.length],
                                        },
                                    ]);
                                }}>
                                    + Add item
                                </button>
                            </div>
                            {/* Speed */}
                            <div style={InputGroupWrapperStyle}>
                                <label>
                                    Speed:
                                </label>
                                <select value={speed}
                                    aria-label="Data Display, MarqueeDisplay, Speed select"
                                    onChange={(e) => setSpeed(e.target.value as SpeedPreset)}>
                                    <option value="slow">slow</option>
                                    <option value="normal">normal</option>
                                    <option value="fast">fast</option>
                                </select>
                            </div>
                            {/* Pause Override */}
                            <InputGroup label={"Pause Override"} type={"checkbox"}
                                checked={pauseOverride}
                                onChange={(e) => setPauseOverride(e.target.checked)}
                                inputStyle={{ cursor: "pointer" }}>
                            </InputGroup>
                        </div>
                    }>
                    <MarqueeDisplay
                        ariaLabel={"MarqueeDisplay"}
                        separator={separator}
                        items={items}
                        speed={speed}
                        paused={pauseOverride}
                    />
                </ComponentShowcase >

                {/* ADD COMPONENTSHOWCASE HERE */}
                <hr />
            </article >
            {/* Feedback */}
            < article style={componentsCategoryStyle} >
                <h2 id="feedback">Feedback</h2>
                {/* Table of contents */}
                <section id="feedback_table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                    <Link href="#feedback_???">???</Link>
                    {/* Back */}
                    <div style={backToTopWrapperStyle}>
                        <Link href={'#table_of_contents'}>Back to Top</Link>
                    </div>
                </section>

                {/* ADD COMPONENTSHOWCASE HERE */}
                <hr />
            </article >
            {/* Surfaces */}
            < article style={componentsCategoryStyle} >
                <h2 id="surfaces">Surfaces</h2>
                {/* Table of contents */}
                <section id="surfaces_table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                    <Link href="#surfaces_???">???</Link>
                    {/* Back */}
                    <div style={backToTopWrapperStyle}>
                        <Link href={'#table_of_contents'}>Back to Top</Link>
                    </div>
                </section>

                {/* ADD COMPONENTSHOWCASE HERE */}
                <hr />
            </article >
            {/* Navigation */}
            < article style={componentsCategoryStyle} >
                <h2 id="navigation">Navigation</h2>
                {/* Table of contents */}
                <section id="navigation_table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                    <Link href="#navigation_breadcrumbs">Breadcrumbs</Link>
                    {/* Back */}
                    <div style={backToTopWrapperStyle}>
                        <Link href={'#table_of_contents'}>Back to Top</Link>
                    </div>
                </section>
                {/* Breadcrumbs */}
                <ComponentShowcase name={"Breadcrumbs"} id={"navigation_breadcrumbs"}
                    version={"2.0"}
                    lastUpdated={"Dec 2026"}
                    description={"Breadcrumbs renders a hierarchical trail using an accessible <nav> and ordered list. When items props aren't provided, it derives segments from window.location.pathname, prepends Home, and collapses deep trails behind an ellipsis based on maxLinks."}
                    controls={
                        <div style={controlsWrapperStyle}>
                            {/* Separator */}
                            <InputGroup label={"Items (comma-delimited)"} type={"text"}
                                value={breadcrumbsItems}
                                onChange={(e) => setBreadcrumbsItems(e.target.value)}
                                maxLength={100}
                                inputStyle={{ width: "100%" }}>
                            </InputGroup>
                            {/* Separator */}
                            <InputGroup label={"Separator"} type={"text"}
                                value={breadcrumbsSeparator}
                                placeholder=" / "
                                onChange={(e) => setBreadcrumbsSeparator(e.target.value)}
                                maxLength={5}>
                            </InputGroup>
                            {/* MaxLinks */}
                            <InputGroup label={"Max links"} type={"number"}
                                value={breadcrumbsMaxlinks}
                                onChange={(e) => setBreadcrumbsMaxlinks(e.target.value)}
                                maxLength={5}>
                            </InputGroup>
                        </div>
                    }>
                    <Breadcrumbs items={breadcrumbsItems.split(", ").map(
                        (segment, index) => ({
                            label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
                            href: `/${breadcrumbsItems.split(", ").filter(Boolean).slice(0, index + 1).join('/').toLowerCase()}`,
                        })
                    )} separator={breadcrumbsSeparator} maxLinks={parseInt(breadcrumbsMaxlinks)}></Breadcrumbs>
                </ComponentShowcase>



                {/* ADD COMPONENTSHOWCASE HERE */}
                <hr />
            </article >
            {/* Layout */}
            < article style={componentsCategoryStyle} >
                <h2 id="layout">Layout</h2>
                {/* Table of contents */}
                <section id="layout_table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                    <Link href="#layout_???">???</Link>
                    {/* Back */}
                    <div style={backToTopWrapperStyle}>
                        <Link href={'#table_of_contents'}>Back to Top</Link>
                    </div>
                </section>

                {/* ADD COMPONENTSHOWCASE HERE */}
                <hr />
            </article >
            {/* Utils */}
            < article style={componentsCategoryStyle} >
                <h2 id="utils">Utils</h2>
                {/* Table of contents */}
                <section id="utils_table_of_contents" style={{ display: "flex", flexDirection: "column" }}>
                    <Link href="#utils_???">???</Link>
                    {/* Back */}
                    <div style={backToTopWrapperStyle}>
                        <Link href={'#table_of_contents'}>Back to Top</Link>
                    </div>
                </section>

                {/* ADD COMPONENTSHOWCASE HERE */}
                <hr />
            </article >
        </>
    );
}
