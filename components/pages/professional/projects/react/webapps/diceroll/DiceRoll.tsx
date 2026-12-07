'use client'

import styles from "./page.module.css";

import { useI18n } from "@/components/Providers/I18nProvider";
import { useState } from "react";

// 1. Keep buffer and helper outside the component so they are allocated once
const byteBuffer = new Uint8Array(1);
const MAX_UNBIASED = 252;

function rollDie(): number {
    let value: number;
    do {
        crypto.getRandomValues(byteBuffer);
        value = byteBuffer[0];
    } while (value >= MAX_UNBIASED);

    return (value % 6) + 1;
}

// Target X/Y rotations to bring each face (1–6) to the front
const FACE_ROTATIONS: Record<number, { x: number; y: number }> = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 180, y: 0 },
};

// SVG pip coordinates on a 100x100 viewBox
const PIP_POSITIONS: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [[28, 28], [72, 72]],
    3: [[28, 28], [50, 50], [72, 72]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]],
    5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
    6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]],
};

const DieFaceSvg = ({ value }: { value: number }) => (
    <svg viewBox="0 0 100 100" className={styles.diesvg} aria-hidden="true">
        {PIP_POSITIONS[value].map(([cx, cy], idx) => (
            <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={10}
                fill={value === 1 || value === 4 ? "#dc2626" : "#1e293b"}
            />
        ))}
    </svg>
);

export const DiceRoll = () => {
    const { i18n } = useI18n();
    const [roll, setRoll] = useState<number>(() => rollDie());
    const [spinCount, setSpinCount] = useState<number>(0);

    const handleReroll = () => {
        setRoll(rollDie());
        setSpinCount((prev) => prev + 1);
    };

    // Add extra full 360° rotations on every click so repeated numbers still spin
    const target = FACE_ROTATIONS[roll];
    const extraTurns = spinCount * 720;
    const transformStyle = `rotateX(${target.x + extraTurns}deg) rotateY(${target.y + extraTurns}deg)`;

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "2rem",
            }}
        >
            {/* 3D Perspective Stage */}
            <div className={styles.dicescene} aria-label={`Die showing ${roll}`}>
                <div className={styles.dicecube} style={{ transform: transformStyle }}>
                    {[1, 2, 3, 4, 5, 6].map((face) => (
                        <div key={face} className={`${styles.diceface} ${styles[`face-${face}`]}`}>
                            <DieFaceSvg value={face} />
                        </div>
                    ))}
                </div>
            </div>

            <button type="button" onClick={handleReroll} className={styles.key}>
                {i18n.pages.professional.projects.react.webapps.diceroll.diceroll.reroll}
            </button>
        </div>
    );
};
