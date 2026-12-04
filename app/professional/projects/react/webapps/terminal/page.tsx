import RedactedTerminal from "@/components/pages/professional/projects/react/webapps/terminal/RedactedTerminal";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CSSProperties } from "react";
import { I18nWrapperProjectBreakdown } from "@/components/pages/professional/projects/react/webapps/terminal/I18nWrapperProjectBreakdown";

const style: CSSProperties | undefined = {
    boxSizing: "border-box",
    flex: "0 0 calc(50% - 8px)",
    border: "1px black solid"
};

export default function Page() {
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
                    {
                        label: "Terminal",
                        href: "/professional/projects/react/webapps/terminal"
                    },
                ]}>
            </Breadcrumbs>
            <h1>Terminal</h1>

            <I18nWrapperProjectBreakdown></I18nWrapperProjectBreakdown>

            <section style={{ marginLeft: "10%", marginRight: "10%", alignSelf: "stretch" }}>
                <RedactedTerminal></RedactedTerminal>
            </section>
        </>
    );
}
