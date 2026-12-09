'use client'

import { Breadcrumbs } from "@/components/Breadcrumbs";

// import styles from "./page.module.css";
import { I18nWrapperProjectBreakdown } from "@/components/pages/professional/projects/react/webapps/todolist/I18nWrapperProjectBreakdown";
import TodoList from "@/components/pages/professional/projects/react/webapps/todolist/TodoList";


export default function Page() {










    return (
        <>
            {/* Breadcrumbs */}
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
                    {
                        label: "To-Do List",
                        href: "/professional/projects/react/webapps/todolist"
                    },
                ]}>
            </Breadcrumbs>
            {/* Header */}
            <h1>To-Do List</h1>
            {/* Project breakdown */}
            <I18nWrapperProjectBreakdown />

            <TodoList></TodoList>
        </>
    );
}
