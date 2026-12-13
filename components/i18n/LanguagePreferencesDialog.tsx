'use client'

import { useId, useRef, useState } from "react";
import { useI18n, type Lang } from "@/components/Providers/I18nProvider";
import { FieldsetRadio } from "../inputs/FieldsetRadio";

/**
 * One of the language options, value is formatted as lang (eg. en-US, zh-Hant, zh-Hans)
 */
type LanguageOption = {
    value: Lang,
    label: string
}

/**
 * Default stype for the open-dialog "Languages" button
 */
const DEFAULT_BUTTON_STYLE: React.CSSProperties = {
    height: "min-content",
    fontSize: "1rem",
    fontWeight: "bold",
    backgroundColor: "#0B0F0C",
    borderRadius: "5px",
    border: "2px solid color-mix(in oklab, #0B0F0C, white 20%)",
    color: "#7DF08A",
    padding: "10px 7px",
    cursor: "pointer",
};

/**
 * A button that opens a modal dialog for choosing the display language.
 * The choice is written to localStorage (key `prefLang`) only when Save is clicked.
 * Clicking Cancel, the X button, Esc, and the backdrop all revert to the saved value in localStorage (or `DEFAULT_LANG` if nothing is saved).
 * @param props.label - Text for the open button and dialog title. Defaults to "Language".
 * @param props.instructions - Legend text above the radio group.
 * @param props.labelSave - Text for the Save button. Defaults to "Save".
 * @param props.labelCancel - Text for the Cancel button, and also is the Accessible name for the X button. Defaults to "Cancel".
 * @param props.options - Language options of LanguageOption type, where value is a lang (eg. "en-US", "zh-Hant", "zh-Hans").
 * @param props.languageButtonStyle - Style overrides extends/overrides the open button's defaults.
 * @returns The open button and the language preferences dialog.
 */
export const LanguagePreferencesDialog = ({
    options,
    languageButtonStyle,
}: {
    options: LanguageOption[],
    languageButtonStyle?: React.CSSProperties
}) => {

    const uid = useId();

    // The language the whole app is showing right now, using Context
    const { i18n, lang: savedLang, setLang: applyLang } = useI18n();

    // The radio selection, only used in this component
    const [draftLang, setDraftLang] = useState<Lang>(savedLang);

    // The dialog is a native <dialog> element with a open/close state, no need to track state with React
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
        <div>
            {/* Button to open dialog */}
            <button type="button"
                aria-controls={`${uid}-language-preferences-dialog`}
                aria-haspopup="dialog"
                style={{
                    ...DEFAULT_BUTTON_STYLE,
                    ...languageButtonStyle
                }}
                onClick={() => {
                    // Start every visit from the applied language, discarding any unsaved pick
                    setDraftLang(savedLang);
                    dialogRef.current?.showModal();
                }}>
                <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "1rem",
                    height: "1rem",
                    borderRadius: "50%",
                    backgroundColor: "#393c42",
                    lineHeight: 1,
                    filter: "hue-rotate(-70deg)",
                }}>
                    🌐
                </span>
                &nbsp;
                {i18n.languagePreferencesDialog.title}
            </button>

            {/* Language Preference selection Dialog */}
            <dialog ref={dialogRef}
                id={`${uid}-language-preferences-dialog`}
                aria-labelledby={`${uid}-language-preferences-dialog-label`}
                onClose={(e) => {
                    const dialog = e.currentTarget;
                    // Reset if user clicks Cancel, X, off the dialog, or presses Esc
                    const wasSave = dialog.returnValue === "save";
                    dialog.returnValue = "cancel";

                    if (wasSave) {
                        // Re-renders every component using useI18n, and saves to localStorage
                        applyLang(draftLang);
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
                    width: "clamp(300px, 70vw, 1100px)", /* min, preferred, max */
                    padding: "0px",
                }}>
                {/* Dialog top row */}
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}>
                    <h2 id={`${uid}-language-preferences-dialog-title`}
                        style={{
                            marginLeft: "0.5rem",
                            fontSize: "1.1rem",
                            fontWeight: "normal",
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}>
                        <span style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "1rem",
                            height: "1rem",
                            borderRadius: "50%",
                            backgroundColor: "#393c42",
                            lineHeight: 1,
                            filter: "hue-rotate(-70deg)",
                        }}>
                            🌐
                        </span>
                        {i18n.languagePreferencesDialog.title}
                    </h2>
                    {/* Close button */}
                    <button type="button"
                        onClick={() => {
                            dialogRef.current?.close();
                        }}
                        className="language-dialog-close-btn" // For css :hover color change effect
                        style={{
                            display: "grid",
                            placeItems: "center",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            width: "2rem",
                            height: "2rem",
                        }}
                        aria-label={i18n.languagePreferencesDialog.labelCancel}>
                        {/* X in SVG */}
                        {<svg viewBox="0 0 24 24"
                            width="1.25rem"
                            height="1.25rem"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>}
                    </button>
                </div>
                <hr style={{
                    backgroundColor: "grey",
                    border: "none",
                    height: "1px",
                }} />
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
                        <legend style={{
                            color: "white"
                        }}>
                            {i18n.languagePreferencesDialog.instructions}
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
                                    <input type="radio" name="language-preferences" id={`${uid}-language-preferences-dialog-opt-${option.value}`}
                                        value={option.value}
                                        checked={draftLang === option.value}
                                        onChange={() => setDraftLang(option.value)}
                                        autoFocus={draftLang === option.value} />
                                    <label htmlFor={`${uid}-language-preferences-dialog-opt-${option.value}`}
                                        lang={option.value}
                                        style={{
                                            cursor: "pointer",
                                            color: draftLang === option.value ? "#7DF08A" : "white",
                                        }}>
                                        {option.label}
                                    </label>
                                </div>
                            ))
                        }
                    </fieldset>
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "1rem",
                        justifyContent: "space-evenly"
                    }}>
                        {/* Save button */}
                        <button value="save"
                            type="submit"   // Must be 'submit' and not 'button' for the dialog to close
                            style={{
                                height: "2.5rem",
                                flexGrow: "1",
                                fontSize: "1rem",
                                backgroundColor: "#0B0F0C",
                                borderRadius: "5px", border: "1px solid #7DF08A",
                                color: "#7DF08A",
                            }}>
                            {i18n.languagePreferencesDialog.labelSave}
                        </button>
                        {/* Cancel button */}
                        <button value="cancel"
                            type="submit"   // Must be 'submit' and not 'button' for the dialog to close
                            style={{
                                height: "2.5rem",
                                flexGrow: "1",
                                fontSize: "1rem",
                                background: "#0B0F0C",
                                borderRadius: "5px",
                                border: "1px solid grey",
                                color: "white"
                            }}>
                            {i18n.languagePreferencesDialog.labelCancel}
                        </button>
                    </div>
                </form>
            </dialog>
        </div >
    )
}