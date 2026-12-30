"use client";
import { useEffect, useState } from "react";
import ThemeIcon from "./theme-icon";

const SECTIONS = ["home", "experience", "projects", "research", "gallery"] as const;

/**
 * Centred while you are at the top; past 110px it collapses to three lines on
 * the left, which open the same links stacked down the side.
 */
export default function TopNav({ sections = SECTIONS }: { sections?: readonly string[] }) {
    const [condensed, setCondensed] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const past = window.scrollY > 110;
            setCondensed(past);
            if (!past) setOpen(false);
        };
        onScroll();
        addEventListener("scroll", onScroll, { passive: true });
        return () => removeEventListener("scroll", onScroll);
    }, []);

    // The stylesheet keys off the body, so the nav, the burger and the toggle stay in step.
    useEffect(() => {
        document.body.classList.toggle("condensed", condensed);
        document.body.classList.toggle("menu", open);
    }, [condensed, open]);

    return (
        <header id="bar">
            <div className="inner">
                <button
                    id="burger"
                    type="button"
                    aria-label={open ? "Hide menu" : "Show menu"}
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav>
                    {sections.map((id, i) => (
                        <a
                            key={id}
                            className="rise"
                            style={{ ["--d" as string]: `${(0.08 + i * 0.07).toFixed(2)}s` }}
                            href={`#${id}`}
                            onClick={() => setOpen(false)}
                        >
                            {id}
                        </a>
                    ))}
                </nav>

                <ThemeIcon />
            </div>
        </header>
    );
}
