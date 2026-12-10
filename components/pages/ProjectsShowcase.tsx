'use client'

import { useState } from "react";
import { Inter } from "next/font/google";

import Link from "next/link";

import { useI18n } from "@/components/Providers/I18nProvider";

import { MultiSrcImage } from "@/components/MultiSrcImage";

const inter = Inter({
    subsets: ["latin"]
});

export const PorjectsShowcase = ({
    // exampleFunction,
    // string = "false",
    // bool = false,
    // children
}: {
        // exampleFunction: Function,
        // string?: string,
        // bool?: boolean,
        // children: JSX.Element[] | JSX.Element
    }) => {

    const { i18n } = useI18n();
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const toggleTag = (tag: string) => {
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
        );
    };

    const ProjectCard = ({
        date,
        category,
        version,
        imgSrc,
        subtitle,
        title,
        description,
        tags,
        hrefLink,

    }: {
        date: string,
        category: string,
        version: string,
        imgSrc: {
            smallSrc: string,
            mediumSrc: string,
            largeSrc: string,
            fileType: string,
            fallbackSrc: string
        },
        subtitle: string,
        title: string,
        description: string,
        tags: string[],
        hrefLink: string,
    }) => {
        const categoryColorProductivity = "#CCFF00";
        const categoryColorGame = "#ff6624";
        const categoryColorOther = "cyan";
        let categoryColor = categoryColorOther;
        switch (category.charAt(1)) {
            case "1":
                categoryColor = categoryColorProductivity;
                break;
            case "2":
                categoryColor = categoryColorGame;
                break;
            case "3":
                categoryColor = categoryColorOther;
        }

        return (
            <section style={{
                background: "#14161B",
                padding: "0px",
                display: "flex", flexDirection: "column", gap: "0px",
                maxWidth: "90vw"
            }}>
                {/* First row */}
                <div style={{
                    border: "1px solid #2D313C",
                    padding: "0.7rem 1rem",
                    display: "flex", justifyContent: "space-between", alignItems: "center"
                }}>
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                        <span className={`${inter.className}`}
                            style={{
                                fontSize: "0.9rem"
                            }}>
                            [{date}]
                        </span>
                        <span className={`${inter.className}`}
                            style={{
                                fontSize: "0.9rem",
                                color: "#8E95A5",
                            }}>
                            // Version {version}
                        </span>
                    </div>
                    <div className={`${inter.className}`}
                        style={{
                            background: categoryColor,
                            padding: "0.3rem 0.7rem",
                            color: "black",
                            fontSize: "0.9rem",
                            textTransform: "uppercase"
                        }}>
                        {category}
                    </div>
                </div>
                {/* Image */}
                <div style={{
                    background: "#0D0E11",
                    borderLeft: "1px solid #2D313C",
                    borderRight: "1px solid #2D313C",
                    display: "flex",
                    justifyContent: "center",
                }}>
                    <MultiSrcImage
                        multisizeSrc={{
                            smallSrc: imgSrc.smallSrc,
                            mediumSrc: imgSrc.mediumSrc,
                            largeSrc: imgSrc.largeSrc,
                            fileType: imgSrc.fileType,
                        }}
                        fallbackSrc={imgSrc.fallbackSrc}>
                    </MultiSrcImage>
                </div>
                {/* Project details */}
                <div style={{
                    borderTop: "1px solid #2D313C",
                    borderLeft: "1px solid #2D313C",
                    borderRight: "1px solid #2D313C",
                    padding: "0.7rem 1rem",
                }}>
                    {/* Subtitle */}
                    <div style={{
                        marginTop: "0.3rem",
                        marginBottom: "0.3rem",
                    }}>
                        <span className={`${inter.className}`}
                            style={{
                                textTransform: "uppercase",
                                fontSize: "0.9rem",
                                color: "#8E95A5",
                            }}>
                            {subtitle}
                        </span>
                    </div>
                    {/* Title */}
                    <h3 className={`${inter.className}`}
                        style={{
                            textTransform: "uppercase",
                            fontSize: "1.8rem",
                            color: "white",
                            fontWeight: "800",
                            marginBottom: "0.7rem",
                        }}>
                        {title}
                    </h3>
                    {/* Description */}
                    <p className={`${inter.className}`}
                        style={{
                            color: "#8E95A5",
                            marginBottom: "1.2rem",
                            fontSize: "1.2rem"
                        }}>
                        {description}
                    </p>
                    {/* Tags */}
                    <div style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.5rem"
                    }}>
                        {
                            tags.map(tag => {
                                const isSelected = selectedTags.includes(tag);
                                return <button
                                    type="button"
                                    key={`${title}_${version}_${tag}`}
                                    onClick={() => toggleTag(tag)}
                                    style={{
                                        border: "1px solid #2D313C",
                                        padding: "0.3rem 0.5rem",
                                        backgroundColor: isSelected ? "#7DF08A" : "#0D0E11",
                                        color: isSelected ? "#0B0F0C" : "#FFFFFF",
                                        fontSize: "1.2rem",
                                        cursor: "pointer"
                                    }}>
                                    {tag}
                                </button>
                            })
                        }
                    </div>
                </div>
                {/* Navigate */}
                <div style={{
                    border: "1px solid #2D313C",
                }}>
                    <Link href={hrefLink}
                        style={{
                            padding: "0.7rem 1rem",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            textTransform: "uppercase",
                        }}>
                        <span style={{
                            color: categoryColor,
                            fontSize: "1.2rem"
                        }}>
                            {i18n.projectsShowcase.inspectBuild}
                        </span>
                        <span style={{
                            color: categoryColor,
                            fontSize: "1.2rem",
                            fontWeight: "bolder"
                        }}>
                            ↗
                        </span>
                    </Link>
                </div>
            </section>
        )
    };

    return (
        <section id="projects"
            style={{
                marginInline: "auto",
                maxWidth: "72rem",
                paddingInline: "1.5rem",
                paddingBlock: "4rem",

            }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 600, color: "#FFFFFF" }}>Projects</h2>

            <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
            }}>
                <h3>React Web webapps</h3>
                {/* Calculator 2026 */}
                <ProjectCard
                    date={"2026"}
                    category={i18n.pages.home.projectsShowcase.react.webapps.calculator.category}
                    version={"1.0"}
                    imgSrc={{
                        smallSrc: "/home/calculator_v1.gif",
                        mediumSrc: "/home/calculator_v1.gif",
                        largeSrc: "/home/calculator_v1.gif",
                        fileType: "image/gif",
                        fallbackSrc: "/home/calculator_v1.gif",
                    }}
                    subtitle={i18n.pages.home.projectsShowcase.react.webapps.calculator.subtitle}
                    title={i18n.pages.home.projectsShowcase.react.webapps.calculator.title}
                    description={i18n.pages.home.projectsShowcase.react.webapps.calculator.description}
                    tags={["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"]}
                    hrefLink={"professional/projects/react/webapps/calculator"}>
                </ProjectCard>

                {/* Dice Roll 2026 */}
                <ProjectCard
                    date={"2026"}
                    category={i18n.pages.home.projectsShowcase.react.webapps.diceroll.category}
                    version={"1.0"}
                    imgSrc={{
                        smallSrc: "/home/diceroll_v1.gif",
                        mediumSrc: "/home/diceroll_v1.gif",
                        largeSrc: "/home/diceroll_v1.gif",
                        fileType: "image/gif",
                        fallbackSrc: "/home/diceroll_v1.gif",
                    }}
                    subtitle={i18n.pages.home.projectsShowcase.react.webapps.diceroll.subtitle}
                    title={i18n.pages.home.projectsShowcase.react.webapps.diceroll.title}
                    description={i18n.pages.home.projectsShowcase.react.webapps.diceroll.description}
                    tags={["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"]}
                    hrefLink={"professional/projects/react/webapps/diceroll"}>
                </ProjectCard>

                {/* Terminal (2026) */}
                <ProjectCard
                    date={"2026"}
                    category={i18n.pages.home.projectsShowcase.react.webapps.terminal.category}
                    version={"1.0"}
                    imgSrc={{
                        smallSrc: "/home/terminal_v1_small.gif",
                        mediumSrc: "/home/terminal_v1_medium.gif",
                        largeSrc: "/home/terminal_v1.gif",
                        fileType: "image/gif",
                        fallbackSrc: "/home/terminal_v1.gif",
                    }}
                    subtitle={i18n.pages.home.projectsShowcase.react.webapps.terminal.subtitle}
                    title={i18n.pages.home.projectsShowcase.react.webapps.terminal.title}
                    description={i18n.pages.home.projectsShowcase.react.webapps.terminal.description}
                    tags={["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"]}
                    hrefLink={"professional/projects/react/webapps/terminal"}>
                </ProjectCard>

                {/* Tic tac toe (2026) */}
                <ProjectCard
                    date={"2026"}
                    category={i18n.pages.home.projectsShowcase.react.webapps.tictactoe.category}
                    version={"1.0"}
                    imgSrc={{
                        smallSrc: "/home/tictactoe_v1.gif",
                        mediumSrc: "/home/tictactoe_v1.gif",
                        largeSrc: "/home/tictactoe_v1.gif",
                        fileType: "image/gif",
                        fallbackSrc: "/home/tictactoe_v1.gif",
                    }}
                    subtitle={i18n.pages.home.projectsShowcase.react.webapps.tictactoe.subtitle}
                    title={i18n.pages.home.projectsShowcase.react.webapps.tictactoe.title}
                    description={i18n.pages.home.projectsShowcase.react.webapps.tictactoe.description}
                    tags={["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"]}
                    hrefLink={"professional/projects/react/webapps/tictactoe"}>
                </ProjectCard>

                {/* To-do list (2026) */}
                <ProjectCard
                    date={"2026"}
                    category={i18n.pages.home.projectsShowcase.react.webapps.todolist.category}
                    version={"1.0"}
                    imgSrc={{
                        smallSrc: "/home/todolist_v1_small.gif",
                        mediumSrc: "/home/todolist_v1.gif",
                        largeSrc: "/home/todolist_v1.gif",
                        fileType: "image/gif",
                        fallbackSrc: "/home/todolist_v1.gif",
                    }}
                    subtitle={i18n.pages.home.projectsShowcase.react.webapps.todolist.subtitle}
                    title={i18n.pages.home.projectsShowcase.react.webapps.todolist.title}
                    description={i18n.pages.home.projectsShowcase.react.webapps.todolist.description}
                    tags={["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"]}
                    hrefLink={"professional/projects/react/webapps/todolist"}>
                </ProjectCard>
            </div>
            <div>
            </div>
        </section>
    )
}