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
                <ProjectBreakdown projectName={i18n.pages.professional.projects.react.webapps.calculator.I18nWrapperProjectBreakdown.title}
                    createDate="2026/12/06"
                    updateDate="2026/12/06"
                    technologyUsed={[
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "TypeScript",
                        "React",
                        "Next.js",
                    ]}
                    goal={i18n.pages.professional.projects.react.webapps.calculator.I18nWrapperProjectBreakdown.goal}
                    summary={i18n.pages.professional.projects.react.webapps.calculator.I18nWrapperProjectBreakdown.summary}
                    scope={i18n.pages.professional.projects.react.webapps.calculator.I18nWrapperProjectBreakdown.scope}
                    limitations={i18n.pages.professional.projects.react.webapps.calculator.I18nWrapperProjectBreakdown.limitations}>
                </ProjectBreakdown>
            </section>
    )
}