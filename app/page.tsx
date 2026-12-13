
import styles from "./page.module.css";

import { Clock } from "@/components/Clock";
import { HalftonePulse, PulsePreset } from "@/components/HalftonePulse";
import Link from "next/link";
import Image from "next/image";
import { ProjectsShowcase } from "@/components/pages/ProjectsShowcase";
import { Marquee } from "@/components/pages/Marquee";
import { ExpandableBox } from "@/components/ExpandableBox";

export default function Page() {

    const halftonePulseWave: PulsePreset = "corners";

    return (
        <>
            <article style={{ width: "90vw", minHeight: "100vh", backgroundColor: "#0B0F0C", color: "#F4F4F5" }}>
                {/* Hero */}
                <section style={{
                    position: "relative",
                    minHeight: "75vh",
                    overflow: "hidden",
                }}>
                    <div style={{
                        pointerEvents: "none",
                        position: "absolute",
                        inset: 0,
                        zIndex: 0,
                    }}>
                        <HalftonePulse wave={halftonePulseWave} />
                    </div>

                    <div style={{
                        position: "relative",
                        zIndex: 1,
                        marginInline: "auto",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: "0.7rem",
                        minHeight: "75vh",
                        minWidth: "80vw",
                        paddingInline: "1.5rem",
                        paddingBlock: "3rem",
                        // border: "1px red solid"
                    }}>
                        {/* FAQ navigation */}
                        <header style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "right",
                        }}>
                            <nav style={{
                                display: "flex", gap: "1.2rem",
                                backgroundColor: "#0B0F0C",
                                padding: "5px 10px",
                            }}>
                                <Link href="/professional" style={{ fontSize: "0.9rem", color: "white", }}>
                                    Professional
                                </Link>
                                <Link href="/afterhours" style={{ fontSize: "0.9rem", color: "white", }}>
                                    <i>After-hours</i>
                                </Link>
                            </nav>
                        </header>
                        <br />

                        <div style={{
                            marginBlock: "auto",
                            maxWidth: "60rem",
                            padding: "2rem",
                            backgroundColor: "rgba(11, 15, 12, 0.75)",
                            backdropFilter: "blur(3px)",
                            borderRadius: "1rem",
                            border: "none",
                            // border: "1px solid red",
                        }}>
                            <p style={{
                                marginBottom: "0.5rem",
                                fontFamily: "monospace",
                                fontSize: "0.75rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.1em",
                                color: "rgba(110, 231, 183, 0.9)",
                            }}>
                                <Clock></Clock>
                            </p>
                            <h1 style={{
                                fontSize: "2rem",
                                fontWeight: 600,
                                // lineHeight: 1.15,
                                letterSpacing: "-0.025em",
                                color: "#FFFFFF",
                            }}>
                                {`[ FULLSTACK ENGINEER • KUEI-FENG TUNG (CHRIS) ]`}
                            </h1>
                            <p style={{
                                marginTop: "1rem",
                                fontSize: "1rem",
                                lineHeight: 1.625,
                                color: "#D4D4D8",
                            }}>
                                Full-stack software engineer with deep <span style={{ color: "#6ee7b7e6", fontWeight: "800" }}>Fintech</span> experience,
                                building secure, high-uptime systems using <span style={{ color: "#6ee7b7e6", fontWeight: "800" }}>Spring</span>, <span style={{ color: "#6ee7b7e6", fontWeight: "800" }}>Next.js</span>, <span style={{ color: "#6ee7b7e6", fontWeight: "800" }}>SQL</span>, and <span style={{ color: "#6ee7b7e6", fontWeight: "800" }}>React</span>.
                                I partner with <span style={{ color: "#6ee7b7e6", fontWeight: "800" }}>global and local Agile teams</span> to ship scalable, maintainable software. <br />
                                Let’s connect.
                            </p>
                            <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                                <Link href="/professional"
                                    style={{
                                        borderRadius: "0.5rem",
                                        backgroundColor: "#75ff85",
                                        paddingInline: "1rem",
                                        paddingBlock: "0.625rem",
                                        fontSize: "0.875rem",
                                        // fontWeight: 800,
                                        color: "#0B0F0C",
                                        textAlign: "center",
                                    }}>
                                    _about
                                </Link>
                                <Link href="/professional/projects"
                                    style={{
                                        borderRadius: "0.5rem",
                                        backgroundColor: "#faf172",
                                        paddingInline: "1rem",
                                        paddingBlock: "0.625rem",
                                        fontSize: "0.875rem",
                                        // fontWeight: 800,
                                        color: "#0B0F0C",
                                        textAlign: "center",
                                    }}>
                                    _projects
                                </Link>
                                <Link href="/professional/resume"
                                    style={{
                                        borderRadius: "0.5rem",
                                        backgroundColor: "#fdad6b",
                                        paddingInline: "1rem",
                                        paddingBlock: "0.625rem",
                                        fontSize: "0.875rem",
                                        // fontWeight: 800,
                                        color: "#0B0F0C",
                                        textAlign: "center",
                                    }}>
                                    _resume
                                </Link>
                                <Link href="/professional/contact"
                                    style={{
                                        borderRadius: "0.5rem",
                                        backgroundColor: "#6eedfd",
                                        paddingInline: "1rem",
                                        paddingBlock: "0.625rem",
                                        fontSize: "0.875rem",
                                        // fontWeight: 800,
                                        color: "#0B0F0C",
                                        textAlign: "center",
                                    }}>
                                    _contact
                                </Link>
                                <Link href="https://github.com/omgitskuei"
                                    style={{
                                        borderRadius: "0.5rem",
                                        backgroundColor: "#f479ff",
                                        paddingInline: "1rem",
                                        paddingBlock: "0.625rem",
                                        fontSize: "0.875rem",
                                        color: "#0B0F0C",
                                        // padding: "0.7rem 1rem",
                                        // display: "flex", justifyContent: "space-between", alignItems: "center",
                                        // textTransform: "uppercase",
                                    }}>
                                    _github ↗
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                <hr />
                {/* Tech Stack Marquee and Details */}
                <section style={{
                    background: "#14161B",
                    padding: "0px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                    alignItems: "center",
                    paddingTop: "3rem",
                    paddingBottom: "3rem",
                }}>
                    <h2>Tech Stack</h2>
                    {/* Marquee */}
                    <Marquee></Marquee>
                    {/* Details */}
                    <div style={{
                        width: "90%",
                        // minWidth: "70%",
                        // border: "red 1px solid"
                    }}>
                        <ExpandableBox header={"Database"}>
                            <div>
                                <ul style={{
                                    listStylePosition: "inside",
                                }}>
                                    <li>SQL</li>
                                    <li>Neon</li>
                                    <li>Postgres</li>
                                    <li>SQLite</li>
                                    <li>Stored Procedure</li>
                                    <li>IBM Db2</li>
                                    <li>Informix</li>
                                    <li>H2</li>
                                    <li>ElasticSearch</li>
                                    <li>Microsoft SQL Server</li>
                                    <li>T-SQL</li>
                                </ul>
                            </div>
                        </ExpandableBox>
                        <br />

                        <ExpandableBox header={"Frontend"}>
                            <div>
                                <ul>
                                    <li>HTML</li>
                                    <li>CSS</li>
                                    <li>JavaScript</li>
                                    <li>TypeScript</li>
                                    <li>React 19</li>
                                    <li>Next.js 15, App Router</li>
                                    <li>LocalStorage API</li>
                                    <li>Vue 3</li>
                                    <li>Google Material UI (MUI)</li>
                                    <li>JSP</li>
                                    <li>JSTL</li>
                                    <li>EL</li>
                                    <li>Thymeleaf</li>
                                    <li>Vue 2</li>
                                    <li>Bootstrap</li>
                                    <li>jQuery</li>
                                    <li>Prototype JS</li>
                                    <li>Cookies</li>
                                </ul>
                            </div>
                        </ExpandableBox>
                        <br />

                        <ExpandableBox header={"Backend"}>
                            <div>
                                <ul>
                                    <li>Express.js</li>
                                    <li>Node.js</li>
                                    <li>Fetch API</li>
                                    <li>Java 16</li>
                                    <li>Spring Boot</li>
                                    <li>Spring Security</li>
                                    <li>Spring Data JPA</li>
                                    <li>Spring gRPC</li>
                                    <li>Spring Actuator</li>
                                    <li>SpringDoc OpenAPI</li>
                                    <li>gRPC</li>
                                    <li>Apollo GraphQL</li>
                                    <li>Java 8</li>
                                    <li>Spring MVC</li>
                                    <li>Swagger UI</li>
                                    <li>AJAX</li>
                                </ul>
                            </div>
                        </ExpandableBox>
                        <br />

                        <ExpandableBox header={"Tooling"}>
                            <div>
                                <ul>
                                    <li>Vite</li>
                                    <li>npm</li>
                                    <li>nvm</li>
                                    <li>VSCode</li>
                                    <li>Spring Tools for Eclipse</li>
                                    <li>JUnit</li>
                                    <li>Intellij (Community)</li>
                                    <li>Selenium</li>
                                    <li>Maven</li>
                                    <li>Ant</li>
                                    <li>Eclipse</li>
                                </ul>
                            </div>
                        </ExpandableBox>
                        <br />

                        <ExpandableBox header={"Concept"}>
                            <div>
                                <ul>
                                    <li>RESTful API</li>
                                </ul>
                            </div>
                        </ExpandableBox>
                        <br />
                    </div>
                </section>
                <hr />
                {/* Projects Showcase & See all projects */}
                <section id="projects"
                    style={{
                        // background: "#14161B",
                        padding: "3rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                        alignItems: "center",
                        paddingTop: "3rem",
                        paddingBottom: "3rem",
                    }}>
                    <h2 style={{ fontSize: "1.5rem", fontWeight: 600, color: "#FFFFFF" }}>Projects</h2>
                    {/* Projects Showcase */}
                    <ProjectsShowcase></ProjectsShowcase>
                    {/* TODO - add See all ^ */}

                </section>
                {/* <hr /> */}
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
