'use client'

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ExpandableBox } from "@/components/ExpandableBox";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import webappDicerollPreview from "@/public/professional/projects/react/webapps/diceroll/preview.png";
import webappTerminalPreview from "@/public/professional/projects/react/webapps/terminal/preview.png";
import webappTictactoePreview from "@/public/professional/projects/react/webapps/tictactoe/preview.png";
import webappTodolistPreview from "@/public/professional/projects/react/webapps/todolist/preview.png";

export default function Page() {
    // Constants
    const gameTileSize = 200;

    const FilterSet = ({
        header,
        type,
        options,
    }: {
        header: string,
        type: "radio" | "checkbox",
        options: {
            label: string,
            value: string
        }[]
    }) => {
        return (
            <fieldset style={{ display: "flex", gap: "10px", padding: "16px 10px", flexWrap: "wrap" }}>
                <legend style={{ paddingLeft: "5px", paddingRight: "5px" }}>{header}</legend>
                {
                    options.map((option) => {
                        const optionKey = `fieldset_${header.toLowerCase()}_${type}_${option.value}`;
                        const name = `fieldset_${header.toLowerCase()}`;
                        return (
                            <div key={optionKey} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                <input type={type} name={name} id={optionKey} value={option.value} />
                                <label htmlFor={optionKey}>{option.label}</label>
                            </div>
                        );
                    })
                }
            </fieldset>
        );
    };


    return (
        <>
            <Breadcrumbs separator="/"
                items={[
                    {
                        label: "Professional",
                        href: "/professional"
                    },
                    {
                        label: "Projects",
                        href: "/professional/projects"
                    },
                    {
                        label: "React",
                        href: "/professional/projects/react"
                    },
                    {
                        label: "Web Apps",
                        href: "/professional/projects/react/webapps"
                    },
                ]}>
            </Breadcrumbs>
            <h1>Web Apps</h1>
            {/* Filter */}
            <section style={{
                // width: "80%",
                marginTop: "10px",
                alignSelf: "stretch", marginLeft: "10%", marginRight: "10%",
            }}>
                <ExpandableBox header={"Filter"}
                    defaultIsOpen={true}>
                    <form action="">
                        {/* Category (multiple choices) */}
                        <FilterSet header={"Category"}
                            type={"checkbox"}
                            options={[
                                {
                                    label: "Utilities",
                                    value: "utilities"
                                },
                                {
                                    label: "Social",
                                    value: "social"
                                },
                                {
                                    label: "Shopping",
                                    value: "shopping"
                                },
                                {
                                    label: "Art",
                                    value: "art"
                                },
                                {
                                    label: "Music",
                                    value: "music"
                                },
                                {
                                    label: "Health",
                                    value: "health"
                                },
                                {
                                    label: "Fitness",
                                    value: "fitness"
                                },
                                {
                                    label: "Entertainment",
                                    value: "entertainment"
                                },
                                {
                                    label: "Education",
                                    value: "education"
                                },
                                {
                                    label: "Finance",
                                    value: "finance"
                                }
                            ]}>
                        </FilterSet>
                        <br />
                        {/* Year (multiple choices) */}
                        <FilterSet header={"Year"}
                            type={"checkbox"}
                            options={[
                                {
                                    label: "2026",
                                    value: "2026"
                                },
                                {
                                    label: "2027",
                                    value: "2027"
                                },
                            ]}>
                        </FilterSet>
                        <br />
                        {/* Sort (single choices) */}
                        <FilterSet header={"Sort"} type={"radio"} options={[
                            {
                                label: "Year",
                                value: "year"
                            },
                            {
                                label: "Difficulty",
                                value: "difficulty"
                            },
                            {
                                label: "Name",
                                value: "name"
                            }
                        ]}>
                        </FilterSet>
                        <br />
                        {/* Search, Clear buttons */}
                        <div style={{
                            marginTop: "5px",
                            display: "flex", gap: "26px", justifyContent: "space-between"
                        }}>
                            <button style={{
                                flexGrow: "1",
                                height: "32px"
                            }}
                                onClick={() => {
                                    alert("Work in progress. Thank you for your understanding.");
                                }}>
                                Search
                            </button>
                            <button type={"reset"} style={{
                                flexGrow: "1",
                                height: "26px"
                            }}>
                                Clear
                            </button>
                        </div>
                    </form>
                </ExpandableBox>
            </section>

            {/* TODO Search results */}



        </>
    );
}
