import Link from "next/link";
// import styles from "./page.module.css";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export default function Page() {
    return (
        <>
            <Breadcrumbs
                items={[
                    {
                        label: "After hours",
                        href: "/afterhours"
                    },
                ]}></Breadcrumbs>

            <Link href="/afterhours/videogames" style={{ color: "inherit", textDecoration: "none" }}>
                Video Games
            </Link>
            <Link href="/afterhours/woodworking" style={{ color: "inherit", textDecoration: "none" }}>
                Woodworking
            </Link>
        </>
    );
}
