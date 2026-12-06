import { Breadcrumbs } from "@/components/Breadcrumbs";
import { I18nWrapperProjectBreakdown } from "@/components/pages/professional/projects/react/webapps/tictactoe/I18nWrapperProjectBreakdown";
import TicTacToe from "@/components/pages/professional/projects/react/webapps/tictactoe/TicTacToe";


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
                        label: "Tic Tac Toe",
                        href: "/professional/projects/react/webapps/tictactoe"
                    },
                ]}>
            </Breadcrumbs>
            <h1>Tic Tac Toe</h1>

            <I18nWrapperProjectBreakdown></I18nWrapperProjectBreakdown>

            <section style={{ marginLeft: "10%", marginRight: "10%", alignSelf: "stretch" }}>
                <TicTacToe></TicTacToe>
            </section>
        </>
    );
}
