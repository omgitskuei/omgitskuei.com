'use client'

import { Nabla, Roboto } from "next/font/google"
// import Image from "next/image"
// import Link from "next/link"
import { LanguagePreferencesDialog } from "./i18n/LanguagePreferencesDialog";
import Link from "next/link";

const nabla = Nabla({
    weight: "400",
    subsets: ["latin"]
});
const roboto = Roboto({
    weight: '400',
    subsets: ['latin'],
});

const Style: { [key: string]: React.CSSProperties } = {
    navbarItem: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "5px"
    }
}

export const Navbar = ({ }: {}) => {

    return (
        <nav style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            minHeight: "3rem",
            background: "linear-gradient(to bottom, rgba(var(--themeColor1), 0.1), rgba(var(--callout-rgb), 0.1))",
            borderBottom: "1px solid rgba(var(--callout-border-rgb), 0.80)",
            paddingLeft: "10px",
            paddingRight: "10px",
        }}>
            {/* Logo */}
            {/* <Link href="/" style={{ color: "black", backgroundColor: "lightgrey", marginLeft: "20px", padding: "10px 7px" }}> */}
            {/* <Image src={"/imgs/logo/icon_website_black.png"} alt={"Notes"} width={100} height={70} style={{ background: "rgb(50, 205, 50)" }}></Image> */}
            {/* Kuei-Feng Tung */}
            {/* </Link> */}
            <Link href={"/"}
                style={{
                    // marginBottom: "0.5rem",
                    fontFamily: "monospace",
                    fontSize: "1.2rem",
                    // textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "rgba(110, 231, 183, 0.9)",
                    textDecorationLine: "underline overline"
                }}>
                OmgItsKuei
            </Link>
            {/* Language switch */}
            <LanguagePreferencesDialog options={[
                { value: "en-US", label: "English (US)" },
                { value: "zh-Hant", label: "繁体中文" },
                { value: "zh-Hans", label: "简体中文" }
            ]}
                languageButtonStyle={{
                    background: "none",
                    border: "none",
                    color: `light-dark(#000000, #ffffff)`,
                }} />

        </nav>
    )
}