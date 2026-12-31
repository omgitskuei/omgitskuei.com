
'use client';

import type { ChangeEventHandler, CSSProperties, HTMLInputTypeAttribute } from 'react';

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_MONTH_RE = /^\d{4}-\d{2}$/;
const ISO_WEEK_RE = /^\d{4}-W\d{2}$/;
const ISO_TIME_RE = /^\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?$/;
const DATETIME_LOCAL_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/\S+$/i;

function isValidForType(
    type: HTMLInputTypeAttribute,
    value: string | undefined,
): boolean {
    if (type === 'checkbox' || type === 'radio') {
        return true;
    }

    // Allow empty/undefined controlled values for text-like inputs unless strictly validated
    if (value === undefined || value === '') {
        return type !== 'color';
    }

    switch (type) {
        case 'color':
            return HEX_COLOR_RE.test(value);
        case 'number':
        case 'range':
            return Number.isFinite(Number(value)) && value.trim() !== '';
        case 'date':
            return ISO_DATE_RE.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
        case 'month':
            return ISO_MONTH_RE.test(value);
        case 'week':
            return ISO_WEEK_RE.test(value);
        case 'time':
            return ISO_TIME_RE.test(value);
        case 'datetime-local':
            return DATETIME_LOCAL_RE.test(value) && !Number.isNaN(Date.parse(value));
        case 'email':
            return EMAIL_RE.test(value);
        case 'url':
            return URL_RE.test(value);
        case 'file':
            // Controlled `value` on <input type="file"> must be empty string in browsers
            return value === '';
        default:
            return true;
    }
}

export const InputGroupWrapperStyle: CSSProperties = {
    display: 'flex',
    // justifyContent: 'space-between',
    alignItems: 'center',
    gap: '0.6rem',
    flexWrap: "wrap"
};

export function InputGroup({
    id,
    name,
    label,
    type,
    maxLength,
    disabled = false,
    checked,
    value,
    placeholder,
    onChange,
    inputStyle
}: {
    id?: string;
    name?: string;
    label: string;
    type: HTMLInputTypeAttribute;
    maxLength?: number;
    disabled?: boolean;
    checked?: boolean | null;
    value?: string;
    placeholder?: string;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    inputStyle?: CSSProperties;
}) {
    const isCheckable = type === 'checkbox' || type === 'radio';
    const normalizedChecked = checked === true;
    const isValid = isValidForType(type, value);

    return (
        <div style={InputGroupWrapperStyle}>
            <label htmlFor={id}>{label}:</label>
            {
                !isValid ? (
                    <input
                        id={id}
                        name={name}
                        type="text"
                        value=""
                        placeholder="INVALID"
                        disabled
                        readOnly
                        aria-invalid="true"
                        style={inputStyle}
                    />
                ) : (
                    <input
                        id={id}
                        name={name}
                        type={type}
                        maxLength={isCheckable || type === 'color' ? undefined : maxLength}
                        placeholder={placeholder}
                        disabled={disabled}
                        onChange={onChange}
                        style={inputStyle}
                        {
                        ...(isCheckable
                            ? { checked: normalizedChecked }
                            : type === 'file'
                                ? {}
                                : { value: value ?? '' })
                        }
                    />
                )
            }
        </div>
    );
}
