'use client'

import { useEffect, useMemo, useState } from "react";
// import { useI18n } from "@/components/Providers/I18nProvider";

// Constants
const MINUTE_IN_MS = 60 * 1000;
const MAX_CLOCK_FORMATTER_CACHE_SIZE = 100;

// Cache of formatters to avoid creating a new one on every render
const formatterCache = new Map<string, Intl.DateTimeFormat>();

/**
 * Get a cached formatter for the given timezone, or create a new one if it doesn't exist
 * @param timeZone
 * @returns
 */
function getFormatter(timeZone: string): Intl.DateTimeFormat | null {
    const cached = formatterCache.get(timeZone);

    if (cached) {
        return cached;
    } else {
        // Check for invalid timezones here with try-catch keeps formatterCache free of invalid keys
        try {
            const formatter = new Intl.DateTimeFormat('en-US', {
                timeZone,
                timeZoneName: 'long',
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            });

            // FIFO cache eviction: if the cache is full, remove the oldest entry before adding a new one
            if (formatterCache.size >= MAX_CLOCK_FORMATTER_CACHE_SIZE) {
                const oldestKey = formatterCache.keys().next().value;
                if (oldestKey !== undefined) {
                    formatterCache.delete(oldestKey);
                }
            }

            formatterCache.set(timeZone, formatter);
            return formatter;
        } catch {
            return null;
        }
    }
}

type ClockParts = {
    timeZoneName: string;
    month: string;
    day: string;
    hour: string;
    minute: string;
    dayPeriod: string;
}

/**
 * Convert Intl.DateTimeFormatPart[] into an object with properties for month, day, hour, minute, and dayPeriod.* @param parts
 * @returns ClockParts object with properties for month, day, hour, minute, and dayPeriod
 */
function toClockParts(parts: Intl.DateTimeFormatPart[]): ClockParts {
    const clockPartsMap = new Map<Intl.DateTimeFormatPartTypes, string>();

    for (const part of parts) {
        if (!clockPartsMap.has(part.type)) {
            clockPartsMap.set(part.type, part.value);
        }
    }

    return {
        timeZoneName: clockPartsMap.get("timeZoneName") ?? "",
        month: clockPartsMap.get("month") ?? "",
        day: clockPartsMap.get("day") ?? "",
        hour: clockPartsMap.get("hour") ?? "",
        minute: clockPartsMap.get("minute") ?? "",
        dayPeriod: clockPartsMap.get("dayPeriod") ?? "",
    };
}

/**
 * Component that displays the current time in a specified city with no additional formatting or layout. The parent component is responsible for styling and layout.
 * @param label String city name label to display next to the time
 * @param timezone String IANA timezone name - for all valid strings, see in console with Intl.supportedValuesOf('timeZone');
 * @returns JSX.Element
 */
export const Clock = ({
    timezone = "Asia/Taipei",
}: {
    timezone?: string,
}) => {
    // null until mounted, so the server and first client render match
    const [now, setNow] = useState<number | null>(null);

    // Datetime attribute of the <time> element
    const isoDateTime = now === null ? undefined : new Date(now).toISOString();

    // Try to get a formatter for the given timezone, and fallback to undefined. Undefined will display "Invalid timezone".
    let formatter: Intl.DateTimeFormat | null = getFormatter(timezone);

    // const { i18n } = useI18n();

    // Returns a string "[Month(3)] [Day(2)], [Hour(2)]:[Mins(2)] [AM/PM]"
    const time: "Loading..." | "Invalid timezone" | ClockParts = useMemo(() => {
        if (now === null) {
            return 'Loading...';
        }
        if (formatter == null) {
            return 'Invalid timezone';
        }
        return toClockParts(formatter.formatToParts(new Date(now)));
    }, [now, formatter]);

    useEffect(() => {
        // Store the timeout ID so we can clear it on unmount, and to avoid multiple timers running at once
        let timeoutId: ReturnType<typeof setTimeout>;

        // Function to update the time state and set a timeout for the next update
        const tick = () => {
            const current = Date.now();
            const sinceMinuteStart = current % MINUTE_IN_MS;

            // Truncated to the minute, so state only changes when the displayed minute does
            setNow(current - sinceMinuteStart);

            // One timer at a time, aimed at the next minute boundary
            timeoutId = setTimeout(tick, MINUTE_IN_MS - sinceMinuteStart);
        };

        tick();

        return () => clearTimeout(timeoutId);
    }, []);

    return (
        // Return the time string, leaving most formatting and layout to the parent component
        <time aria-label={`International clock`}
            style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                fontVariantNumeric: "tabular-nums",
                fontWeight: "bold"
            }}
            dateTime={isoDateTime}>
            {
                time === 'Loading...' ? time :
                    time === 'Invalid timezone' ? time :
                        (
                            <>
                                {/* Month Day, HH:MM AM/PM */}
                                {time.timeZoneName}: {time.month} {time.day}, {time.hour}<span style={{ animation: "blink 1s step-end infinite" }}>:</span>{time.minute} {time.dayPeriod}
                            </>
                        )
            }
        </time>
    )
}