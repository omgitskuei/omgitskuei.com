import Link from "next/link"

import styles from "./footer.module.css";

export const Footer = ({ }: {}) => {

    return (
        <div className={styles.footerWrapper}>
            <footer className={styles.footerRWD}>
                {/* Sitemap */}
                <div className={styles.sitemap}>
                    <Link href="/sitemap"
                        style={{
                            color: `light-dark(#000000, #ffffff)`,
                            cursor: "pointer",
                            fontSize: "1rem",
                            fontWeight: "bold",
                        }}>
                        <span style={{
                            color: "lime", display: "inline-flex", alignItems: "center", gap: "6px"
                        }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="9" y="3" width="6" height="6" rx="1" />
                                <rect x="3" y="15" width="6" height="6" rx="1" />
                                <rect x="15" y="15" width="6" height="6" rx="1" />
                                <path d="M12 9v3M6 15v-3h12v3" />
                            </svg>
                        </span>
                        &nbsp;
                        {"Sitemap"}
                    </Link>
                </div>
                {/* Copyright */}
                <div className={styles.copyright}>
                    <p>Copyright © 2027 Kuei-Feng Tung (Chris)</p>
                    <p>All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    )
}
