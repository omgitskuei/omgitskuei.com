import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Clock } from "@/components/Clock";
import { InputGroup } from "@/components/InputGroup";
import { MarqueeDisplay } from "@/components/pages/MarqueeDisplay";
import { ComponentShowcase } from "@/components/pages/professional/projects/react/ui/ComponentShowcase";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
    // Constants
    const gameTileSize = 200;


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
                <ComponentShowcase name={"MarqueeDisplay"}
                    year={"2026"}
                    description={"A marquee"}>
                    <MarqueeDisplay separator={" / "}
                        ariaLabel={"MarqueeDisplay"}
                        items={[{
                            category: "concept",
                            name: "Monday"
                        },
                        {
                            category: "database",
                            name: "Tuesday"
                        },
                        {
                            category: "tooling",
                            name: "Wednesday"
                        },
                        {
                            category: "backend",
                            name: "Thursday"
                        },
                        {
                            category: "frontend",
                            name: "Fridat"
                        },
                        ]}
                        speed={"slow"}
                        paused={false}>
                    </MarqueeDisplay>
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
