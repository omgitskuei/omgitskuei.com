'use client'

import { useEffect, useId, useRef, useState } from "react";

type LanguageOption = {
    value: string,
    label: string
}

export const LanguageButton = ({
    // exampleFunction,
    label = "Language",
    instructions = "Select your preferred display language.",
    labelSave = "Save",
    labelCancel = "Cancel",
    options,
    languageButtonStyle = {
        height: "min-content",
        fontSize: "12px",
        fontWeight: "bold",
        backgroundColor: "#0B0F0C",
        borderRadius: "5px",
        border: "2px solid color-mix(in oklab, #0B0F0C, white 20%)",
        color: "#7DF08A",
        padding: "10px 7px",
        cursor: "pointer"
    },
}: {
    // exampleFunction: Function,
    label?: string,
    instructions?: string,
    labelSave?: string,
    labelCancel?: string,
    options: LanguageOption[],
    languageButtonStyle?: React.CSSProperties
}) => {

    const uid = useId();
    const [draft, setDraft] = useState<string>("enUS"); // Default to English (US)
    const dialogRef = useRef<HTMLDialogElement>(null);

    function onSave(draft: string) {
        // Save preferences in local storage
        localStorage.setItem("prefLang", draft);
    }

    useEffect(() => {
        // Load preferences from local storage
        const savedLang = localStorage.getItem("prefLang");
        if (savedLang) {
            setDraft(savedLang);
        }
    }, []);

    return (
        <div>
            {/* Button to open dialog */}
            <button onClick={() => {
                dialogRef.current?.showModal();
            }}
                style={languageButtonStyle}
                aria-haspopup="dialog"
                aria-controls={`${uid}-language-preferences-dialog`}
            >
                🌐 {label}
            </button>

            {/* Language Preference selection Dialog */}
            <dialog ref={dialogRef}
                aria-labelledby={`${uid}-language-preferences-dialog`}
                onClose={(e) => {
                    // Esc and Cancel leave returnValue as "", so only Save commits
                    if (e.currentTarget.returnValue === "save") {
                        onSave(draft);
                    }
                }}
                onClick={(e) => {
                    // Backdrop click: the target is the <dialog> itself
                    if (e.target === e.currentTarget) {
                        e.currentTarget.close();
                    }
                }}
                style={{
                    border: "2px solid grey",
                    borderRadius: "5px",
                    width: "clamp(20rem, 7 0vw, 60rem)", /* min, preferred, max */
                    // height: "min(50vh, 40rem);",
                }}>
                {/* Dialog top row */}
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}>
                    <h4 style={{
                        marginLeft: "0.5rem",
                        fontSize: "1.1rem",
                        fontWeight: "normal",
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: "0.5rem"
                    }}>
                        <span>🌐</span>{label}
                    </h4>
                    {/* Close button */}
                    <button onClick={() => {
                        dialogRef.current?.close();
                    }}
                        style={{
                            background: "transparent",
                            border: "none",
                            fontSize: "1.5rem",
                            cursor: "pointer",
                            width: "2rem",
                            height: "2rem",
                        }}
                        aria-label="Close dialog">
                        {/* X in SVG */}
                        <svg viewBox="0 0 24 24"
                            width="1.25rem"
                            height="1.25rem"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                        {/* Close */}
                    </button>
                </div>
                <hr style={{
                    backgroundColor: "grey",
                    border: "none",
                    height: "1px",
                }}></hr>
                {/* Form of Languages */}
                <form method="dialog"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                        padding: "1.5rem 2.1rem",
                        // border: "1px solid #ccc",
                        backgroundColor: "#0B0F0C",
                    }}>
                    <fieldset style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                        padding: "1rem",
                        border: "none",
                    }}>
                        {/* Instructions */}
                        <legend>
                            {instructions}
                        </legend>
                        {/* Language options */}
                        {
                            options.map((option) => (
                                <div key={option.value}
                                    style={{
                                        display: "flex",
                                        flexDirection: "row",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        marginLeft: "1rem",
                                    }}>
                                    <input type="radio" name="lang" id={`lang${option.value}`}
                                        value={option.value}
                                        checked={draft === option.value}
                                        onChange={() => setDraft(option.value)} />
                                    <label lang={option.value} htmlFor={`lang${option.value}`}>{option.label}</label>
                                </div>
                            ))
                        }
                    </fieldset>
                    {/* Save button */}
                    <button value="save"
                        style={{
                            height: "2.5rem",
                            fontSize: "1rem",
                            backgroundColor: "#0B0F0C",
                            borderRadius: "5px", border: "1px solid #7DF08A", color: "#7DF08A"
                        }}>
                        💾 {labelSave}
                    </button>
                    {/* Cancel button */}
                    <button value="cancel"
                        style={{
                            height: "2.5rem",
                            fontSize: "1rem",
                            backgroundColor: "#0B0F0C",
                            borderRadius: "5px", border: "1px solid grey", color: "#7DF08A"
                        }}>
                        🗑️ {labelCancel}
                    </button>
                </form>
            </dialog>
        </div >
    )
}