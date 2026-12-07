
import styles from "./page.module.css";

import { Clock } from "@/components/Clock";
import { HalftonePulse, PulsePreset } from "@/components/HalftonePulse";
import Link from "next/link";
import Image from "next/image";

export default function Page() {

    const halftonePulseWave: PulsePreset = "corners";

    return (
        <>
            <article style={{ minHeight: "100vh", backgroundColor: "#0B0F0C", color: "#F4F4F5" }}>
                <section style={{
                    position: "relative",
                    minHeight: "75vh",
                    overflow: "hidden",
                    borderBottom: "1px solid rgba(52, 211, 153, 0.15)",
                }}>
                    <div style={{
                        pointerEvents: "none",
                        position: "absolute",
                        inset: 0,
                        zIndex: 0,
                    }}>
                        <HalftonePulse wave="corners" />
                    </div>

                    <div style={{
                        position: "relative",
                        zIndex: 1,
                        marginInline: "auto",
                        display: "flex",
                        minHeight: "75vh",
                        minWidth: "80vw",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        paddingInline: "1.5rem",
                        paddingBlock: "3rem",
                        // border: "1px red solid"
                    }}>
                        <header style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}>
                            <span style={{
                                fontFamily: "monospace",
                                fontSize: "0.875rem",
                                letterSpacing: "0.08em",
                                color: "#6EE7B7",
                            }}>
                                DEV_LAB // SHOWCASE
                            </span>
                            <nav style={{ display: "flex", gap: "1.5rem", fontSize: "0.875rem", color: "#D4D4D8" }}>
                                <a href="#projects" style={{ color: "inherit", textDecoration: "none" }}>
                                    Projects
                                </a>
                                <Link href="/terminal" style={{ color: "inherit", textDecoration: "none" }}>
                                    Terminal
                                </Link>
                            </nav>
                        </header>

                        <div
                            style={{
                                marginBlock: "auto",
                                maxWidth: "42rem",
                                borderRadius: "1rem",
                                border: "none",
                                backgroundColor: "rgba(11, 15, 12, 0.75)",
                                padding: "2rem",
                                backdropFilter: "blur(3px)",
                            }}
                        >
                            <p
                                style={{
                                    marginBottom: "0.5rem",
                                    fontFamily: "monospace",
                                    fontSize: "0.75rem",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.1em",
                                    color: "rgba(110, 231, 183, 0.9)",
                                }}
                            >
                                React • TypeScript • i18n
                            </p>
                            <h1
                                style={{
                                    fontSize: "2.5rem",
                                    fontWeight: 600,
                                    lineHeight: 1.15,
                                    letterSpacing: "-0.025em",
                                    color: "#FFFFFF",
                                }}
                            >
                                Interactive utilities &amp; tactile UI experiments.
                            </h1>
                            <p
                                style={{
                                    marginTop: "1rem",
                                    fontSize: "1rem",
                                    lineHeight: 1.625,
                                    color: "#D4D4D8",
                                }}
                            >
                                A collection of focused web tools—from a command terminal and task list to
                                classic games—backed by a custom 30 FPS canvas halftone field.
                            </p>
                            <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                                <a
                                    href="#projects"
                                    style={{
                                        borderRadius: "0.5rem",
                                        backgroundColor: "#7DF08A",
                                        paddingInline: "1rem",
                                        paddingBlock: "0.625rem",
                                        fontSize: "0.875rem",
                                        fontWeight: 500,
                                        color: "#0B0F0C",
                                        textDecoration: "none",
                                    }}
                                >
                                    Browse Projects
                                </a>
                                <Link
                                    href="/tictactoe"
                                    style={{
                                        borderRadius: "0.5rem",
                                        border: "1px solid #3F3F46",
                                        backgroundColor: "rgba(24, 24, 27, 0.8)",
                                        paddingInline: "1rem",
                                        paddingBlock: "0.625rem",
                                        fontSize: "0.875rem",
                                        fontWeight: 500,
                                        color: "#F4F4F5",
                                        textDecoration: "none",
                                    }}
                                >
                                    Play Tic-Tac-Toe
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="projects"
                    style={{
                        marginInline: "auto",
                        maxWidth: "72rem",
                        paddingInline: "1.5rem",
                        paddingBlock: "4rem"
                    }}>
                    <h2 style={{ fontSize: "1.5rem", fontWeight: 600, color: "#FFFFFF" }}>Projects</h2>

                    <div>
                        <h3>React Web apps</h3>
                        {/* Calculator 2026 */}
                        <div>
                            <Image src={"/imgs/companies/dofe-logo.png"} alt={"dofe"} width={300} height={300}></Image>
                            <h4>Calculator (2026)</h4>
                            <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#A1A1AA" }}>
                                This calculator implements basic arithmetic operations: addition, subtraction, multiplication, and division.
                            </p>
                            <Link href="professional/projects/react/webapps/calculator"
                                style={{
                                    color: "#F4F4F5",
                                }}>
                                Learn more
                            </Link>
                        </div>
                        {/* Dice Roll 2026 */}
                        <div>
                            <Image src={"/imgs/companies/dofe-logo.png"} alt={"dofe"} width={300} height={300}></Image>
                            <h4>Dice Roll (2026)</h4>
                            <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#A1A1AA" }}>
                                A lightweight web app that animates a 3D six-sided die using CSS transforms and rolls unbiased numbers via crypto.getRandomValues() with rejection sampling instead of Math.random().
                            </p>
                            <Link href="professional/projects/react/webapps/diceroll"
                                style={{
                                    color: "#F4F4F5",
                                }}>
                                Learn more
                            </Link>
                        </div>
                        {/* Terminal (2026) */}
                        <div>
                            <Image src={"/imgs/companies/dofe-logo.png"} alt={"dofe"} width={300} height={300}></Image>
                            <h4>Terminal (2026)</h4>
                            <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#A1A1AA" }}>
                                This interactive Shell Suite implements functional mock commands: cd, clear, help, login, ls, pwd, and redirect.
                            </p>
                            <Link href="professional/projects/react/webapps/terminal"
                                style={{
                                    color: "#F4F4F5",
                                }}>
                                Learn more
                            </Link>
                        </div>
                        {/* Tictactoe (2026) */}
                        <div>
                            <Image src={"/imgs/companies/dofe-logo.png"} alt={"dofe"} width={300} height={300}></Image>
                            <h4>Tic Tac Toe (2026)</h4>
                            <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#A1A1AA" }}>
                                Play against an artificial opponent in this game following the rules and gameplay loop of the original Tic-Tac-Toe game.
                            </p>
                            <Link href="professional/projects/react/webapps/tictactoe"
                                style={{
                                    color: "#F4F4F5",
                                }}>
                                Learn more
                            </Link>
                        </div>
                        {/* To-do list (2026) */}
                        <div>
                            <Image src={"/imgs/companies/dofe-logo.png"} alt={"dofe"} width={300} height={300}></Image>
                            <h4>To-do list (2026)</h4>
                            <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#A1A1AA" }}>
                                A to-do list webapp where users can manage lists of tasks, sort tasks, and the user data is saved offline persisting even after revisiting the website later.
                            </p>
                            <Link href="professional/projects/react/webapps/todolist"
                                style={{
                                    color: "#F4F4F5",
                                }}>
                                Learn more
                            </Link>
                        </div>
                    </div>
                    <div>
                    </div>
                </section>
            </article >




            {/* <article style={{
                paddingLeft: "10%",
                paddingRight: "10%",
            }}>
                <section style={{
                    display: "flex",
                    flexDirection: "row",
                }}>
                    <aside>


                        <section className="relative min-h-[70vh] overflow-hidden">
                            <div className="pointer-events-none absolute inset-0 z-0">
                                <HalftonePulse wave="corners" />
                            </div>

                            <div className="relative z-10 mx-auto max-w-5xl px-6 py-16">
                                <div className="max-w-xl rounded-xl bg-black/55 p-6 backdrop-blur-[2px]">
                                    <h1>Your Showcase Title</h1>
                                    <p>Intro copy and links stay in real DOM elements.</p>
                                    <a href="/projects">Explore projects</a>
                                </div>
                            </div>
                        </section>

                        <HalftonePulse wave={halftonePulseWave}></HalftonePulse>

                        <div style={{
                            // width: "min-content",
                            height: "min-content",
                            padding: "10px 7px",
                            backgroundColor: "#0B0F0C",
                            borderRadius: "5px",
                            border: "2px solid color-mix(in oklab, #0B0F0C, white 20%)",
                            color: "#7DF08A",
                            fontSize: "12px",
                        }}>
                            <Clock></Clock>
                        </div>

                </section>
            </article> */}
        </>
    );
}
