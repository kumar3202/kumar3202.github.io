import React from "react";

/**
 * Renders `**text**` as a bright span, so a bullet can carry its own emphasis
 * instead of the template deciding what matters.
 */
export function withEmphasis(text: string): React.ReactNode[] {
    return text
        .split(/(\*\*[^*]+\*\*)/g)
        .map((part, i) =>
            part.startsWith("**") && part.endsWith("**") ? (
                <b key={i}>{part.slice(2, -2)}</b>
            ) : (
                <React.Fragment key={i}>{part}</React.Fragment>
            ),
        );
}
