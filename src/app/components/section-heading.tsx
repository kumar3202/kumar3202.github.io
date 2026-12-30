import type { ReactNode } from "react";

/**
 * `/name` at rest, `->name` once the section is in view or hovered. The swap is
 * in CSS; both glyphs sit in one fixed slot so the word never moves.
 */
export function Mark() {
    return (
        <span className="mk">
            <b className="sl">/</b>
            <b className="ar">-&gt;</b>
        </span>
    );
}

export function SectionHeading({ children, count }: { children: ReactNode; count?: number }) {
    return (
        <h2 className="hd rv">
            <Mark />
            {children}
            {count !== undefined && <span className="count">[{count}]</span>}
        </h2>
    );
}

export function SubHeading({ id, children }: { id: string; children: ReactNode }) {
    return (
        <h3 className="subhd rv" id={id}>
            <Mark />
            {children}
        </h3>
    );
}
