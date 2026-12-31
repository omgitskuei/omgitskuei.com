'use client'

import { useI18n } from "@/components/Providers/I18nProvider";
import { ExpandableBox } from "../ExpandableBox";
import { MarqueeSpeedControl } from "./MarqueeSpeedControl";
import { MarqueeItem, MarqueeDisplay, SpeedPreset } from "./MarqueeDisplay";
import { useRef, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

type TechStackItem = {
    category: string,
    name: string,
    color: string,
    docsUrl: string,
    yoe: string, // years of experience
    years: number[]
};

const colorDatabase = "#ef7afa";
const colorFrontend = "#74efff";
const colorBackend = "#77fd87";
const colorTooling = "#faf170";
const colorConcept = "#ffb477";
const defaultSpeed = "normal";
const btnHeight = "28px";

const fullTechStack: TechStackItem[] = [
    {
        category: "database", name: "SQL", color: colorDatabase,
        docsUrl: "https://sqlzoo.net/wiki/SQL_Tutorial",
        yoe: "6",
        years: [2021, 2022, 2023, 2024, 2025, 2026]
    },
    {
        category: "concept", name: "RESTful API", color: colorConcept,
        docsUrl: "https://www.service-architecture.com/articles/web-services/representational-state-transfer-rest.html",
        yoe: "6",
        years: [2021, 2022, 2023, 2024, 2025, 2026]
    },
    {
        category: "frontend", name: "HTML", color: colorFrontend,
        docsUrl: "https://developer.mozilla.org/en-US/docs/Glossary/HTML",
        yoe: "6",
        years: [2021, 2022, 2023, 2024, 2025, 2026]
    },
    {
        category: "frontend", name: "CSS", color: colorFrontend,
        docsUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        yoe: "6",
        years: [2021, 2022, 2023, 2024, 2025, 2026]
    },
    {
        category: "frontend", name: "JavaScript", color: colorFrontend,
        docsUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        yoe: "6",
        years: [2021, 2022, 2023, 2024, 2025, 2026]
    },
    {
        category: "frontend", name: "TypeScript", color: colorFrontend,
        docsUrl: "https://www.typescriptlang.org/docs/",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "frontend", name: "React 19", color: colorFrontend,
        docsUrl: "https://react.dev/blog/2024/12/05/react-19",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "frontend", name: "Next.js 15", color: colorFrontend,
        docsUrl: "https://nextjs.org/docs/15",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "backend", name: "Express.js 5", color: colorBackend,
        docsUrl: "https://expressjs.com/en/5x/guide/routing/",
        yoe: "1",
        years: [2024]
    },
    {
        category: "backend", name: "Node.js", color: colorBackend,
        docsUrl: "https://nodejs.org/docs/latest/api/synopsis.html",
        yoe: "1",
        years: [2024]
    },
    {
        category: "tooling", name: "Vite", color: colorTooling,
        docsUrl: "https://vite.dev/guide/features",
        yoe: "2",
        years: [2025, 2026]
    },
    {
        category: "database", name: "Neon", color: colorDatabase,
        docsUrl: "https://neon.com/docs",
        yoe: "1",
        years: [2026]
    },
    {
        category: "database", name: "Postgres", color: colorDatabase,
        docsUrl: "https://www.postgresql.org/docs/19/index.html",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "database", name: "SQLite", color: colorDatabase,
        docsUrl: "https://www.sqlite.org/about.html",
        yoe: "1",
        years: [2024]
    },
    {
        category: "tooling", name: "npm", color: colorTooling,
        docsUrl: "https://docs.npmjs.com/",
        yoe: "2",
        years: [2024, 2025]
    },
    {
        category: "tooling", name: "nvm", color: colorTooling,
        docsUrl: "https://www.nvmnode.com/guide/usage.html",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "backend", name: "Fetch API", color: colorBackend,
        docsUrl: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "frontend", name: "LocalStorage API", color: colorFrontend,
        docsUrl: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
        yoe: "2",
        years: [2025, 2026]
    },
    {
        category: "tooling", name: "VSCode", color: colorTooling,
        docsUrl: "https://code.visualstudio.com/docs/getstarted/overview",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "tooling", name: "Spring Tools for Eclipse", color: colorTooling,
        docsUrl: "https://spring.io/tools#eclipse",
        yoe: "1",
        years: [2026]
    },

    {
        category: "backend", name: "Java 16", color: colorBackend,
        docsUrl: "https://docs.oracle.com/en/java/javase/16/language/java-language-changes.html#GUID-486A76FF-9A42-44AA-9668-5B53AA4AB2D2",
        yoe: "1",
        years: [2025]
    },
    {
        category: "backend", name: "Spring Boot", color: colorBackend,
        docsUrl: "https://docs.spring.io/spring-boot/documentation.html",
        yoe: "3",
        years: [2024, 2025, 2026]
    },
    {
        category: "backend", name: "Spring Security", color: colorBackend,
        docsUrl: "https://docs.spring.io/spring-security/reference/features/integrations/rest/http-service-client.html",
        yoe: "1",
        years: [2025]
    },
    {
        category: "backend", name: "Spring Data JPA", color: colorBackend,
        docsUrl: "https://docs.spring.io/spring-data/jpa/reference/repositories/core-concepts.html",
        yoe: "2",
        years: [2023, 2026]
    },
    {
        category: "backend", name: "Spring gRPC", color: colorBackend,
        docsUrl: "https://docs.spring.io/spring-grpc/reference/getting-started.html",
        yoe: "1",
        years: [2026]
    },
    {
        category: "backend", name: "Spring Actuator", color: colorBackend,
        docsUrl: "https://docs.spring.io/spring-boot/how-to/actuator.html",
        yoe: "1",
        years: [2026]
    },
    {
        category: "backend", name: "SpringDoc OpenAPI", color: colorBackend,
        docsUrl: "https://springdoc.org/getting-started.html",
        yoe: "1",
        years: [2026]
    },
    {
        category: "frontend", name: "Vue 3", color: colorFrontend,
        docsUrl: "https://vuejs.org/api/",
        yoe: "1",
        years: [2026]
    },
    {
        category: "frontend", name: "Google Material UI (MUI)", color: colorFrontend,
        docsUrl: "https://mui.com/components/",
        yoe: "1",
        years: [2023]
    },
    {
        category: "tooling", name: "JUnit", color: colorTooling,
        docsUrl: "https://docs.junit.org/5.5.0/user-guide/",
        yoe: "4",
        years: [2022, 2023, 2025, 2026]
    },
    {
        category: "database", name: "Stored Procedure", color: colorDatabase,
        docsUrl: "https://www.w3schools.com/sql/sql_stored_procedures.asp",
        yoe: "1",
        years: [2025]
    },
    {
        category: "database", name: "IBM Db2", color: colorDatabase,
        docsUrl: "https://troels.arvin.dk/db/rdbms/",
        yoe: "1",
        years: [2025]
    },
    {
        category: "database", name: "Informix", color: colorDatabase,
        docsUrl: "https://troels.arvin.dk/db/rdbms/",
        yoe: "1",
        years: [2026]
    },
    {
        category: "database", name: "H2", color: colorDatabase,
        docsUrl: "https://www.h2database.com/html/features.html",
        yoe: "1",
        years: [2026]
    },
    {
        category: "backend", name: "gRPC", color: colorBackend,
        docsUrl: "https://grpc.io/docs/guides/",
        yoe: "1",
        years: [2026]
    },
    {
        category: "database", name: "ElasticSearch", color: colorDatabase,
        docsUrl: "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions",
        yoe: "1",
        years: [2026]
    },
    {
        category: "backend", name: "Apollo GraphQL", color: colorBackend,
        docsUrl: "https://www.apollographql.com/docs/react",
        yoe: "1",
        years: [2025]
    },
    {
        category: "tooling", name: "Intellij IDEA", color: colorTooling,
        docsUrl: "https://www.jetbrains.com/idea/",
        yoe: "1",
        years: [2026]
    },

    {
        category: "tooling", name: "Selenium", color: colorTooling,
        docsUrl: "https://www.selenium.dev/documentation/",
        yoe: "1",
        years: [2022]
    },
    {
        category: "backend", name: "Java 8", color: colorBackend,
        docsUrl: "https://docs.oracle.com/javase/8/docs/api/allclasses-noframe.html",
        yoe: "3",
        years: [2021, 2022, 2023]
    },
    {
        category: "tooling", name: "Maven", color: colorTooling,
        docsUrl: "https://maven.apache.org/guides/getting-started/",
        yoe: "5",
        years: [2021, 2022, 2023, 2025, 2026]
    },
    {
        category: "backend", name: "Spring MVC", color: colorBackend,
        docsUrl: "https://docs.spring.io/spring-framework/reference/web/webmvc.html",
        yoe: "3",
        years: [2021, 2022, 2023]
    },
    {
        category: "frontend", name: "JSP", color: colorFrontend,
        docsUrl: "https://docs.spring.io/spring-framework/reference/web/webmvc-view/mvc-jsp.html",
        yoe: "3",
        years: [2020, 2021, 2022]
    },
    {
        category: "frontend", name: "JSTL", color: colorFrontend,
        docsUrl: "https://docs.spring.io/spring-framework/reference/web/webmvc-view/mvc-jsp.html",
        yoe: "3",
        years: [2020, 2021, 2022]
    },
    {
        category: "frontend", name: "Expression Language", color: colorFrontend,
        docsUrl: "https://docs.oracle.com/javaee/6/tutorial/doc/gjddd.html",
        yoe: "3",
        years: [2020, 2021, 2022]
    },
    {
        category: "frontend", name: "Thymeleaf", color: colorFrontend,
        docsUrl: "https://www.thymeleaf.org/documentation.html",
        yoe: "1",
        years: [2022]
    },
    {
        category: "tooling", name: "Ant", color: colorTooling,
        docsUrl: "https://ant.apache.org/manual/tutorial-writing-tasks.html",
        yoe: "1",
        years: [2023]
    },
    {
        category: "backend", name: "Swagger UI", color: colorBackend,
        docsUrl: "https://swagger.io/docs/open-source-tools/swagger-ui/usage/installation/",
        yoe: "1",
        years: [2022]
    },
    {
        category: "database", name: "Microsoft SQL Server", color: colorDatabase,
        docsUrl: "https://learn.microsoft.com/en-us/sql/?view=sql-server-ver17",
        yoe: "3",
        years: [2020, 2021, 2022]
    },
    {
        category: "frontend", name: "Vue 2", color: colorFrontend,
        docsUrl: "https://v2.vuejs.org/v2/guide/",
        yoe: "1",
        years: [2020]
    },
    {
        category: "frontend", name: "Bootstrap", color: colorFrontend,
        docsUrl: "https://getbootstrap.com/docs/4.1/getting-started/introduction/",
        yoe: "1",
        years: [2020]
    },
    {
        category: "frontend", name: "jQuery", color: colorFrontend,
        docsUrl: "https://api.jquery.com/",
        yoe: "1",
        years: [2021]
    },
    {
        category: "frontend", name: "Prototype JS", color: colorFrontend,
        docsUrl: "http://api.prototypejs.org/",
        yoe: "1",
        years: [2020]
    },
    {
        category: "backend", name: "AJAX", color: colorBackend,
        docsUrl: "https://api.jquery.com/jQuery.ajax/",
        yoe: "1",
        years: [2021]
    },
    {
        category: "frontend", name: "Cookies", color: colorFrontend,
        docsUrl: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies",
        yoe: "1",
        years: [2022]
    },
    {
        category: "tooling", name: "Eclipse", color: colorTooling,
        docsUrl: "https://download.eclipse.org/eclipse/downloads/",
        yoe: "4",
        years: [2020, 2021, 2022, 2024]
    },
];

const marqueeTexts: MarqueeItem[] = fullTechStack.map((item) => ({
    color: item.color,
    text: item.name,
}));

export const TechStackShowcase = ({ }: {}) => {

    const { i18n } = useI18n();

    const [speed, setSpeed] = useState<SpeedPreset>(defaultSpeed);
    // Note this paused handles clicking the Pause button on the controls only
    // The MarqueeDisplay itself also has a pause that fires for onMouseOver, onFocus events
    const [paused, setPaused] = useState<boolean>(false);

    // const [expandDatabase, setExpandDatabase] = useState<boolean>(false);
    const detailsDialogRef = useRef<HTMLDialogElement>(null);

    const closeDialog = () => detailsDialogRef.current?.close();

    const categoryLinkStyle = {
        display: "flex",
        alignItems: "center",
        gap: "0.35rem",
        padding: "0.2rem 0.6rem",
        borderRadius: "10px",
        fontWeight: 500,
    };






    const [selectedItem, setSelectedItem] = useState<TechStackItem | null>(null);

    const openItemDialog = (item: TechStackItem) => {
        setSelectedItem(item);
        detailsDialogRef.current?.showModal();
    };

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
                        <span style={{ opacity: 0.90, marginRight: "0.25rem" }}>
                            {i18n.pages.home.marquee.categories}:
                        </span>
                        {/* Database */}
                        <Link style={{
                            ...categoryLinkStyle,
                            ...{
                                border: `1px solid ${colorDatabase}55`,
                                backgroundColor: `${colorDatabase}18`,
                                color: `${colorDatabase}`,
                                height: btnHeight
                            }
                        }}
                            href={"#techStackExpandDatabase"}>
                            {i18n.pages.home.marquee.database}
                        </Link>
                        {/* Frontend */}
                        <Link style={{
                            ...categoryLinkStyle,
                            ...{
                                border: `1px solid ${colorFrontend}55`,
                                backgroundColor: `${colorFrontend}18`,
                                color: `${colorFrontend}`,
                                height: btnHeight
                            }
                        }}
                            href={"#techStackExpandFrontend"}>
                            {i18n.pages.home.marquee.frontend}
                        </Link>
                        {/* Backend */}
                        <Link style={{
                            ...categoryLinkStyle,
                            ...{
                                border: `1px solid ${colorBackend}55`,
                                backgroundColor: `${colorBackend}18`,
                                color: `${colorBackend}`,
                                height: btnHeight
                            }
                        }}
                            href={"#techStackExpandBackend"}>
                            {i18n.pages.home.marquee.backend}
                        </Link>
                        {/* Tooling */}
                        <Link style={{
                            ...categoryLinkStyle,
                            ...{
                                border: `1px solid ${colorTooling}55`,
                                backgroundColor: `${colorTooling}18`,
                                color: `${colorTooling}`,
                                height: btnHeight
                            }
                        }}
                            href={"#techStackExpandTooling"}>
                            {i18n.pages.home.marquee.tooling}
                        </Link>
                        {/* Concept */}
                        <Link style={{
                            ...categoryLinkStyle,
                            ...{
                                border: `1px solid ${colorConcept}55`,
                                backgroundColor: `${colorConcept}18`,
                                color: `${colorConcept}`,
                                height: btnHeight
                            }
                        }}
                            href={"#techStackExpandConcept"}>
                            {i18n.pages.home.marquee.concept}
                        </Link>
                    </div>
                    <MarqueeSpeedControl speed={speed}
                        setSpeed={setSpeed}
                        paused={paused} setPaused={setPaused}>
                    </MarqueeSpeedControl>
                </div>
                {/* Marquee Display */}
                <MarqueeDisplay separator={" • "}
                    ariaLabel={"Marquee of Tech stack"}
                    items={marqueeTexts}
                    speed={speed}
                    paused={paused}>
                </MarqueeDisplay>
            </article>
            {/* Tech stack Details */}
            <dialog ref={detailsDialogRef}
                aria-labelledby="techstack-details-dialog-title"
                onClick={(e) => {
                    if (e.target === detailsDialogRef.current) {
                        closeDialog();
                    }
                }}
                style={{
                    border: "2px solid grey",
                    borderRadius: "5px",
                    width: "clamp(300px, 70vw, 1100px)", /* min, preferred, max */
                    padding: "0px",
                }}>
                {/* Dialog top row */}
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}>
                    <h2 id="techstack-details-dialog-title"
                        style={{
                            marginLeft: "0.5rem",
                            fontSize: "1.1rem",
                            fontWeight: "normal",
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}>
                        <span style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "1rem",
                            height: "1rem",
                            borderRadius: "50%",
                            backgroundColor: "#393c42",
                            lineHeight: 1,
                            filter: "hue-rotate(-70deg)",
                        }}>
                            🔍
                        </span>
                        {
                            selectedItem ? selectedItem.name : "Tech stack details"
                        }
                    </h2>
                    {/* Close button */}
                    <button type="button"
                        onClick={() => {
                            detailsDialogRef.current?.close();
                        }}
                        className="language-dialog-close-btn" // For css :hover color change effect
                        style={{
                            display: "grid",
                            placeItems: "center",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            width: "2rem",
                            height: "2rem",
                        }}
                        aria-label={i18n.pages.home.techstackShowcase.techstackDetailsDialog.labelCancel}>
                        {/* X in SVG */}
                        {<svg viewBox="0 0 24 24"
                            width="1.25rem"
                            height="1.25rem"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>}
                    </button>
                </div>
                <hr style={{
                    backgroundColor: "grey",
                    border: "none",
                    height: "1px",
                }} />
                {/* Contents of Details */}
                {
                    selectedItem && (
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "1rem",
                            padding: "1.5rem 2.1rem",
                            // border: "1px solid #ccc",
                            backgroundColor: "#0B0F0C",
                        }}>
                            {/* ------------------------- TODO ------------------------- */}
                            <p>Docs: <span style={{ color: selectedItem.color }}>{selectedItem.docsUrl}</span></p>
                            <p>Years of experience: {selectedItem.yoe}</p>
                            <p>Years: {selectedItem.years.join(", ")}</p>
                            <div style={{
                                display: "flex",
                                flexDirection: "row",
                                gap: "1rem",
                                justifyContent: "space-evenly"
                            }}>
                                <button type="button" onClick={closeDialog} style={{
                                    height: "2.5rem",
                                    flexGrow: "1",
                                    fontSize: "1rem",
                                    background: "#0B0F0C",
                                    borderRadius: "5px",
                                    border: "1px solid grey",
                                    color: "white",
                                    maxWidth: "30vw"
                                }}>
                                    Close
                                </button>
                            </div>
                        </div>
                    )
                }
            </dialog>

            <article style={{ width: "90%" }}>
                <ExpandableBox
                    header={"Database"}
                    id={"techStackExpandDatabase"}
                    defaultIsOpen={true}
                >
                    <div>
                        <ul className={styles.techStackExpandRWDList}>
                            {
                                fullTechStack
                                    .filter((item) => item.category === "database")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>
                                            <button
                                                type="button"
                                                style={{ padding: "0px", border: "none", background: "none" }}
                                                aria-label={`Details for ${item.name}`}
                                                aria-haspopup="dialog"
                                                onClick={() => openItemDialog(item)}
                                            >
                                                🔍
                                            </button>{" "}
                                            {item.name}
                                        </li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Frontend"} id={"techStackExpandFrontend"} defaultIsOpen={true}>
                    <div>
                        <ul className={styles.techStackExpandRWDList}>
                            {
                                fullTechStack
                                    .filter((item) => item.category === "frontend")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>
                                            <button
                                                type="button"
                                                style={{ padding: "0px", border: "none", background: "none" }}
                                                aria-label={`Details for ${item.name}`}
                                                aria-haspopup="dialog"
                                                onClick={() => openItemDialog(item)}
                                            >
                                                🔍
                                            </button>{" "}
                                            {item.name}
                                        </li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Backend"} id={"techStackExpandBackend"} defaultIsOpen={true}>
                    <div>
                        <ul className={styles.techStackExpandRWDList}>
                            {
                                fullTechStack
                                    .filter((item) => item.category === "backend")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>
                                            <button
                                                type="button"
                                                style={{ padding: "0px", border: "none", background: "none" }}
                                                aria-label={`Details for ${item.name}`}
                                                aria-haspopup="dialog"
                                                onClick={() => openItemDialog(item)}
                                            >
                                                🔍
                                            </button>{" "}
                                            {item.name}
                                        </li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Tooling"} id={"techStackExpandTooling"} defaultIsOpen={true}>
                    <div>
                        <ul className={styles.techStackExpandRWDList}>
                            {
                                fullTechStack
                                    .filter((item) => item.category === "tooling")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>
                                            <button
                                                type="button"
                                                style={{ padding: "0px", border: "none", background: "none" }}
                                                aria-label={`Details for ${item.name}`}
                                                aria-haspopup="dialog"
                                                onClick={() => openItemDialog(item)}
                                            >
                                                🔍
                                            </button>{" "}
                                            {item.name}
                                        </li>
                                    ))
                            }
                        </ul>
                    </div>
                </ExpandableBox>
                <ExpandableBox header={"Concept"} id={"techStackExpandConcept"} defaultIsOpen={true}>
                    <div>
                        <ul className={styles.techStackExpandRWDList}>
                            {
                                fullTechStack
                                    .filter((item) => item.category === "concept")
                                    .map((item) => (
                                        <li key={`techstack_database_${item.name}`}>
                                            <button
                                                type="button"
                                                style={{ padding: "0px", border: "none", background: "none" }}
                                                aria-label={`Details for ${item.name}`}
                                                aria-haspopup="dialog"
                                                onClick={() => openItemDialog(item)}
                                            >
                                                🔍
                                            </button>{" "}
                                            {item.name}
                                        </li>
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