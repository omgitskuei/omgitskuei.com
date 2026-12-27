import type { Metadata } from "next";
// import { Inter, Roboto, Nabla } from "next/font/google";
import styles from "./page.module.css";
import '@/app/globals.css'
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { LanguagePreferencesDialog } from "@/components/i18n/LanguagePreferencesDialog";
import { I18nProvider } from "@/components/Providers/I18nProvider";
import { Footer } from "@/components/Footer";

// const inter = Inter({
//     subsets: ["latin"]
// });
// const nabla = Nabla({
//     weight: "400",
//     subsets: ["latin"]
// });
// const roboto = Roboto({
//     weight: '400',
//     subsets: ['latin'],
// });

export const metadata: Metadata = {
    title: "omgitsKuei",
    description: "Home to Kuei-Feng Tung",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {



    return (
        <I18nProvider>
            <html lang="en">
                <body style={{ padding: "2px " }}>
                    {/* Navbar */}
                    <Navbar></Navbar>
                    {/* Main */}
                    <main className={styles.main}>
                        <section style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            width: "99vw",
                            // border: "1px solid blue"
                        }}>
                            {children}
                        </section>
                    </main>
                    {/* Footer */}
                    <Footer></Footer>
                </body>
            </html>
        </I18nProvider>
    );
};


