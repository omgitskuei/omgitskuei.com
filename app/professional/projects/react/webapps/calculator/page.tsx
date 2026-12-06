import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Calculator } from "@/components/pages/professional/projects/react/webapps/calculator/Calculator";
import { I18nWrapperProjectBreakdown } from "@/components/pages/professional/projects/react/webapps/calculator/I18nWrapperProjectBreakdown";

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
                        label: "Calculator",
                        href: "/professional/projects/react/webapps/calculator"
                    },
                ]}>
            </Breadcrumbs>
            <h1>Calculator</h1>
            <I18nWrapperProjectBreakdown></I18nWrapperProjectBreakdown>
            <section style={{
                marginLeft: "10%", marginRight: "10%", alignSelf: "stretch",
                display: "flex", justifyContent: "center"
            }}>
                <Calculator></Calculator>
            </section>
        </>
    );
}
