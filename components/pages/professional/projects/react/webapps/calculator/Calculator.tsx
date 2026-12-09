'use client'

import styles from "./page.module.css";

import { useI18n } from "@/components/Providers/I18nProvider";
import { useState } from "react";

// Internal operator -> what the button shows
const OPERATORS = {
    "+": "+",
    "-": "-",
    "*": "x",
    "/": "÷"
} as const;
type Operator = keyof typeof OPERATORS;

// The maximum number of digits to display.
const MAX_DIGITS = 12;

// Performs the calculation for two numbers and an operator
function calculate(a: number, b: number, operator: Operator): number {
    switch (operator) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b; // dividing by 0 gives Infinity (or NaN), shown as "Error"
    }
}

// Turns a result into display text. Rounding to 12 significant digits hides floating point noise (0.1 + 0.2 would otherwise show 0.30000000000000004).
function formatNumber(value: number): string {
    if (!Number.isFinite(value)) return "Error";
    return String(parseFloat(value.toPrecision(MAX_DIGITS)));
}

/**
 * A simple calculator that supports +, -, *, /, and decimal points.
 * It does not support parentheses or operator precedence.
 */
export const Calculator = ({
    // exampleFunction,
    // string = "false",
    // bool = false,
    // children
}: {
        // exampleFunction: Function,
        // string?: string,
        // bool?: boolean,
        // children: JSX.Element[] | JSX.Element
    }) => {

    const [display, setDisplay] = useState<string>("0");
    const [previous, setPrevious] = useState<number | null>(null);   // the number typed before the operator
    const [operator, setOperator] = useState<Operator | null>(null);
    const [overwrite, setOverwrite] = useState<boolean>(false);      // true: the next digit starts a new number
    const [showInstructions, setShowInstructions] = useState<boolean>(false);

    // Clears the display and resets the calculator state
    const clear = () => {
        setDisplay("0");
        setPrevious(null);
        setOperator(null);
        setOverwrite(false);
    };

    // Pressing a digit button adds it to the display, or starts a new number if overwrite is true
    const pressDigit = (token: string) => {
        const startsNew = overwrite || display === "Error";
        if (token === ".") {
            if (startsNew) {
                setDisplay("0.");
            } else if (!display.includes(".")) {
                setDisplay(display + ".");
            }
        } else if (startsNew || display === "0") {
            setDisplay(token);
        } else if (display.replace(/[-.]/g, "").length < MAX_DIGITS) {
            setDisplay(display + token);
        }
        setOverwrite(false);
    };

    // Pressing an operator button either sets the operator or finishes the pending calculation first
    const pressOperator = (next: Operator) => {
        if (display === "Error") {
            return;
        }
        // 2 + 3 + ... : finish the pending calculation first, then continue with its result
        if (operator && previous !== null && !overwrite) {
            const result = formatNumber(calculate(previous, Number(display), operator));
            setDisplay(result);
            // If the result is "Error", reset previous and operator to null, and set overwrite to true
            if (result === "Error") {
                setPrevious(null);
                setOperator(null);
                setOverwrite(true);
                return;
            }
            setPrevious(Number(result));
        } else {
            setPrevious(Number(display));
        }
        setOperator(next);
        setOverwrite(true);
    };

    // Pressing "=" finishes the pending calculation, if any
    const pressEquals = () => {
        if (!operator || previous === null || display === "Error") {
            return;
        }
        setDisplay(formatNumber(calculate(previous, Number(display), operator)));
        setPrevious(null);
        setOperator(null);
        setOverwrite(true);
    };

    const { i18n } = useI18n();

    return (
        <div className={styles.calculator}>
            {/* Instructions */}
            <button type="button"
                style={{
                    width: "2rem", height: "2rem",
                    display: !showInstructions ? "block" : "none",
                    cursor: "pointer"
                }}
                onClick={() => {
                    setShowInstructions(true);
                }}>
                ?
            </button>
            <div style={{
                display: showInstructions ? "block" : "none",
                cursor: "pointer"
            }}
                onClick={() => {
                    setShowInstructions(false);
                }}
                className={styles.instructions}>
                <p>{i18n.pages.professional.projects.react.webapps.calculator.calculator.instructions}</p>
            </div>
            {/* Display */}
            <div className={styles.screen}>
                {/* Pending calculation, e.g. "12 +" */}
                <div className={styles.expression}>
                    {previous !== null && operator ? `${formatNumber(previous)} ${OPERATORS[operator]}` : ""}
                </div>
                <output className={styles.display}>
                    {display}
                </output>
            </div>
            {/* Buttons */}
            <div className={styles.keys}>
                {/* Row 1 */}
                <button key={"C"}
                    type="button"
                    onClick={() => clear()}
                    className={[
                        styles.key,
                        styles.wide,
                    ].filter(Boolean).join(" ")}>
                    C
                </button>
                <button key={"*"}
                    type="button"
                    onClick={() => pressOperator("*")}
                    className={[
                        styles.key,
                        styles.operator,
                    ].filter(Boolean).join(" ")}
                    style={{
                        color: "#CCFF00",
                        fontWeight: "800",
                        fontSize: "1.1rem"
                    }}>
                    ⨉
                </button>
                <button key={"/"}
                    type="button"
                    onClick={() => pressOperator("/")}
                    className={[
                        styles.key,
                        styles.operator,
                    ].filter(Boolean).join(" ")}
                    style={{
                        color: "#ff6624",
                        fontWeight: "800",
                        fontSize: "1.2rem"
                    }}>
                    /
                </button>
                {/* Row 2 */}
                <button key={"7"}
                    type="button"
                    onClick={() => pressDigit("7")}
                    className={styles.key}>
                    7
                </button>
                <button key={"8"}
                    type="button"
                    onClick={() => pressDigit("8")}
                    className={styles.key}>
                    8
                </button>
                <button key={"9"}
                    type="button"
                    onClick={() => pressDigit("9")}
                    className={styles.key}>
                    9
                </button>
                <button key={"+"}
                    type="button"
                    onClick={() => pressOperator("+")}
                    className={[
                        styles.key,
                        styles.operator,
                        styles.long
                    ].filter(Boolean).join(" ")}
                    style={{
                        color: "cyan",
                        fontSize: "2rem"
                    }}>
                    +
                </button>
                {/* Row 3 */}
                <button key={"4"}
                    type="button"
                    onClick={() => pressDigit("4")}
                    className={styles.key}>
                    4
                </button>
                <button key={"5"}
                    type="button"
                    onClick={() => pressDigit("5")}
                    className={styles.key}>
                    5
                </button>
                <button key={"6"}
                    type="button"
                    onClick={() => pressDigit("6")}
                    className={styles.key}>
                    6
                </button>
                {/* Row 4 */}
                <button key={"1"}
                    type="button"
                    onClick={() => pressDigit("1")}
                    className={styles.key}>
                    1
                </button>
                <button key={"2"}
                    type="button"
                    onClick={() => pressDigit("2")}
                    className={styles.key}>
                    2
                </button>
                <button key={"3"}
                    type="button"
                    onClick={() => pressDigit("3")}
                    className={styles.key}>
                    3
                </button>
                <button key={"-"}
                    type="button"
                    onClick={() => pressOperator("-")}
                    className={[
                        styles.key,
                        styles.operator,
                        styles.long
                    ].filter(Boolean).join(" ")}
                    style={{
                        fontSize: "2.4rem"
                    }}>
                    -
                </button>
                {/* Row 5 */}
                <button key={"0"}
                    type="button"
                    onClick={() => pressDigit("0")}
                    className={[
                        styles.key,
                        styles.wide
                    ].filter(Boolean).join(" ")}>
                    0
                </button>
                <button key={"="}
                    type="button"
                    onClick={() => pressEquals()}
                    className={[
                        styles.key,
                        styles.equals,
                    ].filter(Boolean).join(" ")}>
                    =
                </button>
            </div>
        </div>
    )
}