'use client'

import { useI18n } from "@/components/Providers/I18nProvider";
import { ExpandableBox } from "../ExpandableBox";
import { MarqueeSpeedControl } from "./MarqueeSpeedControl";
import { MarqueeDisplay, SpeedPreset } from "./MarqueeDisplay";
import { useState } from "react";

type TechStackItem = {
    category: string,
    name: string,
    color: string
};

const colorDatabase = "#ef7afa";
const colorFrontend = "#74efff";
const colorBackend = "#77fd87";
const colorTooling = "#faf170";
const colorConcept = "#ffb477";
const defaultSpeed = "normal";
const btnHeight = "28px";

const fullTechStack: TechStackItem[] = [
    { category: "database", name: "SQL", color: colorDatabase },
    { category: "concept", name: "RESTful API", color: colorConcept },
    { category: "frontend", name: "HTML", color: colorFrontend },
    { category: "frontend", name: "CSS", color: colorFrontend },
    { category: "frontend", name: "JavaScript", color: colorFrontend },
    { category: "frontend", name: "TypeScript", color: colorFrontend },
    { category: "frontend", name: "React 19", color: colorFrontend },
    { category: "frontend", name: "Next.js 15, App Router", color: colorFrontend },
    { category: "backend", name: "Express.js", color: colorBackend },
    { category: "backend", name: "Node.js", color: colorBackend },
    { category: "tooling", name: "Vite", color: colorTooling },
    { category: "database", name: "Neon", color: colorDatabase },
    { category: "database", name: "Postgres", color: colorDatabase },
    { category: "database", name: "SQLite", color: colorDatabase },
    { category: "tooling", name: "npm", color: colorTooling },
    { category: "tooling", name: "nvm", color: colorTooling },
    { category: "backend", name: "Fetch API", color: colorBackend },
    { category: "frontend", name: "LocalStorage API", color: colorFrontend },
    { category: "tooling", name: "VSCode", color: colorTooling },
    { category: "tooling", name: "Spring Tools for Eclipse", color: colorTooling },

    { category: "backend", name: "Java 16", color: colorBackend },
    { category: "backend", name: "Spring Boot", color: colorBackend },
    { category: "backend", name: "Spring Security", color: colorBackend },
    { category: "backend", name: "Spring Data JPA", color: colorBackend },
    { category: "backend", name: "Spring gRPC", color: colorBackend },
    { category: "backend", name: "Spring Actuator", color: colorBackend },
    { category: "backend", name: "SpringDoc OpenAPI", color: colorBackend },
    { category: "frontend", name: "Vue 3", color: colorFrontend },
    { category: "frontend", name: "Google Material UI (MUI)", color: colorFrontend },
    { category: "tooling", name: "JUnit", color: colorTooling },
    { category: "database", name: "Stored Procedure", color: colorDatabase },
    { category: "database", name: "IBM Db2", color: colorDatabase },
    { category: "database", name: "Informix", color: colorDatabase },
    { category: "database", name: "H2", color: colorDatabase },
    { category: "backend", name: "gRPC", color: colorBackend },
    { category: "database", name: "ElasticSearch", color: colorDatabase },
    { category: "backend", name: "Apollo GraphQL", color: colorBackend },
    { category: "tooling", name: "Intellij (Community)", color: colorTooling },

    { category: "tooling", name: "Selenium", color: colorTooling },
    { category: "backend", name: "Java 8", color: colorBackend },
    { category: "tooling", name: "Maven", color: colorTooling },
    { category: "backend", name: "Spring MVC", color: colorBackend },
    { category: "frontend", name: "JSP", color: colorFrontend },
    { category: "frontend", name: "JSTL", color: colorFrontend },
    { category: "frontend", name: "EL", color: colorFrontend },
    { category: "frontend", name: "Thymeleaf", color: colorFrontend },
    { category: "tooling", name: "Ant", color: colorTooling },
    { category: "backend", name: "Swagger UI", color: colorBackend },
    { category: "database", name: "Microsoft SQL Server", color: colorDatabase },
    { category: "database", name: "T-SQL", color: colorDatabase },
    { category: "frontend", name: "Vue 2", color: colorFrontend },
    { category: "frontend", name: "Bootstrap", color: colorFrontend },
    { category: "frontend", name: "jQuery", color: colorFrontend },
    { category: "frontend", name: "Prototype JS", color: colorFrontend },
    { category: "backend", name: "AJAX", color: colorBackend },
    { category: "frontend", name: "Cookies", color: colorFrontend },
    { category: "tooling", name: "Eclipse", color: colorTooling },
];

export const TechStackShowcase = ({ }: {}) => {

    const { i18n } = useI18n();

    const [speed, setSpeed] = useState<SpeedPreset>(defaultSpeed);
    // Note this paused handles clicking the Pause button on the controls only
    // The MarqueeDisplay itself also has a pause that fires for onMouseOver, onFocus events
    const [paused, setPaused] = useState<boolean>(false);

    return (
        <section style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "2rem",
            width: "100%",
            // border: "1px solid red",
        }}>
            <article style={{
                // border: "1px solid red",
                width: "100%",
                maxWidth: "100vw"
            }}>
                {/* Marquee Categories link and Speed control panel */}
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    flexWrap: "wrap",
                    alignItems: "start",
                    gap: "2rem",
                    paddingTop: "1rem",
                    paddingBottom: "2rem",
                    fontSize: "0.875rem",
                    // border: "1px solid red"
                }}>
                    <div style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "0.5rem",
                    }}
                        aria-label="Category legend">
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
                            border: `1px solid ${colorDatabase}55`,
                            backgroundColor: `${colorDatabase}18`,
                            color: `${colorDatabase}`,
                            fontWeight: 500,
                            height: btnHeight
                        }}
                            onClick={(btn) => {
                                // TODO expand or highlight the Database section
                            }}>
                            {/* <span aria-hidden="true"
                                style={{
                                    width: "0.45rem",
                                    height: "0.45rem",
                                    borderRadius: "50%",
                                    backgroundColor: `${colorDatabase}`,
                                }}>
                            </span> */}
                            {i18n.pages.home.marquee.database}
                        </button>
                        {/* Frontend */}
                        <button style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            padding: "0.2rem 0.6rem",
                            borderRadius: "10px",
                            border: `1px solid ${colorFrontend}55`,
                            backgroundColor: `${colorFrontend}18`,
                            color: `${colorFrontend}`,
                            fontWeight: 500,
                            height: btnHeight
                        }}
                            onClick={(btn) => {
                                // TODO expand or highlight the Frontend section
                            }}>
                            {/* <span aria-hidden="true"
                                style={{
                                    width: "0.45rem",
                                    height: "0.45rem",
                                    borderRadius: "50%",
                                    backgroundColor: `${colorFrontend}`,
                                }}>
                            </span> */}
                            {i18n.pages.home.marquee.frontend}
                        </button>
                        {/* Backend */}
                        <button style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            padding: "0.2rem 0.6rem",
                            borderRadius: "10px",
                            border: `1px solid ${colorBackend}55`,
                            backgroundColor: `${colorBackend}18`,
                            color: `${colorBackend}`,
                            fontWeight: 500,
                            height: btnHeight
                        }}
                            onClick={(btn) => {
                                // TODO expand or highlight the Backend section
                            }}>
                            {/* <span aria-hidden="true"
                                style={{
                                    width: "0.45rem",
                                    height: "0.45rem",
                                    borderRadius: "50%",
                                    backgroundColor: `${colorBackend}`,
                                }}>
                            </span> */}
                            {i18n.pages.home.marquee.backend}
                        </button>
                        {/* Tooling */}
                        <button style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            padding: "0.2rem 0.6rem",
                            borderRadius: "10px",
                            border: `1px solid ${colorTooling}55`,
                            backgroundColor: `${colorTooling}18`,
                            color: `${colorTooling}`,
                            fontWeight: 500,
                            height: btnHeight
                        }}
                            onClick={(btn) => {
                                // TODO expand or highlight the Tooling section
                            }}>
                            {/* <span aria-hidden="true"
                                style={{
                                    width: "0.45rem",
                                    height: "0.45rem",
                                    borderRadius: "50%",
                                    backgroundColor: `${colorTooling}`,
                                }}>
                            </span> */}
                            {i18n.pages.home.marquee.tooling}
                        </button>
                        {/* Concept */}
                        <button style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            padding: "0.2rem 0.6rem",
                            borderRadius: "10px",
                            border: `1px solid ${colorConcept}55`,
                            backgroundColor: `${colorConcept}18`,
                            color: `${colorConcept}`,
                            fontWeight: 500,
                            height: btnHeight
                        }}
                            onClick={(btn) => {
                                // TODO expand or highlight the Concept section
                            }}>
                            {/* <span aria-hidden="true"
                                style={{
                                    width: "0.45rem",
                                    height: "0.45rem",
                                    borderRadius: "50%",
                                    backgroundColor: `${colorConcept}`,
                                }}>
                            </span> */}
                            {i18n.pages.home.marquee.concept}
                        </button>
                    </div>
                    <MarqueeSpeedControl speed={speed}
                        setSpeed={setSpeed}
                        paused={paused} setPaused={setPaused}>
                    </MarqueeSpeedControl>
                </div>




                {/* Marquee Display */}
                <MarqueeDisplay separator={" • "}
                    ariaLabel={"Marquee of Tech stack"}
                    items={fullTechStack}
                    speed={speed}
                    paused={paused}>
                </MarqueeDisplay>
            </article>
            {/* Tech stack Details */}
            <article style={{
                width: "90%",
            }}>
                <ExpandableBox header={"Database"}>
                    <div>
                        <ul>
                            {
                                fullTechStack.filter((item) => item.category === "database")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>{item.name}</li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Frontend"}>
                    <div>
                        <ul>
                            {
                                fullTechStack.filter((item) => item.category === "frontend")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>{item.name}</li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Backend"}>
                    <div>
                        <ul>
                            {
                                fullTechStack.filter((item) => item.category === "backend")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>{item.name}</li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Tooling"}>
                    <div>
                        <ul>
                            {
                                fullTechStack.filter((item) => item.category === "tooling")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>{item.name}</li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Concept"}>
                    <div>
                        <ul>
                            {
                                fullTechStack.filter((item) => item.category === "concept")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>{item.name}</li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <br />
            </article>
        </section>
    )
}