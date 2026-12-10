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
                    {
                        label: "Woodworking",
                        href: "/afterhours/woodworking"
                    },
                ]}>
            </Breadcrumbs>
        </>
    );
}
