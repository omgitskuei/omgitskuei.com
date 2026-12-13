'use client'

import { Nabla, Roboto } from "next/font/google"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react";
import { LanguagePreferencesDialog } from "./i18n/LanguagePreferencesDialog";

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

    const [showNav, setShowNav] = useState<boolean>(false);
    const [showSettings, setShowSettings] = useState<boolean>(false);

    const NavbarItem = ({
        hrefLink,
        imgSrc,
        label,
    }: {
        hrefLink: string,
        imgSrc: string,
        label: string,
    }) => {
        return (
            <Link href={hrefLink}>
                <h2 className={roboto.className}
                    style={Style.navbarItem}>
                    <Image src={imgSrc} alt={label}
                        width={30} height={30}
                        style={{ filter: "var(--button_filter)" }}>
                    </Image>
                    {label}
                </h2>
            </Link>
        )
    };

    return (
        <nav style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            position: "fixed",
            width: "100%",
            height: "3rem",
            zIndex: "10",
            background: "linear-gradient(to bottom, rgba(var(--themeColor1), 0.1), rgba(var(--callout-rgb), 0.1))",
            borderRadius: "0px",
            borderBottom: "1px solid rgba(var(--callout-border-rgb), 0.80)",
            backgroundClip: "padding-box",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            paddingLeft: "0px",
            paddingRight: "20px",
            inset: "0 0 auto",
        }}>
            {/* Logo */}
            {/* <Link href="/" style={{ color: "black", backgroundColor: "lightgrey", marginLeft: "20px", padding: "10px 7px" }}> */}
                {/* <Image src={"/imgs/logo/icon_website_black.png"} alt={"Notes"} width={100} height={70} style={{ background: "rgb(50, 205, 50)" }}></Image> */}
                {/* Kuei-Feng Tung */}
            {/* </Link> */}
            <div></div>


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
                    // fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
                }} />

        </nav>
    )
}