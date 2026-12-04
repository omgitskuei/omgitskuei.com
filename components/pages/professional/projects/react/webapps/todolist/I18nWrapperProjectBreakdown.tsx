'use client'

import { ProjectBreakdown } from "@/components/ProjectBreakdown";
import { useI18n } from "@/components/Providers/I18nProvider";

export const I18nWrapperProjectBreakdown = ({

} : {

}) => {
    const { i18n } = useI18n();

    return (
        <section style={{
                marginLeft: "10%", marginRight: "10%", alignSelf: "stretch",
            }}>
                <ProjectBreakdown projectName={i18n.pages.professional.projects.react.webapps.todolist.I18nWrapperProjectBreakdown.title}
                    createDate="2026/07/16"
                    updateDate="2026/07/23"
                    technologyUsed={[
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "TypeScript",
                        "React",
                        "Next.js",
                        "Web APIs: Window.localStorage"
                    ]}
                    goal={i18n.pages.professional.projects.react.webapps.todolist.I18nWrapperProjectBreakdown.goal}
                    summary={i18n.pages.professional.projects.react.webapps.todolist.I18nWrapperProjectBreakdown.summary}
                    scope={i18n.pages.professional.projects.react.webapps.todolist.I18nWrapperProjectBreakdown.scope}
                    limitations={i18n.pages.professional.projects.react.webapps.todolist.I18nWrapperProjectBreakdown.limitations}>
                </ProjectBreakdown>
            </section>
    )
}