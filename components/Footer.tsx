'use client'

import { Nabla, Roboto } from "next/font/google"
import Image from "next/image"
import Link from "next/link"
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

const FooterContact = ({
    platform,
    username,
    imgSrc,
    imgAlt,
    imgInverse = false,
    link = ""
}: {
    platform: string,
    username: string,
    imgSrc: string,
    imgAlt: string,
    imgInverse?: boolean,
    link?: string
}) => {
    if (link != "") {
        return (
            <Link href={link}>
                <div style={{
                    display: "flex",
                }}>
                    <span style={{
                        width: "100px",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px"
                    }}>
                        <Image src={imgSrc} alt={imgAlt} width={15} height={15} style={{
                            filter: imgInverse ? "invert(1)" : "none"
                        }}>
                        </Image>{platform}:
                    </span>
                    <span style={{ color: "lime" }}>
                        {username}
                    </span>
                </div>
            </Link>
        );
    } else {
        return (
            <div style={{
                display: "flex",
            }}>
                <span style={{
                    width: "100px",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px"
                }}>
                    <Image src={imgSrc} alt={imgAlt} width={15} height={15} style={{ filter: imgInverse ? "invert(1)" : "none" }}></Image>{platform}:
                </span>
                <span>
                    {username}
                </span>
            </div>
        );
    }
};

export const Footer = ({ }: {}) => {

    return (
        <footer style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            // height: "3rem",
            background: "linear-gradient(to bottom, rgba(var(--themeColor1), 0.1), rgba(var(--callout-rgb), 0.1))",
            borderTop: "1px solid rgba(var(--callout-border-rgb), 0.80)",
            padding: "10px",
        }}>
            <Link href="/sitemap">
                <h4 style={{ color: "lime" }}>
                    Sitemap
                </h4>
            </Link>
            <div style={{
                display: "flex",
                flexDirection: "column"
            }}>
                <FooterContact platform={"LINE ID"} username={"kueifengtung"} imgSrc={"/imgs/ui/line.svg"} imgAlt={"LINE"}></FooterContact>
                <FooterContact platform={"GitHub"} username={"omgitskuei"} imgSrc={"/imgs/ui/github.svg"} imgAlt={"GitHub"} imgInverse={true} link={"https://github.com/omgitskuei/"}></FooterContact>
                <FooterContact platform={"Discord"} username={"omgitskuei"} imgSrc={"/imgs/ui/discord.svg"} imgAlt={"Discord"}></FooterContact>
            </div>
            <div>
                <p>Copyright © 2026 Kuei Feng Tung.</p>
                <p>All Rights Reserved.</p>
            </div>
        </footer>
    )
}